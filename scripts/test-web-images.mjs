import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';

function png(width, height, color) {
  const chunk = (name, data) => {
    const type = Buffer.from(name), size = Buffer.alloc(4), crc = Buffer.alloc(4);
    size.writeUInt32BE(data.length);
    let value = 0xffffffff;
    for (const byte of Buffer.concat([type, data])) {
      value ^= byte;
      for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
    }
    crc.writeUInt32BE((value ^ 0xffffffff) >>> 0);
    return Buffer.concat([size, type, data, crc]);
  };
  const pixels = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const offset = y * (width * 3 + 1) + 1 + x * 3;
    pixels.set(color(x, y), offset);
  }
  const header = Buffer.alloc(13); header.writeUInt32BE(width); header.writeUInt32BE(height, 4); header[8] = 8; header[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0))]);
}

const fixture = { name: 'source.png', mimeType: 'image/png', buffer: png(960, 640, (x, y) => [x % 100, y % 100, (x * y) % 100]) };
const engine = process.env.YINGJI_BROWSER_ENGINE ?? 'chromium';
const browser = await (engine === 'webkit' ? webkit.launch({ headless: true }) : chromium.launch({ channel: process.env.YINGJI_BROWSER_CHANNEL ?? 'chrome', headless: true }));
const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1442, height: 900 } });
await context.addInitScript(() => localStorage.setItem('onefolio.mode', 'local'));
const page = await context.newPage();
const runtimeErrors = [], wasmRequests = [];
page.on('pageerror', error => runtimeErrors.push(error.message));
page.on('response', response => { if (response.url().includes('.wasm')) wasmRequests.push({ status: response.status(), type: response.headers()['content-type'] }); });
const checks = [];
async function select(channel, files) {
  const chooser = page.waitForEvent('filechooser');
  const result = page.evaluate(name => window.ipcRenderer.invoke(name), channel);
  await (await chooser).setFiles(files);
  return result;
}
try {
  await page.goto((process.env.YINGJI_TEST_URL ?? 'http://127.0.0.1:4173') + '/#/home/work-manage');
  await page.waitForFunction(() => window.__YINGJI_READY__);
  await page.getByText('新建作品', { exact: true }).waitFor();
  const hasDirectoryPicker = await page.evaluate(() => typeof window.showDirectoryPicker === 'function');
  const selected = await select('open-file-dialog', [fixture]);
  const path = selected[0].path;
  const images = await page.evaluate(async path => {
    const info = await window.ipcRenderer.invoke('get-image-info', path);
    const resized = await window.ipcRenderer.invoke('compress-image', path, 160, 85);
    const target = await window.ipcRenderer.invoke('compress-image-to-size', path, 0.03);
    const thumbnailUrl = await window.ipcRenderer.invoke('generate-thumbnail', path);
    const bitmap = await createImageBitmap(await (await fetch(thumbnailUrl)).blob());
    const result = {
      info: [info.width, info.height], resized: [resized.width, resized.height], targetSize: target.size,
      thumbnail: [bitmap.width, bitmap.height], cached: thumbnailUrl === await window.ipcRenderer.invoke('generate-thumbnail', path),
      typed: info.buffer instanceof Uint8Array && resized.buffer instanceof Uint8Array,
      scanned: (await window.ipcRenderer.invoke('read-drag-folder', [path])).length,
      queriedBytes: (await window.ipcRenderer.invoke('read-file-buffer', path + '?preview=1')).length,
    };
    bitmap.close(); return result;
  }, path);
  assert.deepEqual(images.info, [960, 640]);
  assert.deepEqual(images.resized, [240, 160]);
  assert.deepEqual(images.thumbnail, [480, 320]);
  assert.ok(images.typed && images.cached && images.targetSize <= 0.03 * 1024 * 1024);
  assert.equal(images.scanned, 1); assert.equal(images.queriedBytes, fixture.buffer.length);
  assert.ok(wasmRequests.some(item => item.status === 200 && item.type.includes('application/wasm')));
  checks.push('生产 WASM 加载、原图信息、短边缩放、目标大小压缩、缩略图和缓存');

  const broken = await select('open-file-dialog', [{ name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('invalid image') }]);
  const recovery = await page.evaluate(async ({ broken, path }) => {
    const jobs = await Promise.allSettled([
      window.ipcRenderer.invoke('compress-image', broken, 160, 90),
      window.ipcRenderer.invoke('compress-image', path, 160, 90),
    ]);
    return jobs.map(job => job.status);
  }, { broken: broken[0].path, path });
  assert.deepEqual(recovery, ['rejected', 'fulfilled']);
  checks.push('损坏图片错误隔离，后续队列继续执行');

  const question = await select('open-file-dialog', [{ ...fixture, name: 'question?.png' }]);
  const questionSize = await page.evaluate(async path => (await window.ipcRenderer.invoke('read-file-buffer', path)).length, question[0].path);
  assert.equal(questionSize, fixture.buffer.length);
  checks.push('合法特殊文件名读取');

  if (hasDirectoryPicker) {
  // Exercise browser-native directory handles in an isolated OPFS subtree.
  const directoryResult = await page.evaluate(async () => {
    const root = await navigator.storage.getDirectory();
    const testName = `image-test-${crypto.randomUUID()}`;
    const test = await root.getDirectoryHandle(testName, { create: true });
    const source = await test.getDirectoryHandle('source', { create: true });
    const target = await test.getDirectoryHandle('target', { create: true });
    const selected = await target.getDirectoryHandle('selected', { create: true });
    async function write(directory, name, text) {
      const file = await directory.getFileHandle(name, { create: true });
      const writer = await file.createWritable(); await writer.write(text); await writer.close();
    }
    await write(source, 'photo.CR3', 'raw bytes'); await write(selected, 'photo-tag.CR3', 'existing');
    const handles = [source, target];
    window.showDirectoryPicker = async () => {
      const handle = handles.shift(); handle.requestPermission = async () => 'granted'; return handle;
    };
    try {
      const src = await window.ipcRenderer.invoke('open-folder');
      const dst = await window.ipcRenderer.invoke('open-folder');
      const options = { sourceFiles: [{ name: 'photo.CR3', tag: '-tag' }], sourceDir: src.folderPath, targetDir: dst.folderPath, newFolderName: 'selected', operationType: 'copy' };
      const copy = await window.ipcRenderer.invoke('copy-or-move-files', options);
      const copied = await (await selected.getFileHandle('photo-tag-1.CR3')).getFile();
      const createWritable = FileSystemFileHandle.prototype.createWritable;
      let failedMove;
      try {
        FileSystemFileHandle.prototype.createWritable = async function (options) {
          if (this.name === 'photo-tag-2.CR3') throw new DOMException('模拟写入失败', 'NotAllowedError');
          return createWritable.call(this, options);
        };
        failedMove = await window.ipcRenderer.invoke('copy-or-move-files', { ...options, operationType: 'move' });
      } finally { FileSystemFileHandle.prototype.createWritable = createWritable; }
      const failureSafe = failedMove.failedCount === 1 && !!await source.getFileHandle('photo.CR3');
      const move = await window.ipcRenderer.invoke('copy-or-move-files', { ...options, operationType: 'move' });
      let removed = false;
      try { await source.getFileHandle('photo.CR3'); } catch (error) { removed = error.name === 'NotFoundError'; }
      let escaped = false;
      try { await window.ipcRenderer.invoke('copy-or-move-files', { ...options, newFolderName: '../escape' }); } catch { escaped = true; }
      const existing = await (await selected.getFileHandle('photo-tag.CR3')).getFile();
      return { copy: copy.successCount, move: move.successCount, bytes: await copied.text(), removed, escaped, failureSafe, existing: await existing.text() };
    } finally { await root.removeEntry(testName, { recursive: true }); }
  });
  assert.deepEqual(directoryResult, { copy: 1, move: 1, bytes: 'raw bytes', removed: true, escaped: true, failureSafe: true, existing: 'existing' });
  checks.push('浏览器原生目录句柄的 RAW 复制/移动、同名保护、路径校验和写入失败恢复');
  }
  assert.deepEqual(runtimeErrors, []);
  console.log(JSON.stringify({ passed: true, engine, checks, wasmRequests }, null, 2));
} finally { await browser.close(); }
