import { chromium, type Page } from 'playwright';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { workspace, capacityFixture } from './fixtures';

const root = path.resolve(import.meta.dirname, '../..');
const output = path.join(root, 'reports/fidelity/flows');
await mkdir(output, { recursive: true });
const bootstrap = (await readFile(path.join(root, 'scripts/fidelity/browser-fixture.js'), 'utf8')).replace("localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));", "if (!localStorage.getItem('yingji.workspace.v1')) localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));");
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report: any = { baseline: 'OneFolio real client adapter; isolated synthetic records, persisted across reload', checks: [], passed: false };
const base = process.env.FOLIO_TEST_URL ?? 'http://127.0.0.1:1421';
const text = (p: Page, value: string) => p.getByText(value, { exact: true }).filter({ visible: true }).first();
const click = (p: Page, value: string) => text(p, value).click();
const state = (p: Page) => p.evaluate(() => JSON.parse(localStorage.getItem('yingji.workspace.v1')!));
async function go(p: Page, route: string, marker: string) {
  await p.evaluate(route => { location.hash = route; }, route);
  await text(p, marker).waitFor();
}
async function flow(id: string, act: (p: Page) => Promise<void>, populated = true) {
  const context = await browser.newContext({ viewport: { width: 1442, height: 900 }, timezoneId: 'Asia/Shanghai' });
  await context.addInitScript({ content: `window.__FIDELITY_SEED__=${JSON.stringify(workspace(populated))};window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};window.__FIDELITY_ORIGINAL__=false;\n${bootstrap}` });
  const page = await context.newPage(); page.setDefaultTimeout(10000);
  const errors: string[] = [], external: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (['http:', 'https:'].includes(url.protocol) && !['localhost', '127.0.0.1'].includes(url.hostname)) { external.push(url.origin + url.pathname); await route.abort(); }
    else await route.continue();
  });
  const result: any = { id, passed: false };
  try {
    await page.goto(base + '/#/home/home-manage');
    await text(page, '主页模版').waitFor();
    await act(page);
    result.apiFailures = await page.evaluate(() => (window as any).__FIDELITY_FAILURES__);
    assert.deepEqual(result.apiFailures, []); assert.deepEqual(errors, []); assert.deepEqual(external, []);
    result.passed = true;
  } catch (error) { result.error = String(error); result.text = await page.locator('body').innerText(); result.requests = await page.evaluate(() => (window as any).__FIDELITY_REQUESTS__); }
  result.errors = errors; result.external = external;
  await page.screenshot({ path: path.join(output, id + '.png') });
  report.checks.push(result); console.log(`${result.passed ? 'PASS' : 'FAIL'} ${id}${result.error ? ' ' + result.error.slice(0, 400) : ''}`);
  await context.close();
}
try {
  await flow('layout-persists', async p => {
    await click(p, '作品布局'); await text(p, '作品列表布局').waitFor();
    await click(p, '双列竖图');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('userConfig').some((r: any) => r.configKey === 'opus_layout' && r.configValue === '2'));
    await p.reload(); await click(p, '作品布局');
    await p.locator('input[type=radio][value="2"]:checked').waitFor({ state: 'attached' });
    assert.equal((await state(p)).tables.userConfig.find((r: any) => r.configKey === 'opus_layout').configValue, '2');
  });
  await flow('work-cancel-edit-filter-delete', async p => {
    await go(p, '/home/work-manage', '新建作品');
    await click(p, '新建作品'); await p.getByPlaceholder('输入作品名称').fill('应取消作品');
    await click(p, '返回'); await click(p, '确定'); assert.equal((await state(p)).tables.opus.length, 1);
    await p.locator('.more-btn').first().click(); await click(p, '编辑');
    await p.getByPlaceholder('输入作品名称').fill('已编辑作品'); await click(p, '保存');
    await text(p, '新建作品').waitFor(); await text(p, '已编辑作品').waitFor();
    await p.reload(); await text(p, '已编辑作品').waitFor();
    await p.getByPlaceholder('搜索作品名称').fill('不存在作品'); await p.getByPlaceholder('搜索作品名称').press('Enter');
    await text(p, '已编辑作品').waitFor({ state: 'hidden' });
    await p.getByPlaceholder('搜索作品名称').fill('已编辑作品'); await p.getByPlaceholder('搜索作品名称').press('Enter'); await text(p, '已编辑作品').waitFor();
    await p.locator('.more-btn').first().click(); await click(p, '删除'); await click(p, '确定');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('opus').length === 0);
  });
  await flow('customer-cancel-edit-delete', async p => {
    await go(p, '/home/customer-manage', '新建客户');
    await click(p, '新建客户'); await p.getByPlaceholder('输入客户姓名').fill('应取消客户');
    await click(p, '取消'); assert.equal((await state(p)).tables.userCustomer.length, 1);
    await click(p, '编辑'); await click(p, '编辑客户'); await p.getByPlaceholder('输入客户姓名').fill('已编辑客户');
    await click(p, '保存'); await p.getByPlaceholder('输入客户姓名').waitFor({ state: 'hidden' });
    await p.reload(); await text(p, '已编辑客户').waitFor();
    await click(p, '编辑'); await click(p, '删除客户'); await click(p, '取消'); assert.equal((await state(p)).tables.userCustomer.length, 1);
    await click(p, '编辑'); await click(p, '删除客户'); await click(p, '确认删除');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('userCustomer').length === 0);
  });
  await flow('package-cancel-edit-delete', async p => {
    await go(p, '/home/package-manage', '新建套餐');
    await click(p, '新建套餐'); await p.getByPlaceholder('输入套餐名称').fill('应取消套餐');
    await click(p, '取消'); assert.equal((await state(p)).tables.servicePackage.length, 1);
    await p.locator('.more-btn').first().click();
    await click(p, '编辑'); await p.getByPlaceholder('输入套餐名称').fill('已编辑套餐');
    await click(p, '确定'); await p.getByPlaceholder('输入套餐名称').waitFor({ state: 'hidden' });
    await p.reload(); await text(p, '已编辑套餐').waitFor();
    await p.locator('.more-btn').first().click(); await click(p, '删除'); await click(p, '确定');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('servicePackage').length === 0);
  });
  await flow('selection-remarks-delete-photo', async p => {
    await go(p, '/home/select', '验收选片项目'); await click(p, '验收选片项目'); await text(p, '全部底片').waitFor();
    await p.getByPlaceholder('无', { exact: true }).fill('客户确认：婚礼照片保留暖色');
    await p.getByPlaceholder('无', { exact: true }).blur();
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('selectPhoto')[0].remarks === '客户确认：婚礼照片保留暖色');
    await go(p, '/home/select', '验收选片项目'); await click(p, '验收选片项目');
    await p.getByPlaceholder('无', { exact: true }).waitFor();
    assert.equal(await p.getByPlaceholder('无', { exact: true }).inputValue(), '客户确认：婚礼照片保留暖色');
    await click(p, '全选'); await p.locator('.reset-checkbox').filter({ visible: true }).first().locator('..').locator('div.cursor-pointer').first().click(); await click(p, '确认');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('selectPhotoDetail').length === 0);
    assert.equal((await state(p)).tables.selectPhoto.length, 1);
    await p.reload(); await text(p, '全部底片').waitFor();
    assert.equal((await state(p)).tables.selectPhotoDetail.length, 0);
  });
  await flow('schedule-create-cancel', async p => {
    await go(p, '/home/schedule', '档期设置');
    await p.getByRole('button', { name: '添加档期', exact: true }).click();
    await p.getByPlaceholder('输入客户姓名').fill('应取消档期'); await click(p, '取消');
    assert.equal((await state(p)).tables.schedule.length, 0);
    await p.getByRole('button', { name: '添加档期', exact: true }).click();
    await p.getByPlaceholder('输入客户姓名').fill('档期验收客户');
    await click(p, '档期待定'); await click(p, '确定');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('schedule').length === 1);
    await p.reload(); await text(p, '档期设置').waitFor();
    const row = (await state(p)).tables.schedule[0];
    assert.equal(row.userCustomerInfos[0].name, '档期验收客户'); assert.equal(row.isPending, 1);
    await p.getByRole('button', { name: /^待定档期/ }).click(); await click(p, '档期验收客户'); await click(p, '编辑订单');
    await p.getByPlaceholder('输入客户姓名').fill('已编辑档期客户'); await click(p, '确定');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('schedule')[0].userCustomerInfos[0].name === '已编辑档期客户');
    await p.reload(); await text(p, '档期设置').waitFor();
    await p.getByRole('button', { name: /^待定档期/ }).click(); await click(p, '已编辑档期客户');
    await p.locator('button.delete-btn').filter({ visible: true }).click(); await click(p, '取消');
    assert.equal((await state(p)).tables.schedule.length, 1);
    await p.locator('button.delete-btn').filter({ visible: true }).click(); await click(p, '确认');
    await p.waitForFunction(() => (window as any).__YINGJI_LOCAL_STATE__.rows('schedule').length === 0);
  }, false);
} finally {
  report.passed = report.checks.length === 6 && report.checks.every((r: any) => r.passed);
  await writeFile(path.join(root, 'reports/fidelity/flows.json'), JSON.stringify(report, null, 2));
  await browser.close();
}
if (!report.passed) process.exitCode = 1;
