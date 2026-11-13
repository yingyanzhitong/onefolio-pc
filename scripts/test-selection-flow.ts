import {chromium, type Page} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {seedDesktop} from '../../onefolio/backend/test/native-model.mjs';
import {workspace, capacityFixture} from './fidelity/fixtures';

const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const output = 'reports/selection-migration';
await mkdir(output, {recursive: true});
const backend = await startDesktopFixture({wechat: true});
backend.env.WEB_APP_URL = base + '/';
await backend.seed(workspace(true));
const browser = await chromium.launch({channel: 'chrome', headless: true});
const checks: string[] = [], errors: string[] = [], publicRequests: {path: string; authenticated: boolean}[] = [];
const diagnostics: string[] = [];
const contexts: any[] = [];
let active: Page | undefined;
async function rpc(endpoint: string, data?: unknown) {
  const response = await fetch(backend.url + '/v1/desktop/' + endpoint, {method: data === undefined ? 'GET' : 'POST',
    headers: {authorization: 'Bearer ' + backend.token, ...(data === undefined ? {} : {'content-type': 'application/json'})},
    ...(data === undefined ? {} : {body: JSON.stringify(data)})});
  const value = await response.json();
  assert.equal(response.status, 200, JSON.stringify(value)); return value.data;
}
async function context(owner = false, width = 1440) {
  const c = await browser.newContext({viewport: {width, height: 960}, acceptDownloads: true}); contexts.push(c);
  const bootstrap = owner ? (await readFile('scripts/fidelity/browser-fixture.js', 'utf8'))
    .replace("localStorage.setItem('onefolio.mode', 'local');", '')
    .replace("'folio-fidelity-fixture'", JSON.stringify(backend.token)) : '';
  await c.addInitScript({content: `window.__FIDELITY_SEED__=${JSON.stringify(workspace(true))};window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};
    ${bootstrap}
    localStorage.setItem('onefolio.mode','server');localStorage.setItem('onefolio.apiBase',${JSON.stringify(backend.url)});
    localStorage.setItem('onefolio.theme','light');localStorage.setItem('yingji.session.disabled','1');`});
  await c.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === backend.url || url.origin === new URL(base).origin || !['http:', 'https:'].includes(url.protocol)) return route.continue();
    return route.abort();
  });
  const p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', error => errors.push(error.message));
  p.on('console', message => {if(['error','warning'].includes(message.type())) diagnostics.push(message.text().slice(0, 600));});
  if (!owner) p.on('request', request => {const url = new URL(request.url()); if (url.origin === backend.url)
    publicRequests.push({path: url.pathname, authenticated: !!request.headers().authorization});});
  return p;
}
const visible = (p: Page, text: string) => p.getByText(text, {exact: true}).filter({visible: true}).first();
async function until(predicate: () => Promise<boolean>) {for(let i = 0; i < 100; i++) {if(await predicate()) return; await new Promise(resolve => setTimeout(resolve, 100));} throw new Error('业务状态未更新');}
async function shot(p: Page, name: string) {await p.screenshot({path: `${output}/${name}.png`, fullPage: true});}
try {
  await rpc('selectPhoto/edit', {id: 1, name: '选片闭环验收', optionalTotal: 1, addPhotoAmount: 25, passwordAccessSwitch: 0, password: '2468', noteSwitch: 1,
    labelSwitch: 1, labelContent: '调亮;入册', allowDownloadDp: 2, allowDownloadJx: 1, watermarkSwitch: 1, watermarkType: 1,
    watermarkContent: '片刻留光 · 选片样片', transparency: 35, fontsize: 20, screenshotSwitch: 0});
  const owner = active = await context(true);
  await owner.goto(base + '/#/home/select');
  await owner.getByRole('button', {name: '新建项目', exact: true}).click();
  await owner.getByPlaceholder('输入项目名称').fill('原版默认创建验收');
  await owner.getByRole('dialog', {name: '新建项目', exact: true}).getByRole('button', {name: '确定', exact: true}).click();
  await owner.waitForURL(/selectInfo.*id=/);
  const createdId = new URLSearchParams(owner.url().split('?')[1]).get('id'); assert(createdId && createdId !== '1');
  const created = await rpc('selectPhoto/getByIdV2', {id: createdId}); assert.equal(created.name, '原版默认创建验收'); assert.match(created.password, /^\d{4}$/);
  await owner.reload(); await visible(owner, '原版默认创建验收').waitFor();
  await owner.getByRole('button', {name: '返回', exact: true}).click();
  checks.push('原版新建项目默认字段、自动访问密码、详情链接刷新保持项目');
  await visible(owner, '选片闭环验收').click();
  await visible(owner, '全部底片').waitFor();
  await shot(owner, 'owner-before-upload');
  // The real upload uses the original picker, browser compression and the COS
  // staging/publish protocol. Only the object storage transport is isolated.
  if (!await owner.getByRole('button', {name: '选择照片', exact: true}).isVisible())
    await owner.locator('.el-dropdown-link').filter({visible: true}).first().click();
  const chooser = owner.waitForEvent('filechooser');
  await visible(owner, '选择照片').click();
  await (await chooser).setFiles({name: '02-真实上传.png', mimeType: 'image/png', buffer: await readFile('reports/test-image.png')});
  await owner.getByRole('button', {name: '立即上传', exact: true}).click();
  await until(async () => (await rpc('selectPhoto/getByIdV2', {id: 1})).oriPicTotal === 2);
  checks.push('电脑端真实图片选择、处理、COS暂存确认和底片记录保存');
  await owner.reload(); await visible(owner, '全部底片').waitFor();
  await owner.getByRole('button', {name: '提交选片', exact: true}).click();
  await until(async () => (await rpc('selectPhoto/getByIdV2', {id: 1})).status === 2);
  await owner.getByRole('button', {name: '分享客户选片', exact: true}).click();
  await visible(owner, '电脑端').click();
  await shot(owner, 'owner-web-share');
  const share = await rpc('selectPhoto/generateQrCode', {id: 1});
  const cached = await owner.evaluate(() => window.onefolioSelectionShares?.['1']);
  assert(cached?.url.startsWith(base + '/#/selection/'));
  assert.equal(typeof share, 'string');
  checks.push('原版手机码与电脑分享入口，浏览器链接指向公开选片路由');
  const url = cached!.url;
  const customer = active = await context();
  await customer.goto(url);
  await customer.getByPlaceholder('选片密码').fill('wrong');
  await customer.getByRole('button', {name: '进入选片'}).click();
  await visible(customer, '选片密码不正确').waitFor();
  await customer.getByPlaceholder('选片密码').fill('2468');
  await customer.getByRole('button', {name: '进入选片'}).click();
  await customer.locator('.customer-photo').first().waitFor();
  assert.equal(await customer.locator('.customer-photo').count(), 2);
  await customer.locator('.customer-photo-preview').first().click();
  await customer.locator('#selection-photo-note').fill('请保留肤色，提亮背景');
  await customer.getByRole('button', {name: '入册', exact: true}).click();
  await customer.getByRole('button', {name: '保存备注并选中'}).click();
  await customer.locator('.customer-photo').nth(1).getByRole('button', {name: '选择', exact: true}).click();
  await customer.reload(); await customer.locator('.customer-photo').first().waitFor();
  assert.equal(await customer.locator('.customer-photo.is-selected').count(), 2);
  await visible(customer, '请保留肤色，提亮背景').waitFor();
  await customer.getByRole('button', {name: '已选照片', exact: true}).click();
  await customer.locator('.customer-photo').nth(1).waitFor();
  await shot(customer, 'customer-selected-light');
  checks.push('匿名客户密码验证、大图预览、水印、备注标记、选择与刷新草稿恢复');
  await customer.getByRole('button', {name: '提交选片', exact: true}).click();
  await customer.locator('.element-system-confirm').getByText('加片金额 ¥25.00', {exact: false}).waitFor();
  await customer.locator('.element-system-confirm').getByRole('button', {name: '取消', exact: true}).click();
  await customer.locator('.element-system-confirm').waitFor({state: 'hidden'});
  assert.equal((await rpc('selectPhoto/getByIdV2', {id: 1})).status, 2);
  // Lose the first successful receipt, then retry with the same saved key.
  let dropped = false;
  await customer.route('**/v1/public/selections/*/submit', async route => {
    if (dropped) return route.continue(); dropped = true;
    await route.fetch(); await route.abort('connectionreset');
  });
  async function submit() {
    await customer.locator('.customer-selection-footer').getByRole('button', {name: '提交选片', exact: true}).click();
    await customer.locator('.element-system-confirm').getByRole('button', {name: '提交选片', exact: true}).click();
  }
  await submit(); await customer.locator('.customer-error').waitFor();
  assert.equal((await rpc('selectPhoto/getByIdV2', {id: 1})).status, 3);
  await submit(); await visible(customer, '选片已提交，摄影师可以查看您的备注和标记。').waitFor();
  assert.equal(await backend.db.prepare('SELECT count(*) n FROM selection_submissions').first('n'), 1);
  checks.push('加片确认取消、成功回执丢失后的同编号重试、幂等提交和待精修状态');
  active = owner;
  await owner.reload(); await visible(owner, '选片结果').click();
  await visible(owner, '请保留肤色，提亮背景').waitFor();
  const download = owner.waitForEvent('download');
  await owner.getByRole('button', {name: '导出选片名', exact: true}).click();
  const exported = await download;
  const file = await exported.path(); assert(file);
  const names = await readFile(file, 'utf8'); assert.equal(names.trim().split('\n').length, 2); assert(names.includes('入册'));
  await shot(owner, 'owner-selected-result');
  checks.push('摄影师查看已选结果、备注与标记，导出完整选片文件名');
  await owner.evaluate(async () => {
    const directory = await (await navigator.storage.getDirectory()).getDirectoryHandle('selection-originals', {create: true});
    for (const name of ['婚礼样本.JPG', '02-真实上传.ARW']) {
      const writable = await (await directory.getFileHandle(name, {create: true})).createWritable();
      await writable.write('original-bytes:' + name); await writable.close();
    }
    Object.defineProperty(directory, 'requestPermission', {value: async () => 'granted'});
    Object.assign(window, {showDirectoryPicker: async () => directory, __selectionTestDirectory: directory});
  });
  await owner.getByRole('button', {name: '快速分片', exact: true}).click();
  const matching = owner.getByRole('dialog', {name: '快速分片', exact: false});
  await matching.getByText('底片', {exact: true}).click();
  await matching.getByText('将备注和标签加入到文件名中', {exact: true}).locator('..').locator('.reset-checkbox').click();
  await matching.getByRole('button', {name: '开始分片', exact: true}).click();
  await matching.getByText('已完成分片', {exact: true}).waitFor();
  const copied = await owner.evaluate(async () => {
    const source = (window as any).__selectionTestDirectory;
    const destination = await source.getDirectoryHandle('选片闭环验收-已选片');
    const files: Record<string, string> = {};
    for await (const entry of destination.values()) files[entry.name] = await (await entry.getFile()).text();
    return {files, original: await (await (await source.getFileHandle('02-真实上传.ARW')).getFile()).text()};
  });
  assert.equal(Object.keys(copied.files).length, 2); assert(Object.keys(copied.files).some(name => name.includes('入册') && name.includes('请保留肤色')));
  assert(Object.values(copied.files).includes('original-bytes:02-真实上传.ARW')); assert.equal(copied.original, 'original-bytes:02-真实上传.ARW');
  await shot(owner, 'owner-file-matching');
  await matching.locator('.el-dialog__headerbtn').click();
  checks.push('原版快速分片控件匹配JPG/RAW、按备注标记命名、实际目录复制且原字节不变');
  // Larger pages and late-page selection are tested using the same HTTP API,
  // not a stubbed renderer response.
  for(let n = 0; n < 75; n++) await seedDesktop(backend.db, 'demo', 'selectPhotoDetail', 'late-' + n, {
    id: 'late-' + n, selectPhotoId: '1', type: 0, name: `late-${String(n).padStart(3, '0')}.png`, picUrl: backend.url + '/fixture.png',
    createTime: '2026-11-13T12:00:00Z',
  });
  await rpc('selectPhoto/reopen', {id: 1, preserveSelected: false});
  await customer.reload(); await customer.locator('.customer-photo').first().waitFor();
  assert.equal(await customer.locator('.customer-photo.is-selected').count(), 0);
  await customer.getByRole('button', {name: '加载更多', exact: true}).click();
  await customer.locator('.customer-photo').nth(76).waitFor();
  await customer.locator('.customer-photo').last().getByRole('button', {name: '选择', exact: true}).click();
  await customer.getByRole('button', {name: '已选照片', exact: true}).click();
  await until(async () => await customer.locator('.customer-photo').count() === 1);
  checks.push('重新选片清记录不删底片、旧草稿轮次隔离、跨页已选筛选');
  await submit(); await visible(customer, '选片已提交，摄影师可以查看您的备注和标记。').waitFor();
  await rpc('selectPhoto/reopen', {id: 1, preserveSelected: true});
  await customer.reload(); await customer.locator('.customer-photo').first().waitFor();
  assert.equal((await rpc('selectPhoto/getByIdV2', {id: 1})).selectedTotal, 1);
  await submit(); await visible(customer, '选片已提交，摄影师可以查看您的备注和标记。').waitFor();
  active = owner;
  await owner.reload(); await visible(owner, '精修照片').click();
  if (!await owner.getByRole('button', {name: '选择照片', exact: true}).isVisible())
    await owner.locator('.el-dropdown-link').filter({visible: true}).first().click();
  const retouchedChooser = owner.waitForEvent('filechooser'); await visible(owner, '选择照片').click();
  await (await retouchedChooser).setFiles({name: '交付精修.png', mimeType: 'image/png', buffer: await readFile('reports/test-image.png')});
  await owner.getByRole('button', {name: '立即上传', exact: true}).click();
  await until(async () => (await rpc('selectPhoto/getByIdV2', {id: 1})).jxPicTotal === 1);
  await owner.reload(); await visible(owner, '精修照片').click();
  await owner.getByRole('button', {name: '提交精修', exact: true}).click();
  await until(async () => (await rpc('selectPhoto/getByIdV2', {id: 1})).status === 4);
  active = customer;
  await customer.reload(); await customer.getByRole('button', {name: '精修照片', exact: true}).click();
  await visible(customer, '交付精修.png').waitFor();
  await customer.locator('.customer-photo-preview').first().click();
  const customerDownload = customer.waitForEvent('download');
  await customer.getByRole('button', {name: '下载照片', exact: true}).click();
  assert.equal((await customerDownload).suggestedFilename(), '交付精修.png');
  await shot(customer, 'customer-delivery-preview');
  checks.push('保留记录重选、电脑端精修图片实际上传与提交、客户交付可见性和受权下载');
  const mobile = active = await context(false, 390); await mobile.goto(url);
  await mobile.getByPlaceholder('选片密码').fill('2468'); await mobile.getByRole('button', {name: '进入选片'}).click();
  await mobile.locator('.customer-photo').first().waitFor();
  await mobile.getByRole('button', {name: '暗色', exact: true}).click();
  await shot(mobile, 'customer-mobile-dark');
  assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  checks.push('390px手机网页暗色布局、无横向溢出');
  await rpc('selectPhoto/updateStatus', {id: 1, status: 5});
  await customer.reload(); await visible(customer, '已完成').waitFor();
  await rpc('selectPhoto/remove', {id: 1});
  await customer.reload(); await visible(customer, '选片链接不存在或已到期，请联系摄影师').waitFor();
  checks.push('项目完成状态和删除后分享链接撤销');
  for(let n = 0; n < 451; n++) await seedDesktop(backend.db, 'demo', 'selectPhotoDetail', 'selected-' + n, {
    id: 'selected-' + n, selectPhotoId: createdId, type: 0, name: `选中-${n}.jpg`, picUrl: backend.url + '/fixture.png',
    isSelected: 1, labelContent: n === 450 ? '后页标签' : '', createTime: '2026-11-13T00:00:00Z',
  });
  await rpc('selectPhoto/edit', {id: createdId, name: '原版默认创建验收', labelSwitch: 1, labelContent: '后页标签'});
  await rpc('selectPhoto/updateStatus', {id: createdId, status: 3});
  active = owner;
  await owner.goto(base + '/#/home/select'); await visible(owner, '原版默认创建验收').click();
  await visible(owner, '后页标签 1').click(); await visible(owner, '选中-450.jpg').waitFor();
  const completeExport = owner.waitForEvent('download'); await owner.getByRole('button', {name: '导出选片名', exact: true}).click();
  assert.equal((await readFile((await (await completeExport).path())!, 'utf8')).trim().split('\n').length, 451);
  await shot(owner, 'owner-late-label-filter');
  checks.push('451张已选结果的完整标签统计、末页标签筛选与全量文件名导出');
  await visible(owner, '全部底片').click();
  if (!await owner.getByRole('button', {name: '选择照片', exact: true}).isVisible())
    await owner.locator('.el-dropdown-link').filter({visible: true}).first().click();
  const duplicateChooser = owner.waitForEvent('filechooser'); await visible(owner, '选择照片').click();
  await (await duplicateChooser).setFiles({name: '选中-450.jpg', mimeType: 'image/jpeg', buffer: await readFile('reports/test-image.png')});
  await visible(owner, '已过滤存在的重复图片').waitFor();
  assert(await owner.getByRole('button', {name: '立即上传', exact: true}).isDisabled());
  checks.push('上传预览读取所有照片后去重，末页重复文件不进入上传队列');
  assert(publicRequests.every(request => !request.authenticated), '公开选片不能携带摄影师凭证');
  assert(publicRequests.every(request => request.path.startsWith('/v1/public/') || request.path.startsWith('/fixture') || request.path.startsWith('/yingji/')), '客户页不能加载管理接口');
  assert.deepEqual(errors, []);
  checks.push('客户入口无摄影师登录要求、无管理接口与凭证泄露、无页面脚本错误');
  await writeFile(output + '/browser-flow.json', JSON.stringify({passed: true, checks, errors}, null, 2));
  console.log(JSON.stringify({passed: true, checks}, null, 2));
} catch(error) {
  if(active) diagnostics.push(JSON.stringify(await active.evaluate(async () => {
    const module = await import('/renderer/assets/index-H5P69xwE.js'); const store = module.u();
    const card = document.querySelector('.work-card') as any;
    return {vipInfo: store.vipInfo, member: store.vipDetailInfo, previewProps: card?.__vueParentComponent?.props};
  }).catch(() => null)));
  await writeFile(output + '/browser-diagnostics.json', JSON.stringify(diagnostics, null, 2));
  if(active) {await shot(active, 'browser-failure').catch(() => {}); await writeFile(output + '/browser-failure.txt', await active.locator('body').innerText());}
  await writeFile(output + '/browser-flow.json', JSON.stringify({passed: false, checks, errors, failure: String(error)}, null, 2)); throw error;
} finally {for(const c of contexts) await c.close(); await browser.close(); await backend.close();}
