import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import path from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {workspace} from './fidelity/fixtures';

const root=path.resolve(import.meta.dirname,'..');
const output=path.join(root,'reports/upload-progress-20261111');
await mkdir(output,{recursive:true});
const backend=await startDesktopFixture({wechat:true});
await backend.seed(workspace(false));
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:1442,height:1000}});
await context.addInitScript(({url,token})=>{
  localStorage.setItem('onefolio.mode','server');
  localStorage.setItem('onefolio.apiBase',url);
  localStorage.setItem('LOGIN_TOKEN',token);
}, {url:backend.url,token:backend.token});
let codeAttempts=0;
let codePath='';
const codeResponses:unknown[]=[];
await context.route('**/v1/desktop/user/genShareQrCode',async route=>{
  codeAttempts++;
  if(codeAttempts===1) return route.fulfill({status:503,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({error:{message:'二维码服务暂时不可用，请重试'}})});
  const response=await route.fetch();
  const result=await response.json();
  codeResponses.push({status:response.status(),path:result.path,error:result.error,code:result.code});
  codePath=result.path;
  await route.fulfill({response});
});
await context.route('**/v1/me/uploads/*/complete',async route=>{
  const response=await route.fetch();
  await new Promise(resolve=>setTimeout(resolve,1200));
  await route.fulfill({response});
});
const page=await context.newPage();
page.setDefaultTimeout(25000);
const errors:string[]=[];
page.on('pageerror',error=>errors.push(error.message));
const cdp=await context.newCDPSession(page);
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:10,downloadThroughput:20*1024**2,uploadThroughput:512*1024});
const samples:Record<string,number[]>={};
let observing=true;
const text=(value:string)=>page.getByText(value,{exact:true}).filter({visible:true}).first();
let observer:Promise<void>|undefined;
let passed=false;
try {
  await page.goto((process.env.FOLIO_TEST_URL||'http://127.0.0.1:1432')+'/#/home/work-manage');
  await text('新建作品').click();
  await page.getByPlaceholder('输入作品名称').fill('逐图上传进度验收');
  await text('点击或拖拽图片/文件夹到此处上传').click();
  const picture=path.join(root,'reports/test-image.png');
  const second=path.join(output,'second-upload.png');
  await writeFile(second,await readFile(picture));
  const chooser=page.waitForEvent('filechooser');
  await text('选择照片').click();
  await (await chooser).setFiles([picture,second]);
  await text('立即上传').click();
  observer=(async()=>{
    while(observing) {
      const values=await page.locator('.image-upload-progress').evaluateAll(elements=>elements.map(element=>({name:(element as HTMLElement).dataset.filename!,value:(element.querySelector('progress') as HTMLProgressElement).value})));
      for(const item of values) (samples[item.name]||=[]).push(item.value);
      await new Promise(resolve=>setTimeout(resolve,50));
    }
  })();
  await page.waitForFunction(()=>[...document.querySelectorAll<HTMLProgressElement>('.image-upload-progress progress')].filter(progress=>progress.value>0&&progress.value<99).length===2);
  await page.screenshot({path:path.join(output,'progress-dark.png')});
  await page.evaluate(()=>{
    localStorage.setItem('onefolio.theme','light');
    window.dispatchEvent(new StorageEvent('storage',{key:'onefolio.theme',newValue:'light'}));
  });
  await page.screenshot({path:path.join(output,'progress-light.png')});
  await page.locator('.up-progress').click();
  await page.locator('.queue-file-progress').first().waitFor();
  await page.screenshot({path:path.join(output,'progress-queue.png')});
  await page.getByRole('button',{name:'关闭上传列表',exact:true}).click();
  await page.getByText('正在确认 99%',{exact:true}).first().waitFor({timeout:60000});
  await page.locator('.image-upload-progress').first().waitFor({state:'hidden',timeout:60000});
  observing=false;await observer;
  assert.equal(Object.keys(samples).length,2);
  for(const values of Object.values(samples)) {
    assert(values.some(value=>value>0&&value<99),'每张图片都应有实际中间进度');
    assert(Math.max(...values)<=99,'确认完成前不能到100%');
  }
  await page.getByRole('button',{name:'保存',exact:true}).first().click();
  await text('保存成功！').waitFor();
  await page.getByRole('button',{name:'重新获取二维码',exact:true}).waitFor();
  await page.screenshot({path:path.join(output,'qr-retry.png')});
  await page.getByRole('button',{name:'重新获取二维码',exact:true}).click();
  await page.waitForFunction(()=>{const image=document.querySelector<HTMLImageElement>('img[alt="分享码"]');return image?.naturalWidth!>0;});
  await page.locator('.work-share-placeholder').waitFor({state:'hidden'});
  await page.getByText('正在生成二维码…',{exact:true}).waitFor({state:'hidden'});
  assert.equal(codeAttempts,2);
  const headers={authorization:'Bearer '+backend.token};
  const works=(await (await fetch(backend.url+'/v1/desktop/opus/getCurrentLogin',{headers})).json()).data;
  const work=works.items.find((work:any)=>work.name==='逐图上传进度验收');
  assert.equal(work.opusDetailsInfos.length,2);
  assert.equal(codePath,`pages/detail/index?home=demo&id=${work.id}&isShare=1`);
  const visitor=await fetch(`${backend.url}/v1/public/homes/demo/works/${work.id}`);
  assert.equal(visitor.status,200);
  assert.equal((await visitor.json()).work.name,'逐图上传进度验收');
  await page.screenshot({path:path.join(output,'qr-loaded.png')});
  assert.deepEqual(errors,[]);
  await rm(path.join(output,'failure.png'),{force:true});
  passed=true;
} catch(error) {
  await page.screenshot({path:path.join(output,'failure.png')});
  await writeFile(path.join(output,'failure.txt'),String(error)+'\n'+await page.locator('body').innerText());
  throw error;
} finally {
  observing=false;
  await observer;
  await writeFile(path.join(output,'verification.json'),JSON.stringify({passed,samples,codeAttempts,codePath,codeResponses,errors,scope:'本地隔离PostgreSQL、Redis、模拟COS及微信响应，Chrome真实XHR限速上传'},null,2));
  await browser.close();await backend.close();
}
console.log(JSON.stringify({passed,files:Object.keys(samples).length,codeAttempts,codePath}));
