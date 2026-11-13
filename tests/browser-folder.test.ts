import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseBrowserFiles,browserFile,releaseBrowserFiles,type BrowserFileEntry} from '../src/adapters/browser-files';

const image = (name: string) => ({kind: 'file',name,getFile: async () => new File(['image bytes'],name,{type:'image/png'})});
const directory = (...entries: any[]) => ({kind: 'directory',name:'样本',async *values() {yield* entries;}});

test('目录选择只申请只读访问，递归收集图片，不创建 webkitdirectory 上传输入框',async()=>{
  const calls:any[]=[];
  (globalThis as any).window={showDirectoryPicker:async(options:any)=>{calls.push(options);return directory(image('a.png'),image('skip.txt'),directory(image('b.webp'),image('raw.ARW')));}};
  (globalThis as any).document={createElement(){throw Error('不应调用目录上传输入框');}};
  const entries=await chooseBrowserFiles('folder') as BrowserFileEntry[];
  assert.deepEqual(calls,[{mode:'read'}]);assert.deepEqual(entries.map(entry=>entry.name),['a.png','b.webp']);
  assert.equal(await browserFile(entries[0].path).text(),'image bytes');
  releaseBrowserFiles(entries.map(entry=>entry.path));
});
test('作品目录选择继续允许 RAW，并保留原文件字节',async()=>{
  (globalThis as any).window={showDirectoryPicker:async()=>directory(image('a.DNG'),image('b.CR3'),image('ignore.pdf'))};
  const entries=await chooseBrowserFiles('work-folder') as BrowserFileEntry[];
  assert.deepEqual(entries.map(entry=>entry.name),['a.DNG','b.CR3']);
  releaseBrowserFiles(entries.map(entry=>entry.path));
});
test('取消目录选择正常返回，拒绝授权时不自动再弹一个上传选择框',async()=>{
  (globalThis as any).document={createElement(){throw Error('不应再次打开选择框');}};
  (globalThis as any).window={showDirectoryPicker:async()=>{throw new DOMException('取消','AbortError');}};
  assert.deepEqual(await chooseBrowserFiles('folder'),[]);
  (globalThis as any).window.showDirectoryPicker=async()=>{throw new DOMException('拒绝','NotAllowedError');};
  await assert.rejects(chooseBrowserFiles('folder'),{name:'NotAllowedError'});
});
test('不支持目录接口时保留目录输入框，普通照片选择仍使用多文件输入框',async()=>{
  const inputs:any[]=[];
  (globalThis as any).window={};
  (globalThis as any).document={createElement:()=>{const input:any={files:[new File(['a'],'a.png'),new File(['b'],'ignore.txt')],remove(){},click(){input.onchange();}};inputs.push(input);return input;}};
  const entries=await chooseBrowserFiles('folder') as BrowserFileEntry[];
  assert.equal(inputs[0].webkitdirectory,true);assert.deepEqual(entries.map(entry=>entry.name),['a.png']);releaseBrowserFiles(entries.map(entry=>entry.path));
  (globalThis as any).window.showDirectoryPicker=async()=>{throw Error('普通文件不应使用目录接口');};
  const photos=await chooseBrowserFiles('images') as BrowserFileEntry[];
  assert.equal(inputs[1].multiple,true);assert.equal(inputs[1].webkitdirectory,undefined);releaseBrowserFiles(photos.map(entry=>entry.path));
});
