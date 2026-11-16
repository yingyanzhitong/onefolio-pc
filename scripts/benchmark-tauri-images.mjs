import { spawn, execFileSync } from 'node:child_process';
import { readFile, writeFile, mkdtemp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const directory = await mkdtemp(path.join(os.tmpdir(), 'onefolio-tauri-benchmark-'));
const binary = path.join(root, 'src-tauri/target/release/onefolio-pc');
const generator = path.join(root, 'crates/image-core/target/release/examples/image_benchmark');
const output = path.resolve(process.env.IMAGE_BENCH_OUTPUT ?? 'reports/web-wasm-20261110');
const names = process.env.IMAGE_BENCH_CASE ? [process.env.IMAGE_BENCH_CASE] : ['small-jpeg.jpg', 'medium-jpeg.jpg', 'large-jpeg.jpg', 'large-png.png', 'huge-jpeg.jpg', 'wide-jpeg.jpg'];
const report = { runs: [], result: { error: null, imageBenchmark: [], hiddenWindowSizes: [] }, samples: [], expected: [] };
try {
  await mkdir(output, { recursive: true });
  execFileSync(generator, ['--fixtures', directory], { stdio: 'ignore' });
  const started = Date.now();
  for (const name of names) {
    const child = spawn(binary, ['--smoke-test'], { cwd: root, env: { ...process.env, ONEFOLIO_BENCHMARK_FIXTURES: directory, ONEFOLIO_BENCHMARK_CASE: name }, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '', stderr = '';
    child.stdout.on('data', data => { stdout += data; process.stdout.write(`[${name}] ${data}`); });
    child.stderr.on('data', data => { stderr += data; });
    const samples = [];
    const timer = setInterval(() => {
      try { samples.push({ time: Date.now(), mainProcessRssBytes: Number(execFileSync('ps', ['-p', String(child.pid), '-o', 'rss='], { encoding: 'utf8' }).trim()) * 1024 }); }
      catch { /* Sampling can race process exit. */ }
    }, 500);
    const timeout = setTimeout(() => child.kill(), 90000);
    let exitCode;
    try { exitCode = await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', resolve); }); }
    finally { clearInterval(timer); clearTimeout(timeout); }
    const match = stdout.match(/Native smoke result: (.+)/);
    assert.ok(match, stderr || `${name} 没有返回结果路径`);
    const result = JSON.parse(await readFile(match[1].trim(), 'utf8'));
    report.runs.push({ name, exitCode, result, stdout, stderr, samples });
    await writeFile(path.join(output, 'tauri.json'), JSON.stringify(report, null, 2));
    assert.equal(exitCode, 0); assert.equal(result.error, null); assert.equal(result.imageBenchmark.length, 1);
    const response = JSON.parse(execFileSync(generator, [], { input: JSON.stringify({ id: name, source: path.join(directory, name), options: { operation: 'resize', short_side: 2000, quality: 90 } }) + '\n', encoding: 'utf8' }));
    const fixture = result.imageBenchmark[0];
    for (const sample of fixture.samples) {
      assert.equal(sample.width, response.width); assert.equal(sample.height, response.height);
      assert.equal(sample.size, response.size); assert.equal(sample.fnv1a, response.fnv1a);
    }
    report.expected.push(response); report.samples.push(...samples);
    report.result.imageBenchmark.push(fixture); report.result.hiddenWindowSizes.push(...result.hiddenWindowSizes);
  }
  report.elapsedMs = Date.now() - started; report.exitCode = 0;
  report.mainProcessRssPeakBytes = Math.max(...report.samples.map(sample => sample.mainProcessRssBytes));
  await writeFile(path.join(output, 'tauri.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ passed: true, cases: report.result.imageBenchmark.map(item => item.name), mainProcessRssPeakBytes: report.mainProcessRssPeakBytes }, null, 2));
} catch (error) {
  report.exitCode = 1; report.result.error = String(error);
  await writeFile(path.join(output, 'tauri.json'), JSON.stringify(report, null, 2));
  throw error;
} finally { await rm(directory, { recursive: true, force: true }); }
