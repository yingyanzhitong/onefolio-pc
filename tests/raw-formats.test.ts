import test from 'node:test';
import assert from 'node:assert/strict';
import {isRawFile, isImageFile, RAW_EXTENSIONS, WORK_IMAGE_ACCEPT} from '../src/adapters/raw-formats';

test('RAW 选择按扩展名识别大小写，不把普通图片误判为 RAW', () => {
  for (const ext of RAW_EXTENSIONS) {
    assert(isRawFile('相机照片.' + ext.toUpperCase()));
    assert(WORK_IMAGE_ACCEPT.split(',').includes('.' + ext));
    assert(isImageFile('相机照片.' + ext, true));
    assert(!isImageFile('相机照片.' + ext));
  }
  for (const name of ['photo.png', 'raw.jpg', 'a.dng.exe', 'raw', 'photo.CR3.jpg']) assert(!isRawFile(name));
  assert(isImageFile('photo.PNG'));assert(!isImageFile('video.mp4', true));
});
