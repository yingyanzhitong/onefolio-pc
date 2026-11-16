import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel: 'chrome', headless: true});
try {
  const page = await browser.newPage({viewport: {width: 1442, height: 900}});
  await page.addInitScript(() => localStorage.setItem('onefolio.mode', 'local'));
  await page.goto(process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432');
  await page.waitForFunction(() => window.__YINGJI_READY__);
  await page.evaluate(async () => {
    const {createAppUpdater} = await import('/src/adapters/updater.ts');
    window.calls = [];
    window.failDownload = false;
    window.testUpdater = createAppUpdater({
      async check() {
        window.calls.push('check');
        return {
          version: '0.1.2', currentVersion: '0.1.1', body: '<img src=x onerror=alert(1)>\n测试更新说明',
          async download(event) {
            window.calls.push('download');
            if (window.failDownload) throw new Error('signature mismatch');
            event({event:'Started',data:{contentLength:100}});
            event({event:'Progress',data:{chunkLength:50}});
            await new Promise(resolve => {window.finishDownload = resolve;});
            event({event:'Finished'});
          },
          async install() {window.calls.push('install');},
          async close() {window.calls.push('close');},
        };
      },
      async relaunch() {window.calls.push('relaunch');},
    });
    await window.testUpdater.check(false);
  });
  const dialog = page.getByRole('dialog', {name: '版本更新'});
  await dialog.getByRole('button', {name:'立即更新',exact:true}).waitFor();
  assert.deepEqual(await page.evaluate(() => window.calls), ['check']);
  assert.equal(await dialog.locator('img').count(), 0, '更新说明按纯文本展示');
  await dialog.screenshot({path:'/tmp/onefolio-updater-ui.png'});
  await dialog.getByRole('button', {name:'立即更新',exact:true}).dblclick();
  await dialog.getByText('正在下载更新 50%', {exact:true}).waitFor();
  assert.equal(await dialog.getByRole('button',{name:'关闭弹窗',exact:true}).count(), 0);
  assert.deepEqual(await page.evaluate(() => window.calls), ['check','download']);
  await page.evaluate(() => window.finishDownload());
  await page.waitForFunction(() => window.calls.includes('relaunch'));
  assert.deepEqual(await page.evaluate(() => window.calls), ['check','download','install','relaunch']);
  await page.reload(); await page.waitForFunction(() => window.__YINGJI_READY__);
  await page.evaluate(async () => {
    const {createAppUpdater} = await import('/src/adapters/updater.ts');
    window.calls = [];
    window.testUpdater = createAppUpdater({
      async check() {return {version:'0.1.2',currentVersion:'0.1.1',async download(){throw new Error('signature mismatch');},async install(){window.calls.push('install');},async close(){window.calls.push('close');}};},
      async relaunch(){window.calls.push('relaunch');},
    });
    await window.testUpdater.check(false);
  });
  await dialog.getByRole('button', {name:'立即更新',exact:true}).click();
  await dialog.getByText('更新失败。Error: signature mismatch',{exact:true}).waitFor();
  assert.deepEqual(await page.evaluate(() => window.calls), ['close']);
  await dialog.getByRole('button', {name:'重新检查',exact:true}).click();
  await dialog.getByRole('button', {name:'立即更新',exact:true}).waitFor();
  await dialog.getByRole('button', {name:'关闭弹窗',exact:true}).click();
  await page.evaluate(async () => {
    const {createAppUpdater} = await import('/src/adapters/updater.ts');
    window.testUpdater = createAppUpdater({async check(){throw new Error('network unavailable');},async relaunch(){}});
    await window.testUpdater.check(false);
  });
  assert.equal(await dialog.count(), 0, '启动检查失败时保持工作区可用');
  await page.evaluate(() => window.testUpdater.check(true));
  await dialog.getByText('检查更新失败。Error: network unavailable',{exact:true}).waitFor();
  console.log('PASS 启动提示、纯文本说明、点击下载、重复点击保护、安装重启顺序、签名失败与重试、后台检查失败');
} finally {await browser.close();}
