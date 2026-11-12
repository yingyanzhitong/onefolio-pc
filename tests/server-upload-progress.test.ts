import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function setup() {
  const requests: any[] = [];
  const reservations: any[] = [];
  const confirmations: ((value: Response) => void)[] = [];
  let nextId = 0;
  class UploadRequest {
    upload = {onprogress: null as any};
    status = 204;
    onload: any;
    onerror: any;
    onabort: any;
    aborted = false;
    open() {}
    body: FormData | undefined;
    send(body: FormData) {this.body = body; requests.push(this);}
    abort() {this.aborted = true; this.onabort?.();}
  }
  const source = readFileSync(new URL('../src/adapters/server.ts',import.meta.url),'utf8').replaceAll('import.meta.env','({})');
  const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const exports: any = {};
  const window: any = {dispatchEvent() {}};
  vm.runInNewContext(compiled,{
    exports,window,URL,Response,Blob,FormData,AbortController,AbortSignal,DOMException,XMLHttpRequest:UploadRequest,
    location:{origin:'http://localhost',hash:''},
    CustomEvent:class {},
    localStorage:{getItem:(key:string)=>key==='LOGIN_TOKEN'?'a'.repeat(64):null},
    require:(name:string)=>name==='../id'?{randomId:()=>String(++nextId)}:{installSizedImages() {}},
    fetch:async(url:string, options:any)=>{
      if (url.endsWith('/complete')) return new Promise<Response>(resolve=>confirmations.push(resolve));
      reservations.push(JSON.parse(options.body));
      return Response.json({id:'reserved-'+nextId,status:'reserved',upload:{url:'http://upload.test',formData:{key:'file'}}});
    },
  });
  exports.installServerMedia();
  return {requests,reservations,confirmations,store:new window.__YINGJI_COS__()};
}
async function waitFor(predicate:()=>boolean) {
  for(let index=0;index<50;index++) {
    if(predicate()) return;
    await new Promise(resolve=>setImmediate(resolve));
  }
  assert.fail('上传事件未发生');
}
test('作品原图传递专用大小限制用途，上传正文保持原始字节和格式',async()=>{
  const {store,requests,reservations,confirmations}=setup();
  const bytes = new Uint8Array([137,80,78,71,13,10]);
  const upload = store.uploadFile({Body:new Blob([bytes],{type:'image/png'}),Key:'original.png',purpose:'work-image'});
  await waitFor(()=>requests.length===1);
  assert.equal(reservations[0].purpose,'work-image');
  assert.equal(reservations[0].mime,'image/png');
  assert.equal(reservations[0].size,bytes.length);
  const file = requests[0].body.get('file') as File;
  assert.equal(file.name,'original.png');
  assert.deepEqual(new Uint8Array(await file.arrayBuffer()),bytes);
  requests[0].onload();
  await waitFor(()=>confirmations.length===1);
  confirmations[0](Response.json({url:'https://media.test/original.png'}));
  await upload;
});
test('每张图片独立报告中间进度，后端确认前最多99%，确认成功才100%',async()=>{
  const {store,requests,confirmations}=setup();
  const first:number[]=[],second:number[]=[];
  const one=store.uploadFile({Body:new Blob(['first']),Key:'first.png',onProgress:(event:any)=>first.push(event.percent)});
  const two=store.uploadFile({Body:new Blob(['second']),Key:'second.png',onProgress:(event:any)=>second.push(event.percent)});
  await waitFor(()=>requests.length===2);
  requests[0].upload.onprogress({lengthComputable:true,loaded:25,total:100});
  requests[1].upload.onprogress({lengthComputable:true,loaded:75,total:100});
  assert(first.at(-1)!>0 && first.at(-1)!<second.at(-1)!);
  for(const request of requests) {request.upload.onprogress({lengthComputable:true,loaded:100,total:100});request.onload();}
  await waitFor(()=>confirmations.length===2);
  assert.equal(first.at(-1),.99);
  assert.equal(second.at(-1),.99);
  for(const confirm of confirmations) confirm(Response.json({url:'https://media.test/picture.jpg'}));
  await Promise.all([one,two]);
  assert.equal(first.at(-1),1);
  assert.equal(second.at(-1),1);
});
test('取消一张图片会中止该传输，其他图片继续上传，失败不出现100%',async()=>{
  const {store,requests,confirmations}=setup();
  const first:number[]=[],second:number[]=[];
  let task='',failure:any;
  const one=store.uploadFile({Body:new Blob(['one']),onTaskReady:(id:string)=>{task=id;},onProgress:(event:any)=>first.push(event.percent),onFileFinish:(error:any)=>{failure=error;}});
  const two=store.uploadFile({Body:new Blob(['two']),onProgress:(event:any)=>second.push(event.percent)});
  await waitFor(()=>requests.length===2);
  store.cancelTask(task);
  await one;
  assert.equal(failure.name,'AbortError');
  assert.equal(requests[0].aborted,true);
  assert.equal(requests[1].aborted,false);
  assert(!first.includes(1));
  requests[1].onload();
  await waitFor(()=>confirmations.length===1);
  confirmations[0](Response.json({url:'https://media.test/other.jpg'}));
  await two;
  assert.equal(second.at(-1),1);
});
test('传输或确认失败不会计为上传完成，失败后可以重试',async()=>{
  const {store,requests,confirmations}=setup();
  const samples:number[]=[];
  const first=store.uploadFile({Body:new Blob(['file']),onProgress:(event:any)=>samples.push(event.percent)});
  await waitFor(()=>requests.length===1);
  requests[0].status=403;
  requests[0].onload();
  await assert.rejects(first,(error:any)=>error.status===403);
  assert(!samples.includes(1));
  const retry=store.uploadFile({Body:new Blob(['retry']),onProgress:(event:any)=>samples.push(event.percent)});
  await waitFor(()=>requests.length===2);
  requests[1].onload();
  await waitFor(()=>confirmations.length===1);
  confirmations[0](Response.json({error:{message:'确认失败'}},{status:503}));
  await assert.rejects(retry,(error:any)=>error.status===503);
  assert(!samples.includes(1));
});
