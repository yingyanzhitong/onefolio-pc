import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import ts from "typescript";

test("服务器选片码保留原版图片响应，按项目缓存真实链接与小程序路径", async () => {
  const storage = new Map([["LOGIN_TOKEN", "test-token"]]);
  const window: any = {dispatchEvent() {}};
  const exports: any = {};
  const response = {code: 200, data: "data:image/png;base64,fixture", shareUrl: "https://wxaurl.cn/fixture", path: "packages/selection/customer?scene=fixture"};
  const source = readFileSync(new URL("../src/adapters/server.ts", import.meta.url), "utf8").replaceAll("import.meta.env", "({})");
  const compiled = ts.transpileModule(source, {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(compiled, {
    exports, window, URL, AbortSignal, Response,
    location: {origin: "http://localhost", hash: ""},
    localStorage: {getItem: (key: string) => storage.get(key), setItem: (key: string, value: string) => storage.set(key,value)},
    CustomEvent: class {constructor(public type: string, public options: unknown) {}},
    require: () => ({installSizedImages() {}}),
    fetch: async () => Response.json(response),
  });
  const api = exports.createServerApi();
  const result = await api("/selectPhoto/generateQrCode", {method: "POST", data: {id: 1}});
  assert.equal(result.data, response.data);
  assert.equal(window.onefolioSelectionShares["1"].url, response.shareUrl);
  response.shareUrl = "";
  await api("/selectPhoto/generateQrCode", {method: "POST", data: {id: 2}});
  assert.equal(window.onefolioSelectionShares["2"].url, "");
  assert.equal(window.onefolioSelectionShares["1"].url, "https://wxaurl.cn/fixture");
});

test('服务器媒体适配接管旧版单个和批量清理，交由后端校验引用',async()=>{
 const calls:any[]=[],window:any={dispatchEvent(){}},exports:any={};
 const source=readFileSync(new URL('../src/adapters/server.ts',import.meta.url),'utf8').replaceAll('import.meta.env','({})');
 const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(compiled,{exports,window,URL,AbortSignal,Response,location:{origin:'http://localhost',hash:''},localStorage:{getItem:(key:string)=>key==='onefolio.apiBase'?'http://backend.test':key==='LOGIN_TOKEN'?'test-token':null},require:()=>({installSizedImages(){}}),fetch:async(url:string,options:any)=>{calls.push({url,body:JSON.parse(options.body)});return Response.json({queued:1,unchanged:0},{status:202});}});
 exports.installServerMedia();const media=new window.__YINGJI_COS__();
 const result=await media.deleteMultipleObject({Objects:[{Key:'yingji/published/owner/file.png?signature=old'},{Key:'yingji/published/owner/file.png'}]});
 assert.equal(result.statusCode,202);assert.equal(result.queued,1);assert.equal(calls.length,1);assert.equal(calls[0].url,'http://backend.test/v1/me/media/releases');assert.deepEqual(calls[0].body.keys,['yingji/published/owner/file.png']);
 let callback=false;await media.deleteObject({Key:undefined},(error:any,response:any)=>{assert.equal(error,null);assert.equal(response.queued,0);callback=true;});assert(callback);assert.equal(calls.length,1);
});
