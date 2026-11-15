import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {workspace, capacityFixture} from './fidelity/fixtures';

const base = 'http://127.0.0.1:1432';
const output = 'reports/design-review-20261114/interaction';
await mkdir(output, {recursive: true});
const bootstrap = await readFile('scripts/fidelity/browser-fixture.js', 'utf8');
const browser = await chromium.launch({channel: 'chrome', headless: true});
const checks: any[] = [];
const contrast = (first: string, second: string) => {
  const luminance = (color: string) => color.match(/[\d.]+/g)!.slice(0, 3)
    .map(value => Number(value) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  const a = luminance(first), b = luminance(second);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
};
try {
  for (const width of [1100, 1442]) for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    await context.addInitScript({content: `window.__FIDELITY_SEED__=${JSON.stringify(workspace(true))};
      window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}
      localStorage.setItem('onefolio.theme',${JSON.stringify(theme)});`});
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      return ['http:', 'https:'].includes(url.protocol) && url.origin !== base ? route.abort() : route.continue();
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const go = async (route: string) => {
      await page.goto(base + '/#' + route);
      await page.waitForFunction(() => window.__YINGJI_READY__ && !(window as any).__FIDELITY_PENDING__);
    };
    await go('/home/home-manage');
    const tabs = page.getByRole('tablist', {name: '主页配置'});
    const first = tabs.getByRole('tab', {name: '主页模版', exact: true});
    await first.focus();
    await first.press('ArrowRight');
    await page.waitForFunction(() => document.querySelector('[role="tab"][aria-selected="true"]')?.textContent === '首页内容');
    assert.equal(await tabs.getByRole('tab', {name: '首页内容', exact: true}).evaluate(element => element === document.activeElement), true);
    const selected = tabs.getByRole('tab', {name: '首页内容', exact: true});
    assert.equal(await selected.getAttribute('aria-controls'), await page.getByRole('tabpanel').getAttribute('id'));
    assert.equal(await page.getByRole('tabpanel').getAttribute('aria-labelledby'), await selected.getAttribute('id'));
    await page.keyboard.press('End');
    const description = page.getByPlaceholder('填写品牌介绍，如从业多少年，主营项目，优势等');
    await description.waitFor();
    const placeholder = await description.evaluate(element => ({foreground: getComputedStyle(element, '::placeholder').color,
      background: getComputedStyle(element).backgroundColor}));
    assert(contrast(placeholder.foreground, placeholder.background) >= 4.5, '占位文字对比度不足');
    await page.keyboard.press('ArrowRight');
    assert.equal(await first.getAttribute('aria-selected'), 'true');
    await page.keyboard.press('Home');
    assert.equal(await tabs.locator('[tabindex="0"]').count(), 1);
    const tabBox = await tabs.boundingBox(), panelBox = await page.locator('.homepage-content-panel').boundingBox();
    assert(tabBox && panelBox && Math.abs(tabBox.width - panelBox.width) <= 1, '页签必须与内容面板等宽');
    assert.equal(await page.locator('.app-navigation img').count(), 0, '导航统一使用运行时的矢量图标');

    await go('/home/customer-manage/detail/1');
    await page.locator('[data-page="customer-detail"]').waitFor();
    assert.equal(await page.getByRole('button', {name: '客户管理', exact: true}).getAttribute('aria-current'), 'page');
    await go('/home/customer-manage');
    const create = page.getByRole('button', {name: '新建客户', exact: true});
    await create.waitFor();
    const listBox = await page.locator('.business-list-panel').boundingBox();
    const nextBox = await page.locator('.business-list-panel .btn-next').boundingBox();
    assert(listBox && nextBox && nextBox.x + nextBox.width <= listBox.x + listBox.width - 16, '分页不能被面板右侧裁切');
    const normal = await create.evaluate(element => ({foreground: getComputedStyle(element).color, background: getComputedStyle(element).backgroundColor}));
    assert(contrast(normal.foreground, normal.background) >= 4.5, '主按钮正常态文字对比度不足');
    await create.hover();
    await page.waitForTimeout(200);
    const hover = await create.evaluate(element => ({foreground: getComputedStyle(element).color, background: getComputedStyle(element).backgroundColor}));
    assert(contrast(hover.foreground, hover.background) >= 4.5, '主按钮悬停态文字对比度不足');
    assert.equal(await create.evaluate(element => Math.round(element.getBoundingClientRect().height)), 32);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    assert.deepEqual(errors, []);
    await page.screenshot({path: `${output}/customers-${theme}-${width}.png`});
    checks.push({width, theme, tabsKeyboard: true, tabsWidth: tabBox!.width,
      nestedNavigation: true, normalContrast: contrast(normal.foreground, normal.background), hoverContrast: contrast(hover.foreground, hover.background),
      placeholderContrast: contrast(placeholder.foreground, placeholder.background), errors});
    await context.close();
  }
  await writeFile(output + '/verification.json', JSON.stringify({passed: true, scope: '本地合成业务数据，外部请求被阻断', checks}, null, 2));
  console.log('4 组页签键盘、等宽面板、导航定位、按钮对比度和标准密度回归通过');
} finally {
  await browser.close();
}
