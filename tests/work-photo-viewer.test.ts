import {test} from "node:test";
import assert from "node:assert/strict";
import {createWorkPhotoViewer} from "../src/ui/work-photo-viewer";

test("看图默认只传 CDN 预览，点击才加载单张原图，切图丢弃旧结果，失败支持重试", async t => {
  const requests: FakeImage[] = [];
  class FakeImage {
    src = "";
    done!: () => void;
    fail!: () => void;
    constructor() {requests.push(this);}
    setAttribute() {}
    removeAttribute() {this.src = "";}
    decode() {return new Promise<void>((resolve, reject) => {this.done = resolve; this.fail = reject;});}
  }
  const previous = globalThis.Image;
  Object.assign(globalThis, {Image: FakeImage});
  t.after(() => {globalThis.Image = previous;});
  const viewer = createWorkPhotoViewer({
    defineComponent: component => component, ref: value => ({value}), onUnmounted() {},
    h: (_: unknown, props: any, children: unknown) => ({props, children}), ImageViewer: {},
  });
  const base = "https://media.one-folio.cloud/yingji/published/test/";
  const urls = [base + "a.jpg?sign=fixture&t=1&of_preview=" + "a".repeat(32), base + "b.jpg?sign=fixture&t=1&watermark/2/text/test"];
  const render = viewer.setup({urls, initialIndex: 0}, {emit() {}});
  const click = () => render().children.default().props.onClick();
  const previews = render().props.urlList;
  assert.match(previews[0], /a\.jpg\.preview\.jpg.*imageView2\/2\/w\/2048\/h\/2048/);
  assert.match(previews[1], /imageView2.*\|watermark\/2\/text\/test/);
  assert.equal(requests.length, 0);
  const first = click();
  assert.equal(requests[0].src, urls[0]);
  assert.deepEqual(render().props.urlList, previews);
  render().props.onSwitch(1);
  requests[0].done();
  await first;
  assert.deepEqual(render().props.urlList, previews);
  const failed = click();
  requests[1].fail();
  await failed;
  assert.match(render().children.default().children, /重试/);
  const retry = click();
  requests[2].done();
  await retry;
  assert.deepEqual(render().props.urlList, [previews[0], urls[1]]);
  render().props.onSwitch(0);
  assert.deepEqual(render().props.urlList, previews);
});
