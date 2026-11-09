import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, readFile, writeFile, rm, unlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const script = path.resolve('scripts/prepare-release-assets.mjs');
async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'onefolio-release-test-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  await writeFile(path.join(root, 'package.json'), JSON.stringify({version: '0.1.1'}));
  await writeFile(path.join(root, 'CHANGELOG.md'), '## 0.1.1 · 2026-11-09\n\n- 增加应用内更新。\n');
  for (const platform of ['darwin-aarch64','darwin-x86_64','windows-x86_64']) {
    const folder = path.join(root, 'release-assets', platform);
    await mkdir(folder, {recursive: true});
    const updater = platform.startsWith('windows') ? '安装程序.exe' : '片刻留光.app.tar.gz';
    await writeFile(path.join(folder, updater), `fixture ${platform}`);
    await writeFile(path.join(folder, updater + '.sig'), Buffer.from('untrusted comment: fixture ' + platform).toString('base64'));
    if (!platform.startsWith('windows')) await writeFile(path.join(folder, '片刻留光.dmg'), `installer ${platform}`);
  }
  return root;
}
function prepare(root, tag = 'v0.1.1') {
  return spawnSync(process.execPath, [script], {cwd: root, encoding: 'utf8', env: {...process.env, RELEASE_TAG: tag}});
}

test('三平台产物各自映射到Gitee更新包、签名和首次安装包', async t => {
  const root = await fixture(t);
  const result = prepare(root);
  assert.equal(result.status, 0, result.stderr);
  const out = path.join(root, 'normalized-release-assets');
  const manifest = JSON.parse(await readFile(path.join(out, 'latest.json')));
  assert.equal(manifest.version, '0.1.1');
  assert.match(manifest.notes, /增加应用内更新/);
  assert.deepEqual(Object.keys(manifest.platforms), ['darwin-aarch64','darwin-x86_64','windows-x86_64']);
  for (const [target, item] of Object.entries(manifest.platforms)) {
    assert.equal(item.url, `https://gitee.com/masongzhi1/onefolio-pc-releases/releases/download/v0.1.1/onefolio-pc_0.1.1_${target}${target.startsWith('windows')?'-setup.exe':'-updater.app.tar.gz'}`);
    assert.match(Buffer.from(item.signature, 'base64').toString(), new RegExp(target));
    assert.match(manifest.installers[target].url, target.startsWith('windows') ? /-setup\.exe$/ : /\.dmg$/);
  }
  assert.equal((await readFile(path.join(out, 'SHA256SUMS'), 'utf8')).trim().split('\n').length, 8);
});
test('架构缺失时停止发布，避免客户端获得残缺目录', async t => {
  const root = await fixture(t);
  await unlink(path.join(root, 'release-assets/darwin-x86_64/片刻留光.dmg'));
  const result = prepare(root);
  assert.notEqual(result.status, 0); assert.match(result.stderr, /darwin-x86_64/);
});
test('版本标签或更新签名错误时停止发布', async t => {
  const root = await fixture(t);
  assert.notEqual(prepare(root, 'v0.1.0').status, 0);
  await writeFile(path.join(root, 'release-assets/windows-x86_64/安装程序.exe.sig'), '');
  const result = prepare(root);
  assert.notEqual(result.status, 0); assert.match(result.stderr, /签名格式无效/);
});
