import {chromium, webkit} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {workspace} from './fidelity/fixtures';

const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const output = new URL('../reports/light-theme-fixes-20261110/' + engine + '/', import.meta.url);
await mkdir(output, {recursive: true});
const browser = await (engine === 'webkit' ? webkit.launch({headless: true}) : chromium.launch({channel: 'chrome', headless: true}));
const context = await browser.newContext({viewport: {width: 1442, height: 900}, timezoneId: 'Asia/Shanghai'});
await context.addInitScript(state => {
  localStorage.setItem('onefolio.mode', 'local');
  localStorage.setItem('onefolio.theme', 'light');
  localStorage.setItem('yingji.workspace.v1', JSON.stringify(state));
}, workspace(true));
const page = await context.newPage();
page.setDefaultTimeout(12000);
const errors: string[] = [];
page.on('pageerror', error => errors.push(error.message));
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const checks: unknown[] = [];
let passed = false;
function channels(color: string) {
  const values = color.match(/[\d.]+/g)!.map(Number);
  const alpha = values[3] ?? 1;
  return values.slice(0, 3).map(value => value * alpha + 255 * (1 - alpha));
}
function luminance(color: string) {
  const linear = channels(color).map(value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
}
function contrast(foreground: string, background: string) {
  const a = luminance(foreground), b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}
async function settled() {
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.el-loading-mask, .el-skeleton')].every(element => !element.getBoundingClientRect().width || getComputedStyle(element).opacity === '0'));
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.el-popper')].every(element => !/-enter-active|-leave-active/.test(element.className)));
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}
async function appearance(locator: any) {
  return locator.evaluate((element: HTMLElement) => {
    const style = getComputedStyle(element);
    return {background: style.backgroundColor, color: style.color, shadow: style.boxShadow, border: style.borderColor};
  });
}
async function screenshot(name: string) {
  await settled();
  await page.screenshot({path: new URL(name + '.png', output).pathname});
}
try {
  await page.goto(base + '/#/home/work-manage');
  await page.getByText('验收婚礼作品', {exact: true}).waitFor();
  await settled();
  const title = await appearance(page.locator('.work-title').first());
  const badge = await appearance(page.locator('.work-image-count').first());
  assert(contrast(title.color, 'rgb(255, 255, 255)') >= 4.5);
  assert(contrast(badge.color, badge.background) >= 4.5);
  for (const label of ['刷新', '作品设置', '分享', '新建作品']) {
    const button = page.getByRole('button', {name: label, exact: true}).last();
    const normal = await appearance(button);
    assert(contrast(normal.color, normal.background) >= 4.5, label + '默认对比度');
    await button.hover();
    const hover = await appearance(button);
    assert(contrast(hover.color, hover.background) >= 4.5, label + '悬停对比度');
  }
  const refresh = page.getByRole('button', {name: '刷新', exact: true});
  await refresh.evaluate((element: HTMLButtonElement) => {element.disabled = true;});
  const disabled = await appearance(refresh);
  assert(contrast(disabled.color, disabled.background) >= 3);
  await refresh.evaluate((element: HTMLButtonElement) => {element.disabled = false;});
  await page.mouse.move(700, 600);
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.el-dropdown__popper')].every(element => !element.getBoundingClientRect().width || getComputedStyle(element).opacity === '0'));
  await screenshot('01-works');
  checks.push({item: '作品标题、图片计数和操作按钮默认/悬停/禁用状态', title, badge});

  await page.evaluate(() => {location.hash = '#/home/home-manage';});
  await page.getByText('导航菜单', {exact: true}).click();
  await page.getByText('已启用菜单', {exact: true}).waitFor();
  const inputs = page.locator('.el-input__inner:visible');
  await inputs.nth(3).waitFor();
  assert(await inputs.count() >= 4);
  for (const input of await inputs.all()) {
    const style = await appearance(input);
    assert.equal(style.shadow, 'none', '输入文字区应只有外层的一道边界');
  }
  await inputs.first().focus();
  await screenshot('02-navigation');
  checks.push({item: '菜单输入框单边界与聚焦状态'});

  await page.getByText('品牌介绍', {exact: true}).first().click();
  await page.getByPlaceholder('请输入标题').waitFor();
  const tile = page.locator('.el-image-bg:has(img[src*="/Upload-Picture"])').first();
  await tile.waitFor();
  const placeholder = await appearance(tile);
  assert(luminance(placeholder.background) > .85);
  assert.equal(await tile.locator('img').evaluate((image: HTMLImageElement) => getComputedStyle(image).visibility), 'hidden');
  const chooser = page.waitForEvent('filechooser');
  await tile.click();
  await (await chooser).setFiles([]);
  await screenshot('03-brand');
  checks.push({item: '品牌图片占位和选择文件入口', placeholder});

  await page.evaluate(() => {location.hash = '#/home/schedule';});
  await page.getByText('档期设置', {exact: true}).waitFor();
  await settled();
  const cells = page.locator('.el-calendar-table .el-calendar-day');
  assert(await cells.count() >= 28);
  const calendar = await appearance(cells.first());
  assert(luminance(calendar.background) > .85);
  const border = await page.locator('.el-calendar-table td').first().evaluate((element: HTMLElement) => getComputedStyle(element).borderTopWidth);
  assert.equal(border, '1px');
  // The isolated local account has no closed dates. Exercise the same class
  // the calendar uses for unavailable dates to cover the reported black cells.
  await cells.first().evaluate((element: HTMLElement) => element.classList.add('black-disabled'));
  assert(luminance((await appearance(cells.first())).background) > .85);
  await screenshot('04-calendar');
  checks.push({item: '日历可用/关闭日期与细网格线', calendar, border});

  await page.locator('.el-dropdown.drop').hover();
  await page.locator('.account-menu:visible').waitFor();
  const menu = await appearance(page.locator('.account-menu:visible'));
  assert(luminance(menu.background) > .9);
  await settled();
  const menuBox = await page.locator('.account-menu:visible').boundingBox();
  const accountBox = await page.locator('.account-card').boundingBox();
  assert(menuBox && accountBox);
  assert.equal(menuBox.width, 160);
  assert(menuBox.y >= accountBox.y + accountBox.height + 6);
  assert.equal(await page.locator('.account-menu:visible img').count(), 0);
  assert.equal(await page.locator('.account-menu:visible .account-menu-icon svg').count(), 2);
  await page.getByRole('menuitem', {name: '切换账号'}).hover();
  await screenshot('05-account-menu');
  checks.push({item: '账号菜单图标、悬停和浮层阴影', menu});

  await page.mouse.move(650, 400);
  await page.locator('.app-brand-icon').hover();
  await page.locator('.app-version-tooltip:visible').waitFor();
  const tooltip = await appearance(page.locator('.app-version-tooltip:visible'));
  assert(contrast(tooltip.color, tooltip.background) >= 4.5);
  assert(luminance(tooltip.background) > .9);
  const brandBounds = await page.locator('.app-brand-icon').boundingBox();
  const tooltipBounds = await page.locator('.app-version-tooltip:visible').boundingBox();
  assert(tooltipBounds!.y >= brandBounds!.y + brandBounds!.height, '版本提示应出现在品牌下方');
  await screenshot('06-version');
  checks.push({item: '品牌版本提示和箭头颜色', tooltip});

  await page.locator('.el-dropdown.drop').hover();
  await page.getByRole('menuitem', {name: '退出登录'}).click();
  await page.getByText('是否确认退出？', {exact: true}).waitFor();
  const message = await appearance(page.getByText('是否确认退出？', {exact: true}));
  const confirmBody = await appearance(page.locator('.element-system-confirm'));
  const primary = await appearance(page.getByRole('button', {name: '确定', exact: true}));
  assert(luminance(confirmBody.background) > .9);
  assert(contrast(message.color, confirmBody.background) >= 4.5);
  assert(contrast(primary.color, primary.background) >= 4.5);
  await screenshot('07-logout');
  await page.getByRole('button', {name: '取消', exact: true}).click();
  assert.deepEqual(errors, []);
  checks.push({item: '退出弹窗、主按钮文字和取消操作', confirmBody, primary});
  passed = true;
} catch (error) {
  await page.screenshot({path: new URL('failure.png', output).pathname});
  throw error;
} finally {
  await writeFile(new URL('verification.json', output), JSON.stringify({passed, engine, checks, errors}, null, 2));
  await browser.close();
}
console.log(JSON.stringify({passed, engine, checks}, null, 2));
