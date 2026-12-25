import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {workspace, capacityFixture} from './fidelity/fixtures';

// Isolated synthetic records. Requests cannot reach production services.
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const output = 'reports/page-layout';
await mkdir(output, {recursive: true});
const bootstrap = (await readFile('scripts/fidelity/browser-fixture.js', 'utf8'))
  .replace("localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));",
    "if (!localStorage.getItem('yingji.workspace.v1')) localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));");
const browser = await chromium.launch({channel: 'chrome', headless: true});
const checks: string[] = [];
const errors: string[] = [];
try {
  for (const width of [1100, 1280, 1442]) {
    const seed = workspace(true);
    const photo = seed.tables.opus[0].opusDetailsInfos[0];
    seed.tables.opus[0].opusDetailsInfos = Array.from({length: 12}, (_, index) => ({...photo, id: index + 1, isCover: index === 0 ? 1 : 0, orderNumber: index + 1}));
    const context = await browser.newContext({viewport: {width, height: 900}});
    await context.addInitScript({content: `window.__FIDELITY_SEED__=${JSON.stringify(seed)};
      window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};
      window.__FIDELITY_ORIGINAL__=false;${bootstrap}
      localStorage.setItem('onefolio.theme','light');`});
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      return ['http:', 'https:'].includes(url.protocol) && !['localhost', '127.0.0.1'].includes(url.hostname)
        ? route.abort() : route.continue();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.on('pageerror', error => errors.push(error.message));
    const go = async (route: string) => {
      await page.goto(base + '/#' + route);
      await page.waitForFunction(() => window.__YINGJI_READY__ && !(window as any).__FIDELITY_PENDING__);
      await page.waitForTimeout(1600);
    };
    const dialogFits = async () => {
      const box = await page.locator('.el-dialog:visible, .el-message-box:visible').last().boundingBox();
      assert(box && box.x >= 12 && box.x + box.width <= width - 12 && box.y >= 0 && box.y + box.height <= 900, '弹窗必须完整容纳在窗口内');
    };
    for (const [route, marker] of [
      ['/home/home-manage', '主页模版'], ['/home/work-manage', '新建作品'],
      ['/home/package-manage', '新建套餐'], ['/home/schedule', '档期设置'],
      ['/home/select', '新建项目'], ['/home/customer-manage', '新建客户'], ['/home/strong', '扩容空间'],
    ]) {
      await go(route);
      await page.getByText(marker, {exact: true}).first().waitFor();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ' 不能撑出窗口');
    }
    checks.push(`${width}px：主页、作品、套餐、档期、选片、客户和存储页面可用且无页面横向溢出`);

    await go('/home/home-manage');
    const filing = await page.locator('.site-filing').boundingBox();
    const progress = await page.locator('.sidebar-storage .el-progress').boundingBox();
    const main = await page.locator('.app-business-main').boundingBox();
    assert(filing && progress && main);
    assert(filing.y - (progress.y + progress.height) >= 20, '存储进度条与备案栏之间至少保留 20px');
    assert(main.y + main.height <= filing.y, '备案栏不能遮挡主内容区');
    await page.locator('.homepage-profile img').first().click();
    await dialogFits();
    const name = page.getByPlaceholder('请输入主页名称');
    assert.equal(await name.evaluate(el => !!el.closest('.el-input')), true);
    await name.fill('尚未保存的名称');
    await page.getByRole('button', {name: '取消', exact: true}).last().click();
    assert.equal(await page.locator('.homepage-profile').getByText('尚未保存的名称', {exact: true}).count(), 0);
    await page.locator('.homepage-social-icon').first().click();
    await dialogFits();
    assert.equal(await page.getByPlaceholder('输入视频号ID').evaluate(el => !!el.closest('.el-input')), true);
    await page.keyboard.press('Escape');
    await page.locator('.el-dialog:visible').waitFor({state: 'hidden'});
    checks.push(`${width}px：品牌与社交弹窗使用标准输入框，取消不保存，Esc 可关闭`);

    await page.getByText('首页内容', {exact: true}).click();
    for (const [theme, border] of [['dark', 'rgb(54, 54, 55)'], ['light', 'rgb(235, 238, 245)']]) {
      await page.evaluate(theme => {
        localStorage.setItem('onefolio.theme', theme);
        window.dispatchEvent(new StorageEvent('storage', {key: 'onefolio.theme', newValue: theme}));
      }, theme);
      const color = await page.locator('.homepage-content-panel').evaluate(el => getComputedStyle(el).borderLeftColor);
      assert.equal(color, border, '懒加载组件的默认变量不能覆盖当前主题');
    }
    checks.push(`${width}px：亮暗主题边界色随主题切换，不受懒加载组件覆盖`);

    await go('/newWorks');
    for (const label of ['选择照片', '选择文件夹', '保存', '一键排序']) {
      const box = await page.getByRole('button', {name: label, exact: true}).boundingBox();
      assert.equal(Math.round(box!.height), 32, label + ' 应保持 32px 标准密度');
    }
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', {name: '选择照片', exact: true}).click();
    await (await chooser).setFiles('public/renderer/assets/preview-default-Bmxrqt2r.png');
    await page.getByText('立即上传', {exact: true}).waitFor();
    await dialogFits();
    await page.keyboard.press('Escape');
    await page.locator('.work-upload-preview-dialog:visible').waitFor({state: 'hidden'});
    await page.getByPlaceholder('输入作品名称').fill('未保存作品');
    await page.getByRole('button', {name: '返回', exact: true}).click();
    await page.getByText('您尚未保存，是否确认退出？', {exact: true}).waitFor();
    await dialogFits();
    await page.getByRole('button', {name: '取消', exact: true}).last().click();
    assert.equal(await page.getByPlaceholder('输入作品名称').inputValue(), '未保存作品');
    checks.push(`${width}px：上传入口密度、文件选择、图片弹窗关闭及未保存保护`);

    await go('/home/work-manage');
    await page.locator('.more-btn').first().click();
    await page.getByText('编辑', {exact: true}).filter({visible: true}).first().click();
    await page.locator('.work-editor-preview:visible').waitFor();
    for (const mode of ['详情', '列表']) {
      await page.getByRole('button', {name: mode, exact: true}).click();
      await page.waitForTimeout(250);
      const scrolls = await page.locator('.work-editor-preview .el-scrollbar__wrap').evaluateAll(nodes => nodes.some(node => {
        if (node.scrollHeight <= node.clientHeight || !node.clientHeight) return false;
        node.scrollTop = 100;
        return node.scrollTop > 0;
      }));
      if (!scrolls) {
        await page.screenshot({path: `${output}/preview-failure-${width}.png`});
      }
      assert(scrolls, mode + '预览必须可以滚动查看多张图片');
    }
    checks.push(`${width}px：作品详情和列表预览均可独立滚动`);

    await go('/home/schedule/set');
    assert.equal(await page.getByRole('button', {name: '返回', exact: true}).count(), 1);
    const weekday = page.getByRole('button', {name: '周一', exact: true});
    const previous = await weekday.getAttribute('aria-pressed');
    await weekday.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(250);
    assert.notEqual(await weekday.getAttribute('aria-pressed'), previous);
    await page.reload();
    await weekday.waitFor();
    await page.waitForFunction(() => !(window as any).__FIDELITY_PENDING__);
    assert.notEqual(await weekday.getAttribute('aria-pressed'), previous, '星期选择应持久保存');
    await page.getByRole('button', {name: '返回', exact: true}).click();
    await page.waitForURL('**/#/home/schedule');
    checks.push(`${width}px：单一返回入口、星期按钮键盘切换与持久化`);
    await page.screenshot({path: `${output}/calendar-${width}.png`});

    await go('/selectInfo?menuName=' + encodeURIComponent('全部底片') + '&id=1');
    const info = page.getByRole('button', {name: '项目信息', exact: true});
    const settings = page.getByRole('button', {name: '项目设置', exact: true});
    for (const tab of [info, settings]) {
      const box = await tab.boundingBox();
      assert.equal(Math.round(box!.height), 24, '选片侧栏沿用原版 24px 文本页签');
    }
    await settings.click();
    assert.equal(await settings.getAttribute('aria-pressed'), 'true');
    await info.click();
    await page.getByText('项目备注', {exact: true}).waitFor();
    await page.getByRole('button', {name: '返回', exact: true}).click();
    await page.waitForURL('**/#/home/select');
    checks.push(`${width}px：选片配置按钮组不折行，可切换设置并返回列表`);
    await context.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await writeFile(`${output}/verification.json`, JSON.stringify({passed: checks.length === 21 && !errors.length, checks, errors}, null, 2));
  await browser.close();
}
console.log(JSON.stringify({checks, errors}, null, 2));
