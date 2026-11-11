import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {chromium, webkit, type Locator, type Page} from 'playwright';
import {workspace} from './fidelity/fixtures';

const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const browser = await (engine === 'webkit'
  ? webkit.launch({headless: true})
  : chromium.launch({channel: 'chrome', headless: true}));
const output = new URL(`../reports/preview-scroll-20261111/${engine}/`, import.meta.url);
await mkdir(output, {recursive: true});
const results: unknown[] = [];
const layouts = ['单列横图', '双列横图', '双列竖图', '双列适应', '单列适应'];

async function scrollWithWheel(page: Page, wrap: Locator) {
  const before = await wrap.evaluate(element => ({
    top: element.scrollTop,
    height: element.clientHeight,
    content: element.scrollHeight,
  }));
  assert(before.height > 0);
  if (before.content > before.height + 1) {
    const bounds = await wrap.boundingBox();
    assert(bounds);
    await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    await page.mouse.wheel(0, 1200);
    await page.waitForFunction(element => element.scrollTop > 0, await wrap.elementHandle());
    const top = await wrap.evaluate(element => element.scrollTop);
    await page.mouse.wheel(0, -1200);
    await page.waitForFunction(element => element.scrollTop < 1, await wrap.elementHandle());
    return {...before, afterWheel: top};
  }
  return {...before, fits: true};
}

try {
  for (const theme of ['light', 'dark']) {
    for (let layout = 0; layout < layouts.length; layout++) {
      const state = workspace(true);
      state.tables.userConfig = [{id: 1, configKey: 'opus_layout', configValue: String(layout)}];
      const picture = state.tables.opus[0].opusDetailsInfos[0];
      state.tables.opus[0].opusDetailsInfos = Array.from({length: 12}, (_, index) => ({
        ...picture,
        id: index + 1,
        url: `${picture.url}?sample=${index}`,
        orderNumber: index + 1,
        isCover: index === 0 ? 1 : 0,
      }));
      const context = await browser.newContext({viewport: {width: theme === 'light' ? 1442 : 1280, height: 1000}});
      await context.addInitScript(({state, theme}) => {
        localStorage.setItem('onefolio.mode', 'local');
        localStorage.setItem('onefolio.theme', theme);
        localStorage.setItem('yingji.workspace.v1', JSON.stringify(state));
      }, {state, theme});
      const page = await context.newPage();
      page.setDefaultTimeout(10000);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      try {
        await page.goto((process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432') + '/#/newWorks?type=edit&id=1');
        await page.locator('.work-preview-tabs').getByText('列表', {exact: true}).click();
        await page.getByText(layouts[layout], {exact: true}).first().waitFor();
        const preview = page.locator('.program-preview').filter({visible: true});
        const wrap = preview.locator('.preview-list-scroll .el-scrollbar__wrap');
        await wrap.waitFor();
        const list = await scrollWithWheel(page, wrap);
        if (layout === 0) assert('afterWheel' in list, '单列横图长内容必须实际滚动');
        if (theme === 'light' && layout === 0) {
          const thumb = preview.locator('.preview-list-scroll .el-scrollbar__bar.is-vertical .el-scrollbar__thumb');
          await wrap.hover();
          const bounds = await thumb.boundingBox();
          assert(bounds);
          await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
          await page.mouse.down();
          await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2 + 60, {steps: 8});
          await page.mouse.up();
          assert(await wrap.evaluate(element => element.scrollTop > 0), '拖动滚动条必须滚动内容');
          await wrap.hover();
          await page.mouse.wheel(0, -1200);
          await page.waitForFunction(element => element.scrollTop < 1, await wrap.elementHandle());
        }
        assert.equal(await page.evaluate(() => document.scrollingElement?.scrollTop), 0);
        await preview.screenshot({path: new URL(`${theme}-${layout}-list.png`, output).pathname});

        await page.locator('.work-preview-tabs').getByText('详情', {exact: true}).click();
        const detailPreview = page.locator('.program-preview').filter({visible: true});
        assert.equal(await detailPreview.locator('.preview-list-scroll').count(), 0, '详情复用已有滚动组件');
        const detailWrap = detailPreview.locator('.el-scrollbar__wrap');
        const detail = await scrollWithWheel(page, detailWrap);
        assert('afterWheel' in detail, '详情图片必须实际滚动');
        const images = detailPreview.locator('.detail-draggable > .image-hover');
        assert(await images.count() > 1);
        if (theme === 'light' && layout === 0) {
          const nextImage = await images.nth(1).locator('img').first().getAttribute('src');
          await images.nth(1).scrollIntoViewIfNeeded();
          const source = await images.first().boundingBox();
          const target = await images.nth(1).boundingBox();
          assert(source && target);
          await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
          await page.mouse.down();
          await page.mouse.move(source.x + source.width / 2 + 12, source.y + source.height / 2 + 12, {steps: 4});
          await page.mouse.move(target.x + target.width / 2, target.y + target.height * .8, {steps: 12});
          await page.mouse.up();
          await page.waitForFunction(expected => document.querySelector('.detail-draggable > .image-hover img')?.getAttribute('src') === expected, nextImage);
        }
        await page.locator('.work-preview-tabs').getByText('列表', {exact: true}).click();
        await scrollWithWheel(page, wrap);
        assert.deepEqual(errors, []);
        results.push({theme, layout: layouts[layout], list, detail, errors});
      } catch (error) {
        await writeFile(new URL(`${theme}-${layout}-failure.json`, output), JSON.stringify(await page.evaluate(() => ({
          bodyPointerEvents: getComputedStyle(document.body).pointerEvents,
          previews: [...document.querySelectorAll('.program-preview, .preview-list-scroll, .preview-list-scroll .el-scrollbar__wrap')].filter(element => element.getBoundingClientRect().height > 0).map(element => {
            const bounds = element.getBoundingClientRect();
            const hit = document.elementFromPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
            return {class: element.className, height: element.clientHeight, content: element.scrollHeight, bounds: bounds.toJSON(), hit: hit?.tagName + '.' + hit?.className};
          }),
        })), null, 2));
        await page.screenshot({path: new URL(`${theme}-${layout}-failure.png`, output).pathname});
        throw error;
      } finally {
        await context.close();
      }
    }
  }
  await writeFile(new URL('verification.json', output), JSON.stringify({passed: true, engine, results}, null, 2));
  console.log(JSON.stringify({passed: true, engine, cases: results.length}));
} finally {
  await browser.close();
}
