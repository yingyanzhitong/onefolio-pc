import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile, mkdir, writeFile} from 'node:fs/promises';

const output = new URL('../reports/ui-refinement-20261110/', import.meta.url);
const image = 'data:image/png;base64,' + (await readFile(new URL('../reports/test-image.png', import.meta.url))).toString('base64');
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const browser = await chromium.launch({channel: 'chrome', headless: true});
await mkdir(output, {recursive: true});
const checks = [];
const report = {provider: '生产界面和登录状态处理，HTTP 接口使用隔离模拟响应', passed: false, checks};
async function scenario(run) {
  const context = await browser.newContext({viewport: {width: 1442, height: 900}});
  await context.addInitScript(() => {
    localStorage.setItem('onefolio.mode', 'local');
    localStorage.setItem('yingji.session.disabled', '1');
  });
  const state = {created: [], cancelled: [], status: 'pending', expires: 3600, failCreate: false, failImage: false};
  await context.route('**/api/v1/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/v1/auth/desktop-wechat') {
      assert.deepEqual(route.request().postDataJSON(), {agreementAccepted: true});
      if (state.failCreate) return route.fulfill({status: 503, json: {error: {message: '测试登录服务暂不可用'}}});
      const ticket = {id: String(state.created.length + 1).padStart(32, '0'), secret: 'a'.repeat(64), expiresAt: Date.now() / 1000 + state.expires, pollInterval: 100, imageUrl: state.failImage ? 'data:image/png;base64,aW52YWxpZA==' : image};
      state.created.push(ticket);
      return route.fulfill({status: 201, json: ticket});
    }
    if (path.endsWith('/poll')) return route.fulfill({json: {status: state.status, ...(state.status === 'claimed' ? {token: 'e'.repeat(64), expiresAt: Date.now() / 1000 + 3600, homeId: 'ui-test'} : {})}});
    if (path.endsWith('/cancel')) {
      state.cancelled.push(path.split('/').at(-2));
      return route.fulfill({json: {status: 'cancelled'}});
    }
    if (path.endsWith('/user/getCurrentLogin')) return route.fulfill({json: {code: 200, data: {id: 1, name: '测试账号', nickName: '测试账号'}}});
    if (path.includes('/public/legal/')) return route.fulfill({json: {title: '用户条款', html: '<p>测试协议内容</p>'}});
    return route.fulfill({status: 404, json: {error: {message: '未知测试接口'}}});
  });
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await run(page, state);
    assert.deepEqual(errors, []);
  } catch (error) {
    await page.screenshot({path: new URL('login-ui-failure.png', output).pathname});
    throw error;
  } finally {
    await context.close();
  }
}
try {
  await scenario(async (page, state) => {
    await page.goto(base + '/#/login');
    await page.locator('.wechat-code img').waitFor({state: 'visible'});
    assert.equal(state.created.length, 1);
    assert.equal(await page.locator('input, .wechat-login-entry, .wechat-back, .local-panel, .web-workspace-launcher').count(), 0);
    for (const viewport of [{width: 1920, height: 1080}, {width: 1280, height: 800}, {width: 480, height: 630}, {width: 320, height: 640}]) {
      await page.setViewportSize(viewport);
      const bounds = await page.locator('.wechat-code').boundingBox();
      const auth = await page.locator('.login-auth').boundingBox();
      assert(bounds && auth && bounds.width <= 256 && Math.abs(bounds.x + bounds.width / 2 - auth.x - auth.width / 2) < 2);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.getByRole('button', {name: '用户条款', exact: true}).click();
    await page.getByText('测试协议内容', {exact: true}).waitFor();
    await page.getByRole('button', {name: '关闭弹窗', exact: true}).click();
    state.status = 'scanned';
    await page.getByText('已扫码，请在手机上确认登录', {exact: true}).waitFor();
    state.status = 'claimed';
    await page.getByText('主页模版', {exact: true}).waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('LOGIN_TOKEN')), 'e'.repeat(64));
    await page.waitForTimeout(300);
    assert.deepEqual(state.cancelled, [], '成功登录离开页面时不能取消已领取的会话');
    checks.push('自动生成、多尺寸居中、仅扫码、协议、扫码确认及登录成功清理');
  });
  await scenario(async (page, state) => {
    await page.goto(base + '/#/login');
    await page.locator('.wechat-code img').waitFor({state: 'visible'});
    state.status = 'denied';
    await page.getByText('手机已取消登录，请重新生成二维码', {exact: true}).waitFor();
    await page.getByRole('button', {name: '刷新二维码'}).click();
    await page.waitForFunction(() => !document.querySelector('.wechat-refresh').disabled);
    assert.equal(state.created.length, 2);
    assert(state.cancelled.includes(state.created[0].id));
    await page.evaluate(() => {location.hash = '#/newWorks';});
    await page.locator('.wechat-login-panel').waitFor({state: 'detached'});
    for (let i = 0; i < 30 && !state.cancelled.includes(state.created[1].id); i++) await page.waitForTimeout(50);
    assert(state.cancelled.includes(state.created[1].id));
    checks.push('手机取消、刷新取消旧码、离开页面取消未完成登录');
  });
  await scenario(async (page, state) => {
    state.expires = -1;
    await page.goto(base + '/#/login');
    await page.getByText('二维码已过期，请重新生成', {exact: true}).waitFor();
    assert(await page.locator('.wechat-code img').isHidden());
    state.expires = 3600;
    await page.getByRole('button', {name: '刷新二维码'}).click();
    await page.locator('.wechat-code img').waitFor({state: 'visible'});
    checks.push('过期二维码隐藏与刷新恢复');
  });
  await scenario(async (page, state) => {
    state.failCreate = true;
    await page.goto(base + '/#/login');
    await page.getByText('二维码生成失败', {exact: true}).waitFor();
    state.failCreate = false;
    state.failImage = true;
    await page.getByRole('button', {name: '刷新二维码'}).click();
    await page.getByText('二维码加载失败', {exact: true}).waitFor();
    state.failImage = false;
    await page.getByRole('button', {name: '刷新二维码'}).click();
    await page.locator('.wechat-code img').waitFor({state: 'visible'});
    checks.push('服务错误和二维码图片损坏均可刷新恢复');
  });
  report.passed = true;
} catch (error) {
  report.error = String(error);
  throw error;
} finally {
  await writeFile(new URL('wechat-ui-verification.json', output), JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(JSON.stringify(report, null, 2));
