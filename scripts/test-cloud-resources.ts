import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {workspace, capacityFixture} from './fidelity/fixtures';

const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const output = 'reports/cloud-resources';
await mkdir(output, {recursive:true});
const bootstrap = await readFile('scripts/fidelity/browser-fixture.js','utf8');
const browser = await chromium.launch({channel:'chrome',headless:true});
const context = await browser.newContext({viewport:{width:1280,height:950}});
let calls = 0, fail = false;
const errors: string[] = [];
try {
  await context.addInitScript({content:`window.__FIDELITY_SEED__=${JSON.stringify(workspace(true))};
    window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}
    localStorage.setItem('LOGIN_TOKEN','a'.repeat(64));
    localStorage.setItem('onefolio.apiBase',${JSON.stringify(base)});
    localStorage.setItem('yingji.session.disabled','1');
    Object.defineProperty(window,'__ONEFOLIO_SERVER__',{get:()=>true,set:()=>{}});`});
  await context.route('**/*',async route=>{
    const url = new URL(route.request().url());
    if (['http:','https:'].includes(url.protocol) && !['localhost','127.0.0.1'].includes(url.hostname)) return route.abort();
    if (url.pathname === '/v1/me') return route.fulfill({json:{role:'admin',home:{id:'1'}}});
    if (url.pathname === '/v1/admin/resources/cos') {
      calls++;
      if (fail) return route.fulfill({status:502,json:{error:{message:'COS实时用量查询失败'}}});
      return route.fulfill({json:{status:'available',checkedAt:1794828772,remainingBytes:null,
        storage:{bucket:'onefolio-dev-1319909213',region:'ap-shanghai',usedBytes:73_324_428_202 + (calls-1)*1024**3,objectCount:8896,
          breakdown:[{name:'数据库备份',usedBytes:73_261_021_264 + (calls-1)*1024**3},{name:'已发布文件',usedBytes:63_406_938},{name:'上传暂存文件',usedBytes:0},{name:'其他对象',usedBytes:0}]},
        usage:{usedBytes:50_000_000,reservedBytes:0},message:'每次刷新直接列举当前业务桶全部对象',consoleUrl:'https://console.cloud.tencent.com/cos/package'}});
    }
    if (url.pathname === '/v1/admin/resources/cdn') return route.fulfill({json:{checkedAt:1794828772,remainingBytes:1024**3,totalBytes:2*1024**3,usedBytes:1024**3,items:[],consoleUrl:'https://console.cloud.tencent.com/cdn/package'}});
    return route.continue();
  });
  const page = await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/#/home/admin/resources');
  const cos = page.getByRole('region',{name:'COS 存储'});
  await cos.getByText('68.29 GiB',{exact:true}).waitFor();
  assert(await cos.getByText('47.68 MiB',{exact:true}).isVisible());
  assert(await cos.getByText('68.23 GiB',{exact:true}).isVisible());
  assert(await cos.getByText('60.47 MiB',{exact:true}).isVisible());
  assert.equal(await page.getByText('平台已用存储',{exact:true}).count(),0);
  await page.getByRole('button',{name:'刷新',exact:true}).click();
  await cos.getByText('69.29 GiB',{exact:true}).waitFor();
  assert.equal(calls,2);
  await page.screenshot({path:output+'/usage.png',fullPage:true});
  fail = true;
  await page.getByRole('button',{name:'刷新',exact:true}).click();
  await cos.getByRole('alert').waitFor();
  assert.equal(await cos.locator('.admin-stat').count(),0);
  assert(await page.getByRole('region',{name:'CDN 流量'}).getByText('有效流量包剩余',{exact:true}).isVisible());
  fail = false;
  await cos.getByRole('button',{name:'重试',exact:true}).click();
  await cos.getByText('71.29 GiB',{exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  await writeFile(output+'/result.json',JSON.stringify({passed:true,calls,checks:['COS与账本分列','备份与发布文件明细','刷新重新查询','失败不显示零或旧结果','CDN独立成功','重试恢复'],errors},null,2));
  console.log('云资源页面 6 项检查通过');
} finally {await browser.close();}
