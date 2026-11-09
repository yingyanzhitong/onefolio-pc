import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repository } from '../src/local/repository';
import { createLocalApi } from '../src/local/api';

function client() {
  const values = new Map<string, string>();
  const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
  const repo = new Repository(storage);
  return { repo, storage, api: createLocalApi(repo, () => {}) };
}

test('原版作品布局配置按 configKey 和作品集独立保存，重启后仍能查询', async () => {
  const { api, storage } = client();
  const first = (await api('/config/queryUserLayoutType', { params: { collectionId: 1 } })).data;
  const other = (await api('/config/queryUserLayoutType', { params: { collectionId: 2 } })).data;
  await api('/config/edit', { data: { ...first, configValue: '2' } });
  const restarted = createLocalApi(new Repository(storage), () => {});
  assert.equal((await restarted('/config/queryUserLayoutType', { params: { collectionId: 1 } })).data.configValue, '2');
  assert.equal((await restarted('/config/queryUserLayoutType', { params: { collectionId: 2 } })).data.configValue, other.configValue);
  assert.equal((await restarted('/config/queryUserClassifyStyle', { params: { collectionId: 1 } })).data.configValue, '0');
});

test('原版封面设置的动态 URL 查询和新增配置可往返', async () => {
  const { api } = client();
  await api('/config/addUserConfig', { data: { configKey: 'home_cover_show_type', configValue: '2' } });
  assert.equal((await api('/config/queryByKeyAndUserId?configKey=home_cover_show_type')).data.configValue, '2');
  assert.equal((await api('/config/queryHomeVideoConfig')).data.configValue, '2');
  const record = (await api('/config/queryOpusShowPosition', { params: { collectionId: 3 } })).data;
  await api('/config/updateOpusShowPosition', { data: { id: record.id, configValue: '1' }, params: { collectionId: 3 } });
  assert.equal((await api('/config/queryOpusShowPosition?collectionId=3')).data.configValue, '1');
});

test('删除选片照片与批量补充拍摄时间不修改或删除同 ID 项目', async () => {
  const { api, repo, storage } = client();
  const project = (await api('/selectPhoto/add', { data: { name: '婚礼选片' } })).data;
  await api('/selectPhoto/uploadSelectPhotoDetail', { data: [
    { id: 1, selectPhotoId: project, type: 0, name: 'a.jpg', picUrl: '/a' },
    { id: 2, selectPhotoId: project, type: 0, name: 'b.jpg', picUrl: '/b' },
  ] });
  await api('/selectPhoto/updateShootingTime', { data: [{ id: 2, shootingTime: '2026-11-03 10:00:00' }] });
  await api('/selectPhoto/batchRemoveDetail', { data: { ids: [1] } });
  assert.equal(repo.rows('selectPhoto').length, 1);
  assert.equal(repo.rows('selectPhoto')[0].name, '婚礼选片');
  const restarted = new Repository(storage);
  assert.deepEqual(restarted.rows('selectPhotoDetail').map(row => row.name), ['b.jpg']);
  assert.equal(restarted.rows('selectPhotoDetail')[0].shootingTime, '2026-11-03 10:00:00');
  assert.equal((await api('/selectPhoto/getByIdV2', { data: { id: project } })).data.oriPicTotal, 1);
  await api('/selectPhoto/remove', { data: { id: project } });
  assert.equal(repo.rows('selectPhotoDetail').length, 0);
});

test('原版档期局部修改、自定义场次和指定日期不会相互覆盖', async () => {
  const { api, storage } = client();
  await api('/scheduleSetting/edit', { data: { id: 1, openSchedule: '1;2;3;4;5' } });
  await api('/scheduleSetting/edit', { data: { id: 1, dailySingleQuantity: 8 } });
  await api('/scheduleSetting/addCusSession', { data: { startTime: '09:00', endTime: '12:00', maxQuantity: 2, scheduleSettingId: 1 } });
  const session = (await api('/scheduleSetting/getCurrentLogin')).data.cusSessions[0];
  await api('/scheduleSetting/editCusSession', { data: { id: session.id, maxQuantity: 3 } });
  await api('/scheduleSetting/setSpecifyDate', { data: { type: 1, startDate: '2026-11-03', endDate: '2026-11-05' } });
  const restarted = createLocalApi(new Repository(storage), () => {});
  const saved = (await restarted('/scheduleSetting/getCurrentLogin')).data;
  assert.equal(saved.openSchedule, '1;2;3;4;5'); assert.equal(saved.dailySingleQuantity, 8);
  assert.equal(saved.cusSessions[0].startTime, '09:00'); assert.equal(saved.cusSessions[0].maxQuantity, 3);
  assert.equal(saved.openEndDate, '2026-11-05');
  await restarted('/scheduleSetting/removeCusSession', { data: { id: session.id } });
  assert.equal((await restarted('/scheduleSetting/getCurrentLogin')).data.cusSessions.length, 0);
});

test('选片预设沿用原版 isDefault=0 的默认含义，排序保存后列表顺序不变', async () => {
  const { api } = client();
  const a = (await api('/selectPhotoPreset/add', { data: { name: '婚礼', isDefault: 1 } })).data;
  const b = (await api('/selectPhotoPreset/add', { data: { name: '亲子', isDefault: 1 } })).data;
  await api('/selectPhotoPreset/setDefault', { data: { id: a.id } });
  const rows = (await api('/selectPhotoPreset/list')).data;
  assert.equal(rows.find((row: any) => row.isDefault === 0).id, a.id);
  await api('/servicePackageClassify/add', { data: { id: 1, name: '跟拍' } });
  await api('/servicePackageClassify/add', { data: { id: 2, name: '亲子' } });
  await api('/servicePackageClassify/sortV2', { data: [{ id: 1, orderNumber: 0 }, { id: 2, orderNumber: 1 }] });
  assert.deepEqual((await api('/servicePackageClassify/list')).data.map((row: any) => row.id), [1, 2]);
  assert.notEqual(a.id, b.id);
});

test('原版默认作品集标志和分类关联过滤保留，名称和手机号分别过滤', async () => {
  const { api } = client();
  const collection = (await api('/opusCollection/getDefault')).data;
  assert.equal(collection.isDefault, 0); assert.equal(collection.isCommon, 0);
  await api('/opus/add', { data: { name: '婚礼 A', opusClassifyInfo: [{ classifyId: 7, opusClassifyName: '婚礼' }] } });
  await api('/opus/add', { data: { name: '亲子 B', opusClassifyInfo: [{ id: 8, name: '亲子' }] } });
  assert.equal((await api('/opus/getCurrentLogin', { data: { param: { opusClassifyId: 7 } } })).data.items[0].name, '婚礼 A');
  assert.equal((await api('/opusCollection/getCurrentLogin')).data.items[0].opusTotal, 2);
  await api('/userCustomer/add', { data: { name: '甲', phone: '13800000001' } });
  await api('/userCustomer/add', { data: { name: '乙', phone: '13800000002' } });
  assert.equal((await api('/userCustomer/getCurrentLogin', { data: { param: { phone: '00002' } } })).data.total, 1);
  assert.equal((await api('/userCustomer/getCurrentLogin', { data: { param: { name: '138' } } })).data.total, 0);
});

test('本地账号接口不伪造线上登录，旧默认头像迁移且自定义头像保留', async () => {
  const { api, storage } = client();
  await assert.rejects(api('/user/login', { data: { phone: '13800000000', passWord: 'fixture-only' } }), /账号服务尚未接入/);
  await assert.rejects(api('/staff/login', { data: { phone: '13800000000' } }), /账号服务尚未接入/);
  const saved = new Repository(storage).state;
  saved.profile.logoUrl = '/renderer/assets/logo-DrA9ufDz.png';
  storage.setItem('yingji.workspace.v1', JSON.stringify(saved));
  assert.equal(new Repository(storage).state.profile.logoUrl, '/brand/pianke-liuguang-128.png');
  saved.profile.logoUrl = '/brand/folio-gathered-light-128.png';
  storage.setItem('yingji.workspace.v1', JSON.stringify(saved));
  assert.equal(new Repository(storage).state.profile.logoUrl, '/brand/pianke-liuguang-128.png');
  saved.profile.logoUrl = '/local-media/custom-avatar';
  storage.setItem('yingji.workspace.v1', JSON.stringify(saved));
  assert.equal(new Repository(storage).state.profile.logoUrl, '/local-media/custom-avatar');
});

test('原版首页轮播和封面视频按类型替换，删除旧轮播不误删视频', async () => {
  const { api, storage } = client();
  await api('/homeCoverVideo/batchAddOrEdit', { data: { type: 0, homeCoverVideoInfos: [{ url: '/photo-a' }, { url: '/photo-b' }] } });
  await api('/homeCoverVideo/batchAddOrEdit', { data: { type: 2, homeCoverVideoInfos: [{ url: '/video-a' }] } });
  await api('/homeCoverVideo/batchAddOrEdit', { data: { type: 0, homeCoverVideoInfos: [{ url: '/photo-b' }] } });
  const restarted = createLocalApi(new Repository(storage), () => {});
  const data = (await restarted('/homeCoverVideo/getCurrentLogin')).data;
  assert.deepEqual(data.homeCoverInfos.map((row: any) => row.url), ['/photo-b']);
  assert.equal(data.homeVideoV2.url, '/video-a');
});

test('日历按原版 startTime/endTime 和待定状态过滤，选片搜索使用项目名称或本地编号', async () => {
  const { api } = client();
  await api('/schedule/add', { data: { id: 1, startTime: '2026-11-03 10:00:00', isPending: 0, userCustomerInfos: [{ id: 7, name: '甲' }] } });
  await api('/schedule/add', { data: { id: 2, startTime: '2026-12-03 10:00:00', isPending: 0 } });
  await api('/schedule/add', { data: { id: 3, startTime: null, isPending: 1 } });
  assert.deepEqual((await api('/schedule/list', { data: { startTime: '2026-11-01 00:00:00', endTime: '2026-11-30 23:59:59', isPending: 0 } })).data.map((row: any) => row.id), [1]);
  assert.equal((await api('/schedule/list', { data: { userCustomerId: 7 } })).data.length, 1);
  assert.equal((await api('/schedule/list', { data: { userCustomerId: 7 } })).data[0].customerName, '甲');
  assert.equal((await api('/schedule/getScheduleTotal')).data.pendingTotal, 1);
  assert.deepEqual((await api('/schedule/list', { data: { isPending: 1 } })).data.map((row: any) => row.id), [3]);
  await api('/selectPhoto/add', { data: { name: '婚礼' } });
  await api('/selectPhoto/add', { data: { name: '亲子' } });
  assert.equal((await api('/selectPhoto/pageListV2', { data: { param: { nameOrShowId: '亲子' } } })).data.items[0].name, '亲子');
  assert.equal((await api('/selectPhoto/pageListV2', { data: { param: { nameOrShowId: 'LOCAL-1' } } })).data.items[0].name, '婚礼');
});

test('作品分类排序仅改变对应关联，另一分类顺序和全局顺序保留', async () => {
  const { api } = client();
  for (const id of [1, 2]) await api('/opus/add', { data: { id, name: `作品${id}`, orderNumber: id, opusClassifyInfo: [{ classifyId: 7, orderNumber: id }, { classifyId: 8, orderNumber: id }] } });
  await api('/opus/classifySort', { data: [{ id: 2, classifyId: 7, orderNumber: 1 }, { id: 1, classifyId: 7, orderNumber: 2 }] });
  const list = async (opusClassifyId: number) => (await api('/opus/getCurrentLogin', { data: { param: { opusClassifyId } } })).data.items;
  assert.deepEqual((await list(7)).map((row: any) => row.id), [2, 1]);
  assert.deepEqual((await list(8)).map((row: any) => row.id), [1, 2]);
  assert.equal((await list(7))[0].orderNumber, 2);
});

test('作品分类响应保留原版 childList 层级，另一作品集不会混入', async () => {
  const { api, storage } = client();
  await api('/opusClassify/add', { data: { id: 1, name: '婚礼', parentId: 0, collectionId: 1 } });
  await api('/opusClassify/add', { data: { id: 2, name: '仪式', parentId: 1, collectionId: 1 } });
  await api('/opusClassify/add', { data: { id: 3, name: '亲子', parentId: 0, collectionId: 2 } });
  const restarted = createLocalApi(new Repository(storage), () => {});
  const rows = (await restarted('/opusClassify/getCurrentLogin', { data: { param: { collectionId: 1 } } })).data.items;
  assert.equal(rows.length, 1); assert.equal(rows[0].name, '婚礼');
  assert.deepEqual(rows[0].childList.map((row: any) => row.name), ['仪式']);
});
