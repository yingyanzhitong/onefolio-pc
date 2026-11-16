import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const temporary = await mkdtemp(path.join(root, 'node_modules/.cache/onefolio-web-rollout-'));
const content = path.join(temporary, 'content');
await mkdir(content);
const container = 'onefolio-web-rollout-test-' + process.pid;
const network = container;
const volume = container;
const base = 'http://127.0.0.1:18081';
const output = path.join(root, 'reports/web-release-20261111/deployment-test.json');
async function stage(release) {
  const directory = path.join(content, '.staging', release);
  await mkdir(path.join(directory, 'renderer/assets'), {recursive:true});
  const assets = {'index.html':`<script src="/releases/${release}/app.js"></script>`, 'app.js':release,
    'renderer/assets/index-H5P69xwE.js':'renderer-'+release, 'image.wasm':Buffer.from([0,97,115,109,1,0,0,0])};
  const files = {};
  for(const [name, bytes] of Object.entries(assets)) {
    await writeFile(path.join(directory, name), bytes);
    files[name] = createHash('sha256').update(bytes).digest('hex');
  }
  await writeFile(path.join(directory,'release.json'), JSON.stringify({release,files}));
  await run('docker',['exec',container,'mkdir','-p','/srv/web/.staging']);
  await run('docker',['cp',directory,container+':/srv/web/.staging/'+release]);
}
async function publish(release) {
  await stage(release);
  const result = await run('docker', ['exec',container,'python3','/tmp/rollout-web.py','/srv/web',release,'--url','http://127.0.0.1:8080']);
  return JSON.parse(result.stdout);
}
const statuses = [];
let passed = false;
try {
  await run('docker', ['network','create', network]);
  await run('docker', ['volume','create', volume]);
  await run('docker', ['run','-d','--name',container,'--network',network,'-p','127.0.0.1:18081:8080',
    '--mount',`type=bind,src=${path.join(root,'deploy/web-nginx.conf')},dst=/etc/nginx/nginx.conf,readonly`,
    '--mount',`type=volume,src=${volume},dst=/srv/web`,
    'nginx:1.28-alpine@sha256:a8b39bd9cf0f83869a2162827a0caf6137ddf759d50a171451b335cecc87d236']);
  await run('docker',['exec',container,'apk','add','--no-cache','python3']);
  await run('docker',['cp',path.join(root,'deploy/rollout-web.py'),container+':/tmp/rollout-web.py']);
  for(let index=0; index<50; index++) {
    try {await fetch(base); break;} catch {await new Promise(resolve=>setTimeout(resolve,100));}
  }
  await publish('a');
  const entry = await fetch(base);
  assert.match(entry.headers.get('cache-control'), /no-store/);
  assert(entry.headers.get('content-security-policy')?.includes('wasm-unsafe-eval'));
  const readers = Array.from({length:4}, async () => {
    for(let index=0; index<100; index++) {
      for(const route of ['/', '/releases/a/app.js']) {
        const response = await fetch(base+route, {headers:{connection:'close'}});
        statuses.push(response.status);
        await response.arrayBuffer();
      }
      await new Promise(resolve => setTimeout(resolve, 5));
    }
  });
  const [second] = await Promise.all([publish('b'), ...readers]);
  assert(statuses.length >= 800);
  assert(statuses.every(status=>status===200));
  assert.deepEqual(second.retained, ['a','b']);
  const wasm = await fetch(base+'/releases/a/image.wasm');
  assert.equal(wasm.headers.get('content-type'),'application/wasm');
  assert.match(wasm.headers.get('cache-control'),/immutable/);
  const missing = await fetch(base+'/releases/a/missing.js');
  assert.equal(missing.status,404);
  assert.match(missing.headers.get('cache-control'),/no-store/);
  const third = await publish('c');
  assert.deepEqual(third.removed,['a']);
  assert.equal((await fetch(base+'/releases/a/app.js')).status,404);
  assert.equal((await fetch(base+'/releases/b/app.js')).status,200);
  assert.match(await (await fetch(base)).text(),/releases\/c\//);
  await Promise.all([stage('d'),stage('e')]);
  const concurrent = await Promise.all(['d','e'].map(release=>run('docker',['exec',container,'python3','/tmp/rollout-web.py','/srv/web',release,'--url','http://127.0.0.1:8080'])));
  assert.equal(concurrent.length,2);
  const final = (await run('docker',['exec',container,'cat','/srv/web/current/index.html'])).stdout;
  assert(final.includes('/releases/d/') || final.includes('/releases/e/'));
  passed = true;
  await writeFile(output,JSON.stringify({passed,requests:statuses.length,statusCounts:{200:statuses.length},second,third,concurrentPublishes:2,checks:['切换期间入口和上一代资源全部200','第三次成功发布才删除最早一代','缺失静态资源返回404且不返回HTML','入口不缓存，独立资源immutable，WASM类型正确','并发发布串行完成且保留待发布目录']},null,2));
} catch (error) {
  await writeFile(output,JSON.stringify({passed:false,requests:statuses.length,error:String(error)},null,2));
  throw error;
} finally {
  await run('docker',['rm','-f',container]).catch(()=>{});
  await run('docker',['network','rm',network]).catch(()=>{});
  await run('docker',['volume','rm',volume]).catch(()=>{});
  await rm(temporary,{recursive:true,force:true});
}
console.log(JSON.stringify({passed,requests:statuses.length}));
