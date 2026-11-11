import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.resolve(process.env.IMAGE_BENCH_OUTPUT ?? path.join(root, 'reports/web-wasm-20261110'));
const base = process.env.YINGJI_TEST_URL ?? 'http://127.0.0.1:1432';
const quick = process.env.IMAGE_BENCH_QUICK === '1';
const nativeBinary = path.join(root, 'crates/image-core/target/release/examples/image_benchmark');
const temporary = await mkdtemp(path.join(os.tmpdir(), 'onefolio-image-benchmark-'));
const results = { environment: {}, fixtures: [], comparisons: [], stress: [], failures: [] };
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
await mkdir(output, { recursive: true });

function command(executable, args) {
  return execFileSync(executable, args, { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }).trim();
}
function summary(values) {
  const sorted = [...values].sort((left, right) => left - right);
  const percentile = percent => sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * percent) - 1)] ?? 0;
  return { count: sorted.length, mean: values.reduce((sum, value) => sum + value, 0) / (values.length || 1), p50: percentile(.5), p95: percentile(.95), max: sorted.at(-1) ?? 0 };
}
async function save() {
  await writeFile(path.join(output, 'results.json'), JSON.stringify(results, null, 2));
}
function progress(message) { console.log(`[${new Date().toISOString()}] ${message}`); }

class Protocol {
  constructor(socket) {
    this.socket = socket; this.sequence = 0; this.pending = new Map();
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (!message.id) return;
      const pending = this.pending.get(message.id);
      if (!pending) return;
      this.pending.delete(message.id); clearTimeout(pending.timer);
      if (message.error) pending.reject(new Error(message.error.message));
      else pending.resolve(message.result);
    });
  }
  send(method, params = {}, sessionId) {
    return new Promise((resolve, reject) => {
      const id = ++this.sequence;
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`CDP 超时 ${method}`)); }, 30000);
      this.pending.set(id, { resolve, reject, timer });
      this.socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }
  close() { this.socket.close(); for (const pending of this.pending.values()) clearTimeout(pending.timer); }
}

async function launchBrowser() {
  const executable = process.env.IMAGE_BENCH_CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const profile = path.join(temporary, 'chrome-profile');
  const chromeProcess = spawn(executable, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
  let port, websocketPath;
  for (let attempt = 0; attempt < 150; attempt++) {
    if (chromeProcess.exitCode !== null) throw new Error('隔离 Chrome 启动失败');
    try { [port, websocketPath] = (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n'); break; }
    catch { await delay(100); }
  }
  assert.ok(port, 'Chrome 调试端口未就绪');
  const socket = new WebSocket(`ws://127.0.0.1:${port}${websocketPath}`);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  const protocol = new Protocol(socket);
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  return { process: chromeProcess, protocol, browser };
}

function familyRss(browserPid) {
  const entries = command('ps', ['-axo', 'pid=,ppid=,rss=']).split('\n').map(line => {
    const [pid, parent, rss] = line.trim().split(/\s+/).map(Number);
    return { pid, parent, rss: rss * 1024 };
  });
  const ids = new Set([browserPid]);
  for (let pass = 0; pass < 5; pass++) for (const entry of entries) if (ids.has(entry.parent)) ids.add(entry.pid);
  return entries.filter(entry => ids.has(entry.pid)).reduce((sum, entry) => sum + entry.rss, 0);
}

async function workerMemory(protocol) {
  const { targetInfos } = await protocol.send('Target.getTargets');
  const targets = targetInfos.filter(target => target.type === 'worker' && target.url.includes('image-worker'));
  const workers = [];
  for (const target of targets) {
    const { sessionId } = await protocol.send('Target.attachToTarget', { targetId: target.targetId, flatten: true });
    try {
      const { result: prototype } = await protocol.send('Runtime.evaluate', { expression: 'WebAssembly.Memory.prototype' }, sessionId);
      const { objects } = await protocol.send('Runtime.queryObjects', { prototypeObjectId: prototype.objectId, objectGroup: 'image-benchmark-memory' }, sessionId);
      const { result } = await protocol.send('Runtime.callFunctionOn', { objectId: objects.objectId, functionDeclaration: 'function(){return Array.from(this, memory => memory.buffer.byteLength)}', returnByValue: true }, sessionId);
      const heap = await protocol.send('Runtime.getHeapUsage', {}, sessionId);
      workers.push({ linearMemoryBytes: result.value.reduce((sum, bytes) => sum + bytes, 0), ...heap });
      await protocol.send('Runtime.releaseObjectGroup', { objectGroup: 'image-benchmark-memory' }, sessionId);
    } finally { await protocol.send('Target.detachFromTarget', { sessionId }).catch(() => {}); }
  }
  return workers;
}

async function cpuSnapshot(protocol) {
  const { processInfo } = await protocol.send('SystemInfo.getProcessInfo');
  return processInfo;
}
function cpuDelta(before, after) {
  const initial = new Map(before.map(process => [process.id, process.cpuTime]));
  return after.reduce((sum, process) => sum + Math.max(0, process.cpuTime - (initial.get(process.id) ?? 0)), 0) * 1000;
}

async function observe(session, page, action) {
  const samples = [];
  let overBudget = false;
  const sample = () => {
    const rssBytes = familyRss(session.process.pid);
    samples.push({ time: Date.now(), rssBytes, load: os.loadavg()[0] });
    if (rssBytes > 2 * 1024 ** 3 && !overBudget) {
      overBudget = true;
      void page.close();
    }
  };
  sample();
  const interval = setInterval(sample, 500);
  const beforeCpu = await cpuSnapshot(session.protocol);
  const client = await page.context().newCDPSession(page);
  await page.evaluate(() => {
    const observation = { start: performance.now(), gaps: [], longTasks: [], active: true, last: performance.now() };
    window.imageBenchmarkObservation = observation;
    observation.observer = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (entry.startTime >= observation.start) observation.longTasks.push(entry.duration);
    });
    observation.observer.observe({ type: 'longtask', buffered: false });
    function frame(now) {
      if (!observation.active) return;
      observation.gaps.push(now - observation.last); observation.last = now;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  const start = performance.now();
  try {
    const value = await action();
    const elapsedMs = performance.now() - start;
    const ui = await page.evaluate(() => {
      const observation = window.imageBenchmarkObservation;
      observation.active = false; observation.observer.disconnect();
      return { gaps: observation.gaps, longTasks: observation.longTasks };
    });
    sample();
    const cpuMs = cpuDelta(beforeCpu, await cpuSnapshot(session.protocol));
    const heap = await client.send('Runtime.getHeapUsage');
    const workers = await workerMemory(session.protocol);
    return { value, elapsedMs, cpuMs, browserRssBeforeBytes: samples[0].rssBytes, browserRssPeakBytes: Math.max(...samples.map(sample => sample.rssBytes)), browserRssAfterBytes: samples.at(-1).rssBytes, samples, mainHeap: heap, workers, frameGapMs: summary(ui.gaps), longTaskMs: summary(ui.longTasks) };
  } catch (error) {
    error.observation = { overBudget, samples, browserRssPeakBytes: Math.max(...samples.map(sample => sample.rssBytes)) };
    throw error;
  } finally { clearInterval(interval); await client.detach().catch(() => {}); }
}

async function nativeJobs(jobs) {
  return new Promise((resolve, reject) => {
    const child = spawn(nativeBinary, [], { cwd: root, stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '', stderr = '';
    child.stdout.on('data', data => { stdout += data; }); child.stderr.on('data', data => { stderr += data; });
    child.on('error', reject);
    child.on('exit', code => {
      if (code) reject(new Error(stderr || `原生基准进程退出 ${code}`));
      else resolve(stdout.trim().split('\n').filter(Boolean).map(line => JSON.parse(line)));
    });
    child.stdin.end(jobs.map(job => JSON.stringify(job)).join('\n') + '\n');
  });
}

async function appPage(session, fixtures) {
  const context = await session.browser.newContext({ viewport: { width: 1442, height: 900 }, acceptDownloads: true });
  await context.addInitScript(() => localStorage.setItem('onefolio.mode', 'local'));
  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  await page.goto(base + '/#/home/work-manage');
  await page.getByText('新建作品', { exact: true }).waitFor();
  const chooser = page.waitForEvent('filechooser');
  const selected = page.evaluate(() => window.ipcRenderer.invoke('open-file-dialog'));
  const element = (await chooser).element();
  // CDP selects local test paths directly, avoiding Playwright's remote 50 MB transfer limit.
  await element.evaluate(input => { input.id = 'image-benchmark-input'; input.hidden = true; document.body.append(input); });
  const client = await context.newCDPSession(page);
  const { root: documentNode } = await client.send('DOM.getDocument');
  const { nodeId } = await client.send('DOM.querySelector', { nodeId: documentNode.nodeId, selector: '#image-benchmark-input' });
  await client.send('DOM.setFileInputFiles', { nodeId, files: fixtures.map(fixture => fixture.path) });
  const registered = await selected;
  await element.evaluate(input => input.remove());
  await client.detach();
  const paths = Object.fromEntries(fixtures.map((fixture, index) => [fixture.id, registered[index].path]));
  return { context, page, paths };
}

async function coreCase(session, definition, fixtures, workerUrl) {
  const fixture = fixtures.find(fixture => fixture.id === definition.fixture);
  const nativeOutput = path.join(temporary, `native-${definition.fixture}.jpg`);
  const jobs = Array.from({ length: 6 }, (_, index) => ({ id: String(index), source: fixture.path, options: definition.options, watermark: definition.watermark ? path.join(temporary, 'fixtures/watermark.png') : undefined, save: index === 0 ? nativeOutput : undefined }));
  const native = await nativeJobs(jobs);
  const selected = definition.watermark ? [...fixtures.filter(item => item.id === definition.fixture), { id: 'watermark', path: path.join(temporary, 'fixtures/watermark.png') }] : [fixture];
  const { context, page, paths } = await appPage(session, selected);
  try {
    const observation = await observe(session, page, () => page.evaluate(async ({ paths, definition, workerUrl }) => {
      const worker = new Worker(workerUrl);
      window.imageBenchmarkWorker = worker;
      const rows = [];
      for (let index = 0; index < 6; index++) {
        const start = performance.now();
        const bytes = await window.ipcRenderer.invoke('read-file-buffer', paths[definition.fixture]);
        const watermark = definition.watermark ? await window.ipcRenderer.invoke('read-file-buffer', paths.watermark) : new Uint8Array();
        const result = await new Promise((resolve, reject) => {
          worker.onerror = event => reject(new Error(event.message));
          worker.onmessage = ({ data }) => data.error ? reject(new Error(data.error)) : resolve(data.result);
          worker.postMessage({ bytes, options: definition.options, watermark }, [bytes.buffer, watermark.buffer]);
        });
        const elapsedMs = performance.now() - start;
        if (index === 0 && result.buffer) window.imageBenchmarkReference = new Blob([result.buffer]);
        const digest = result.buffer ? await crypto.subtle.digest('SHA-256', result.buffer) : undefined;
        const sha256 = digest ? Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') : undefined;
        rows.push({ width: result.width, height: result.height, size: result.size, shootingTime: result.shootingTime, sha256, elapsedMs });
      }
      return rows;
    }, { paths, definition, workerUrl }));
    for (let index = 0; index < native.length; index++) {
      const expected = native[index], actual = observation.value[index];
      assert.equal(actual.width, expected.width); assert.equal(actual.height, expected.height);
      assert.equal(actual.shootingTime, expected.shootingTime);
      assert.equal(actual.sha256, observation.value[0].sha256, 'WASM 重复输出应保持确定性');
      assert.equal(expected.sha256, native[0].sha256, '原生重复输出应保持确定性');
    }
    const byteIdentical = native[0].sha256 === observation.value[0].sha256;
    let pixelComparison;
    if (!byteIdentical) {
      const dataUrl = await page.evaluate(() => new Promise((resolve, reject) => {
        const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject;
        reader.readAsDataURL(window.imageBenchmarkReference);
      }));
      const wasmOutput = path.join(temporary, `wasm-${definition.fixture}.jpg`);
      await writeFile(wasmOutput, Buffer.from(dataUrl.split(',')[1], 'base64'));
      pixelComparison = JSON.parse(command(nativeBinary, ['--compare', nativeOutput, wasmOutput]));
      assert.ok(pixelComparison.meanAbsoluteError <= .1 && pixelComparison.psnrDb >= 50, '跨目标像素误差超过验收阈值');
    }
    return { ...definition, native, wasm: observation.value, nativeWarmMs: summary(native.slice(1).map(row => row.elapsedMs)), wasmWarmMs: summary(observation.value.slice(1).map(row => row.elapsedMs)), ...observation, value: undefined, outputMatches: true, byteIdentical, pixelComparison };
  } finally { await context.close(); }
}

async function stressCase(session, definition, fixtures, expected) {
  const valid = fixtures.filter(fixture => definition.fixtures.includes(fixture.id));
  const special = definition.errors ? [{ id: 'broken', path: path.join(temporary, 'fixtures/broken.png') }, { id: 'oversized', path: path.join(temporary, 'fixtures/oversized.png') }, fixtures.find(fixture => fixture.id === 'over-dimension')] : [];
  const { context, page, paths } = await appPage(session, [...valid, ...special]);
  const errorLogs = [];
  page.on('pageerror', error => errorLogs.push(error.message));
  try {
    const observation = await observe(session, page, () => page.evaluate(async ({ paths, definition, expected }) => {
      const rows = [];
      let next = 0;
      const start = performance.now();
      async function consumer() {
        while (definition.durationMs ? performance.now() - start < definition.durationMs : next < definition.count) {
          const index = next++;
          const shouldFail = definition.errors && index % 4 === 0;
          const fixture = shouldFail ? ['broken', 'oversized', 'over-dimension'][Math.floor(index / 4) % 3] : definition.fixtures[index % definition.fixtures.length];
          const before = performance.now();
          try {
            const image = await window.ipcRenderer.invoke('compress-image', paths[fixture], 2000, 90);
            const elapsedMs = performance.now() - before;
            const digest = await crypto.subtle.digest('SHA-256', image.buffer);
            const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
            rows.push({ index, fixture, elapsedMs, expectedFailure: !!shouldFail, success: true, matches: hash === expected[fixture] });
          } catch (error) { rows.push({ index, fixture, elapsedMs: performance.now() - before, expectedFailure: !!shouldFail, success: false, error: String(error) }); }
        }
      }
      await Promise.all(Array.from({ length: definition.concurrency }, consumer));
      return rows;
    }, { paths, definition, expected: expected.wasm }));
    const rows = observation.value;
    const unexpected = rows.filter(row => row.expectedFailure ? row.success : !row.success || !row.matches);
    assert.equal(unexpected.length, 0, JSON.stringify(unexpected.slice(0, 4)));
    assert.deepEqual(errorLogs, []);
    assert.ok(observation.browserRssPeakBytes < 2 * 1024 ** 3, `${definition.id} 浏览器进程族 RSS 超过 2 GiB`);
    const nativeRequests = rows.sort((left, right) => left.index - right.index).map(row => ({
      id: String(row.index), source: row.expectedFailure ? special.find(fixture => fixture.id === row.fixture).path : valid.find(fixture => fixture.id === row.fixture).path,
      options: { operation: 'resize', short_side: 2000, quality: 90 },
    }));
    progress(`原生同量负载 ${definition.id}，${nativeRequests.length} 次`);
    const nativeStart = performance.now();
    const native = await nativeJobs(nativeRequests);
    const nativeElapsedMs = performance.now() - nativeStart;
    const nativeUnexpected = native.filter((row, index) => rows[index].expectedFailure ? !row.error : row.error || row.sha256 !== expected.native[rows[index].fixture]);
    assert.equal(nativeUnexpected.length, 0);
    return { ...definition, ...observation, value: undefined, rows, throughputPerSecond: rows.length / (observation.elapsedMs / 1000), latencyMs: summary(rows.filter(row => row.success).map(row => row.elapsedMs)), unexpectedFailures: unexpected.length, runtimeErrors: errorLogs,
      native: { count: native.length, elapsedMs: nativeElapsedMs, throughputPerSecond: native.length / (nativeElapsedMs / 1000), latencyMs: summary(native.filter(row => !row.error).map(row => row.elapsedMs)), peakRssBytes: Math.max(...native.map(row => row.peakRssBytes)), cpuMs: native.reduce((sum, row) => sum + (row.cpuMs ?? 0), 0), unexpectedFailures: nativeUnexpected.length } };
  } finally { await context.close(); }
}

let session;
try {
  progress('生成确定性图片语料');
  command(nativeBinary, ['--fixtures', path.join(temporary, 'fixtures')]);
  const fixtures = JSON.parse(await readFile(path.join(temporary, 'fixtures/fixtures.json'), 'utf8'));
  results.fixtures = fixtures.map(({ path: fixturePath, ...fixture }) => fixture);
  results.environment = { date: new Date().toISOString(), platform: os.platform(), architecture: os.arch(), cpu: os.cpus()[0].model, cpuCount: os.cpus().length, memoryBytes: os.totalmem(), node: process.version, rust: command('rustc', ['-V']), branch: command('git', ['branch', '--show-current']), benchmarkMode: 'release; 同一语料和参数; 1 次新 Worker 首调用及 5 次热调用; 哈希验证置于计时区间外', concurrentHostLoad: os.loadavg() };
  const html = await (await fetch(base)).text();
  assert.ok(html.includes('片刻留光'));
  const assets = await import('node:fs/promises');
  const workerName = (await assets.readdir(path.join(root, 'dist/assets'))).find(name => /^image-worker-.*\.js$/.test(name));
  assert.ok(workerName, '缺少生产构建的图片 Worker');
  const workerUrl = new URL('/assets/' + workerName, base).href;
  results.environment.workerSha256 = createHash('sha256').update(await readFile(path.join(root, 'dist/assets', workerName))).digest('hex');
  session = await launchBrowser();
  results.environment.browser = session.browser.version();
  const cases = [
    { id: '小图信息', fixture: 'small-jpeg', options: { operation: 'info' } },
    { id: '6MP 缩略图', fixture: 'medium-jpeg', options: { operation: 'thumbnail' } },
    { id: '24MP JPEG 缩放', fixture: 'large-jpeg', options: { operation: 'resize', short_side: 2000, quality: 90 } },
    { id: '24MP PNG 缩放', fixture: 'large-png', options: { operation: 'resize', short_side: 2000, quality: 90 } },
    { id: '48MP JPEG 缩放', fixture: 'huge-jpeg', options: { operation: 'resize', short_side: 2000, quality: 90 } },
    { id: '24MP 宽幅缩放', fixture: 'wide-jpeg', options: { operation: 'resize', short_side: 2000, quality: 90 } },
    { id: '6MP 目标体积压缩', fixture: 'medium-jpeg', options: { operation: 'compress', target_mb: .8 } },
    { id: '24MP 水印导出', fixture: 'large-jpeg', options: { operation: 'export', max_dimension: 2560, quality: 90 }, watermark: true },
    ...['small-tiff', 'small-bmp', 'small-gif', 'small-webp', 'oriented'].map(fixture => ({ id: fixture + ' 解码缩放', fixture, options: { operation: 'resize', short_side: 2000, quality: 90 } })),
  ];
  for (const definition of quick ? cases.slice(0, 1) : cases) {
    progress('配对性能对比 ' + definition.id);
    try { results.comparisons.push(await coreCase(session, definition, fixtures, workerUrl)); }
    catch (error) { results.failures.push({ stage: 'comparison', id: definition.id, error: String(error), observation: error.observation }); }
    await save();
  }
  const expected = { native: {}, wasm: {} };
  const resize = { operation: 'resize', short_side: 2000, quality: 90 };
  for (const fixture of fixtures.filter(fixture => fixture.id !== 'over-dimension')) {
    const [result] = await nativeJobs([{ id: fixture.id, source: fixture.path, options: resize }]);
    expected.native[fixture.id] = result.sha256;
    const comparison = results.comparisons.find(item => item.fixture === fixture.id && item.options.operation === 'resize');
    expected.wasm[fixture.id] = comparison?.wasm[0].sha256 ?? result.sha256;
  }
  const stress = [
    { id: '1000 张常规图片', fixtures: ['small-jpeg', 'small-jpeg-2', 'small-jpeg-3', 'small-png'], count: 1000, concurrency: 16 },
    { id: '512 个请求集中入队', fixtures: ['small-jpeg', 'small-jpeg-2'], count: 512, concurrency: 512 },
    { id: '100 张 6MP', fixtures: ['medium-jpeg', 'medium-jpeg-2'], count: 100, concurrency: 16 },
    { id: '20 张 24MP', fixtures: ['large-jpeg', 'large-png', 'wide-jpeg'], count: 20, concurrency: 4 },
    { id: '5 张 48MP', fixtures: ['huge-jpeg'], count: 5, concurrency: 2 },
    { id: '混合错误与恢复', fixtures: ['small-jpeg', 'small-png'], count: 400, concurrency: 16, errors: true },
    { id: '180 秒持续负载', fixtures: ['small-jpeg', 'medium-jpeg', 'large-jpeg', 'small-png'], durationMs: 180000, concurrency: 4 },
  ];
  for (const definition of quick ? [{ ...stress[0], count: 8, concurrency: 4 }] : stress) {
    progress('压力测试 ' + definition.id);
    try { results.stress.push(await stressCase(session, definition, fixtures, expected)); }
    catch (error) { results.failures.push({ stage: 'stress', id: definition.id, error: String(error), observation: error.observation }); }
    await save();
  }
  results.completedAt = new Date().toISOString();
  await save();
  progress(`完成，失败项 ${results.failures.length}，原始结果 ${path.join(output, 'results.json')}`);
  if (results.failures.length) process.exitCode = 1;
} catch (error) {
  results.failures.push({ stage: 'runner', error: String(error), stack: error.stack });
  await save(); throw error;
} finally {
  if (session) {
    await session.protocol.send('Browser.close').catch(() => {});
    session.protocol.close(); await session.browser.close().catch(() => {});
    if (session.process.exitCode === null) {
      await new Promise(resolve => {
        session.process.once('exit', resolve);
        session.process.kill();
      });
    }
  }
  await rm(temporary, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
