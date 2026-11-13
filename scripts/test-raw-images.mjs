import {chromium, webkit} from 'playwright';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, stat} from 'node:fs/promises';

// Supply public test samples or local files. All data stays in this isolated browser context.
const samples = process.argv.slice(2);
if (!samples.length) throw new Error('用法：npm run test:raw-images -- /路径/照片.ARW [/路径/照片.DNG]');
for (const file of samples) assert((await stat(file)).size <= 100 * 1024 * 1024, '验收 RAW 样本需不超过 100 MB');
const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const browser = await (engine === 'webkit' ? webkit.launch({headless: true}) : chromium.launch({channel: 'chrome', headless: true}));
const context = await browser.newContext();
await context.addInitScript(() => localStorage.setItem('onefolio.mode', 'local'));
const page = await context.newPage();
page.setDefaultTimeout(120000);
const errors = [], requests = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => {if (request.method() !== 'GET' && !new URL(request.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/)) requests.push(request.url());});
async function select(files) {
  const chooser = page.waitForEvent('filechooser');
  const selected = page.evaluate(() => window.ipcRenderer.invoke('open-work-file-dialog'));
  await (await chooser).setFiles(files);
  return selected;
}
try {
  await page.goto((process.env.YINGJI_TEST_URL || 'http://127.0.0.1:4173') + '/#/home/work-manage');
  await page.waitForFunction(() => window.__YINGJI_READY__);
  const selected = await select(samples);
  const rows = [];
  for (let index = 0; index < selected.length; index++) {
    const row = await page.evaluate(async file => {
      let ticks = 0;
      const timer = setInterval(() => ticks++, 20), started = performance.now();
      try {
        const previewUrl = await window.ipcRenderer.invoke('generate-thumbnail', file.path);
        const preview = await createImageBitmap(await (await fetch(previewUrl)).blob());
        const thumbnail = [preview.width, preview.height]; preview.close();
        const image = await window.ipcRenderer.invoke('get-image-info', file.path);
        const bitmap = await createImageBitmap(new Blob([image.buffer], {type: 'image/png'}));
        const dimensions = [bitmap.width, bitmap.height]; bitmap.close();
        const compressed = await window.ipcRenderer.invoke('compress-image', file.path, 2000, 90);
        const original = await window.ipcRenderer.invoke('read-file-buffer', file.path);
        const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', original))).map(v => v.toString(16).padStart(2, '0')).join('');
        return {name: file.name, thumbnail, dimensions, image: {width: image.width, height: image.height, size: image.size, signature: Array.from(image.buffer.slice(0, 8))},
          compressed: {width: compressed.width, height: compressed.height, signature: Array.from(compressed.buffer.slice(0, 3))}, hash, ticks, elapsedMs: Math.round(performance.now() - started)};
      } finally {clearInterval(timer);}
    }, selected[index]);
    assert(row.thumbnail.every(size => size <= 480));
    assert.deepEqual(row.image.signature, [137, 80, 78, 71, 13, 10, 26, 10]);
    assert.deepEqual(row.dimensions, [row.image.width, row.image.height]);
    assert.deepEqual(row.compressed.signature, [255, 216, 255]);
    assert(Math.min(row.compressed.width, row.compressed.height) <= 2000);
    assert.equal(row.hash, createHash('sha256').update(await readFile(samples[index])).digest('hex'));
    assert(row.ticks > 0, 'RAW 处理不能阻塞主线程');
    rows.push(row);
  }
  const broken = (await select([{name: 'broken.NEF', mimeType: 'application/octet-stream', buffer: Buffer.alloc(20000)}]))[0];
  const recovery = await page.evaluate(async ({bad, good}) => {
    const result = await Promise.allSettled([window.ipcRenderer.invoke('get-image-info', bad), window.ipcRenderer.invoke('generate-thumbnail', good)]);
    return result.map(row => row.status);
  }, {bad: broken.path, good: selected[0].path});
  assert.deepEqual(recovery, ['rejected', 'fulfilled']);
  const pending = (await select(samples.slice(0, 1)))[0];
  const cancellation = await page.evaluate(async path => {
    const job = window.ipcRenderer.invoke('generate-thumbnail', path);
    window.ipcRenderer.send('cancel-all-thumbnails');
    return (await Promise.allSettled([job]))[0].status;
  }, pending.path);
  assert.equal(cancellation, 'rejected');
  await page.evaluate(path => window.ipcRenderer.invoke('generate-thumbnail', path), pending.path);
  assert.deepEqual(errors, []); assert.deepEqual(requests, []);
  console.log(JSON.stringify({passed: true, engine, rows, recovery, cancellation, sourceFilesUnchanged: true, externalWrites: requests}, null, 2));
} finally {await browser.close();}
