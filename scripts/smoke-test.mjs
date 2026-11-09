import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { deflateSync } from 'node:zlib';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'reports');
await mkdir(path.join(out, 'screenshots'), { recursive: true });
function crc32(bytes) {
  let crc = 0xffffffff;
  for (const value of bytes) { crc ^= value; for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0); }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(name, bytes) {
  const type = Buffer.from(name); const size = Buffer.alloc(4); size.writeUInt32BE(bytes.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([type, bytes])));
  return Buffer.concat([size, type, bytes, crc]);
}
const width = 960, height = 640;
const pixels = Buffer.alloc((width * 3 + 1) * height);
for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
  const offset = y * (width * 3 + 1) + 1 + x * 3;
  pixels[offset] = x % 256; pixels[offset + 1] = y % 256; pixels[offset + 2] = (x * y) % 256;
}
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 2;
const fixture = path.join(out, 'test-image.png');
await writeFile(fixture, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0))]));

const browser = await chromium.launch({ channel: process.env.YINGJI_BROWSER_CHANNEL ?? 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1442, height: 900 }, timezoneId: 'Asia/Shanghai', acceptDownloads: true });
await context.addInitScript({ content: `
  localStorage.setItem('onefolio.mode', 'local');
  window.__FLOW_FAILURES__ = [];
  let request;
  Object.defineProperty(window, '__YINGJI_LOCAL_REQUEST__', {
    configurable: true, get() { return request; },
    set(fn) { request = async (url, options) => {
      try { return await fn(url, options); }
      catch (error) { window.__FLOW_FAILURES__.push({ url, message: String(error) }); throw error; }
    }; }
  });
` });
const page = await context.newPage();
const runtimeErrors = [];
const externalRequests = [];
const checks = [];
page.on('pageerror', error => runtimeErrors.push(error.message));
page.on('request', request => {
  const url = new URL(request.url());
  if (['http:', 'https:'].includes(url.protocol) && !['127.0.0.1', 'localhost'].includes(url.hostname)) externalRequests.push(url.href);
});
const base = process.env.YINGJI_TEST_URL ?? 'http://127.0.0.1:1420';
const shot = name => page.screenshot({ path: path.join(out, 'screenshots', name + '.png') });
async function waitText(text) { await page.getByText(text, { exact: true }).first().waitFor({ timeout: 12000 }); }
async function go(route, marker) {
  await page.evaluate(value => { location.hash = value; }, route);
  await waitText(marker);
}
try {
  await page.goto(base + '/#/home/work-manage');
  await waitText('新建作品');
  await shot('01-original-work-empty');
  await page.getByText('新建作品', { exact: true }).click();
  await page.getByPlaceholder('输入作品名称').fill('客户端验收作品');
  await page.getByText('点击或拖拽图片/文件夹到此处上传', { exact: true }).click();
  const fileChooser = page.waitForEvent('filechooser');
  await page.getByText('选择照片', { exact: true }).click();
  await (await fileChooser).setFiles(fixture);
  await waitText('立即上传');
  await shot('02-original-upload-preview');
  await page.getByText('立即上传', { exact: true }).click();
  await waitText('详情布局：单列');
  await page.getByText('保存', { exact: true }).first().click();
  await waitText('保存成功！');
  await page.getByText('退出', { exact: true }).click();
  await waitText('新建作品');
  await waitText('客户端验收作品');
  await page.reload();
  await waitText('客户端验收作品');
  await page.waitForFunction(() => Array.from(document.images).some(img => img.src.startsWith('blob:') && img.naturalWidth > 0));
  await shot('03-work-reloaded');
  checks.push('原版作品流程：图片选择、预览、本地导入、保存、列表与重载后媒体读取');

  await go('#/home/customer-manage', '新建客户');
  await page.getByText('新建客户', { exact: true }).click();
  await page.getByPlaceholder('输入客户姓名').fill('客户端验收客户');
  await page.getByPlaceholder('输入联系电话').fill('13800000000');
  await page.getByPlaceholder('输入微信号').fill('local-workspace');
  await page.getByText('保存', { exact: true }).click();
  await page.getByPlaceholder('输入客户姓名').waitFor({ state: 'hidden', timeout: 8000 });
  await waitText('客户端验收客户');
  await shot('04-customer-created');
  checks.push('客户新增后弹窗关闭，列表展示并持久保存');

  await go('#/home/package-manage', '新建套餐');
  await page.getByText('新建套餐', { exact: true }).click();
  await page.getByPlaceholder('输入套餐名称').fill('客户端验收套餐');
  await page.locator('input[type=file]').first().setInputFiles(fixture);
  await page.waitForFunction(() => document.querySelectorAll('img[src^="blob:"]').length > 0);
  await page.getByText('确定', { exact: true }).click();
  await page.getByPlaceholder('输入套餐名称').waitFor({ state: 'hidden', timeout: 8000 });
  await waitText('客户端验收套餐');
  await shot('05-package-created');
  checks.push('套餐图片本地导入、保存与列表显示');

  await go('#/home/select', '新建项目');
  await page.getByText('新建项目', { exact: true }).click();
  await page.getByPlaceholder('输入项目名称').fill('客户端验收选片');
  await page.getByText('确定', { exact: true }).click();
  await page.waitForURL('**/#/selectInfo?**', { timeout: 9000 });
  await waitText('客户端验收选片');
  await shot('06-select-project');
  await page.getByText('点击或拖拽图片/文件夹到此处上传', { exact: true }).click();
  const selectionChooser = page.waitForEvent('filechooser');
  await page.getByText('选择照片', { exact: true }).click();
  await (await selectionChooser).setFiles(fixture);
  await page.getByText('立即上传', { exact: true }).click();
  await page.waitForFunction(() => window.__YINGJI_LOCAL_STATE__.state.tables.selectPhotoDetail?.length === 1);
  await waitText('test-image.png');
  await shot('06b-select-image-imported');
  checks.push('选片项目新增、进入详情、底片本地导入和项目数据保存');

  await go('#/home/schedule', '档期设置');
  await shot('07-schedule');
  await go('#/home/home-manage', '主页模版');
  await shot('08-home');
  await go('#/home/front-screen', '打开网址');
  await shot('09-front-screen');
  checks.push('主页、日历档期与前台大屏原版页面加载');

  await page.keyboard.press(`${process.platform === 'darwin' ? 'Meta' : 'Control'}+Shift+L`);
  const toolsChooser = page.waitForEvent('filechooser');
  await page.locator('[data-action=choose]').click();
  await (await toolsChooser).setFiles(fixture);
  await page.locator('.local-files img').waitFor();
  await page.waitForFunction(() => Array.from(document.querySelectorAll('.local-files img')).every(image => image.complete && image.naturalWidth > 0));
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await shot('10-local-tools');
  const downloadEvent = page.waitForEvent('download');
  await page.locator('[data-action=export]').click();
  const download = await downloadEvent;
  await download.saveAs(path.join(out, 'exported-workspace.json'));
  checks.push('本地图片工具预览与工作区 JSON 导出');
  await page.locator('.local-close').click();
  await page.setViewportSize({ width: 1280, height: 800 });
  await go('#/home/work-manage', '新建作品');
  const createAction = await page.getByText('新建作品', { exact: true }).boundingBox();
  assert.ok(createAction && createAction.x >= 0 && createAction.x + createAction.width <= 1280, '1280 宽窗口中的新建作品操作必须完整可见');
  await shot('11-desktop-1280');
  for (const [route, label, name] of [
    ['#/home/customer-manage', '新建客户', '12-customer-1280'],
    ['#/home/select', '新建项目', '13-selection-1280'],
  ]) {
    await go(route, label);
    const action = await page.getByText(label, { exact: true }).first().boundingBox();
    assert.ok(action && action.x >= 0 && action.x + action.width <= 1280, `1280 宽窗口中的${label}必须完整可见`);
    await shot(name);
  }
  checks.push('1280px 窗口中作品、客户与选片的新建操作完整可达');
} catch (error) {
  await shot('failure');
  const apiFailures = await page.evaluate(() => window.__FLOW_FAILURES__);
  await writeFile(path.join(out, 'ui-smoke.json'), JSON.stringify({ passed: false, checks, runtimeErrors, externalRequests, apiFailures, failure: String(error) }, null, 2));
  throw error;
} finally {
  await browser.close();
}
assert.deepEqual(runtimeErrors, [], '客户端出现 JavaScript 运行错误');
assert.deepEqual(externalRequests, [], '本地版出现远程请求');
await writeFile(path.join(out, 'ui-smoke.json'), JSON.stringify({ passed: true, checks, runtimeErrors, externalRequests, viewport: [1442, 900] }, null, 2));
console.log(JSON.stringify({ passed: true, checks }, null, 2));
