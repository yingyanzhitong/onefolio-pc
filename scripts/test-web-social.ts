import {chromium, type Page} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {startDesktopFixture} from '../../onefolio/backend/test/desktop-fixture.mjs';
import {hash, nativeHome} from '../../onefolio/backend/test/native-context.mjs';
import {seedHome} from '../../onefolio/backend/test/native-model.mjs';
import {hashPassword} from '../../onefolio/backend/src/password.ts';
import {workspace} from './fidelity/fixtures';

const backend = await startDesktopFixture({wechat: true});
const browser = await chromium.launch({channel: 'chrome', headless: true});
const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1438';
const artistToken = 'a'.repeat(64);
const artist = 'artist';
const picture = backend.url + '/fixture.png';
const publicUrl = base + '/#/portfolio/' + artist;
const failures: string[] = [];
const output = process.env.FOLIO_REPORT_DIR;
async function capture(page: Page, name: string) {
  if (!output) return;
  await mkdir(output, {recursive: true});
  await page.screenshot({path: join(output, name + '.png')});
}

async function api(path: string, token: string, data?: object, method = data ? 'POST' : 'GET') {
  const response = await fetch(backend.url + path, {
    method,
    headers: {authorization: 'Bearer ' + token, ...(data ? {'Content-Type': 'application/json'} : {})},
    ...(data ? {body: JSON.stringify(data)} : {}),
  });
  assert(response.ok, path + ' ' + await response.clone().text());
  return response.json();
}

async function browserContext(token = '') {
  const context = await browser.newContext({viewport: {width: 1440, height: 900}});
  await context.addInitScript(({api, token}) => {
    localStorage.setItem('onefolio.apiBase', api);
    localStorage.setItem('onefolio.theme', 'light');
    if (token && !localStorage.getItem('LOGIN_TOKEN')) localStorage.setItem('LOGIN_TOKEN', token);
  }, {api: backend.url, token});
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  page.on('pageerror', error => failures.push(error.message));
  return page;
}

try {
  await backend.seed(workspace(false));
  await seedHome(backend.db, artist, {...nativeHome(artist), name: '摄影师林岚', synopsis: '记录城市和自然光',
    logo: picture, covers: [picture], works: [
      {id: 'first-work', name: '城市纪实', cover: picture, images: [picture], description: '拍于秋日', categoryId: '', published: false},
      {id: 'protected', name: '私密相册', cover: picture, images: [picture], description: '', categoryId: '', published: true, accessPasswordHash: hashPassword('Ab12')},
    ]}, {published: 1});
  await backend.db.query("INSERT INTO sessions(token_hash,tenant_id,expires_at) VALUES($1,$2,$3)",
    [hash(artistToken), artist, Math.floor(Date.now() / 1000) + 3600]);

  const viewer = await browserContext();
  await viewer.goto(publicUrl);
  await viewer.getByRole('heading', {name: '摄影师林岚'}).waitFor();
  assert.equal(await viewer.getByRole('link', {name: '城市纪实'}).count(), 0);
  await viewer.getByRole('link', {name: /私密相册/}).click();
  await viewer.getByLabel('输入作品访问密码').fill('bad');
  await viewer.getByRole('button', {name: '查看作品'}).click();
  await viewer.getByText('访问密码不正确', {exact: true}).waitFor();
  assert(viewer.url().endsWith('/work/protected'));
  await viewer.getByLabel('输入作品访问密码').fill('Ab12');
  await viewer.getByRole('button', {name: '查看作品'}).click();
  await viewer.locator('.portfolio-work img').waitFor();
  await viewer.getByRole('link', {name: /返回主页/}).click();

  const ticketRequest = viewer.waitForResponse(response => new URL(response.url()).pathname === '/v1/auth/desktop-wechat' && response.request().method() === 'POST');
  await viewer.getByRole('button', {name: '＋关注'}).click();
  const ticket = await (await ticketRequest).json();
  await viewer.getByRole('heading', {name: '微信扫码登录'}).waitFor();
  await api('/v1/auth/desktop-wechat/' + ticket.id + '/scan', backend.token, {});
  await api('/v1/auth/desktop-wechat/' + ticket.id + '/confirm', backend.token, {approve: true, agreementAccepted: true});
  await viewer.waitForURL(publicUrl);
  await viewer.getByRole('button', {name: '已关注'}).waitFor();
  assert.deepEqual(await api('/v1/me/follows/home/' + artist, backend.token), {following: true});

  await viewer.getByRole('link', {name: '进入管理后台'}).click();
  const accountCard = viewer.locator('.app-sidebar .account-card');
  await accountCard.getByRole('link', {name: '关注 1'}).waitFor();
  await accountCard.getByRole('link', {name: '粉丝 0'}).waitFor();
  assert.equal(await viewer.locator('.homepage-profile').getByRole('link', {name: /关注|粉丝/}).count(), 0);
  await viewer.locator('.social-visits').waitFor();
  await capture(viewer, '左侧账号卡片');
  await accountCard.getByRole('link', {name: '关注 1'}).click();
  await viewer.getByRole('heading', {name: '关注与粉丝'}).waitFor();
  await accountCard.getByRole('link', {name: '粉丝 0'}).waitFor();
  await viewer.getByRole('link', {name: /摄影师林岚/}).waitFor();
  await viewer.getByRole('tab', {name: '粉丝'}).click();
  await viewer.getByText('还没有粉丝').waitFor();

  const owner = await browserContext(artistToken);
  await owner.goto(base + '/#/home/home-manage');
  await owner.locator('.app-sidebar .account-card').getByRole('link', {name: '粉丝 1'}).click();
  await owner.locator('#social-follow-list').getByRole('link').first().waitFor();
  const ownerStatus = owner.waitForResponse(response => new URL(response.url()).pathname === '/v1/me/follows/home/' + artist);
  await owner.goto(publicUrl);
  await owner.getByRole('heading', {name: '摄影师林岚'}).waitFor();
  await ownerStatus;
  await owner.getByRole('button', {name: '＋关注'}).waitFor({state: 'hidden'});
  assert.equal(await owner.getByRole('button', {name: /关注/}).count(), 0);

  await api('/v1/me/works/first-work', artistToken, {published: true}, 'PATCH');
  await viewer.goto(base + '/#/home/home-manage');
  await viewer.getByRole('link', {name: /通知.*未读/}).click();
  await viewer.getByRole('button', {name: /摄影师林岚发布了新作品.*城市纪实/}).click();
  await viewer.waitForURL(publicUrl + '/work/first-work');
  await viewer.getByRole('heading', {name: '城市纪实'}).waitFor();
  await capture(viewer, '通知打开作品');
  const notices = await api('/v1/me/notifications', backend.token);
  assert(notices.items.find((item: {path: string}) => item.path.endsWith('id=first-work&home=artist'))?.readAt > 0);

  await viewer.getByRole('button', {name: '已关注'}).click();
  await viewer.getByRole('button', {name: '取消关注', exact: true}).click();
  await viewer.getByRole('button', {name: '＋关注'}).waitFor();
  assert.equal((await api('/v1/me/follows/summary', artistToken)).followerCount, 0);
  await viewer.getByRole('link', {name: '进入管理后台'}).click();
  await viewer.getByRole('link', {name: /通知.*未读/}).click();
  await viewer.getByRole('button', {name: '全部已读'}).click();
  await viewer.getByText('全部消息已读').waitFor();
  assert.equal((await api('/v1/me/notifications/summary', backend.token)).unreadCount, 0);
  assert.deepEqual(failures, []);
  console.log('PC Web 关注回跳、双向名单、作品密码、新作通知、已读与取消关注通过');
} finally {
  await browser.close();
  await backend.close();
}
