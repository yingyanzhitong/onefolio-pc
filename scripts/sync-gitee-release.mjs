import {createHash} from 'node:crypto';
import {openAsBlob} from 'node:fs';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';

const token = process.env.GITEE_ACCESS_TOKEN;
if (!token) throw new Error('缺少 GITEE_ACCESS_TOKEN');
const repository = 'masongzhi1/onefolio-pc-releases';
const api = `https://gitee.com/api/v5/repos/${repository}`;
const folder = process.env.RELEASE_OUTPUT || 'normalized-release-assets';
const manifestText = await readFile(path.join(folder, 'latest.json'), 'utf8');
const manifest = JSON.parse(manifestText);
const tag = process.env.RELEASE_TAG;
if (!/^\d+\.\d+\.\d+$/.test(manifest.version) || tag !== `v${manifest.version}`) throw new Error('发布版本与标签不一致');
const releaseUrl = `https://gitee.com/${repository}/releases/download/${tag}/`;
const expected = new Map();
for (const line of (await readFile(path.join(folder, 'SHA256SUMS'), 'utf8')).trim().split('\n')) {
  const match = /^([a-f0-9]{64})  ([a-zA-Z0-9_.-]+)$/.exec(line);
  if (!match) throw new Error('SHA256SUMS 格式错误');
  const [, hash, name] = match;
  if (createHash('sha256').update(await readFile(path.join(folder, name))).digest('hex') !== hash) throw new Error(`产物校验失败 ${name}`);
  expected.set(name, hash);
}
for (const target of ['darwin-aarch64', 'darwin-x86_64', 'windows-x86_64']) {
  const item = manifest.platforms?.[target];
  if (!item?.url.startsWith(releaseUrl) || !item.signature) throw new Error(`缺少平台更新信息 ${target}`);
  const name = decodeURIComponent(item.url.slice(releaseUrl.length));
  if (!expected.has(name) || !expected.has(name + '.sig')) throw new Error(`更新包或签名未通过校验 ${target}`);
  if ((await readFile(path.join(folder, name + '.sig'), 'utf8')).trim() !== item.signature) throw new Error(`清单签名不匹配 ${target}`);
}
expected.set('SHA256SUMS', createHash('sha256').update(await readFile(path.join(folder, 'SHA256SUMS'))).digest('hex'));

async function request(route, options = {}) {
  const response = await fetch(api + route, {
    ...options,
    headers: {Authorization: `Bearer ${token}`, ...options.headers},
    signal: AbortSignal.timeout(options.body instanceof FormData ? 900_000 : 30_000),
  });
  if (!response.ok && response.status !== 404) throw new Error(`Gitee ${options.method || 'GET'} ${route} 失败 HTTP ${response.status}`);
  return response;
}
async function jsonRequest(route, options = {}) {
  const response = await request(route, options);
  return response.status === 404 ? null : response.json();
}
function jsonBody(value, method = 'POST') {
  return {method, headers: {'content-type': 'application/json'}, body: JSON.stringify(value)};
}

const repo = await jsonRequest('');
if (!repo) throw new Error('发布仓库不可用');
if (!await jsonRequest('/branches/main')) {
  await jsonRequest('/contents/README.md', jsonBody({
    branch: 'main', message: '初始化片刻留光发布仓库',
    content: Buffer.from('# 片刻留光\n\n此仓库提供桌面端安装包、签名更新包和版本清单。\n').toString('base64'),
  }));
  if (!await jsonRequest('/branches/main')) throw new Error('发布仓库 main 分支初始化失败');
}
// Gitee 新建的空仓库会强制保持私有，初始化后才能开放产物下载。
if (repo.private) {
  const updated = await jsonRequest('', {method: 'PATCH', body: new URLSearchParams({name: 'onefolio-pc-releases', private: 'false', public: 'true'})});
  if (updated?.private !== false) throw new Error('Gitee 发布仓库尚未开放公开下载');
}
const manifestPath = '/contents/release/latest.json';
const previousFile = await jsonRequest(manifestPath + '?ref=main');
const previous = previousFile?.content ? JSON.parse(Buffer.from(previousFile.content, 'base64').toString()) : null;
if (previous) {
  const oldParts = previous.version.split('.').map(Number);
  const newParts = manifest.version.split('.').map(Number);
  const firstDifferent = newParts.findIndex((part, index) => part !== oldParts[index]);
  if (firstDifferent >= 0 && newParts[firstDifferent] < oldParts[firstDifferent]) throw new Error('拒绝用旧版本覆盖更新清单');
  if (firstDifferent === -1 && JSON.stringify(previous.platforms) !== JSON.stringify(manifest.platforms)) throw new Error('已发布版本的更新包不可替换，请递增版本');
}

let release = await jsonRequest(`/releases/tags/${encodeURIComponent(tag)}`);
if (!release) release = await jsonRequest('/releases', jsonBody({tag_name: tag, name: `片刻留光 ${tag}`, body: manifest.notes, target_commitish: 'main'}));
if (!release?.id) throw new Error('创建 Gitee Release 失败');
const assetsPath = `/releases/${release.id}/attach_files`;
async function listAssets() {return await jsonRequest(assetsPath + '?per_page=100') || [];}
async function matchesRemote(asset, name, hash) {
  if (Number(asset.size) !== (await stat(path.join(folder, name))).size) return false;
  const response = await fetch(releaseUrl + encodeURIComponent(name), {signal: AbortSignal.timeout(120_000)});
  if (!response.ok) return false;
  const digest = createHash('sha256');
  for await (const chunk of response.body) digest.update(chunk);
  return digest.digest('hex') === hash;
}

for (const [name, hash] of expected) {
  let complete = false;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const existing = (await listAssets()).filter(asset => asset.name === name);
    if (existing.length === 1 && await matchesRemote(existing[0], name, hash)) {complete = true; break;}
    if (previous?.version === manifest.version) throw new Error(`已发布产物与本地内容不同 ${name}`);
    for (const asset of existing) await request(assetsPath + '/' + asset.id, {method: 'DELETE'});
    try {
      const form = new FormData();
      form.set('file', await openAsBlob(path.join(folder, name)), name);
      await request(assetsPath, {method: 'POST', body: form});
    } catch (error) {
      if (attempt === 3) throw error;
      console.warn(`${name} 上传中断，正在核对服务器并重试`);
    }
    const uploaded = (await listAssets()).filter(asset => asset.name === name);
    if (uploaded.length === 1 && await matchesRemote(uploaded[0], name, hash)) {complete = true; break;}
  }
  if (!complete) throw new Error(`Gitee 产物完整性核验失败 ${name}`);
  console.log(`已核验 Gitee 产物 ${name}`);
}

// 所有平台的公开下载均通过 SHA256 核验后，才切换客户端读取的版本清单。
if (previous?.version !== manifest.version) {
  await jsonRequest(manifestPath, jsonBody({
    branch: 'main', message: `发布片刻留光 ${tag} 更新清单`, content: Buffer.from(manifestText).toString('base64'),
    ...(previousFile?.sha ? {sha: previousFile.sha} : {}),
  }, previousFile?.sha ? 'PUT' : 'POST'));
}
const published = await fetch(`https://gitee.com/${repository}/raw/main/release/latest.json`, {
  headers: {'cache-control': 'no-cache'}, signal: AbortSignal.timeout(30_000),
});
if (!published.ok || (await published.json()).version !== manifest.version) throw new Error('公开版本清单尚未生效，请重试发布任务');
console.log(`Gitee ${tag} 发布完成`);
