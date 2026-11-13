import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {workspace,capacityFixture} from './fidelity/fixtures';
const output='reports/selection-upload-progress';await mkdir(output,{recursive:true});
const bootstrap=await readFile('scripts/fidelity/browser-fixture.js','utf8');
const browser=await chromium.launch({channel:'chrome',headless:true});
const checks:any[]=[];
try {
 for(const theme of ['light','dark']) {
  const seed=workspace(true);seed.tables.selectPhotoDetail=[];Object.assign(seed.tables.selectPhoto[0],{status:0,oriPicTotal:0,selectedTotal:0,name:'逐图进度验收'});
  const context=await browser.newContext({viewport:{width:1440,height:960}});
  await context.addInitScript({content:`window.__FIDELITY_SEED__=${JSON.stringify(seed)};window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}\nlocalStorage.setItem('onefolio.theme',${JSON.stringify(theme)});`});
  await context.route('**/*',route=>{const url=new URL(route.request().url());return ['http:','https:'].includes(url.protocol)&&url.origin!=='http://127.0.0.1:1432'?route.abort():route.continue();});
  const page=await context.newPage();page.setDefaultTimeout(15000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:1432/#/selectInfo?menuName='+encodeURIComponent('全部底片')+'&id=1');
  await page.getByRole('button',{name:'选择文件夹',exact:true}).waitFor();
  await page.evaluate(async()=>{
   const bytes=await (await fetch('/reports/test-image.png')).blob();
   const state:any={picker:[],processors:[],uploads:[]};(window as any).__PROGRESS_QA__=state;
   const file=(name:string)=>({kind:'file',name,getFile:async()=>new File([bytes],name,{type:'image/png'})});
   const dir=(...entries:any[])=>({kind:'directory',name:'样本',async *values(){yield* entries;}});
   (window as any).showDirectoryPicker=async(options:any)=>{state.picker.push(options);return dir(file('01.png'),file('02.png'),file('03.png'),dir(file('04.png'),file('05.png'),file('06.png')),file('ignore.txt'));};
   const invoke=window.ipcRenderer.invoke.bind(window.ipcRenderer);
   window.ipcRenderer.invoke=(channel:string,...args:any[])=>channel==='compress-image'
    ? new Promise((resolve,reject)=>state.processors.push({release:()=>invoke(channel,...args).then(resolve,reject)})) : invoke(channel,...args);
   (window as any).__YINGJI_COS__=class {
    uploadFile(options:any){return new Promise(resolve=>{
     options.onTaskReady?.('qa-'+state.uploads.length);
     state.uploads.push({confirm:()=>options.onProgress?.({percent:.99,stage:'confirming'}),complete:()=>{options.onProgress?.({percent:1});options.onFileFinish?.(null,{Location:location.origin+'/brand/folio-icon-128.png'});resolve({});}});
     options.onProgress?.({percent:.25});
    });}
    cancelTask(){}
   };
  });
  await page.getByRole('button',{name:'选择文件夹',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.selection-upload-preview .card img[loading="lazy"]').length===6);
  assert.equal(await page.locator('input[webkitdirectory]').count(),0);
  await page.getByRole('button',{name:'立即上传',exact:true}).click();
  await page.waitForFunction(()=>(window as any).__PROGRESS_QA__.processors.length===5);
  await page.waitForFunction(()=>document.querySelectorAll('.selection-image-progress').length===6);
  const processing=await page.locator('.selection-image-progress').evaluateAll(els=>els.map(el=>({phase:el.getAttribute('data-phase'),text:el.textContent,value:el.querySelector('progress')?.getAttribute('value')})));
  assert.equal(processing.filter(item=>item.phase==='processing'&&item.value===null).length,5);
  assert.equal(processing.filter(item=>item.phase==='waiting'&&item.value==='0').length,1);
  await page.screenshot({path:`${output}/processing-${theme}.png`});
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.processors[0].release());
  await page.waitForFunction(()=>(window as any).__PROGRESS_QA__.uploads.length===1);
  await page.waitForFunction(()=>document.querySelector('.selection-image-progress[data-phase="uploading"] progress')?.getAttribute('value')==='25');
  await page.screenshot({path:`${output}/uploading-${theme}.png`});
  await page.locator('.up-progress').click();
  const tasks=page.getByRole('dialog',{name:'上传任务',exact:true});
  await tasks.locator('.el-table__row').first().waitFor();
  assert.equal(await tasks.getByRole('progressbar',{name:'01.png上传进度',exact:true}).getAttribute('value'),'25');
  assert.equal(await tasks.getByRole('progressbar',{name:'02.png上传进度',exact:true}).getAttribute('value'),null);
  await page.evaluate(async()=>Promise.all(document.getAnimations().filter(animation=>Number(animation.effect?.getComputedTiming().endTime)<2000).map(animation=>animation.finished.catch(()=>{}))));
  await page.screenshot({path:`${output}/queue-uploading-${theme}.png`});
  await tasks.getByRole('button',{name:'关闭上传列表',exact:true}).click();await tasks.waitFor({state:'hidden'});
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.uploads[0].confirm());
  await page.waitForFunction(()=>document.querySelector('.selection-image-progress[data-phase="confirming"] progress')?.getAttribute('value')==='99');
  await page.screenshot({path:`${output}/confirming-${theme}.png`});
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.processors.slice(1,5).forEach((p:any)=>p.release()));
  await page.waitForFunction(()=>(window as any).__PROGRESS_QA__.uploads.length===5);
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.uploads.forEach((u:any)=>u.complete()));
  await page.waitForFunction(()=>(window as any).__PROGRESS_QA__.processors.length===6);
  await page.waitForFunction(()=>document.querySelectorAll('.selection-image-progress').length===1);
  const notice=page.getByRole('button',{name:'知道了',exact:true});if(await notice.isVisible())await notice.click();
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.processors[5].release());
  await page.waitForFunction(()=>(window as any).__PROGRESS_QA__.uploads.length===6);
  await page.evaluate(()=>(window as any).__PROGRESS_QA__.uploads[5].complete());
  await page.waitForFunction(()=>document.querySelectorAll('.selection-image-progress').length===0);
  await page.waitForFunction(()=>(window as any).__FIDELITY_PENDING__===0);
  assert.equal(await page.getByRole('button',{name:'知道了',exact:true}).count(),0,'上传后不应再弹状态提示确认');
  assert.deepEqual(await page.evaluate(()=>(window as any).__PROGRESS_QA__.picker),[{mode:'read'}]);
  // Broken inputs must finish as failures, rather than remaining on “processing”.
  await page.evaluate(()=>{const state=(window as any).__PROGRESS_QA__;window.ipcRenderer.invoke=((invoke:any)=>(channel:string,...args:any[])=>channel==='compress-image'&&args[0].endsWith('/broken.png')?Promise.reject(new Error('测试图片解码失败')):invoke(channel,...args))(window.ipcRenderer.invoke.bind(window.ipcRenderer));});
  await page.locator('.el-dropdown-link').filter({visible:true}).first().click();
  const chooser=page.waitForEvent('filechooser');await page.getByText('选择照片',{exact:true}).filter({visible:true}).first().click();
  await (await chooser).setFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.alloc(20000,1)});
  await page.getByRole('button',{name:'立即上传',exact:true}).click();
  const queue=page.getByRole('dialog',{name:'上传任务',exact:true});await queue.waitFor();
  if(await notice.isVisible())await notice.click();
  await queue.getByText('上传失败',{exact:true}).first().click();
  await queue.getByText('测试图片解码失败',{exact:true}).waitFor();
  assert.equal(await page.locator('.selection-image-progress').count(),0);
  assert.equal(await page.evaluate(()=>(window as any).__PROGRESS_QA__.uploads.length),6);
  assert.deepEqual(errors,[]);
  checks.push({theme,processing,uploadPercent:25,confirmPercent:99,finished:6,decodeFailureVisible:true,errors});
  await context.close();
 }
 await writeFile(output+'/verification.json',JSON.stringify({passed:true,scope:'现代目录接口使用授权句柄替身，保留原浏览器权限机制；真实图片读取与WASM压缩，网络上传阶段使用可控回调，未访问生产服务。',checks},null,2));
 console.log('亮暗色目录添加、逐图处理/排队/上传/确认/完成、处理失败回归通过');
} finally {await browser.close();}
