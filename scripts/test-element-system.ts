import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright';
import { workspace } from './fidelity/fixtures';

const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const browser = await (engine === 'webkit'
  ? webkit.launch({ headless: true })
  : chromium.launch({ channel: 'chrome', headless: true }));
const output = new URL(`../reports/element-system-20261111/${engine}/`, import.meta.url);
await mkdir(output, { recursive: true });
const checks: unknown[] = [];
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
try {
  for (const theme of ['light', 'dark']) {
    for (const width of [1280, 1442]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.addInitScript(
        ({ state, theme }) => {
          localStorage.setItem('onefolio.mode', 'local');
          localStorage.setItem('onefolio.theme', theme);
          localStorage.setItem('yingji.workspace.v1', JSON.stringify(state));
        },
        { state: workspace(true), theme },
      );
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const go = async (route: string) => {
        await page.evaluate((value) => {
          location.hash = value;
        }, route);
        await page.waitForURL('**/#' + route);
      };
      await page.goto(base + '/#/home/home-manage');
      await page.getByRole('group', { name: '主页配置', exact: true }).waitFor();
      assert.equal(
        await page.locator('#app > .el-container, #app .el-container.h-screen').count(),
        1,
      );
      assert.equal(
        await page.locator('.app-navigation .is-current').getAttribute('aria-current'),
        'page',
      );
      const choices = page.locator('.homepage-choice-bar');
      for (const label of ['导航菜单', '品牌介绍', '作品布局', '主页模版']) {
        await choices.getByRole('button', { name: label, exact: true }).click();
        assert.equal(await choices.locator('[aria-pressed=true]').innerText(), label);
        assert.equal(await choices.locator('.el-button--primary').count(), 1);
      }
      const header = page.locator('.app-header');
      assert.equal((await header.boundingBox())!.height, 64);
      await page.getByRole('button', { name: '作品管理', exact: true }).click();
      await page.getByText('验收婚礼作品', { exact: true }).waitFor();
      await page.getByRole('button', { name: '作品设置', exact: true }).last().click();
      await page.getByText('作品布局', { exact: true }).last().click();
      const dialog = page.locator('.element-system-dialog:visible');
      await dialog.waitFor();
      await dialog.getByRole('button', { name: '分类样式', exact: true }).click();
      assert.equal(
        await dialog.locator('.app-choice-bar [aria-pressed=true]').innerText(),
        '分类样式',
      );
      await dialog.getByRole('button', { name: '作品布局', exact: true }).click();
      const footer = await dialog.locator('.footer').boundingBox();
      const pictures = await dialog.locator('.preview-images:visible').boundingBox();
      assert(footer && pictures && footer.y >= pictures.y + pictures.height);
      const bounds = await dialog.boundingBox();
      assert(
        bounds &&
          bounds.x >= 0 &&
          bounds.x + bounds.width <= width &&
          bounds.y >= 0 &&
          bounds.y + bounds.height <= 900,
      );
      await page.keyboard.press('Tab');
      assert(await dialog.evaluate((element) => element.contains(document.activeElement)));
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await page.screenshot({ path: new URL(`works-${theme}-${width}.png`, output).pathname });
      await go('/newWorks?type=edit&id=1');
      const back = page.getByRole('button', { name: '返回', exact: true });
      assert(await back.evaluate((element) => element.classList.contains('el-button')));
      assert.equal((await back.boundingBox())!.height, 32);
      assert.equal(await back.locator('.el-icon svg').count(), 1);
      const input = page.getByPlaceholder('输入作品名称');
      await input.fill('视觉规范回归');
      const save = page.getByRole('button', { name: '保存', exact: true });
      await page.waitForFunction((element) => !element.disabled, await save.elementHandle());
      await page.waitForFunction(
        (element) => {
          const style = getComputedStyle(element);
          return (
            style.color === 'rgb(255, 255, 255)' && style.backgroundColor === 'rgb(0, 103, 255)'
          );
        },
        await save.elementHandle(),
      );
      const activeSave = await save.evaluate((element) => ({
        color: getComputedStyle(element).color,
        background: getComputedStyle(element).backgroundColor,
      }));
      assert.equal(activeSave.color, 'rgb(255, 255, 255)');
      assert.equal(activeSave.background, 'rgb(0, 103, 255)');
      await save.evaluate((element: HTMLButtonElement) => {
        element.disabled = true;
      });
      await page.waitForFunction(
        (element) => getComputedStyle(element).color !== 'rgb(255, 255, 255)',
        await save.elementHandle(),
      );
      const disabledSave = await save.evaluate((element) => ({
        color: getComputedStyle(element).color,
        label: getComputedStyle(element.querySelector('span')!).color,
      }));
      assert.equal(disabledSave.label, disabledSave.color);
      assert.notEqual(disabledSave.color, 'rgb(255, 255, 255)');
      await save.evaluate((element: HTMLButtonElement) => {
        element.disabled = false;
      });

      assert.equal((await input.locator('..').boundingBox())!.height, 32);
      const toggle = page.getByRole('switch').first();
      const before = await toggle.getAttribute('aria-checked');
      await page.locator('.el-switch').first().click();
      assert.notEqual(await toggle.getAttribute('aria-checked'), before);
      const preview = page.locator('.work-preview-tabs');
      await preview.getByRole('button', { name: '列表', exact: true }).click();
      assert.equal(await preview.locator('[aria-pressed=true]').innerText(), '列表');
      await preview.getByRole('button', { name: '详情', exact: true }).click();
      assert.equal(await preview.locator('[aria-pressed=true]').innerText(), '详情');
      await page.screenshot({ path: new URL(`editor-${theme}-${width}.png`, output).pathname });
      await back.click();
      await page.locator('.element-system-confirm').waitFor();
      const confirmation = await page.locator('.element-system-confirm').boundingBox();
      assert(confirmation);
      assert.equal(confirmation.width, 420);
      assert(Math.abs(confirmation.x + confirmation.width / 2 - width / 2) < 2);
      await page.keyboard.press('Escape');
      await page.locator('.element-system-confirm').waitFor({ state: 'hidden' });
      assert.equal(await input.inputValue(), '视觉规范回归');
      await back.click();
      await page.getByRole('button', { name: '确定', exact: true }).last().click();
      await page.waitForURL('**/#/home/work-manage');
      await go('/home/customer-manage');
      const create = page.getByRole('button', { name: '新建客户', exact: true }).first();
      await create.click();
      const customer = page.locator('.element-system-dialog:visible');
      await customer.getByPlaceholder('输入客户姓名').waitFor();
      const modal = page.getByRole('dialog');
      const labelledBy = await modal.getAttribute('aria-labelledby');
      assert(labelledBy && (await page.locator('[id="' + labelledBy + '"]').textContent()));
      await page.keyboard.press('Escape');
      await customer.waitFor({ state: 'hidden' });
      await create.click();
      await customer.getByPlaceholder('输入客户姓名').waitFor();
      await customer.getByRole('button', { name: '关闭弹窗', exact: true }).click();
      await customer.waitFor({ state: 'hidden' });
      const alternate = theme === 'light' ? 'dark' : 'light';
      const toggleTheme = page.getByRole('button', {
        name: alternate === 'light' ? '亮色' : '暗色',
        exact: true,
      });
      await toggleTheme.click();
      await page.waitForFunction(
        (value) => document.documentElement.dataset.theme === value,
        alternate,
      );
      assert.equal(await page.evaluate(() => localStorage.getItem('onefolio.theme')), alternate);
      assert.equal(await toggleTheme.getAttribute('aria-pressed'), 'true');
      await page
        .getByRole('button', { name: theme === 'light' ? '亮色' : '暗色', exact: true })
        .click();
      assert.deepEqual(errors, []);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      checks.push({
        theme,
        width,
        nativeLayout: true,
        nativeControls: true,
        dynamicChoices: true,
        dialogKeyboard: true,
        unsavedGuard: true,
        errors,
      });
      await context.close();
    }
  }
} finally {
  await writeFile(
    new URL('verification.json', output),
    JSON.stringify({ passed: checks.length === 4, engine, url: base, checks }, null, 2),
  );
  await browser.close();
}
console.log(JSON.stringify({ passed: true, engine, cases: checks.length }));
