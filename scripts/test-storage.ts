import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {workspace} from './fidelity/fixtures';
import {prepareReference} from './fidelity/reference';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'reports/2026-11-08-storage');
await mkdir(output, {recursive:true});
const backend = await startDesktopFixture();
const reference = await prepareReference(root);
const referenceServer = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url!, 'http://localhost').pathname;
    const file = path.resolve(reference, '.' + (pathname === '/' ? '/index.html' : pathname));
    assert(file.startsWith(reference + path.sep));
    res.setHeader('content-type', ({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'} as Record<string,string>)[path.extname(file)] || 'application/octet-stream');
    res.end(await readFile(file));
  } catch {res.writeHead(404).end();}
});
await new Promise<void>(resolve => referenceServer.listen(0, '127.0.0.1', resolve));
const referenceUrl = 'http://127.0.0.1:' + (referenceServer.address() as any).port;
const browser = await chromium.launch({channel:'chrome',headless:true});
const bootstrap = (await readFile(path.join(root,'scripts/fidelity/browser-fixture.js'),'utf8'))
  .replace("localStorage.setItem('onefolio.mode', 'local');", `localStorage.setItem('onefolio.mode','server');localStorage.setItem('onefolio.apiBase',${JSON.stringify(backend.url)});`)
  .replace("'folio-fidelity-fixture'", JSON.stringify(backend.token))
  .replace("localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));", '');
const report:any = {scope:'原版1.2.8与片刻留光保留的购买界面回退分支，共用真实隔离HTTP/D1及原版公开扩容目录；未支付、未改生产数据',checks:[],passed:false};
try {
  for (const width of [1442,1280]) for (const kind of ['original','folio']) {
    await backend.seed(workspace(true));
    async function expiry(value?:string) {
      const row = await backend.db.prepare("SELECT home_json FROM tenants WHERE id='demo'").first();
      const home = {...JSON.parse(row.home_json),logo:backend.url+'/fixture.png',memberStatus:2,membershipExpiresAt:value};
      await backend.db.prepare("UPDATE tenants SET home_json=? WHERE id='demo'").bind(JSON.stringify(home)).run();
    }
    await expiry('2027-03-01T04:00:00Z');
    const before = await backend.db.prepare("SELECT quota_bytes,used_bytes,reserved_bytes FROM tenants WHERE id='demo'").first();
    const context = await browser.newContext({viewport:{width,height:900},timezoneId:'Asia/Shanghai'});
    await context.addInitScript({content:`window.__FIDELITY_ORIGINAL__=${kind==='original'};window.__FIDELITY_LOGGED_IN__=true;\n${bootstrap}`});
    // 人工申请流程另由 test-storage-requests.ts 验证，这里保留原购买分支回归。
    if (kind==='folio') await context.addInitScript(() => Object.defineProperty(window, '__ONEFOLIO_STORAGE_MOUNT__', {get:()=>undefined,set:()=>{}}));
    let catalogState = 'normal';
    const requests:string[] = [], failures:any[] = [], errors:string[] = [];
    await context.route('**/*', async route => {
      const request = route.request(), url = new URL(request.url());
      if (url.origin === backend.url && url.pathname === '/fixture.png')
        return route.fulfill({status:200,contentType:'image/png',body:await readFile(path.join(root,'reports/test-image.png'))});
      if (url.pathname.endsWith('/servicePack/list') && catalogState !== 'normal')
        return route.fulfill({status:catalogState==='empty'?200:500,contentType:'application/json',body:JSON.stringify(catalogState==='empty'?{code:200,data:[]}:{error:{message:'QA目录加载失败'}})});
      if (url.origin === 'https://www.toshow.cc' && url.pathname.startsWith('/vhome/')) {
        const headers = {'access-control-allow-origin':referenceUrl,'access-control-allow-credentials':'true','access-control-allow-headers':'*','content-type':'application/json'};
        if (request.method()==='OPTIONS') return route.fulfill({status:204,headers});
        let data:any = Object.fromEntries(url.searchParams);
        try {data = {...data,...request.postDataJSON()};} catch {}
        const response = await fetch(backend.url+'/v1/desktop'+url.pathname.slice('/vhome'.length),{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+backend.token},body:JSON.stringify(data)});
        const reply = await response.json();
        if (!response.ok && !url.pathname.endsWith('/pay/wxPcPay')) failures.push({path:url.pathname,status:response.status});
        return route.fulfill({status:200,headers,body:JSON.stringify(response.ok?reply:{code:response.status,msg:reply.error?.message})});
      }
      if (['http:','https:'].includes(url.protocol) && !['127.0.0.1','localhost'].includes(url.hostname)) return route.abort();
      await route.continue();
    });
    const page = await context.newPage(); page.setDefaultTimeout(12000);
    await page.clock.setFixedTime(new Date('2027-01-15T04:00:00Z'));
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>{const p=new URL(request.url()).pathname;if(p.includes('/pay/'))requests.push(p);});
    const result:any = {kind,width,passed:false};
    try {
      const url=(kind==='original'?referenceUrl:(process.env.FOLIO_TEST_URL||'http://127.0.0.1:1430'))+'/#/home/strong';
      await page.goto(url);
      const modal = page.locator('div.fixed[class*="w-[670px]"]').filter({visible:true}).last();
      const open = async () => {
        await page.getByText('扩容空间',{exact:true}).click();
        await modal.getByText('选择存储包',{exact:true}).waitFor();
      };
      await open();
      for (const [space,price] of [[20,6],[50,14],[100,25],[500,120]]) {
        await modal.getByText(space+'G',{exact:true}).click();
        await modal.getByText('剩余会员期限：2个月',{exact:true}).waitFor();
        await modal.locator('span.text-\\[24px\\]').filter({hasText:(price*2).toFixed(2)}).waitFor();
        assert(!(await modal.innerText()).includes('NaN'));
      }
      const geometry=await modal.boundingBox();
      assert(geometry && geometry.x>=0 && geometry.y>=0 && geometry.x+geometry.width<=width && geometry.y+geometry.height<=900);
      if (kind==='folio') {
        await modal.getByText('支付服务尚未开通',{exact:true}).waitFor();
        assert.equal(await modal.getByAltText('微信支付二维码').count(),0);
        assert.equal(requests.length,0,'未配置支付不应自动下单或轮询');
        for (const price of [6,14,25,120]) await modal.getByText('￥'+price+'/月',{exact:true}).waitFor();
      }
      await modal.screenshot({path:path.join(output,`${width}-${kind}-storage.png`)});
      result.geometry=geometry; result.months=2; result.prices=[12,28,50,240];
      if (kind==='folio') {
        for (const [label,value,months] of [['one-day','2027-01-16T04:00:00Z',1],['missing',undefined,0],['invalid','invalid-date',0]] as const) {
          await expiry(value); await page.reload(); await open();
          if(months) {
            await modal.getByText('剩余会员期限：1个月',{exact:true}).waitFor();
            await modal.locator('span.text-\\[24px\\]').filter({hasText:'6.00'}).waitFor();
          } else {
            await modal.getByText('会员有效期未设置或已到期，暂无法计算扩容费用',{exact:true}).waitFor();
            await modal.getByText('待计算',{exact:true}).waitFor();
            assert(!(await modal.innerText()).includes('NaN'));
            assert(!(await modal.innerText()).includes('￥0'));
          }
          result[label]=true;
        }
        await expiry('2000-01-01T00:00:00Z'); await page.reload();
        await page.getByText('扩容空间',{exact:true}).click();
        await page.getByText('非VIP不支持扩容',{exact:true}).waitFor();
        assert.equal(await modal.count(),0); result.expiredBlocked=true;
        await expiry('2027-03-01T04:00:00Z');
        for (const state of ['empty','error']) {
          catalogState=state; await page.reload(); await open();
          await modal.getByText(state==='empty'?'暂无可用存储包':'存储包加载失败，请关闭后重试',{exact:true}).waitFor();
          await modal.getByText('待计算',{exact:true}).waitFor(); result[state]=true;
        }
        assert.deepEqual(requests,[]);
      }
      assert.deepEqual(await backend.db.prepare("SELECT quota_bytes,used_bytes,reserved_bytes FROM tenants WHERE id='demo'").first(),before);
      assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);result.passed=true;
    } catch(error) {result.error=error instanceof Error?error.stack:String(error);result.text=await page.locator('body').innerText();await page.screenshot({path:path.join(output,`${width}-${kind}-failure.png`)});}
    result.errors=errors;result.apiFailures=failures;report.checks.push(result);
    console.log((result.passed?'PASS ':'FAIL ')+kind+' '+width+(result.error?' '+result.error:''));
    await context.close();
  }
  report.passed=report.checks.length===4&&report.checks.every((check:any)=>check.passed);
} finally {
  await writeFile(path.join(output,'verification.json'),JSON.stringify(report,null,2)+'\n');
  await browser.close();await new Promise<void>(resolve=>referenceServer.close(()=>resolve()));await backend.close();
}
if(!report.passed)process.exitCode=1;
