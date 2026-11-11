import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve('reports/ui-refinement-20261110/regression');
await mkdir(directory, { recursive: true });
const base = process.env.YINGJI_TEST_URL ?? 'http://127.0.0.1:1432';
const commands = [
  { executable: 'npm', args: ['run', 'build'] },
  { executable: 'npm', args: ['test'] },
  { executable: 'node', args: ['--test', 'tests/release-scripts.test.mjs'] },
  { executable: 'cargo', args: ['test', '--manifest-path', 'crates/image-core/Cargo.toml', '--locked'] },
  { executable: 'cargo', args: ['test', '--manifest-path', 'src-tauri/Cargo.toml', '--lib', '--locked'] },
  { executable: 'node', args: ['scripts/test-web-images.mjs'] },
  { executable: 'node', args: ['scripts/test-web-images.mjs'], env: { YINGJI_BROWSER_ENGINE: 'webkit' } },
  { executable: 'node', args: ['scripts/smoke-test.mjs'] },
  { executable: 'node', args: ['scripts/test-web-navigation.mjs'] },
  { executable: 'node', args: ['scripts/test-wechat-login-ui.mjs'] },
];
const results = [];
for (const [index, command] of commands.entries()) {
  const display = [command.env?.YINGJI_BROWSER_ENGINE ? `YINGJI_BROWSER_ENGINE=${command.env.YINGJI_BROWSER_ENGINE}` : '', command.executable, ...command.args].filter(Boolean).join(' ');
  console.log(display);
  const started = performance.now();
  const child = spawn(command.executable, command.args, { env: { ...process.env, YINGJI_TEST_URL: base, FOLIO_TEST_URL: base, ...command.env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', data => { log += data; }); child.stderr.on('data', data => { log += data; });
  const exitCode = await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', resolve); });
  const filename = `verification-${String(index + 1).padStart(2, '0')}.log`;
  await writeFile(path.join(directory, filename), log);
  results.push({ command: display, exitCode, elapsedMs: performance.now() - started, log: filename });
  await writeFile(path.join(directory, 'verification.json'), JSON.stringify(results, null, 2));
  console.log(`exit ${exitCode}`);
}
if (results.some(result => result.exitCode !== 0)) process.exitCode = 1;
