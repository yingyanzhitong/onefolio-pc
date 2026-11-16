import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseExportDestination, browserFile, registerBrowserFile, releaseBrowserFiles } from '../src/adapters/browser-files';

test('浏览器文件名保留问号，释放后旧路径失效', () => {
  const file = new File(['image'], 'question?.png');
  const registered = registerBrowserFile(file);
  assert.equal(browserFile(registered.path), file);
  releaseBrowserFiles([registered.path]);
  assert.throws(() => browserFile(registered.path), /重新选择/);
});

test('ZIP 接收 256 MiB 后拒绝继续累积，已写入文件仍可完成导出', async () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, 'document');
  const originalCreateUrl = URL.createObjectURL;
  const originalSetTimeout = globalThis.setTimeout;
  let downloaded: Blob | undefined;
  let url: string | undefined;
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {} });
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => ({ click() {} }) } });
  URL.createObjectURL = blob => { assert.ok(blob instanceof Blob); downloaded = blob; url = originalCreateUrl(blob); return url; };
  globalThis.setTimeout = ((callback: () => void, milliseconds: number) => {
    const timer = originalSetTimeout(callback, milliseconds);
    timer.unref(); return timer;
  }) as typeof globalThis.setTimeout;
  try {
    const destination = await chooseExportDestination();
    assert.ok(destination);
    const bytes = new Uint8Array(64 * 1024 * 1024);
    for (let index = 0; index < 4; index++) await destination.write(`image-${index}.jpg`, bytes);
    await assert.rejects(destination.write('overflow.jpg', new Uint8Array(1)), /ZIP 导出超过 256 MB/);
    destination.finish();
    assert.ok(downloaded && downloaded.size >= 256 * 1024 * 1024);
  } finally {
    if (url) URL.revokeObjectURL(url);
    URL.createObjectURL = originalCreateUrl; globalThis.setTimeout = originalSetTimeout;
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow); else Reflect.deleteProperty(globalThis, 'window');
    if (previousDocument) Object.defineProperty(globalThis, 'document', previousDocument); else Reflect.deleteProperty(globalThis, 'document');
  }
});
