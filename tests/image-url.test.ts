import { test } from 'node:test';
import assert from 'node:assert/strict';
import { imageUrl, originalImageUrl } from '../src/adapters/image-url';

const signed = 'https://photos-123.cos.ap-shanghai.myqcloud.com/avatar.jpg?q-sign-algorithm=sha1&q-ak=fixture&q-sign-time=1%3B2&q-key-time=1%3B2&q-header-list=host&q-url-param-list=&q-signature=fixture';

test('原版头像追加第二个问号时，修复缩略图操作且逐字保留 COS 签名', () => {
  assert.equal(imageUrl(signed + '?imageView2/2/w/400/q/85'), signed + '&imageView2/2/w/400/q/85');
  assert.equal(imageUrl(signed, 100), signed + '&imageView2/2/w/100/q/85');
});

test('作品缩略图替换尺寸时保留水印，全屏预览移除缩放但保留签名与水印', () => {
  const url = signed + '&imageView2/2/w/400/q/85|watermark/2/text/fixture';
  assert.equal(imageUrl(url, 1200), signed + '&imageView2/2/w/1200/q/85|watermark/2/text/fixture');
  assert.equal(originalImageUrl(url), signed + '&watermark/2/text/fixture');
});

test('模板图沿用原版图片处理地址，本地图片及其他域名不追加 COS 操作', () => {
  assert.equal(imageUrl('https://image.toshow.cc/qiniu/template.png', 600), 'https://image.toshow.cc/qiniu/template.png?imageView2/2/w/600/q/85');
  for (const source of ['/brand/pianke-liuguang-128.png', 'blob:fixture', 'data:image/png;base64,fixture', 'https://example.com/avatar.png'])
    assert.equal(imageUrl(source, 600), source);
});
