import {chromium, webkit} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {workspace} from './fidelity/fixtures';

const root = path.resolve(import.meta.dirname, '..');
const live = Boolean(process.env.FOLIO_WEB_SESSION_FILE);
const output = process.env.FOLIO_REPORT_DIR || path.join(root, 'reports/web-release-20261111', live ? 'live' : 'isolated');
await mkdir(output, {recursive: true});
const fixture = live ? null : await startDesktopFixture({wechat:true});
if (fixture) await fixture.seed(workspace(false));
const session = live ? JSON.parse(await readFile(process.env.FOLIO_WEB_SESSION_FILE!, 'utf8')) : {token:fixture!.token};
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const api = fixture?.url || base + '/api';
const engine = process.env.YINGJI_BROWSER_ENGINE || 'chromium';
const browser = await (engine === 'webkit' ? webkit.launch({headless:true}) : chromium.launch({channel:'chrome', headless:true}));
const context = await browser.newContext({viewport:{width:1442, height:1000}, timezoneId:'Asia/Shanghai'});
await context.addInitScript(({token, api}) => {
  localStorage.setItem('onefolio.mode', 'server');
  localStorage.setItem('onefolio.apiBase', api);
  localStorage.setItem('LOGIN_TOKEN', token);
  localStorage.setItem('onefolio.theme', 'light');
}, {token:session.token, api:fixture?.url || '/api'});
const page = await context.newPage();
page.setDefaultTimeout(20000);
const errors: string[] = [];
const failures: {path:string; status:number}[] = [];
page.on('pageerror', error => errors.push(error.message));
page.on('response', response => {
  const url = new URL(response.url());
  if (url.pathname.includes('/v1/') && response.status() >= 400) {
    const entry = {path:url.pathname, status:response.status()};
    failures.push(entry);
  }
});
const checks: string[] = [];
const text = (value:string) => page.getByText(value, {exact:true}).filter({visible:true}).first();
async function rpc(endpoint:string) {
  const response = await fetch(api + '/v1/desktop/' + endpoint, {headers:{authorization:'Bearer ' + session.token}});
  assert.equal(response.status, 200, endpoint + ' ' + await response.clone().text());
  return (await response.json()).data;
}
async function settled() {
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.el-loading-mask,.el-skeleton')].every(element => !element.getBoundingClientRect().width || getComputedStyle(element).opacity === '0'));
}
async function shot(name:string) {await settled(); await page.screenshot({path:path.join(output, name+'.png')});}
async function until(predicate:()=>Promise<boolean>) {
  for (let index=0; index<100; index++) {
    if (await predicate()) return;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  throw new Error('保存后的服务器数据未符合预期');
}
async function go(route:string, marker:string) {
  await page.evaluate(route => {location.hash = '#'+route;}, route);
  await text(marker).waitFor(); await settled();
}
const picture = path.join(root, 'reports/test-image.png');
const secondPicture = path.join(output, 'second-image.png');
await writeFile(secondPicture, await readFile(picture));
let passed = false;
try {
  await page.goto(base + '/#/home/home-manage');
  await text('主页模版').waitFor(); await settled();
  const capabilities = await page.evaluate(() => ({secureContext:isSecureContext, nativeUuid:typeof crypto.randomUUID}));
  await page.locator('img').filter({visible:true}).evaluateAll(images => images.find(image => image.className.includes('h-[110px]'))?.click());
  await page.getByPlaceholder('请输入主页名称').fill('网页验收工作室');
  await page.getByPlaceholder('请输入主页简介').fill('网页配置验收\n刷新后保留');
  if (!await page.getByPlaceholder('请输入联系电话').count()) await text('添加电话').click();
  await page.getByPlaceholder('请输入联系电话').first().fill('13800138000');
  await page.getByPlaceholder('请输入联系微信').fill('folio-web-qa');
  await page.getByRole('button', {name:'确定', exact:true}).click();
  await page.mouse.move(1200, 950);
  await page.getByPlaceholder('请输入主页名称').waitFor({state:'hidden'});
  await page.reload(); await text('主页模版').waitFor(); await settled();
  const profile = await rpc('homeBasic/getCurrentLogin');
  assert.equal(profile.name, '网页验收工作室');
  assert.equal(profile.synopsis, '网页配置验收\n刷新后保留');
  assert.equal(profile.contactMobile, '13800138000');
  assert.equal(profile.wechatNumber, 'folio-web-qa');
  await shot('01-profile');
  checks.push('主页名称、简介、电话和微信经正常界面保存并刷新回填');

  await text('导航菜单').click();
  const menuInputs = page.locator('.el-input__inner:visible');
  await menuInputs.nth(2).waitFor();
  await menuInputs.nth(0).fill('首页');
  await menuInputs.nth(1).fill('摄影作品');
  await page.getByRole('button', {name:'保存并发布', exact:true}).click();
  await page.mouse.move(1200,950);
  await until(async () => (await rpc('navigationMenu/getCurrentLogin')).some((menu:any)=>menu.name==='摄影作品'));
  await page.reload(); await text('导航菜单').click();
  await page.locator('.el-input__inner:visible').nth(1).waitFor();
  assert.equal(await page.locator('.el-input__inner:visible').nth(1).inputValue(), '摄影作品');
  await shot('02-navigation');
  checks.push('导航菜单名称保存并刷新回填');

  await text('首页内容').click();
  await text('主页封面').click();
  await page.locator('.app-modal-panel:visible input[type=file]').first().setInputFiles(picture);
  await page.locator('.app-modal-panel:visible img[src^="blob:"]').first().waitFor();
  await page.getByRole('button', {name:'保存', exact:true}).last().click();
  await page.mouse.move(1200,950);
  await until(async () => (await rpc('homeCoverVideo/getCurrentLogin')).homeCoverInfos.length > 0);
  await page.locator('.app-modal-panel:visible').waitFor({state:'hidden'});
  await page.reload(); await text('首页内容').click(); await shot('03-cover');
  const covers = (await rpc('homeCoverVideo/getCurrentLogin')).homeCoverInfos;
  assert.equal((await fetch(covers[0].url)).status,200);
  checks.push('首页封面实际选择、上传、保存与刷新展示');

  await text('品牌介绍').first().click();
  await page.getByPlaceholder('请输入标题').fill('网页品牌故事');
  await page.getByPlaceholder('请输入副标题').fill('Our photography');
  await page.getByPlaceholder('填写品牌介绍，如从业多少年，主营项目，优势等').fill('品牌正文第一行\n品牌正文第二行');
  const uploadTiles = page.locator('.el-image-bg:has(img[src*="/Upload-Picture"])');
  const chooser = page.waitForEvent('filechooser');
  await uploadTiles.first().click();
  await (await chooser).setFiles(picture);
  await text('封面裁剪').waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('.cropper-crop-box')].some(box => box.offsetWidth > 0 && box.offsetHeight > 0 && Boolean(box.querySelector<HTMLImageElement>('img')?.naturalWidth)));
  const crop = page.getByRole('button', {name:'确定', exact:true});
  await crop.click();
  await text('封面裁剪').waitFor({state:'hidden'});
  const galleryChooser = page.waitForEvent('filechooser');
  await uploadTiles.last().click();
  await (await galleryChooser).setFiles(picture);
  await page.locator('img[src^="blob:"]').first().waitFor();
  await page.getByRole('button', {name:'保存并发布', exact:true}).click();
  await page.mouse.move(1200,950);
  await until(async () => (await rpc('imageText/getCurrentLogin')).synopsis === '品牌正文第一行\n品牌正文第二行');
  const brand = await rpc('imageText/getCurrentLogin');
  assert(brand.coverImage);
  assert.equal(brand.imageTextDetailsInfos.length,1);
  await page.reload(); await text('品牌介绍').first().click();
  await page.getByPlaceholder('请输入标题').waitFor();
  assert.equal(await page.getByPlaceholder('请输入标题').inputValue(),'网页品牌故事');
  assert.equal(await page.getByPlaceholder('填写品牌介绍，如从业多少年，主营项目，优势等').inputValue(),'品牌正文第一行\n品牌正文第二行');
  await shot('04-brand');
  checks.push('品牌标题、正文、封面及图库实际上传、发布和刷新回填');

  await text('主页模版').click();
  await text('拾梦').locator('..').click();
  await until(async () => (await rpc('template/currentLogin/use')).templateId === 1);
  await page.reload(); await text('主页模版').waitFor();
  assert.equal((await rpc('template/currentLogin/use')).templateId,1);
  await text('作品布局').click();
  await text('双列适应').click();
  await until(async () => (await rpc('config/queryUserLayoutType')).configValue === '3');
  await page.reload(); await text('作品布局').click(); await text('双列适应').waitFor();
  assert.equal((await rpc('config/queryUserLayoutType')).configValue,'3');
  await shot('05-template-layout');
  checks.push('模板切换与作品布局经正常界面保存并刷新保留');

  await go('/home/work-manage','新建作品');
  await text('新建作品').click();
  await page.getByPlaceholder('输入作品名称').fill('网页上传验收作品');
  await text('点击或拖拽图片/文件夹到此处上传').click();
  const files = page.waitForEvent('filechooser');
  await text('选择照片').click();
  await (await files).setFiles([picture, secondPicture]);
  await text('立即上传').click();
  await text('详情布局：单列').waitFor();
  await page.locator('.up-progress .el-badge__content').waitFor({state:'hidden', timeout:60000});
  await page.getByRole('button',{name:'保存',exact:true}).first().click();
  await text('保存成功！').waitFor();
  await page.waitForFunction(() => {const image=document.querySelector<HTMLImageElement>('img[alt="分享码"]'); return Boolean(image?.naturalWidth);});
  await text('退出').click(); await text('网页上传验收作品').waitFor();
  await page.reload(); await text('网页上传验收作品').waitFor(); await settled();
  const works = await rpc('opus/getCurrentLogin');
  const work = works.items.find((item:any)=>item.name==='网页上传验收作品');
  assert.equal(work?.opusDetailsInfos.length, 2);
  for(const media of work.opusDetailsInfos) assert.equal((await fetch(media.url)).status,200);
  await page.waitForFunction(() => [...document.images].some(image => image.src.includes('/yingji/published/') && image.naturalWidth > 0));
  await shot('05-work');
  checks.push('作品选择多图、上传、保存、列表重载及服务器图片读取');
  assert.equal(await page.evaluate(()=>localStorage.getItem('yingji.workspace.v1')),null);
  assert.deepEqual(errors,[]);
  assert.deepEqual(failures,[]);
  await writeFile(path.join(output,'capabilities.json'),JSON.stringify(capabilities,null,2));
  passed = true;
} catch(error) {
  await page.screenshot({path:path.join(output,'failure.png')});
  await writeFile(path.join(output,'failure.txt'),String(error)+'\n'+await page.locator('body').innerText());
  throw error;
} finally {
  await writeFile(path.join(output,'verification.json'),JSON.stringify({passed,live,engine,checks,errors,failures},null,2));
  await browser.close();
  await fixture?.close();
}
console.log(JSON.stringify({passed,live,checks}));
