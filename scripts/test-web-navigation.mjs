import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';

const output = new URL('../reports/ui-refinement-20261110/', import.meta.url);
await mkdir(output, {recursive: true});
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const browser = await chromium.launch({channel: 'chrome', headless: true});
const context = await browser.newContext({viewport: {width: 1442, height: 900}});
await context.addInitScript(() => localStorage.setItem('onefolio.mode', 'local'));
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.setDefaultTimeout(10000);
const checks = [];
const go = async route => {
  await page.evaluate(value => {location.hash = value;}, route);
  await page.waitForURL('**/#' + route);
};
const back = () => page.getByRole('button', {name: '返回', exact: true});
try {
  await page.goto(base + '/#/home/work-manage');
  await page.getByText('新建作品', {exact: true}).waitFor();
  assert.equal(await page.getByText('前台大屏', {exact: true}).count(), 0);
  await page.keyboard.press('Meta+Shift+L');
  await page.evaluate(() => dispatchEvent(new Event('folio:open-workspace')));
  assert.equal(await page.locator('.local-panel, .web-workspace-launcher').count(), 0);
  checks.push('前台大屏、工作区按钮、快捷键及事件入口移除');
  await page.getByText('新建作品', {exact: true}).click();
  await page.getByPlaceholder('输入作品名称').fill('保留未保存确认');
  await back().click();
  await page.getByText('您尚未保存，是否确认退出？', {exact: true}).waitFor();
  await page.getByRole('button', {name: '取消', exact: true}).last().click();
  assert.equal(await page.getByPlaceholder('输入作品名称').inputValue(), '保留未保存确认');
  await back().click();
  await page.getByRole('button', {name: '确定', exact: true}).last().click();
  await page.waitForURL('**/#/home/work-manage');
  checks.push('作品返回保留未保存确认和来源页面');
  for (const route of ['/home/schedule/set', '/home/schedule/order', '/home/customer-manage/detail/1', '/updateApp', '/business-update']) {
    const parent = route.includes('schedule') ? '/home/schedule' : route.includes('customer') ? '/home/customer-manage' : '/home/home-manage';
    await go(parent);
    await go(route);
    await back().waitFor();
    await page.screenshot({path: new URL(route.replaceAll('/', '_') + '.png', output).pathname});
    await back().click();
    await page.waitForURL('**/#' + parent);
  }
  checks.push('档期设置、预约、客户详情、升级子页面返回');
  for (const route of ['/newWorks', '/selectInfo?id=1', '/home/schedule/order']) {
    const direct = await context.newPage();
    await direct.goto(base + '/#' + route);
    await direct.getByRole('button', {name: '返回', exact: true}).waitFor();
    await direct.getByRole('button', {name: '返回', exact: true}).click();
    if (route === '/newWorks') {
      await direct.getByRole('button', {name: '确定', exact: true}).last().click();
    }
    const parent = route.startsWith('/newWorks') ? '/home/work-manage' : route.startsWith('/selectInfo') ? '/home/select' : '/home/schedule';
    await direct.waitForURL('**/#' + parent);
    await direct.close();
  }
  checks.push('直接打开子页面返回对应列表');
  await page.goto(base + '/#/home/front-screen');
  await page.waitForURL('**/#/home/home-manage');
  checks.push('旧大屏链接重定向主页');
  assert.deepEqual(errors, []);
} finally {
  await writeFile(new URL('navigation.json', output), JSON.stringify({passed: checks.length === 5 && !errors.length, checks, errors}, null, 2));
  await browser.close();
}
console.log(JSON.stringify({checks, errors}, null, 2));
