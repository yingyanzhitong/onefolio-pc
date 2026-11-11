import {spawn} from 'node:child_process';
import {createHash, randomBytes} from 'node:crypto';
import {readFile, readdir, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const host = process.env.FOLIO_DEPLOY_HOST || 'ubuntu@43.142.59.122';
const remoteRoot = '/opt/onefolio/web';
const version = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).version;
if (!/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(version)) throw new Error('网页版本号格式无效');
const release = `${version}-${new Date().toISOString().replace(/[-:.]/g, '')}-${randomBytes(3).toString('hex')}`;
const output = path.join(root, 'reports/web-deployments', release);
await mkdir(output, {recursive: true});
const quote = value => "'" + value.replaceAll("'", "'\\''") + "'";
async function run(command, args, input) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {cwd: root, stdio: [input ? 'pipe' : 'ignore', 'pipe', 'pipe']});
    let stdout = '';
    child.stdout.on('data', bytes => { stdout += bytes; process.stdout.write(bytes); });
    child.stderr.on('data', bytes => process.stderr.write(bytes));
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve(stdout) : reject(new Error(`${command} 退出码 ${code}`)));
    if (input) {child.stdin.on('error', () => {}); child.stdin.end(input);}
  });
}
async function filesIn(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await filesIn(path.join(directory, entry.name), name + '/'));
    else if (entry.isFile()) files.push(name);
    else throw new Error('构建产物包含非普通文件 ' + name);
  }
  return files;
}

await run('npm', ['test']);
await run('python3', ['-m', 'unittest', 'discover', '-s', 'tests', '-p', 'test_web_rollout.py']);
await run('npm', ['run', 'build', '--', '--base', `/releases/${release}/`]);
const dist = path.join(root, 'dist');
const files = {};
for (const name of await filesIn(dist)) files[name] = createHash('sha256').update(await readFile(path.join(dist, name))).digest('hex');
await writeFile(path.join(dist, 'release.json'), JSON.stringify({release, version, files}, null, 2));
await writeFile(path.join(output, 'release.json'), JSON.stringify({release, version, files}, null, 2));
const archive = path.join(output, 'web.tar.gz');
await run('tar', ['-czf', archive, '-C', 'dist', '.']);
const ssh = ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=15', host];
await run('ssh', [...ssh, `mkdir -p ${remoteRoot}/content/.staging && mkdir ${remoteRoot}/content/.staging/${release}`]);
await run('ssh', [...ssh, `tar -xzf - -C ${remoteRoot}/content/.staging/${release}`], await readFile(archive));
const configArchive = path.join(output, 'deploy.tar.gz');
await run('tar', ['-czf', configArchive, '-C', 'deploy', 'compose.web.yaml', 'web-nginx.conf', 'rollout-web.py', 'install-web-ingress.py']);
const configStage = `${remoteRoot}/.staging-config/${release}`;
await run('ssh', [...ssh, `mkdir -p ${configStage} && tar -xzf - -C ${configStage}`], await readFile(configArchive));
const script = `set -eu
cd ${remoteRoot}
sudo docker run --rm --network onefolio_default --entrypoint nginx \
  --mount type=bind,src=${configStage}/web-nginx.conf,dst=/etc/nginx/nginx.conf,readonly \
  nginx:1.28-alpine@sha256:a8b39bd9cf0f83869a2162827a0caf6137ddf759d50a171451b335cecc87d236 -t </dev/null
# Mount the directory so replacing a configuration file keeps it visible.
mkdir -p config
cp ${quote(configStage + '/web-nginx.conf')} config/web-nginx.conf
cp ${quote(configStage + '/compose.web.yaml')} compose.web.yaml
cp ${quote(configStage + '/rollout-web.py')} rollout-web.py
cp ${quote(configStage + '/install-web-ingress.py')} install-web-ingress.py
sudo docker compose -f compose.web.yaml up -d
sudo docker compose -f compose.web.yaml exec -T web nginx -c /etc/onefolio/web-nginx.conf -t </dev/null
sudo docker compose -f compose.web.yaml exec -T web nginx -c /etc/onefolio/web-nginx.conf -s reload </dev/null
python3 rollout-web.py content ${quote(release)} > last-release.json
config=/opt/onefolio/deploy/nginx-ip-tls.conf
cp "$config" "$config.pre-web"
python3 install-web-ingress.py "$config"
if ! sudo docker exec onefolio-ip-ingress-1 nginx -t; then
  cat "$config.pre-web" > "$config"
  exit 1
fi
sudo docker exec onefolio-ip-ingress-1 nginx -s reload
curl --fail --silent http://127.0.0.1:8081/ > /dev/null
curl --fail --silent http://127.0.0.1/health > /dev/null
cat last-release.json
`;
const result = await run('ssh', [...ssh, `flock ${remoteRoot}/.publish.lock bash -s`], script);
await writeFile(path.join(output, 'deployment.log'), result);
const response = await fetch('https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com/', {signal: AbortSignal.timeout(20000)});
if (!response.ok || !(await response.text()).includes(`/releases/${release}/`)) throw new Error('公网网页入口校验失败');
console.log(`网页已发布 https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com/ 发布编号 ${release}`);
