import test from 'node:test';
import {isRawFile} from '../src/adapters/raw-formats';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = ts.createSourceFile('newWorks.js', readFileSync(new URL(
  '../public/renderer/assets/newWorks-BOyF2wPX.js', import.meta.url,
), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);

function initializer(name: string, parent: ts.Node = source): ts.Expression {
  const matches: ts.Expression[] = [];
  function visit(node: ts.Node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === name && node.initializer) {
      matches.push(node.initializer);
    }
    ts.forEachChild(node, visit);
  }
  visit(parent);
  assert.equal(matches.length, 1, `应找到唯一的 ${name}`);
  return matches[0];
}

function setup() {
  const calls: unknown[][] = [];
  const original = new Uint8Array([137, 80, 78, 71]);
  const encoded = new Uint8Array([255, 216, 255]);
  const process = vm.runInNewContext(initializer('xt', initializer('di')).getText(source), {
    Vl: 2000,
    window: {__ONEFOLIO_RAW__: {isRawFile}, ipcRenderer: {async invoke(...args: unknown[]) {
      calls.push(args);
      const compressed = args[0] === 'compress-image';
      return {
        buffer: compressed ? encoded : original,
        size: compressed ? encoded.length : original.length,
        width: compressed ? 2500 : 3000,
        height: compressed ? 2000 : 2400,
      };
    }}},
  });
  return {process, calls, original, encoded};
}

test('默认压缩上传，JPEG 字节、文件名和 MIME 一致', async () => {
  const s = setup();
  for (const compress of [undefined, true]) {
    const image = await s.process({file: '/photo.png', name: 'photo.png', compress});
    assert.deepEqual(s.calls.at(-1), ['compress-image', '/photo.png', 2000, 90]);
    assert.equal(image.buffer, s.encoded);
    assert.equal(image.name, 'photo.jpg');
    assert.equal(image.type, 'image/jpeg');
    assert.equal(image.height, 2000);
  }
});

test('原图上传保持字节、尺寸、文件名和格式', async () => {
  const s = setup();
  for (const [extension, type] of [['JPG', 'image/jpeg'], ['jpeg', 'image/jpeg'], ['png', 'image/png'], ['webp', 'image/webp']]) {
    const name = `photo.${extension}`;
    const image = await s.process({file: '/original', name, compress: false});
    assert.deepEqual(s.calls.at(-1), ['get-image-info', '/original']);
    assert.equal(image.buffer, s.original);
    assert.equal(image.name, name);
    assert.equal(image.type, type);
    assert.equal(image.width, 3000);
    assert.equal(image.height, 2400);
  }
});

test('不支持的原图格式提示切换压缩，压缩路径仍可使用', async () => {
  const s = setup();
  await assert.rejects(s.process({file: '/photo.gif', name: 'photo.gif', compress: false}), /请切换压缩上传/);
  assert.equal(s.calls.length, 0);
  const image = await s.process({file: '/photo.gif', name: 'photo.gif', compress: true});
  assert.equal(image.type, 'image/jpeg');
});

test('确认上传时为每张图片记录本批选择，后续切换不影响已入队图片', () => {
  const file = {file: '/photo.png', name: 'photo.png', size: 20000};
  const uploadMode = {value: 'original'};
  const batches: any[][] = [];
  const preview = initializer('Bn');
  assert.equal(initializer('uploadMode', preview).getText(source), 'U("compressed")');
  const confirm = vm.runInNewContext(initializer('E', preview).getText(source), {
    D: {value: [file]}, uploadMode,
    R: (_event: string, files: any[]) => batches.push(files),
    window: {__ONEFOLIO_RAW__: {isRawFile}, ipcRenderer: {send() {}}},
  });
  confirm();
  uploadMode.value = 'compressed';
  confirm();
  assert.equal(batches[0][0].compress, false);
  assert.equal(batches[1][0].compress, true);
  assert.equal(Object.hasOwn(file, 'compress'), false);
});

test('作品图片允许恰好 100 MB，超过 1 字节即拒绝', () => {
  const tooLarge = vm.runInNewContext(initializer('Rt', initializer('di')).getText(source));
  assert.equal(tooLarge(30_720_001), false);
  assert.equal(tooLarge(100 * 1024 * 1024), false);
  assert.equal(tooLarge(100 * 1024 * 1024 + 1), true);
});

test('RAW 原图上传使用转换后的 PNG，压缩上传使用 JPEG，保留原文件名主干', async () => {
  const s = setup();
  const file = {file: '/camera.ARW', name: 'camera.ARW', size: 30 * 1024 * 1024};
  const original = await s.process({...file, compress: false});
  assert.deepEqual(s.calls.at(-1), ['get-image-info', '/camera.ARW']);
  assert.equal(original.name, 'camera.png');
  assert.equal(original.type, 'image/png');
  const compressed = await s.process({...file, compress: true});
  assert.deepEqual(s.calls.at(-1), ['compress-image', '/camera.ARW', 2000, 90]);
  assert.equal(compressed.name, 'camera.jpg');
  assert.equal(compressed.type, 'image/jpeg');
  assert.equal(file.name, 'camera.ARW');
});

test('RAW 输入超过 100 MB 时不解码或上传', async () => {
  const s = setup();
  await assert.rejects(s.process({file: '/camera.NEF', name: 'camera.NEF', size: 100 * 1024 * 1024 + 1}), /100 MB/);
  assert.equal(s.calls.length, 0);
});
