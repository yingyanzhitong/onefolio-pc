import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {workspace,capacityFixture} from './fidelity/fixtures';
const output='reports/selection-upload-fix';
await mkdir(output,{recursive:true});
const bootstrap=await readFile('scripts/fidelity/browser-fixture.js','utf8');
const bytes=await readFile('reports/test-image.png');
const browser=await chromium.launch({channel:'chrome',headless:true});
const checks:any[]=[];
try {
 for(const width of [1100,1440]) for(const theme of ['dark','light']) {
  const seed=workspace(true);
  seed.tables.selectPhotoDetail=[];
  Object.assign(seed.tables.selectPhoto[0],{status:0,oriPicTotal:0,selectedTotal:0,name:'上传状态验收'});
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript({content:`window.__FIDELITY_SEED__=${JSON.stringify(seed)};window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}\nlocalStorage.setItem('onefolio.theme',${JSON.stringify(theme)});`});
  await context.route('**/*',route=>{
   const url=new URL(route.request().url());
   return ['http:','https:'].includes(url.protocol)&&url.origin!=='http://127.0.0.1:1432'?route.abort():route.continue();
  });
  const page=await context.newPage();page.setDefaultTimeout(15000);
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:1432/#/selectInfo?menuName='+encodeURIComponent('全部底片')+'&id=1');
  const empty=page.locator('.selection-upload-empty');await empty.getByRole('button',{name:'选择照片',exact:true}).waitFor();
  const emptyStyle=await empty.locator('.work-upload-empty').evaluate(el=>{const s=getComputedStyle(el);return{background:s.backgroundColor,padding:s.padding,border:s.border,oldBitmap:!!el.querySelector('img'),buttons:[...el.querySelectorAll('button')].map(e=>e.getBoundingClientRect().height)};});
  assert.equal(emptyStyle.oldBitmap,false);assert.deepEqual(emptyStyle.buttons,[32,32]);assert.equal(emptyStyle.padding,'32px 24px');
  if(theme==='light')assert.equal(emptyStyle.background,'rgb(245, 247, 250)');
  await page.screenshot({path:`${output}/empty-${theme}-${width}.png`});
  await page.getByText('精修照片',{exact:true}).filter({visible:true}).first().click();
  const retouchedChooser=page.waitForEvent('filechooser');
  await page.getByRole('button',{name:'选择照片',exact:true}).click();
  await (await retouchedChooser).setFiles({name:'精修预览.png',mimeType:'image/png',buffer:bytes});
  await page.locator('.selection-upload-preview .card img[loading="lazy"]').waitFor();
  await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('.selection-upload-preview .card img[loading="lazy"]')?.naturalWidth!>0);
  await page.locator('.selection-upload-preview .aside .close img').click();
  await page.getByText('全部底片',{exact:true}).filter({visible:true}).first().click();
  await page.evaluate(()=>{
   const state={fail:true,started:0,completed:0};(window as any).__UPLOAD_QA__=state;
   (window as any).__YINGJI_COS__=class {
    async uploadFile(options:any){
     state.started++;options.onTaskReady?.('qa-'+state.started);options.onProgress?.({percent:.35});
     await new Promise(resolve=>setTimeout(resolve,80));
     if(state.fail)options.onFileFinish?.(new Error('测试网络中断，请重试'));
     else {state.completed++;options.onProgress?.({percent:1});options.onFileFinish?.(null,{Location:location.origin+'/brand/folio-icon-128.png'});}
    }
    cancelTask(){}
   };
  });
  const chooser=page.waitForEvent('filechooser');await empty.getByRole('button',{name:'选择照片',exact:true}).click();
  await (await chooser).setFiles(Array.from({length:10},(_,i)=>({name:`${String(i+1).padStart(2,'0')}_很长的相机样本名称_${'长文件名'.repeat(3)}.png`,mimeType:'image/png',buffer:bytes})));
  await page.getByRole('button',{name:'立即上传',exact:true}).click();
  const queue=page.getByRole('dialog',{name:'上传任务',exact:true});await queue.waitFor();
  const notice=page.getByRole('button',{name:'知道了',exact:true});
  if(await notice.isVisible()) await notice.click();
  await queue.getByText('上传失败',{exact:true}).first().click();
  await queue.locator('.el-table__body .el-table__row').first().waitFor();
  await page.waitForFunction(()=>document.querySelectorAll('.upload-task-dialog .el-table__body .el-table__row').length===10);
  const layout=await queue.evaluate(root=>{
   const row=root.querySelector('.el-table__row')!,status=row.querySelector('.upload-task-status')!,s=getComputedStyle(status),r=status.getBoundingClientRect();
   const frame=root.querySelector('.el-dialog')!,panel=frame.getBoundingClientRect();
   return {width:panel.width,x:panel.x,right:panel.right,scrollWidth:frame.scrollWidth,clientWidth:frame.clientWidth,
    nativeTable:!!root.querySelector('.el-table'),header:root.querySelector('.el-dialog__header')?.textContent?.trim(),
    cellPadding:getComputedStyle(row.querySelector('td')!).padding,statusHeight:r.height,statusLineHeight:parseFloat(s.lineHeight),statusWhiteSpace:s.whiteSpace,
    reason:row.querySelector('.upload-task-reason')?.textContent,oldSidebar:!!root.querySelector('.category-list'),
    closeVisible:!!root.querySelector('.el-dialog__headerbtn'),retryButtons:root.querySelectorAll('.upload-task-row-actions .el-button--primary').length};
  });
  await writeFile(output+'/dialog-layout.json',JSON.stringify(layout,null,2));
  await page.screenshot({path:output+'/dialog-current.png'});
  assert.equal(layout.nativeTable,true);assert.equal(layout.oldSidebar,false);assert.equal(layout.header,'上传任务');assert.equal(layout.cellPadding,'12px 0px');
  assert.equal(layout.statusWhiteSpace,'nowrap');assert(layout.statusHeight<=layout.statusLineHeight+1);assert(layout.scrollWidth<=layout.clientWidth);
  assert.equal(layout.reason,'测试网络中断，请重试');assert.equal(layout.closeVisible,true);assert.equal(layout.retryButtons,10);assert(layout.x>=24&&layout.right<=width-24);
  await page.screenshot({path:`${output}/queue-failed-${theme}-${width}.png`});
  const exportDownload=page.waitForEvent('download');
  await queue.getByRole('button',{name:'导出 TXT',exact:true}).click();
  assert.match(await readFile((await (await exportDownload).path())!,'utf8'),/测试网络中断，请重试/);
  await page.evaluate(()=>{(window as any).__UPLOAD_QA__.fail=false;});
  await queue.locator('.el-table__row').first().getByRole('button',{name:'重试',exact:true}).click();
  await page.waitForFunction(()=>(window as any).__UPLOAD_QA__.completed===1);
  await page.waitForFunction(()=>document.querySelectorAll('.upload-task-dialog .el-table__row').length===9);
  await queue.getByRole('button',{name:'全部重试',exact:true}).click();
  await page.waitForFunction(()=>(window as any).__UPLOAD_QA__.completed===10);
  await queue.getByText('已完成',{exact:true}).first().click();
  await page.waitForFunction(()=>document.querySelectorAll('.upload-task-dialog .el-table__body .el-table__row').length===10);
  await page.screenshot({path:`${output}/queue-complete-${theme}-${width}.png`});
  if(width===1100&&theme==='dark') await page.keyboard.press('Escape');
  else if(width===1100) await queue.locator('.el-dialog__headerbtn').click();
  else await queue.getByRole('button',{name:'关闭上传列表',exact:true}).click();
  await queue.waitFor({state:'hidden'});
  const grid=await page.locator('.work-list-row').first().evaluate(el=>({gap:getComputedStyle(el).gap,card:el.querySelector('.card')?.getBoundingClientRect().width}));
  assert.equal(grid.gap,'16px');assert.equal(grid.card,128);
  await page.waitForFunction(()=>[...document.querySelectorAll<HTMLImageElement>('.work-list-row .Drop .card img')].every(img=>img.complete&&img.naturalWidth>0)).catch(async error=>{
    await writeFile(output+'/grid-failure.json',JSON.stringify(await page.locator('.work-list-row .Drop .card img').evaluateAll(images=>images.map(img=>({src:(img as HTMLImageElement).src,complete:(img as HTMLImageElement).complete,naturalWidth:(img as HTMLImageElement).naturalWidth}))),null,2));
    await page.screenshot({path:output+'/grid-failure.png'});throw error;
  });
  await page.screenshot({path:`${output}/grid-${theme}-${width}.png`});
  assert.deepEqual(errors,[]);
  checks.push({width,theme,emptyStyle,layout,grid,retouchedPreview:true,failedRows:10,retried:10,errors});
  await context.close();
 }
 await writeFile(output+'/visual-verification.json',JSON.stringify({passed:true,scope:'隔离本地数据；真实文件选择和WASM处理，媒体传输注入可控失败及成功；另以实际COS预检与当前页面上传验证云端配置。',checks},null,2));
 console.log('4 个亮暗色/窗口组合的空状态、10文件失败队列、重试和关闭通过');
}finally{await browser.close();}
