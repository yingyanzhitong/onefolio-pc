import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { Repository, emptyWorkspace } from '../../src/local/repository';
import { createLocalApi } from '../../src/local/api';

const root = path.resolve(import.meta.dirname, '../..');
const original = process.env.FOLIO_REFERENCE_DIR ?? '/tmp/folio-original-1.2.8/dist';
const out = path.join(root, 'reports/fidelity');
await mkdir(out, { recursive: true });
const mime: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = createServer(async (req, res) => {
  try {
    const relative = decodeURIComponent(new URL(req.url!, 'http://127.0.0.1').pathname).replace(/^\/renderer\//, '/');
    const directory = relative.startsWith('/brand/') ? path.join(root, 'public') : original;
    const filename = path.resolve(directory, '.' + (relative === '/' ? '/index.html' : relative));
    if (!filename.startsWith(path.resolve(directory) + path.sep)) throw new Error('Outside reference');
    res.setHeader('Content-Type', mime[path.extname(filename)] ?? 'application/octet-stream');
    res.end(await readFile(filename));
  } catch { res.writeHead(404).end(); }
});
await new Promise<void>(resolve => server.listen(1422, '127.0.0.1', resolve));
const seed = emptyWorkspace();
seed.profile.name = seed.profile.nickName = '验收摄影工作室';
const storage = new Map([['yingji.workspace.v1', JSON.stringify(seed)]]);
const repo = new Repository({ getItem: key => storage.get(key) ?? null, setItem: (key, value) => { storage.set(key, value); } });
const missing: any[] = [];
const api = createLocalApi(repo, () => {});
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results: any[] = [];
try {
  for (const kind of ['original', 'folio']) {
    const context = await browser.newContext({ viewport: { width: 1442, height: 900 }, locale: 'zh-CN', timezoneId: 'Asia/Shanghai', reducedMotion: 'reduce' });
    await context.addInitScript({ content: `window.__FIDELITY_SEED__ = ${JSON.stringify(seed)}; window.__FIDELITY_ORIGINAL__ = ${kind === 'original'};\n` + await readFile(path.join(root, 'scripts/fidelity/browser-fixture.js'), 'utf8') });
    await context.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === 'https://www.toshow.cc' && url.pathname.startsWith('/vhome/')) {
        const headers = { 'access-control-allow-origin': 'http://127.0.0.1:1422', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*', 'content-type': 'application/json' };
        if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
        const pathname = url.pathname.slice('/vhome'.length);
        let input: any = Object.fromEntries(url.searchParams);
        try { input = route.request().postDataJSON() ?? input; } catch {}
        try {
          const reply = await api(pathname, { data: input });
          await route.fulfill({ status: 200, headers, body: JSON.stringify(reply) });
        } catch (error) {
          missing.push({ kind, path: pathname, input, error: String(error) });
          await route.fulfill({ status: 200, headers, body: JSON.stringify({ code: 501, msg: String(error), data: null }) });
        }
      } else if (['http:', 'https:'].includes(url.protocol) && url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') {
        missing.push({ kind, external: url.origin + url.pathname });
        await route.abort();
      } else await route.continue();
    });
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date('2026-11-03T04:00:00Z'));
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    const base = kind === 'original' ? 'http://127.0.0.1:1422' : 'http://127.0.0.1:1420';
    await page.goto(base + '/#/home/work-manage');
    try { await page.getByText('新建作品', { exact: true }).waitFor({ timeout: 15000 }); }
    catch (error) { errors.push(String(error)); }
    await page.screenshot({ path: path.join(out, `probe-${kind}.png`) });
    const cdp = await context.newCDPSession(page);
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const doc = await cdp.send('DOM.getDocument');
    await page.getByText('作品管理', { exact: true }).first().evaluate(el => el.setAttribute('data-fidelity-font', 'true'));
    const body = await cdp.send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: '[data-fidelity-font]' });
    const fonts = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: body.nodeId });
    results.push({ kind, errors, fonts, url: page.url(), text: await page.locator('body').innerText() });
    if (kind === 'folio') {
      await page.evaluate(() => { document.documentElement.lang = 'en'; });
      await page.screenshot({ path: path.join(out, 'probe-folio-lang-en.png') });
      results[results.length - 1].fontsAfterLang = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: body.nodeId });
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
  await writeFile(path.join(out, 'probe.json'), JSON.stringify({ results, missing }, null, 2));
}
console.log(JSON.stringify({ results: results.map(({ kind, errors }) => ({ kind, errors })), missing }, null, 2));
