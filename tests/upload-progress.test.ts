import test from 'node:test';
import assert from 'node:assert/strict';
import {activeUploadProgress} from '../src/domain/upload-progress';

test('图片处理显示不确定进度，排队和传输显示真实百分比',()=>{
  assert.deepEqual(activeUploadProgress({progress:0,uploadPhase:'processing'}),{phase:'processing',percentage:0,indeterminate:true,label:'处理中…'});
  assert.equal(activeUploadProgress({progress:0})?.label,'等待上传');
  assert.equal(activeUploadProgress({progress:0,uploadPhase:'uploading'})?.label,'上传中 0%');
  assert.equal(activeUploadProgress({progress:35.8,uploadPhase:'uploading'})?.percentage,35);
  assert.equal(activeUploadProgress({progress:99,uploadPhase:'confirming'})?.label,'确认中 99%');
});
test('完成、失败和已有照片不继续显示上传进度，不共享文件状态',()=>{
  for(const progress of [100,'上传失败',undefined])assert.equal(activeUploadProgress({progress}),null);
  const one={progress:20},two={progress:75};
  assert.equal(activeUploadProgress(one)?.percentage,20);assert.equal(activeUploadProgress(two)?.percentage,75);
});
