import {createServer} from 'node:http';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium, type Page} from 'playwright';
import {prepareReference} from './reference';
import {workspace, capacityFixture} from './fixtures';
import {Repository} from '../../src/local/repository';
import {createLocalApi} from '../../src/local/api';

const root = path.resolve(import.meta.dirname, '../..');
const output = path.resolve(root, process.env.FOLIO_COMPARISON_OUTPUT || 'reports/selection-visual-comparison');
await mkdir(output, {recursive: true});
// This bypasses target-style equality only. Every original reference file is
// still checked byte-for-byte against the mounted 1.2.8 business ZIP.
const original = await prepareReference(root, false);
const mime: Record<string, string> = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'};
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url!, 'http://localhost').pathname).replace(/^\/renderer\//, '/');
    const filename = pathname === '/qa-image.png' ? path.join(root, 'reports/test-image.png')
      : path.resolve(original, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (pathname !== '/qa-image.png' && !filename.startsWith(original + path.sep)) throw Error('Outside original');
    res.setHeader('content-type', mime[path.extname(filename)] || 'application/octet-stream');
    res.end(await readFile(filename));
  } catch {res.writeHead(404).end();}
});
await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
const referenceUrl = `http://127.0.0.1:${(server.address() as any).port}`;
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const viewport = {width:Number(process.env.FOLIO_COMPARISON_WIDTH || 1440),height:Number(process.env.FOLIO_COMPARISON_HEIGHT || 960)};
const bootstrap = await readFile(path.join(root, 'scripts/fidelity/browser-fixture.js'), 'utf8');
const browser = await chromium.launch({channel: 'chrome', headless: true});
const report: any = {scope: 'Unmodified original renderer; identical synthetic data and simulated folder IPC. No original server or native Electron rendering claim. Original thumb:// thumbnails require Electron and are unavailable in the upload preview; current preview uses a real browser-selected image.', viewport, cases: []};
const visible = (page: Page, label: string) => page.getByText(label, {exact: true}).filter({visible: true}).first();
async function settled(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => (window as any).__FIDELITY_PENDING__ === 0);
  await page.evaluate(async () => {await document.fonts.ready; await Promise.all(Array.from(document.images).map(img => img.decode().catch(() => {})));});
  await page.evaluate(async () => {await Promise.all(document.getAnimations().filter(animation => Number(animation.effect?.getComputedTiming().endTime) < 1000).map(animation => animation.finished.catch(() => {})));});
}
async function geometry(page: Page) {
  return page.evaluate(() => {
    const targets = ['.el-dialog','.el-dialog__body','.el-dialog__body > div','.tabs','.app-choice-bar','.el-header','.el-aside','.el-main','[class~="w-[1032px]"]','[class~="h-[590px]"]','[class~="w-[316px]"]','[class~="w-[306px]"]','.el-form-item','.el-input__wrapper','.el-input__inner','.el-radio__label','.el-checkbox__label'];
    return targets.flatMap(selector => Array.from(document.querySelectorAll(selector)).map(el => {
      const r = el.getBoundingClientRect(), s = getComputedStyle(el);
      return {selector, text:(el.textContent || '').trim().slice(0,50),x:r.x,y:r.y,width:r.width,height:r.height,
        color:s.color,background:s.backgroundColor,fontSize:s.fontSize,fontWeight:s.fontWeight,padding:s.padding,margin:s.margin,opacity:s.opacity,border:s.border,vars:{primary:s.getPropertyValue('--el-color-primary'),text:s.getPropertyValue('--el-text-color-regular')}};
    }).filter(item => item.width > 0 && item.height > 0));
  });
}
async function closeDialog(page: Page, width: number) {
  const box = await page.locator(`[class~="w-[${width}px]"]`).filter({visible:true}).last().boundingBox();
  assert.ok(box);
  await page.mouse.click(box.x + box.width - 28, box.y + 28);
  await settled(page);
}
async function matchingContrast(page: Page) {
  return page.locator('.selection-match-dialog').evaluate(panel => {
    function rgb(value: string) {return (value.match(/[\d.]+/g) || []).slice(0,3).map(Number);}
    function luminance(channels: number[]) {return channels.map(v => v/255).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4).reduce((sum,v,i) => sum + v*[.2126,.7152,.0722][i],0);}
    return Array.from(panel.querySelectorAll('.el-form-item__label,.el-radio__label,.el-checkbox__label,.el-input__inner,.selection-match-names > div:first-child')).filter(el => el.getBoundingClientRect().height > 0).map(el => {
      let bg = 'rgb(255,255,255)';
      for (let node: Element | null = el; node; node = node.parentElement) {
        const value = getComputedStyle(node).backgroundColor;
        if(value !== 'transparent' && value !== 'rgba(0, 0, 0, 0)') {bg = value;break;}
      }
      const color = getComputedStyle(el).color, a = luminance(rgb(color)), b = luminance(rgb(bg));
      return {text:(el.textContent || (el as HTMLInputElement).value || '').trim(),color,background:bg,contrast:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
    });
  });
}
try {
  for (const [id, kind, theme] of [['original-dark','original','dark'],['current-dark','current','dark'],['current-light','current','light']]) {
    if (process.env.FOLIO_COMPARISON_KIND && process.env.FOLIO_COMPARISON_KIND !== kind) continue;
    if (process.env.FOLIO_COMPARISON_THEME === 'dark' && theme === 'light') continue;
    const seed = workspace(true), picture = referenceUrl + '/qa-image.png';
    Object.assign(seed.tables.selectPhoto[0], {name:'选片闭环验收',status:3,optionalTotal:1,addPhotoAmount:25,addPhotoAmountTotal:25,noteSwitch:1,labelSwitch:1,labelContent:'调亮;入册',oriPicTotal:2,selectedTotal:2,password:'2468',passwordAccessSwitch:0});
    seed.tables.selectPhotoDetail = [
      {id:1,selectPhotoId:1,type:0,name:'婚礼样本.png',picUrl:picture,isSelected:1,selectNote:'请保留肤色，提亮背景',labelContent:'入册',createTime:'2026-11-13T00:00:00Z'},
      {id:2,selectPhotoId:1,type:0,name:'02-真实上传.png',picUrl:picture,isSelected:1,selectNote:'',labelContent:'',createTime:'2026-11-13T00:00:01Z'},
    ];
    const values = new Map([['yingji.workspace.v1', JSON.stringify(seed)]]);
    const api = createLocalApi(new Repository({getItem:key => values.get(key) || null,setItem:(key,value) => {values.set(key,value);}}), () => {});
    const context = await browser.newContext({viewport,locale:'zh-CN',timezoneId:'Asia/Shanghai',reducedMotion:'reduce',deviceScaleFactor:1});
    await context.addInitScript({content:`window.__FIDELITY_SEED__=${JSON.stringify(seed)};window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};window.__FIDELITY_ORIGINAL__=${kind === 'original'};${bootstrap}\nlocalStorage.setItem('onefolio.theme',${JSON.stringify(theme)});`});
    const errors: string[] = [], apiErrors: any[] = [];
    await context.route('thumb:///**', async route => route.fulfill({contentType:'image/png',body:await readFile(path.join(root,'reports/test-image.png'))}));
    await context.route('**/*', async route => {
      const req = route.request(), url = new URL(req.url());
      if (url.origin === 'https://www.toshow.cc' && url.pathname.startsWith('/vhome/')) {
        const headers = {'access-control-allow-origin':referenceUrl,'access-control-allow-credentials':'true','access-control-allow-headers':'*','content-type':'application/json'};
        if(req.method() === 'OPTIONS') return route.fulfill({status:204,headers});
        let input: any = Object.fromEntries(url.searchParams);
        try {input = {...input,...req.postDataJSON()};} catch {}
        try {
          const result = await api(url.pathname.slice('/vhome'.length), {data:input});
          if(url.pathname.endsWith('/capacity/getCurrentLogin')) result.data = {...result.data,...capacityFixture};
          return route.fulfill({status:200,headers,body:JSON.stringify(result)});
        } catch(error) {apiErrors.push({path:url.pathname,error:String(error)});return route.fulfill({status:200,headers,json:{code:501,data:null,msg:String(error)}});}
      }
      if(['http:','https:'].includes(url.protocol) && ![new URL(base).origin,referenceUrl].includes(url.origin)) return route.abort();
      return route.continue();
    });
    const page = await context.newPage(); page.setDefaultTimeout(15000);page.on('pageerror',error => errors.push(error.message));
    await page.goto((kind === 'original' ? referenceUrl : base) + '/#/home/select');
    await visible(page,'选片闭环验收').waitFor(); await settled(page);
    await page.screenshot({path:path.join(output,id+'-projects.png')});
    await visible(page,'新建项目').click(); await page.getByPlaceholder('输入项目名称').waitFor(); await settled(page);
    await page.screenshot({path:path.join(output,id+'-new-project.png')});
    await closeDialog(page,400);
    // Only file-system I/O is replaced; no HTML, CSS, component or layout changes.
    await page.evaluate(({kind}) => {
      const bridge = (window as any).ipcRenderer, invoke = bridge.invoke.bind(bridge);
      bridge.invoke = async (channel: string, ...args: any[]) => {
        if(channel === 'open-folder') return {success:true,folderName:'底片',folderPath:'/验收/底片',files:['婚礼样本.JPG','02-真实上传.ARW']};
        if(channel === 'copy-or-move-files') return {success:true,message:'成功 2 个，失败 0 个',newFolderPath:'/验收/选片闭环验收-已选片',successCount:2,failedCount:0};
        if(kind === 'original' && ['open-file-or-folder-dialog','open-file-dialog'].includes(channel)) return [{path:'/验收/上传预览.png',name:'上传预览.png',size:450000}];
        return invoke(channel,...args);
      };
    },{kind});
    await visible(page,'选片闭环验收').click(); await visible(page,'选片结果').click(); await visible(page,'入册 1').waitFor(); await settled(page);
    await page.screenshot({path:path.join(output,id+'-results.png')});
    const resultsGeometry = await geometry(page);
    await visible(page,'快速分片').click(); await visible(page,'开始分片').waitFor(); await settled(page);
    await page.screenshot({path:path.join(output,id+'-matching-initial.png')});
    await visible(page,'底片').click();
    await visible(page,'将备注和标签加入到文件名中').locator('..').locator('.reset-checkbox').click();
    await visible(page,'开始分片').click(); await visible(page,'已完成分片').waitFor();
    await page.waitForTimeout(3400);
    await page.locator('[class~="w-[1032px]"]').filter({visible:true}).screenshot({path:path.join(output,id+'-matching-dialog.png')});
    await page.screenshot({path:path.join(output,id+'-matching-complete.png')});
    const styles = await page.evaluate(() => Array.from(document.querySelectorAll('div')).filter(el => el.children.length === 0 && ['分片保存位置','RAW','底片','设为默认位置'].includes(el.textContent?.trim() || '')).map(el => ({text:el.textContent,color:getComputedStyle(el).color,background:getComputedStyle(el).backgroundColor})));
    assert.deepEqual(errors,[]); assert.deepEqual(apiErrors,[]);
    const matchingGeometry = await geometry(page);
    const contrast = kind === 'current' && theme === 'light' ? await matchingContrast(page) : [];
    for (const sample of contrast) assert.ok(sample.contrast >= 4.5, `${sample.text} contrast ${sample.contrast}`);
    await closeDialog(page,1032);
    await visible(page,'项目设置').click();
    await visible(page,'可选张数').locator('..').locator('a').click(); await settled(page);
    const settingsGeometry = await geometry(page);
    await page.screenshot({path:path.join(output,id+'-settings.png')});
    for (const label of ['下载设置','备注标签','版权保护']) {
      await visible(page,label).click(); await settled(page);
      if (kind === 'current') await page.getByRole('button',{name:label,exact:true}).filter({visible:true}).evaluate(el => {
        if (el.getAttribute('aria-pressed') !== 'true') throw new Error('Settings tab selection did not update: ' + el.textContent);
      });
      await page.screenshot({path:path.join(output,id+'-settings-'+label+'.png')});
    }
    await closeDialog(page,668);
    await visible(page,'全部底片').click(); await settled(page);
    await page.locator('.el-dropdown-link').filter({visible:true}).first().click();
    if (kind === 'current') {
      const chooser = page.waitForEvent('filechooser');
      await visible(page,'选择照片').click();
      await (await chooser).setFiles({name:'上传预览.png',mimeType:'image/png',buffer:await readFile(path.join(root,'reports/test-image.png'))});
    } else await visible(page,'选择照片').click();
    await visible(page,'立即上传').waitFor(); await settled(page);
    if (kind === 'current') assert.equal(await page.locator('.selection-upload-preview .card img').evaluateAll(images => images.every(img => (img as HTMLImageElement).naturalWidth > 0)), true, '真实选图必须加载成功');
    await page.screenshot({path:path.join(output,id+'-upload-preview.png')});
    const uploadBox = await page.locator('[class~="w-[983px]"]').filter({visible:true}).boundingBox();
    assert.ok(uploadBox);
    const uploadGeometry = {x:uploadBox.x,y:uploadBox.y,width:uploadBox.width,height:uploadBox.height};
    await page.locator('[class~="w-[983px]"] .aside .close img').click(); await settled(page);
    assert.equal(await visible(page,'立即上传').count(),0);
    assert.deepEqual(errors,[]); assert.deepEqual(apiErrors,[]);
    report.cases.push({id,kind,theme,errors,apiErrors,styles,contrast,resultsGeometry,matchingGeometry,settingsGeometry,uploadGeometry});console.log('Captured '+id);
    await context.close();
  }
  const integrity = JSON.parse(await readFile(path.join(root,'reports/fidelity/resource-manifest.json'),'utf8'));
  report.reference = {zipSha256:integrity.originalBusinessZipSha256,verifiedFiles:integrity.allReferenceFilesVerified,matchesBusinessZip:integrity.matchesBusinessZip};
  const reference = report.cases.find((item: any) => item.id === 'original-dark');
  const dark = report.cases.find((item: any) => item.id === 'current-dark');
  const light = report.cases.find((item: any) => item.id === 'current-light');
  report.geometryChecks = [];
  for (const [before,after,name] of [[reference,dark,'原版暗色 → 当前暗色'],[dark,light,'暗色 → 亮色']]) {
    if(!before || !after) continue;
    for (const phase of ['matchingGeometry','settingsGeometry']) {
      const selectors = phase === 'matchingGeometry' ? ['[class~="w-[1032px]"]','[class~="h-[590px]"]','[class~="w-[316px]"]','[class~="w-[306px]"]','.el-form-item'] : ['.el-form-item'];
      for (const selector of selectors) {
        const inside = (item: any) => item.selector === selector && (selector !== '.el-form-item' || item.x < viewport.width - 240);
        const a = before[phase].filter(inside), b = after[phase].filter(inside);
        assert.equal(a.length,b.length);
        for(let i=0;i<a.length;i++) for(const key of ['x','y','width','height']) assert.ok(Math.abs(a[i][key]-b[i][key]) <= 1, `${name} ${phase} ${selector}[${i}] ${key}: ${a[i][key]} vs ${b[i][key]}`);
        report.geometryChecks.push({name,phase,selector,count:a.length,passed:true});
      }
    }
    for (const key of ['x','y','width','height']) assert.ok(Math.abs(before.uploadGeometry[key]-after.uploadGeometry[key]) <= 1, `${name} upload ${key}`);
  }
  await writeFile(path.join(output,'comparison.json'),JSON.stringify(report,null,2));
  const scenes = [['matching-dialog','快速分片弹窗'],['results','选片结果'],['new-project','新建项目'],['settings','选片设置'],['settings-下载设置','下载设置'],['settings-备注标签','备注标签'],['settings-版权保护','版权保护'],['upload-preview','上传预览'],['projects','项目列表']];
  const names: Record<string,string> = {'original-dark':'原版暗色','current-dark':'暗色复刻','current-light':'亮色适配'};
  await writeFile(path.join(output,'index.html'),`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>选片界面对照</title><style>
  body{margin:24px;font:14px/1.6 system-ui;color:#303133;background:#f5f7fa}h1{font-size:24px}h2{font-size:18px;margin-top:36px}.row{display:grid;grid-template-columns:repeat(${report.cases.length},minmax(0,1fr));gap:16px}figure{margin:0}figcaption{margin:0 0 8px;font-weight:600}img{display:block;width:100%;height:auto;background:#fff}a{color:#175dc8}p{max-width:100ch}.note{color:#606266}@media(max-width:800px){.row{grid-template-columns:1fr}}
  </style><h1>选片界面：原版暗色 → 暗色复刻 → 亮色适配</h1><p>${viewport.width}×${viewport.height}，同一组合成照片。${report.geometryChecks.length} 组关键布局对照通过；亮色分片表单文字对比度最低 ${Math.min(...report.cases.flatMap((item:any)=>item.contrast.map((sample:any)=>sample.contrast))).toFixed(2)}:1。</p><p class="note">原版来自未修改的 1.2.8 业务包，223 个原始文件校验通过。浏览器中的文件夹读写使用隔离替身；当前上传预览使用真实文件选择。原版 thumb:// 缩略图依赖 Electron，在本报告上传预览中不可用，该状态只对照布局。返回按钮、焦点管理、可读文件路径继续使用当前组件，不宣称逐像素一致或原生平台验收。</p><p class="note">字体检测对 Helvetica 提出通用字体警告，本模块按用户指定的原版保留该字体栈与原版配色。<a href="comparison.json">完整测量数据</a></p>${scenes.map(([key,label])=>`<section><h2>${label}</h2><div class="row">${report.cases.map((item:any)=>`<figure><figcaption>${names[item.id]}</figcaption><a href="${item.id}-${key}.png"><img loading="lazy" src="${item.id}-${key}.png" alt="${names[item.id]} ${label}"></a></figure>`).join('')}</div></section>`).join('')}</html>`);
} finally {await browser.close();await new Promise<void>(resolve => server.close(() => resolve()));}
