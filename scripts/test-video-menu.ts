import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { workspace } from './fidelity/fixtures';
import { mkdir, writeFile } from 'node:fs/promises';
const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const browser = await (engine === 'webkit'
  ? webkit.launch({ headless: true })
  : chromium.launch({ channel: 'chrome', headless: true }));
const output = `reports/video-menu-20261111/${engine}`;
await mkdir(output, { recursive: true });
const results = [];
try {
  for (const theme of ['light', 'dark'])
    for (const height of [720, 900]) {
      const context = await browser.newContext({ viewport: { width: 1442, height } });
      await context.addInitScript(
        ({ state, theme }) => {
          window.__name = (fn) => fn;
          localStorage.setItem('onefolio.mode', 'local');
          localStorage.setItem('onefolio.theme', theme);
          localStorage.setItem('yingji.workspace.v1', JSON.stringify(state));
        },
        { state: workspace(true), theme },
      );
      const page = await context.newPage();
      page.setDefaultTimeout(10000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('http://127.0.0.1:1432/#/newWorks?type=edit&id=1');
      await page.getByPlaceholder('输入作品名称').waitFor();
      await page.evaluate(() => {
        window.videoPickerCalls = 0;
        const original = window.ipcRenderer.invoke.bind(window.ipcRenderer);
        window.ipcRenderer.invoke = (channel, ...args) => {
          if (channel === 'open-video-dialog') {
            window.videoPickerCalls++;
            return Promise.resolve(null);
          }
          return original(channel, ...args);
        };
      });
      const trigger = page.getByRole('button', { name: '上传视频', exact: true });
      await trigger.click();
      const menu = page.locator('.video-upload-menu:visible');
      await menu.waitFor();
      await page.waitForFunction(
        (el) => !/-enter-active|-leave-active/.test(el.className),
        await menu.elementHandle(),
      );
      const bounds = await menu.boundingBox();
      assert(bounds);
      assert.equal(bounds.width, 192);
      assert(bounds.height <= 100);
      assert(bounds.y >= 0 && bounds.y + bounds.height <= height);
      assert.equal(await menu.getByRole('menuitem').count(), 2);
      assert.equal(await menu.locator('.el-icon svg').count(), 2);
      assert.equal(await menu.locator('img,.el-popper__arrow').count(), 0);
      await page.screenshot({ path: `${output}/${theme}-${height}.png` });
      await menu.getByRole('menuitem', { name: '视频号视频', exact: true }).click();
      await page.getByPlaceholder('输入视频号-视频ID，例如“export/***”').waitFor();
      await page
        .locator('.element-system-dialog:visible')
        .getByRole('button', { name: '关闭弹窗', exact: true })
        .click();
      await trigger.click();
      await menu.getByRole('menuitem', { name: '本地视频', exact: true }).click();
      await page.waitForFunction(() => window.videoPickerCalls === 1);
      await menu.waitFor({ state: 'hidden' });
      await trigger.click();
      await menu.waitFor();
      await page.waitForFunction(
        (el) => !/-enter-active|-leave-active/.test(el.className),
        await menu.elementHandle(),
      );
      await page.keyboard.press('Escape');
      await menu.waitFor({ state: 'hidden' });
      await trigger.focus();
      await page.keyboard.press('ArrowDown');
      await menu.waitFor();
      await page.waitForFunction(
        (el) => !/-enter-active|-leave-active/.test(el.className),
        await menu.elementHandle(),
      );
      await page.keyboard.press('Escape');
      await menu.waitFor({ state: 'hidden' });
      assert.deepEqual(errors, []);
      results.push({
        theme,
        height,
        bounds,
        videoChannel: true,
        localPicker: true,
        keyboard: true,
        errors,
      });
      await context.close();
    }
} finally {
  await browser.close();
  await writeFile(
    `${output}/verification.json`,
    JSON.stringify({ passed: results.length === 4, engine, results }, null, 2),
  );
}
console.log(JSON.stringify({ passed: true, engine, cases: results.length }));
