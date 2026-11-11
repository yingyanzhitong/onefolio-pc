import {webkit} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = process.env.FOLIO_TEST_URL || 'http://43.142.59.122';
const session = JSON.parse(await readFile(process.env.FOLIO_WEB_SESSION_FILE, 'utf8'));
const output = new URL('../reports/web-release-20261111/',import.meta.url);
const html = await (await fetch(base)).text();
const previous = html.match(/\/releases\/([^/]+)\//)[1];
const browser = await webkit.launch({headless:true});
const context = await browser.newContext({viewport:{width:1442,height:900}});
await context.addInitScript(token => {
  localStorage.setItem('LOGIN_TOKEN',token);
  localStorage.setItem('onefolio.mode','server');
},session.token);
const page = await context.newPage();
const failures = [];
const loaded = [];
page.on('response',response => {
  const pathname = new URL(response.url()).pathname;
  if(pathname.startsWith('/releases/')) {
    loaded.push({path:pathname,status:response.status()});
    if(response.status()>=400) failures.push(pathname);
  }
});
const statuses = [];
let current = previous;
try {
  await page.goto(base+'/#/home/work-manage');
  await page.getByText('新建作品',{exact:true}).waitFor();
  await writeFile(new URL('monitor-ready.json',output),JSON.stringify({previous}));
  const started = Date.now();
  while(current===previous || statuses.length<200) {
    if(Date.now()-started>180000) throw Error('等待下一代发布超时');
    const [entry,asset] = await Promise.all([fetch(base,{headers:{'cache-control':'no-cache'}}),fetch(base+`/releases/${previous}/theme-init.js`)]);
    statuses.push(entry.status,asset.status);
    current=(await entry.text()).match(/\/releases\/([^/]+)\//)?.[1] || previous;
    await asset.arrayBuffer();
    assert.equal(entry.status,200);
    assert.equal(asset.status,200);
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  // This page retains its old runtime and lazily imports the old home module.
  await page.getByText('主页管理',{exact:true}).click();
  await page.getByText('主页模版',{exact:true}).waitFor();
  assert(loaded.some(item=>item.path.includes(`/releases/${previous}/renderer/assets/index-DeECViec.js`)));
  assert.deepEqual(failures,[]);
  const fresh = await context.newPage();
  await fresh.goto(base+'/#/home/home-manage');
  await fresh.getByText('主页模版',{exact:true}).waitFor();
  assert.equal(await fresh.locator('script[type=module]').first().getAttribute('src').then(src=>src.includes('/releases/'+current+'/')),true);
  await writeFile(new URL('live-rollout.json',output),JSON.stringify({passed:true,previous,current,requests:statuses.length,statusCounts:{200:statuses.length},oldTabLazyImport:true,newTabCurrentRelease:true,failures},null,2));
} catch (error) {
  await writeFile(new URL('live-rollout.json',output),JSON.stringify({passed:false,previous,current,requests:statuses.length,failures,error:String(error)},null,2));
  throw error;
} finally {
  await browser.close();
}
console.log(JSON.stringify({passed:true,previous,current,requests:statuses.length}));
