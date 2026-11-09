import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { chromium, type Page } from 'playwright';
import { Repository } from '../../src/local/repository';
import { createLocalApi } from '../../src/local/api';
import { workspace, capacityFixture } from './fixtures';
import { cases } from './cases';
import { prepareReference } from './reference';

const liveBackend = process.env.FOLIO_BACKEND_VERIFY === '1';
const backend = liveBackend ? await (await import('../../../onefolio/backend/test/desktop-fixture.mjs')).startDesktopFixture() : null;
const root = path.resolve(import.meta.dirname, '../..');
const original = await prepareReference(root);
const base = process.env.FOLIO_TEST_URL ?? 'http://127.0.0.1:1421';
const output = path.join(root, liveBackend ? 'reports/backend-fidelity' : 'reports/fidelity');
const only = process.env.FOLIO_FIDELITY_CASES?.split(',');
await mkdir(path.join(output, 'screenshots'), { recursive: true });
await mkdir(path.join(output, 'diffs'), { recursive: true });
const mime: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url!, 'http://127.0.0.1').pathname).replace(/^\/renderer\//, '/');
    const directory = pathname.startsWith('/brand/') ? path.join(root, 'public') : original;
    const filename = path.resolve(directory, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!filename.startsWith(path.resolve(directory) + path.sep)) throw new Error('Outside reference');
    res.setHeader('Content-Type', mime[path.extname(filename)] ?? 'application/octet-stream');
    res.end(await readFile(filename));
  } catch { res.writeHead(404).end(); }
});
await new Promise<void>(resolve => server.listen(1422, '127.0.0.1', resolve));
let bootstrap = await readFile(path.join(root, 'scripts/fidelity/browser-fixture.js'), 'utf8');
if (backend) bootstrap = bootstrap.replace("localStorage.setItem('onefolio.mode', 'local');", "localStorage.setItem('onefolio.mode', 'server');localStorage.setItem('onefolio.apiBase', window.__FIDELITY_BACKEND_URL__);").replace("'folio-fidelity-fixture'", JSON.stringify(backend.token));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report: any = { baseline: 'unmodified toshow 1.2.8 renderer with controlled synthetic data', browser: browser.version(), liveBackendVerified: liveBackend, backendScope: liveBackend ? 'isolated HTTP service, real D1 SQL and local COS simulation; original production backend not accessed' : null, viewportScale: 1, colorThreshold: 16, maximumChangedPixelRatio: 0.005, cases: [], referenceApiFailures: [], externalRequests: [] };
const diffPage = await browser.newPage();
await diffPage.evaluate('window.__name = fn => fn;');

async function settled(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => (window as any).__FIDELITY_PENDING__ === 0, { timeout: 7000 });
  // A newly inserted mask starts at opacity 0. Screenshot animation completion
  // would make that mask visible again, so wait for a continuous idle interval.
  await page.waitForFunction(() => {
    const w = window as any;
    const busy = w.__FIDELITY_PENDING__ !== 0 || Array.from(document.querySelectorAll('.el-loading-mask')).some(el => getComputedStyle(el).display !== 'none');
    if (busy) { w.__FIDELITY_IDLE_SINCE__ = null; return false; }
    w.__FIDELITY_IDLE_SINCE__ ??= performance.now();
    return performance.now() - w.__FIDELITY_IDLE_SINCE__ >= 500;
  }, null, { polling: 50 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).filter(i => i.currentSrc).map(i => i.decode().catch(() => {})));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

try {
  for (const item of cases.filter(c => !only || only.includes(c.id))) {
    for (const width of item.sizes ?? [1442]) {
      const height = width === 480 ? 630 : width === 1280 ? 800 : 900;
      const id = `${item.id}-${width}`;
      const paired: any[] = [];
      for (const kind of ['original', 'folio']) {
        const seed = workspace(item.populated);
        if (backend) await backend.seed(seed);
        const values = new Map([['yingji.workspace.v1', JSON.stringify(seed)]]);
        const repo = new Repository({ getItem: key => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); } });
        const api = createLocalApi(repo, () => {});
        const context = await browser.newContext({ viewport: { width, height }, locale: 'zh-CN', timezoneId: 'Asia/Shanghai', reducedMotion: 'reduce', deviceScaleFactor: 1 });
        await context.addInitScript({ content: `window.__FIDELITY_BACKEND_URL__=${JSON.stringify(backend?.url || null)};window.__FIDELITY_SEED__=${JSON.stringify(seed)};window.__FIDELITY_CAPACITY__=${JSON.stringify(backend ? null : capacityFixture)};window.__FIDELITY_ORIGINAL__=${kind === 'original'};window.__FIDELITY_LOGGED_IN__=${item.loggedIn !== false};\n${bootstrap}` });
        const referenceFailures: any[] = [];
        await context.route('**/*', async route => {
          const request = route.request();
          const url = new URL(request.url());
          if (url.origin === 'https://www.toshow.cc' && url.pathname.startsWith('/vhome/')) {
            const headers = { 'access-control-allow-origin': 'http://127.0.0.1:1422', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'content-type': 'application/json' };
            if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
            const endpoint = url.pathname.slice('/vhome'.length);
            let input: any = Object.fromEntries(url.searchParams);
            try { input = { ...input, ...request.postDataJSON() }; } catch {}
            try {
              const reply = backend ? await (async () => {
                const response = await fetch(backend.url + '/v1/desktop' + endpoint, {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + backend.token}, body: JSON.stringify(input)});
                const result = await response.json();
                if (!response.ok) throw new Error(JSON.stringify(result));
                return result;
              })() : await api(endpoint, { data: input });
              if (!backend && endpoint === '/capacity/getCurrentLogin') reply.data = { ...reply.data, ...capacityFixture };
              return route.fulfill({ status: 200, headers, body: JSON.stringify(reply) });
            } catch (error) {
              referenceFailures.push({ case: id, endpoint, input, error: String(error) });
              return route.fulfill({ status: 200, headers, body: JSON.stringify({ code: 501, data: null, msg: String(error) }) });
            }
          }
          if (backend && url.hostname === 'image.toshow.cc' && request.resourceType() === 'image') return route.continue();
          if (['http:', 'https:'].includes(url.protocol) && !['127.0.0.1', 'localhost'].includes(url.hostname)) {
            report.externalRequests.push({ case: id, kind, url: url.origin + url.pathname });
            return route.abort();
          }
          await route.continue();
        });
        const page = await context.newPage();
        page.setDefaultTimeout(12000);
        await page.clock.setFixedTime(new Date('2026-11-03T04:00:00Z'));
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        const result: any = { kind, errors, screenshot: `screenshots/${id}-${kind}.png` };
        try {
          await page.goto((kind === 'original' ? 'http://127.0.0.1:1422' : base) + '/#' + item.route);
          if (item.marker) await page.getByText(item.marker, { exact: true }).first().waitFor();
          if (item.placeholder) await page.getByPlaceholder(item.placeholder, { exact: true }).first().waitFor();
          await settled(page);
          if (item.act) {
            await item.act(page);
            if (item.afterMarker) await page.getByText(item.afterMarker, { exact: true }).first().waitFor();
            if (item.afterPlaceholder) await page.getByPlaceholder(item.afterPlaceholder, { exact: true }).first().waitFor();
            await settled(page);
          }
          result.text = await page.locator('body').innerText();
          result.url = page.url();
          result.apiFailures = await page.evaluate(() => (window as any).__FIDELITY_FAILURES__);
          result.geometry = await page.evaluate(() => Array.from(document.querySelectorAll('button,input,textarea,[role=button],[role=tab]')).map((el, index) => {
            const r = el.getBoundingClientRect();
            return { index, tag: el.tagName, text: (el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70), x: r.x, y: r.y, width: r.width, height: r.height };
          }).filter(x => x.width > 0 && x.height > 0 && x.x >= 208 && x.x < innerWidth));
        } catch (error) { result.failure = String(error); result.text = await page.locator('body').innerText().catch(() => ''); }
        await page.screenshot({ path: path.join(output, result.screenshot), animations: 'disabled', caret: 'hide' });
        report.referenceApiFailures.push(...referenceFailures);
        paired.push(result);
        await context.close();
      }
      const masks = width > 1000 ? [{ x: 150, y: 10, width: 42, height: 34, reason: 'user-approved app icon' }, { x: 70, y: 88, width: 112, height: 18, reason: 'honest local membership label' }, { x: 36, y: 112, width: 136, height: 24, reason: 'honest local mode status' }] : [
        { x: 214, y: 98, width: 52, height: 52, reason: 'user-approved login app icon' },
        { x: 110, y: 582, width: 260, height: 22, reason: 'approved product name changes and recenters agreement line' },
      ];
      const images = await Promise.all(paired.map(async result => 'data:image/png;base64,' + (await readFile(path.join(output, result.screenshot))).toString('base64')));
      const pixels: any = await diffPage.evaluate(async ({ images, masks, width, height }) => {
        const input = await Promise.all(images.map(async source => {
          const img = new Image(); img.src = source; await img.decode();
          const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
          const ctx = canvas.getContext('2d')!; ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, width, height).data;
        }));
        const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d')!; const diff = ctx.createImageData(width, height);
        let changed = 0, total = 0, sumDelta = 0;
        for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          const masked = masks.some(m => x >= m.x && y >= m.y && x < m.x + m.width && y < m.y + m.height);
          const delta = Math.max(...[0, 1, 2].map(c => Math.abs(input[0][i + c] - input[1][i + c])));
          if (!masked) { total++; sumDelta += delta; if (delta > 16) changed++; }
          const red = !masked && delta > 16;
          diff.data[i] = red ? 255 : input[0][i] * .4;
          diff.data[i + 1] = red ? 40 : input[0][i + 1] * .4;
          diff.data[i + 2] = red ? 60 : input[0][i + 2] * .4;
          diff.data[i + 3] = 255;
        }
        ctx.putImageData(diff, 0, 0);
        return { changedPixels: changed, comparedPixels: total, changedPixelRatio: changed / total, meanMaximumChannelDelta: sumDelta / total, diff: canvas.toDataURL('image/png').split(',')[1] };
      }, { images, masks, width, height });
      const diff = `diffs/${id}.png`;
      await writeFile(path.join(output, diff), Buffer.from(pixels.diff, 'base64')); delete pixels.diff;
      const geometry = (paired[0].geometry ?? []).filter((r: any) => !/图秀|映集|一帧|本地工作区/.test(r.text)).map((r: any) => {
        const target = (paired[1].geometry ?? []).filter((t: any) => t.tag === r.tag && t.text === r.text).sort((a: any, b: any) => Math.abs(a.x - r.x) + Math.abs(a.y - r.y) - Math.abs(b.x - r.x) - Math.abs(b.y - r.y))[0];
        return target ? Math.max(...['x', 'y', 'width', 'height'].map(k => Math.abs(target[k] - r[k]))) : null;
      });
      const geometryMaxDelta = Math.max(0, ...geometry.filter((v: any) => v !== null));
      const noRuntimeFailure = paired.every(r => !r.failure && !r.errors.length && !(r.apiFailures?.length));
      const visualPassed = pixels.changedPixelRatio <= .005 && geometryMaxDelta <= 1;
      const primary = width !== 1280;
      const actionNames = ['新建作品', '新建套餐', '新建客户', '新建项目', '档期设置', '打开网址'];
      const responsiveFailures = (paired[1].geometry ?? []).filter((r: any) => actionNames.includes(r.text) && (r.x < 0 || r.x + r.width > width + 1 || r.y < 0 || r.y + r.height > height + 1));
      const success = noRuntimeFailure && (primary ? visualPassed : responsiveFailures.length === 0);
      report.cases.push({ id, route: item.route, viewport: [width, height], populated: !!item.populated, assessment: primary ? 'strict-visual-and-layout' : 'narrow-window-compatibility', passed: success, visualPassed, responsiveFailures, masks, ...pixels, geometryMaxDelta, unmatchedControlCount: geometry.filter((v: any) => v === null).length, diff, renderers: paired });
      await writeFile(path.join(output, 'comparison-progress.json'), JSON.stringify(report, null, 2));
      console.log(`${success ? 'PASS' : 'FAIL'} ${id} delta=${(pixels.changedPixelRatio * 100).toFixed(3)}%`);
    }
  }
} finally {
  await browser.close(); server.close(); await backend?.close();
  report.passed = report.cases.length > 0 && report.cases.every((c: any) => c.passed) && !report.externalRequests.length && !report.referenceApiFailures.length;
  report.summary = { total: report.cases.length, passed: report.cases.filter((c: any) => c.passed).length, failed: report.cases.filter((c: any) => !c.passed).length, strictVisual: report.cases.filter((c: any) => c.assessment === 'strict-visual-and-layout').length, narrowCompatibility: report.cases.filter((c: any) => c.assessment === 'narrow-window-compatibility').length };
  const source = await readFile(path.join(original, 'assets/index-H5P69xwE.js'));
  report.originalEntrySha256 = createHash('sha256').update(source).digest('hex');
  report.originalEntryBytes = (await stat(path.join(original, 'assets/index-H5P69xwE.js'))).size;
  await writeFile(path.join(output, only ? 'comparison-selected.json' : 'comparison.json'), JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report.summary));
if (!report.passed) process.exitCode = 1;
