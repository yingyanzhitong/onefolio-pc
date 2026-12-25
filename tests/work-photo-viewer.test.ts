import {test} from "node:test";
import assert from "node:assert/strict";
import {createWorkPhotoViewer} from "../src/ui/work-photo-viewer";

test("大图和原图分阶段下载并显示实际进度，切图取消、失败重试，解码后复用同一文件", async t => {
  const requests: FakeRequest[] = [];
  class FakeRequest {
    url = "";
    status = 200;
    aborted = false;
    response = new Blob(["photo"]);
    onload!: () => Promise<void>;
    onerror!: () => void;
    onprogress!: (value: {loaded: number; total: number}) => void;
    open(method: string, url: string) {assert.equal(method, "GET"); this.url = url;}
    send() {requests.push(this);}
    abort() {this.aborted = true;}
  }
  const images: FakeImage[] = [];
  class FakeImage {
    src = "";
    done!: () => void;
    fail!: () => void;
    constructor() {images.push(this);}
    decode() {return new Promise<void>((resolve, reject) => {this.done = resolve; this.fail = reject;});}
  }
  const previous = {Image: globalThis.Image, XMLHttpRequest: globalThis.XMLHttpRequest};
  Object.assign(globalThis, {Image: FakeImage, XMLHttpRequest: FakeRequest});
  t.after(() => {Object.assign(globalThis, previous);});
  const revoke = t.mock.method(URL, "revokeObjectURL");
  const viewer = createWorkPhotoViewer({
    defineComponent: component => component, ref: value => ({value}), onUnmounted() {},
    h: (_: unknown, props: any, children: unknown) => ({props, children}), ImageViewer: {},
  });
  const base = "https://media.one-folio.cloud/yingji/published/test/";
  const urls = [base + "a.jpg?sign=fixture&t=1&of_preview=" + "a".repeat(32), base + "b.jpg?sign=fixture&t=1&watermark/2/text/test"];
  const render = viewer.setup({urls, initialIndex: 0}, {emit() {}});
  const slots = () => render().children.default();
  const status = () => slots()[0] || slots()[1];
  const button = () => slots()[2];
  const click = () => button().props.onClick();
  const thumbs = render().props.urlList;
  assert.match(thumbs[0], /imageView2\/2\/w\/400/);
  assert.equal(requests.length, 1);
  assert.match(requests[0].url, /a\.jpg\.preview\.jpg.*imageView2\/2\/w\/2048\/h\/2048/);
  assert.equal(status().children, "大图加载中 0%");
  requests[0].onprogress({loaded: 3, total: 8});
  assert.equal(status().children, "大图加载中 37%");
  assert.deepEqual(render().props.urlList, thumbs);
  render().props.onSwitch(1);
  assert(requests[0].aborted);
  requests[0].onprogress({loaded: 8, total: 8});
  await requests[0].onload();
  assert.equal(status().children, "大图加载中 0%");
  assert.match(requests[1].url, /imageView2.*\|watermark\/2\/text\/test/);
  requests[1].onerror();
  assert.match(status().children, /重试/);
  assert.deepEqual(render().props.urlList, thumbs);
  status().props.onClick();
  const preview = requests[2].onload();
  assert.equal(status().children, "大图加载中 100%");
  assert.deepEqual(render().props.urlList, thumbs);
  images[0].done();
  await preview;
  assert(!status());
  const previews = render().props.urlList;
  assert.match(previews[1], /^blob:/);
  assert.equal(requests.length, 3);
  click();
  click();
  assert.equal(requests.length, 4);
  assert.equal(requests[3].url, urls[1]);
  assert.equal(button().children, "原图加载中 0%");
  requests[3].onprogress({loaded: 1048576, total: 0});
  assert.match(button().children, /1\.0 MB/);
  requests[3].onprogress({loaded: 3, total: 4});
  assert.equal(button().children, "原图加载中 75%");
  const failed = requests[3].onload();
  images[1].fail();
  await failed;
  assert.match(button().children, /重试/);
  assert.deepEqual(render().props.urlList, previews);
  click();
  assert.equal(button().children, "原图加载中 0%");
  const retry = requests[4].onload();
  assert.equal(button().children, "原图加载中 100%");
  assert.deepEqual(render().props.urlList, previews);
  images[2].done();
  await retry;
  assert.equal(button().children, "已是原图");
  assert.deepEqual(render().props.urlList, [thumbs[0], images[2].src]);
  render().props.onSwitch(0);
  assert.deepEqual(revoke.mock.calls.map(call => call.arguments[0]).sort(), images.map(image => image.src).sort());
  assert.deepEqual(render().props.urlList, thumbs);
  assert.equal(status().children, "大图加载中 0%");
  click();
  assert(requests[5].aborted);
  assert.equal(requests[6].url, urls[0]);
  render().props.onClose();
  assert(requests[6].aborted);
});
