import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {workspace} from './fidelity/fixtures';
import {prepareReference} from './fidelity/reference';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'reports/2026-11-08-membership');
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
const report:any = {scope:'原版1.2.8与片刻留光，同一会员目录、真实隔离HTTP/D1；未支付，未修改用户数据',checks:[],passed:false};
try {
  for (const width of [1442,1280]) for (const kind of ['original','folio']) {
    await backend.seed(workspace(true));
    const row = await backend.db.prepare("SELECT home_json FROM tenants WHERE id='demo'").first();
    await backend.db.prepare("UPDATE tenants SET home_json=? WHERE id='demo'").bind(JSON.stringify({...JSON.parse(row.home_json),logo:backend.url+'/fixture.png',memberStatus:0})).run();
    const context = await browser.newContext({viewport:{width,height:900},timezoneId:'Asia/Shanghai'});
    await context.addInitScript({content:`window.__FIDELITY_ORIGINAL__=${kind==='original'};window.__FIDELITY_LOGGED_IN__=true;\n${bootstrap}`});
    const failures:any[] = [], errors:string[] = [];
    await context.route('**/*', async route => {
      const request = route.request(), url = new URL(request.url());
      if (url.origin === backend.url && url.pathname === '/fixture.png')
        return route.fulfill({status:200,contentType:'image/png',body:await readFile(path.join(root,'reports/test-image.png'))});
      if (url.origin === 'https://www.toshow.cc' && url.pathname.startsWith('/vhome/')) {
        const headers = {'access-control-allow-origin':referenceUrl,'access-control-allow-credentials':'true','access-control-allow-headers':'*','content-type':'application/json'};
        if (request.method()==='OPTIONS') return route.fulfill({status:204,headers});
        let data:any = Object.fromEntries(url.searchParams);
        try {data = {...data,...request.postDataJSON()};} catch {}
        const response = await fetch(backend.url+'/v1/desktop'+url.pathname.slice('/vhome'.length),{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+backend.token},body:JSON.stringify(data)});
        const reply = await response.json();
        if (!response.ok) failures.push({path:url.pathname,status:response.status});
        return route.fulfill({status:200,headers,body:JSON.stringify(response.ok?reply:{code:response.status,msg:reply.error?.message})});
      }
      if (['http:','https:'].includes(url.protocol) && !['127.0.0.1','localhost'].includes(url.hostname)) return route.abort();
      await route.continue();
    });
    const page = await context.newPage();page.setDefaultTimeout(12000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(backend.url+'/v1/desktop')&&!r.ok())failures.push({path:new URL(r.url()).pathname,status:r.status()});});
    const result:any = {kind,width,passed:false};
    try {
      await page.goto((kind==='original'?referenceUrl:(process.env.FOLIO_TEST_URL||'http://127.0.0.1:1430'))+'/#/home/home-manage');
      await page.getByText('立即开通',{exact:true}).first().click();
      const modal = page.locator('div.fixed[class*="w-[876px]"]').filter({visible:true}).last();
      await modal.getByText('12个月',{exact:true}).waitFor();
      assert.equal(await modal.getByText('团队版',{exact:true}).count(),0);
      for (const [name,price,space] of [['初级版',249,20],['高级版',399,40],['专业版',599,60]] as const) {
        await modal.getByText(name,{exact:true}).last().click();
        await modal.getByText(`存储空间：${space}G`,{exact:true}).waitFor();
        await page.waitForFunction(expected=>Array.from(document.querySelectorAll('span')).some(el=>el.className==='text-2xl font-bold'&&el.textContent===String(expected)),price);
        const box=await modal.boundingBox();assert(box&&box.x>=0&&box.y>=0&&box.x+box.width<=width&&box.y+box.height<=900,JSON.stringify(box));
        if(kind==='folio') {
          await modal.getByText('支付服务尚未开通',{exact:true}).waitFor();
          assert(await modal.getByRole('button',{name:'立即支付',exact:true}).isDisabled());
        }
      }
      await modal.screenshot({path:path.join(output,`${width}-${kind}-purchase.png`)});
      result.purchaseGeometry=await modal.boundingBox();
      await modal.getByText('查看版本对比 >',{exact:true}).click();
      await modal.getByText('版本对比',{exact:true}).waitFor();
      await modal.getByText('60G',{exact:true}).waitFor();
      for(const name of ['初级版','高级版','专业版'])assert.equal(await modal.getByText(name,{exact:true}).count(),1);
      for(const name of ['专属小程序','关联公众号','二维码名片'])assert.equal(await modal.getByText(name,{exact:true}).count(),0);
      await page.waitForLoadState('networkidle');
      const brokenImages = await modal.locator('img').evaluateAll(images=>images.filter(img=>!(img as HTMLImageElement).complete||!(img as HTMLImageElement).naturalWidth).map(img=>(img as HTMLImageElement).src));
      assert.deepEqual(brokenImages, [], '会员弹窗图片应正常加载');
      await modal.screenshot({path:path.join(output,`${width}-${kind}-comparison.png`)});
      result.comparisonGeometry=await modal.boundingBox();
      if (kind === 'folio') {
        const current = await backend.db.prepare("SELECT home_json FROM tenants WHERE id='demo'").first();
        await backend.db.prepare("UPDATE tenants SET home_json=? WHERE id='demo'").bind(JSON.stringify({...JSON.parse(current.home_json),memberStatus:2,membershipExpiresAt:'2099-11-08T05:44:15Z'})).run();
        await page.evaluate(async () => {
          const {u} = await import(/* @vite-ignore */ '/renderer/assets/index-H5P69xwE.js');
          const store = u(); await store.memberGetCurrentLogin();
        });
        await page.getByText('有效期：2099-11-08',{exact:true}).waitFor();
        assert(!(await page.locator('body').innerText()).includes('T05:44:15Z'));
        result.expiryDate = '2099-11-08';
        await modal.locator('img.h-3.w-3.cursor-pointer').click();
        await modal.waitFor({state:'hidden'});
        await page.evaluate(async () => {const {u} = await import(/* @vite-ignore */ '/renderer/assets/index-H5P69xwE.js'); u().setShowVipDialog(true);});
        await page.getByText('会员等级',{exact:true}).waitFor();
        await modal.getByText('专业版',{exact:true}).last().click();
        const upgrade = modal.getByRole('button',{name:'立即升级',exact:true});
        await upgrade.waitFor(); assert(await upgrade.isDisabled());
        await page.waitForLoadState('networkidle');
        result.upgradeDisabledWithoutPayment = true;
      }
      assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);result.passed=true;
    } catch(error) {result.error=error instanceof Error ? error.stack : String(error);result.text=await page.locator('body').innerText();await page.screenshot({path:path.join(output,`${width}-${kind}-failure.png`)});}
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
