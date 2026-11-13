import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {workspace, capacityFixture} from './fidelity/fixtures';

const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const output = 'reports/confirm-dialog';
const bootstrap = await readFile('scripts/fidelity/browser-fixture.js', 'utf8');
await mkdir(output, {recursive: true});
const browser = await chromium.launch({channel: 'chrome', headless: true});
const checks: Record<string, unknown>[] = [];
const scenarios = [
  ...['accounts', 'payments', 'referrals', 'resources', 'feedback'].flatMap(page =>
    ['light', 'dark'].map(theme => ({route: '/home/admin/' + page, theme, width: 1280, height: 900, kind: 'logout'}))),
  {route: '/home/admin/feedback', theme: 'light', width: 1920, height: 1080, kind: 'logout'},
  {route: '/home/admin/feedback', theme: 'dark', width: 640, height: 450, kind: 'logout'},
  ...['light', 'dark'].map(theme => ({route: '/newWorks', theme, width: 1280, height: 900, kind: 'unsaved'})),
  {route: '/home/admin/feedback', theme: 'light', width: 480, height: 640, kind: 'long'},
];
let passed = false;
try {
  for (const [index, scenario] of scenarios.entries()) {
    // A new context for every case prevents homepage CSS warming the cache.
    const context = await browser.newContext({viewport: {width: scenario.width, height: scenario.height}});
    await context.addInitScript({content: `window.__FIDELITY_SEED__=${JSON.stringify(workspace(true))};
      window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}
      localStorage.setItem('yingji.session.disabled','1');
      localStorage.setItem('LOGIN_TOKEN','a'.repeat(64));
      localStorage.setItem('onefolio.theme',${JSON.stringify(scenario.theme)});
      Object.defineProperty(window,'__ONEFOLIO_SERVER__',{get:()=>true,set:()=>{}});`});
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (['http:', 'https:'].includes(url.protocol) && !['localhost', '127.0.0.1'].includes(url.hostname)) return route.abort();
      if (url.pathname.startsWith('/api/')) return route.fulfill({json: url.pathname === '/api/v1/me'
        ? {role: 'admin', home: {id: '1'}} : {items: [], total: 0, page: 1, pageSize: 20, summary: {}}});
      return route.continue();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    try {
      await page.goto(base + '/#' + scenario.route);
      await page.waitForFunction(() => window.__YINGJI_READY__ && !(window as any).__FIDELITY_PENDING__);
      if (scenario.route.startsWith('/home/admin/')) {
        await page.locator('.admin-page h1').waitFor();
        assert.equal(await page.evaluate(() => performance.getEntriesByType('resource').some(entry =>
          entry.name.includes('index-DeECViec.js') || entry.name.includes('index-BKVBEMWR.css'))), false,
        '必须直接进入管理页，不能通过主页预先加载确认框样式');
      }
      if (scenario.kind === 'logout') {
        await page.locator('.account-trigger').click();
        await page.getByText('退出登录', {exact: true}).click();
      } else if (scenario.kind === 'unsaved') {
        await page.getByPlaceholder('输入作品名称').fill('尚未保存的作品');
        await page.getByRole('button', {name: '返回', exact: true}).click();
      } else {
        await page.evaluate(() => {
          void window.__ONEFOLIO_UI__.confirm({title: '操作确认', message: '请核对当前操作内容。'.repeat(30)}).catch(() => {});
        });
      }
      const box = page.locator('.element-system-confirm');
      await box.waitFor();
      await page.waitForTimeout(250);
      const geometry = await box.evaluate(el => {
        const rect = (node: Element) => {
          const value = node.getBoundingClientRect();
          return {x: value.x, y: value.y, width: value.width, height: value.height, right: value.right, bottom: value.bottom};
        };
        const close = el.querySelector('.el-message-box__headerbtn')!;
        const buttons = el.querySelector('.el-message-box__btns')!;
        const message = el.querySelector('.el-message-box__message')!;
        return {box: rect(el), close: rect(close), buttons: rect(buttons), message: rect(message),
          buttonRows: Array.from(buttons.children).map(rect),
          footerDisplay: getComputedStyle(buttons).display,
          footerAlign: getComputedStyle(buttons).justifyContent,
          closePosition: getComputedStyle(close).position,
          overlayPosition: getComputedStyle(el.parentElement!).position};
      });
      assert(Math.abs(geometry.box.x + geometry.box.width / 2 - scenario.width / 2) < 2, '确认框应水平居中');
      assert(Math.abs(geometry.box.y + geometry.box.height / 2 - scenario.height / 2) < 2, '确认框应垂直居中');
      assert(geometry.box.width <= 420 && geometry.box.height < scenario.height - 16);
      assert.equal(geometry.closePosition, 'absolute');
      assert.equal(geometry.overlayPosition, 'fixed');
      assert(geometry.close.x > geometry.box.right - 60 && geometry.close.y < geometry.box.y + 40, '关闭按钮应位于右上角');
      assert.equal(geometry.footerDisplay, 'flex');
      assert.equal(geometry.footerAlign, 'flex-end');
      assert(geometry.buttonRows[0].y >= geometry.message.bottom + 20, '正文与操作区应有清晰间距');
      assert(geometry.buttonRows.every(button => Math.round(button.height) === 32));
      await page.screenshot({path: `${output}/${index}-${scenario.kind}-${scenario.theme}.png`});
      if (scenario.kind === 'unsaved') {
        await page.getByRole('button', {name: '取消', exact: true}).last().click();
        assert.equal(await page.getByPlaceholder('输入作品名称').inputValue(), '尚未保存的作品');
      } else {
        await page.keyboard.press('Escape');
      }
      await box.waitFor({state: 'hidden'});
      assert.equal(await page.evaluate(() => localStorage.getItem('LOGIN_TOKEN')), 'a'.repeat(64), '取消不能退出账号');
      assert.deepEqual(errors, []);
      checks.push({...scenario, geometry});
    } catch (error) {
      await page.screenshot({path: `${output}/failure-${index}.png`});
      throw error;
    } finally {await context.close();}
  }
  passed = true;
} finally {
  await writeFile(`${output}/verification.json`, JSON.stringify({passed, checks}, null, 2));
  await browser.close();
}
console.log(`${checks.length} 个确认弹窗场景通过（独立首次加载、亮暗色、缩小窗口、长文案、取消与 Esc）`);
