import {chromium, webkit} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {workspace} from './fidelity/fixtures';
import {templateCatalog} from '../../onefolio/backend/src/templates';

const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const directory = new URL('../reports/brand-theme-20261110/' + (engine === 'webkit' ? 'webkit/' : ''), import.meta.url);
await mkdir(directory, {recursive: true});
const browser = await (engine === 'webkit' ? webkit.launch({headless: true}) : chromium.launch({channel: 'chrome', headless: true}));
const context = await browser.newContext({viewport: {width: 1442, height: 900}});
await context.addInitScript(state => {
  localStorage.setItem('onefolio.mode', 'local');
  if (!localStorage.getItem('yingji.workspace.v1')) localStorage.setItem('yingji.workspace.v1', JSON.stringify(state));
}, workspace(true));
await context.addInitScript({content: `
  const catalog = ${JSON.stringify(templateCatalog)};
  let request;
  Object.defineProperty(window, '__YINGJI_LOCAL_REQUEST__', {
    configurable: true,
    get() { return request; },
    set(handler) {
      request = async (url, options) => {
        if (url.endsWith('/template/pageList')) return {code: 200, data: {items: catalog.map(item => ({...item, url: item.imageUrl, picUrl: item.imageUrl})), total: catalog.length}};
        return handler(url, options);
      };
    },
  });
`});
const page = await context.newPage();
const errors: string[] = [];
page.on('pageerror', error => errors.push(error.message));
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const checks: string[] = [];
const darkSurfaces: unknown[] = [];
async function settled() {
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.el-loading-mask, .el-skeleton')].every(element => {
    const bounds = element.getBoundingClientRect();
    return !bounds.width || !bounds.height || getComputedStyle(element).opacity === '0';
  }));
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}
try {
  await page.goto(base + '/#/home/home-manage');
  await page.getByText('主页模版', {exact: true}).waitFor();
  const brand = page.locator('.app-brand');
  assert.equal(await brand.locator('.app-brand-name').innerText(), '片刻留光');
  const icon = await brand.locator('.app-brand-icon').boundingBox();
  const name = await brand.locator('.app-brand-name').boundingBox();
  assert(icon && name && icon.x < name.x && Math.abs(icon.y + icon.height / 2 - name.y - name.height / 2) < 3);
  checks.push('侧栏左图标右品牌名');
  await settled();
  await page.locator('img[src*="template333"]').waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLImageElement>('img[src*="template333"]')].every(image => image.naturalWidth > 0));
  await page.screenshot({path: new URL('home-dark.png', directory).pathname});
  await page.getByRole('button', {name: '亮色', exact: true}).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await settled();
  await page.screenshot({path: new URL('home-light.png', directory).pathname});
  await page.reload();
  await page.getByText('主页模版', {exact: true}).waitFor();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.getByRole('button', {name: '亮色', exact: true}).getAttribute('aria-pressed').then(value => assert.equal(value, 'true'));
  const second = await context.newPage();
  await second.goto(base + '/#/home/work-manage');
  await second.getByRole('button', {name: '暗色', exact: true}).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await second.close();
  await page.getByRole('button', {name: '亮色', exact: true}).click();
  const navColor = await page.getByText('作品管理', {exact: true}).evaluate(element => getComputedStyle(element).color);
  assert.equal(navColor, 'rgb(36, 41, 54)', '亮色导航文字必须可见');
  checks.push('亮暗手动切换、刷新记忆与跨标签同步');
  for (const [route, marker, label] of [
    ['/home/home-manage', '主页模版', 'home'],
    ['/home/work-manage', '新建作品', 'works'],
    ['/home/package-manage', '新建套餐', 'packages'],
    ['/home/select', '新建项目', 'selection'],
    ['/home/customer-manage', '新建客户', 'customers'],
    ['/home/schedule/order', '刷新', 'orders'],
  ]) {
    await page.evaluate(route => {location.hash = '#' + route;}, route);
    await page.getByText(marker, {exact: true}).first().waitFor();
    await page.getByRole('button', {name: '亮色', exact: true}).click();
    await settled();
    await page.screenshot({path: new URL(label + '-light.png', directory).pathname});
    const surfaces = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#app *')].flatMap(element => {
      const bounds = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const color = style.backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
      return bounds.width > 100 && bounds.height > 35 && color && color.slice(1).every(value => Number(value) < 80) ? [{className: element.className, background: style.backgroundColor, text: element.innerText.slice(0,80)}] : [];
    }));
    darkSurfaces.push({route, surfaces});
  }
  await page.evaluate(() => {location.hash = '#/home/customer-manage';});
  await page.getByText('新建客户', {exact: true}).click();
  await page.getByPlaceholder('输入客户姓名').waitFor();
  await settled();
  await page.screenshot({path: new URL('customer-dialog-light.png', directory).pathname});
  assert.equal(await page.getByRole('button', {name: '保存', exact: true}).locator('span').last().evaluate(element => getComputedStyle(element).color), 'rgb(255, 255, 255)');
  await page.getByRole('button', {name: '取消', exact: true}).last().click();
  checks.push('主页、作品、套餐、选片、客户、预约及新增客户弹窗亮色覆盖');
  await page.goto(base + '/#/login');
  await page.getByRole('heading', {name: /片刻留光\s*管理后台/}).waitFor();
  await page.waitForFunction(() => {
    const image = document.querySelector<HTMLImageElement>('.wechat-code img');
    return image && !image.hidden && image.naturalWidth > 0;
  });
  for (const theme of ['light', 'dark']) {
    await page.getByRole('button', {name: theme === 'light' ? '亮色' : '暗色', exact: true}).click();
    for (const viewport of [{width: 1442, height: 900}, {width: 1280, height: 800}, {width: 480, height: 630}, {width: 390, height: 844}, {width: 320, height: 640}]) {
      await page.setViewportSize(viewport);
      await page.evaluate(() => scrollTo(0, 0));
      await settled();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({path: new URL(`login-${theme}-${viewport.width}.png`, directory).pathname});
    }
  }
  assert.equal(await page.locator('input').count(), 0);
  checks.push('登录明确品牌与后台身份、两种主题及五种尺寸');
  assert.deepEqual(errors, []);
} catch (error) {
  await page.screenshot({path: new URL('failure.png', directory).pathname});
  throw error;
} finally {
  await writeFile(new URL('verification.json', directory), JSON.stringify({passed: checks.length === 4 && !errors.length, checks, errors, darkSurfaces}, null, 2));
  await browser.close();
}
console.log(JSON.stringify({checks, errors, darkSurfaces}, null, 2));
