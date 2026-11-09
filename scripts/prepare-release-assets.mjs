import {createHash} from 'node:crypto';
import {mkdir, readFile, readdir, copyFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

const input = process.env.RELEASE_INPUT || 'release-assets';
const output = process.env.RELEASE_OUTPUT || 'normalized-release-assets';
const {version} = JSON.parse(await readFile('package.json', 'utf8'));
const tag = process.env.RELEASE_TAG || `v${version}`;
if (!/^\d+\.\d+\.\d+$/.test(version) || tag !== `v${version}`) throw new Error('发布标签必须与软件版本一致');
const repository = process.env.GITEE_REPOSITORY || 'masongzhi1/onefolio-pc-releases';
const releaseUrl = `https://gitee.com/${repository}/releases/download/${tag}`;
const files = [];
async function walk(folder) {
  for (const entry of await readdir(folder, {withFileTypes: true})) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.isFile()) files.push(file);
  }
}
await walk(input);
await mkdir(output, {recursive: true});

function unique(platform, suffix) {
  const matches = files.filter(file => file.split(path.sep).includes(platform) && file.endsWith(suffix));
  if (matches.length !== 1) throw new Error(`${platform} 的 ${suffix} 产物应有1份，实际${matches.length}份`);
  return matches[0];
}
async function copy(source, name) {
  await copyFile(source, path.join(output, name));
  return `${releaseUrl}/${encodeURIComponent(name)}`;
}

const changelog = await readFile('CHANGELOG.md', 'utf8');
const section = changelog.split(`## ${version} `)[1]?.split('\n## ')[0];
if (!section) throw new Error('CHANGELOG.md 缺少当前版本的中文变更记录');
const notes = section.slice(section.indexOf('\n')).trim();
const manifest = {version, notes, pub_date: new Date().toISOString(), platforms: {}, installers: {}};
for (const target of ['darwin-aarch64', 'darwin-x86_64', 'windows-x86_64']) {
  const windows = target.startsWith('windows');
  const prefix = `onefolio-pc_${version}_${target}`;
  const updaterSuffix = windows ? '.exe' : '.app.tar.gz';
  const updater = unique(target, updaterSuffix);
  const signatureFile = unique(target, updaterSuffix + '.sig');
  if (signatureFile !== updater + '.sig') throw new Error('签名与更新包名称不匹配');
  const signature = (await readFile(signatureFile, 'utf8')).trim();
  if (!Buffer.from(signature, 'base64').toString().startsWith('untrusted comment:')) throw new Error('更新包签名格式无效');
  const updaterName = prefix + (windows ? '-setup.exe' : '-updater.app.tar.gz');
  const url = await copy(updater, updaterName);
  await copy(signatureFile, updaterName + '.sig');
  manifest.platforms[target] = {url, signature};
  manifest.installers[target] = windows ? {url, kind: 'nsis'} : {url: await copy(unique(target, '.dmg'), prefix + '.dmg'), kind: 'dmg'};
}
const checksums = [];
for (const name of (await readdir(output)).sort()) {
  if (name === 'latest.json' || name === 'SHA256SUMS') continue;
  const digest = createHash('sha256').update(await readFile(path.join(output, name))).digest('hex');
  checksums.push(`${digest}  ${name}`);
}
await writeFile(path.join(output, 'SHA256SUMS'), checksums.join('\n') + '\n');
await writeFile(path.join(output, 'latest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`已准备 ${tag} 的三平台安装包、签名与更新清单`);
