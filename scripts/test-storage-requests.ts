import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {applyStorage} from '../../onefolio/backend/.tmp/node/storage.mjs';
import {workspace} from './fidelity/fixtures';
const root=path.resolve(import.meta.dirname,'..'),output=path.join(root,'reports/2026-11-08-storage-requests');await mkdir(output,{recursive:true});
const backend=await startDesktopFixture(),browser=await chromium.launch({channel:'chrome',headless:true});
const bootstrap=(await readFile(path.join(root,'scripts/fidelity/browser-fixture.js'),'utf8')).replace("localStorage.setItem('onefolio.mode', 'local');",`localStorage.setItem('onefolio.mode','server');localStorage.setItem('onefolio.apiBase',${JSON.stringify(backend.url)});`).replace("'folio-fidelity-fixture'",JSON.stringify(backend.token)).replace("localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));",'');
const report:any={checks:[],passed:false,scope:'真实隔离HTTP和SQLite；未操作生产账号或支付'};
try {
 for(const width of [1442,1280]) {
  await backend.seed(workspace(true));
  const row=await backend.db.prepare("SELECT home_json FROM tenants WHERE id='demo'").first();
  await backend.db.prepare("UPDATE tenants SET home_json=? WHERE id='demo'").bind(JSON.stringify({...JSON.parse(row.home_json),memberStatus:2,membershipExpiresAt:new Date(Date.now()+45*86400000).toISOString()})).run();
  const context=await browser.newContext({viewport:{width,height:900}});await context.addInitScript({content:`window.__FIDELITY_LOGGED_IN__=true;\n${bootstrap}`});
  const page=await context.newPage(),errors:string[]=[],pays:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('/pay/'))pays.push(r.url());});
  page.setDefaultTimeout(12000);
  await page.goto((process.env.FOLIO_TEST_URL||'http://127.0.0.1:1430')+'/#/home/strong');
  const modal=page.getByRole('dialog',{name:'扩容空间'});
  await page.getByText('扩容空间',{exact:true}).click();await modal.getByText('暂无扩容申请',{exact:true}).waitFor();
  for(const [space,price]of [[20,6],[50,14],[100,25],[500,120]]) {await modal.getByRole('button',{name:`+${space}G`,exact:false}).click();await modal.getByText(`按剩余会员期限2个月估算，参考费用 ¥${(price*2).toFixed(2)}`,{exact:true}).waitFor();}
  await modal.getByRole('button',{name:'+50G',exact:false}).click();await modal.getByText('开通后总空间 90G',{exact:true}).waitFor();
  await modal.screenshot({path:path.join(output,`${width}-ready.png`)});
  await modal.getByRole('button',{name:'提交扩容申请',exact:true}).click();await modal.getByText('已申请增加 50G，等待处理',{exact:true}).waitFor();
  assert.equal((await backend.db.prepare("SELECT quota_bytes FROM tenants WHERE id='demo'").first()).quota_bytes,40*1024**3);
  await page.keyboard.press('Escape');await modal.waitFor({state:'detached'});await page.getByText('扩容空间',{exact:true}).click();await modal.getByText('已申请增加 50G，等待处理',{exact:true}).waitFor();
  await modal.getByRole('button',{name:'取消申请',exact:true}).click();await modal.getByText('已取消',{exact:true}).waitFor();
  await modal.getByRole('button',{name:'+20G',exact:false}).click();await modal.getByRole('button',{name:'提交扩容申请',exact:true}).click();await modal.getByText('已申请增加 20G，等待处理',{exact:true}).waitFor();
  const req=await backend.db.prepare("SELECT id FROM storage_expansion_requests WHERE tenant_id='demo' AND status='pending'").first();await applyStorage({DB:backend.db},'demo',req.id);
  await modal.getByRole('button',{name:'刷新',exact:true}).click();await modal.getByText('已开通',{exact:true}).waitFor();await modal.getByText('已用 0G / 共 60G',{exact:true}).waitFor();
  const box=await modal.boundingBox();assert(box&&box.x>=0&&box.y>=0&&box.x+box.width<=width&&box.y+box.height<=900);await modal.screenshot({path:path.join(output,`${width}-applied.png`)});
  assert.deepEqual(errors,[]);assert.deepEqual(pays,[]);
  await page.keyboard.press('Escape');await modal.waitFor({state:'detached'});
  let fail=true;await context.route('**/v1/me/storage',route=>fail?route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:{message:'测试服务暂不可用'}})}):route.continue());
  await page.getByText('扩容空间',{exact:true}).click();await modal.getByRole('alert').waitFor();fail=false;await modal.getByRole('button',{name:'重试',exact:true}).click();await modal.getByText('已开通',{exact:true}).waitFor();
  report.checks.push({width,passed:true,checks:['四档及参考费','提交不增配额','关闭重开同步','取消','后台开通刷新','无支付请求','错误重试','键盘关闭及视口']});console.log('PASS manual storage '+width);await context.close();
 }
 report.passed=true;
} catch(error) {report.error=String(error instanceof Error?error.stack:error);console.error(report.error);process.exitCode=1;}
finally {await writeFile(path.join(output,'verification.json'),JSON.stringify(report,null,2));await browser.close();await backend.close();}
