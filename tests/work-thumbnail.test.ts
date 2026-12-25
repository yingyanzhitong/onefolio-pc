import {test} from "node:test";
import assert from "node:assert/strict";
import {imageUrl} from "../src/adapters/image-url";
import {embeddedJpeg, workPreview} from "../src/adapters/work-thumbnail";

const original = "https://media.one-folio.cloud/yingji/published/owner/photo.jpg?sign=fixture&t=123";
const small = "&imageView2/2/w/150/q/85";

test("只处理指定域名的缩略图，不绕过水印或其他效果", () => {
  for (const url of [original, original + small + "|watermark/2/text/test",
    original + small + "%7Cwatermark%2F2%2Ftext%2Ftest", original + "&watermark/2/text/test" + small,
    original.replace("media.one-folio.cloud", "example.com") + small, original + "&imageMogr2/blur/50x200" + small])
    assert.equal(workPreview(url, new Map()), undefined);
});

test("作品列表封面从带 WebP 参数的缩略图回退至带签名原图，不跳过水印", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => new Response(null, {status: 206}));
  const cover = imageUrl(original + "?imageView2/2/w/400/q/85&format=webp");
  assert.equal(await workPreview(cover, new Map()), original);
  assert.equal(request.mock.calls[0].arguments[0], original);
  assert.equal(workPreview(cover + "|watermark/2/text/test", new Map()), undefined);
});

test("网格与右侧预览共用一次范围请求，无内嵌缩略图时保留原图签名", async t => {
  const requests = t.mock.method(globalThis, "fetch", async () =>
    new Response(Uint8Array.of(255, 216, 255, 217), {status: 206}));
  const previews = new Map();
  const grid = workPreview(original + small, previews);
  assert.equal(workPreview(original + small.replace("150", "400"), previews), grid);
  assert.equal(await grid, original);
  assert.equal(workPreview(original + small, previews), grid);
  assert.equal(await workPreview(original + small.replace("150", "1200"), previews), original);
  assert.equal(requests.mock.callCount(), 1);
  assert.deepEqual(requests.mock.calls[0].arguments, [original, {headers: {Range: "bytes=0-65535"}}]);
});

function photo(little: boolean) {
  const bytes = new Uint8Array(70);
  bytes.set([0xff, 0xd8, 0xff, 0xe0, 0, 2, 0xff, 0xe1, 0, 62, 69, 120, 105, 102, 0, 0]);
  const tiff = new DataView(bytes.buffer, 16);
  tiff.setUint16(0, little ? 0x4949 : 0x4d4d);
  tiff.setUint16(2, 42, little);
  tiff.setUint32(4, 8, little);
  tiff.setUint32(10, 14, little);
  tiff.setUint16(14, 2, little);
  for (const [offset, tag, value] of [[16, 0x201, 44], [28, 0x202, 10]]) {
    tiff.setUint16(offset, tag, little);
    tiff.setUint16(offset + 2, 4, little);
    tiff.setUint32(offset + 4, 1, little);
    tiff.setUint32(offset + 8, value, little);
  }
  bytes.set([255, 216, 255, 224, 0, 4, 1, 2, 255, 217], 60);
  return bytes;
}

test("按 EXIF 目录提取大小端 JPEG 缩略图，兼容段尾缺失结束标记的照片", () => {
  for (const little of [true, false]) {
    const bytes = photo(little);
    const expected = bytes.slice(60);
    assert.deepEqual(embeddedJpeg(bytes), expected);
    bytes[9] -= 2;
    assert.deepEqual(embeddedJpeg(bytes), expected);
  }
});

test("不从缺少预览、截断或偏移越界的照片中读取缩略图", () => {
  const bytes = photo(true);
  for (let end = 0; end < bytes.length; end++)
    assert.equal(embeddedJpeg(bytes.slice(0, end)), undefined);
  bytes.fill(255, 40, 44);
  assert.equal(embeddedJpeg(bytes), undefined);
  assert.equal(embeddedJpeg(Uint8Array.of(255,216,255,218,0,2,255,217)), undefined);
});

test("编辑器重排时丢弃过期结果，原图加载失败不会循环请求", async t => {
  const {installSizedImages} = await import("../src/adapters/images");
  class ElementMock {
    setAttribute() {}
    hasAttribute() {return false;}
    getAttribute() {return null;}
  }
  class ImageMock extends ElementMock {
    style = {width: ""};
    dataset: {workPending?: string; workCover?: string} = {};
    isConnected = true;
    value = "";
    get src() {return this.value;}
    set src(value: string) {this.value = value;}
    async decode() {}
  }
  const events: Record<string, (event: {target: ImageMock}) => Promise<void>> = {};
  const dom = {
    body: {dataset: {page: "work-editor"}},
    addEventListener(name: string, handler: typeof events[string]) {events[name] = handler;},
  };
  const globals = {Image: ImageMock, HTMLImageElement: ImageMock, Element: ElementMock, document: dom, window: dom};
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {value, configurable: true});
    t.after(() => {if (previous) Object.defineProperty(globalThis, key, previous); else Reflect.deleteProperty(globalThis, key);});
  }
  const requests = t.mock.method(globalThis, "fetch", async () => new Response(photo(true), {status: 206}));
  installSizedImages();
  const target = new ImageMock();
  target.src = original + small;
  assert.equal(target.dataset.workPending, "", "发起请求前隐藏未加载的图片");
  const loading = events.error({target});
  assert.equal(target.dataset.workPending, "", "等待备用图片时保持隐藏");
  target.src = "blob:replacement";
  await loading;
  assert.equal(target.src, "blob:replacement");
  await events.load({target});
  assert.equal(target.dataset.workPending, undefined);
  target.src = original + small;
  await events.error({target});
  assert.match(target.src, /^data:image\/jpeg;base64,/);
  assert.equal(target.dataset.workPending, "", "备用地址写入后继续等待加载完成");
  await events.load({target});
  assert.equal(target.dataset.workPending, undefined);
  assert.equal(requests.mock.callCount(), 1);
  events.hashchange({target});
  target.src = original + small;
  await events.error({target});
  assert.equal(requests.mock.callCount(), 2);
  target.src = original.replace(".jpg", ".png") + small;
  await events.error({target});
  assert.equal(target.src, original.replace(".jpg", ".png"));
  await events.error({target});
  assert.equal(target.src, original.replace(".jpg", ".png"));
  assert.equal(requests.mock.callCount(), 2);
  assert.equal(target.dataset.workPending, "", "原图失败后也不会露出裂图");
  dom.body.dataset.page = "works";
  const cover = new ImageMock();
  cover.dataset.workCover = "";
  cover.src = original + "?imageView2/2/w/400/q/85&format=webp";
  assert.equal(cover.dataset.workPending, "");
  await events.error({target: cover});
  assert.match(cover.src, /^data:image\/jpeg;base64,/);
  await events.load({target: cover});
  assert.equal(cover.dataset.workPending, undefined);
  const other = new ImageMock();
  other.src = original + small;
  assert.equal(other.dataset.workPending, undefined);
});
