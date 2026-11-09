import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repository, emptyWorkspace } from '../src/local/repository';
import { createLocalApi } from '../src/local/api';

function create() {
  const values = new Map<string, string>();
  const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
  const repo = new Repository(storage);
  return { repo, storage, api: createLocalApi(repo, () => {}) };
}

test('作品新增、筛选、修改与删除可持久保存，不依赖后端', async () => {
  const { repo, storage, api } = create();
  const added = (await api('/opus/add', { data: { name: '秋日人像', opusClassifyId: 3 } })).data;
  assert.equal((await api('/opus/getCurrentLogin', { data: { param: { name: '秋日' }, pageSize: 1 } })).data.total, 1);
  await api('/opus/edit', { data: { id: added.id, name: '秋日人像 · 精选' } });
  assert.equal(new Repository(storage).rows('opus')[0].name, '秋日人像 · 精选');
  await api('/opus/remove', { data: { id: added.id } });
  assert.equal(repo.rows('opus').length, 0);
});

test('导入工作区后，API 使用新的数据表', async () => {
  const { repo, api } = create();
  const imported = emptyWorkspace(); imported.tables.userCustomer = [{ id: 8, name: '本地客户' }];
  repo.replace(imported);
  assert.equal((await api('/userCustomer/getCurrentLogin')).data.items[0].name, '本地客户');
  await api('/userCustomer/edit', { data: { id: 8, phone: '13800000000' } });
  assert.equal(repo.rows('userCustomer')[0].phone, '13800000000');
  assert.equal((await api('/userCustomer/getCurrentLogin', { data: { param: { status: 0 } } })).data.total, 1);
});

test('Vue 代理参数按 JSON 契约处理，选片新增返回数字 ID', async () => {
  const { api } = create();
  const details = new Proxy([], {});
  const added = await api('/selectPhoto/add', { data: { name: '本地选片', selectPhotoDetails: details } });
  assert.equal(typeof added.data, 'number');
  const detail = await api('/selectPhoto/getByIdV2', { data: { id: added.data } });
  assert.equal(detail.data.name, '本地选片');
  await api('/selectPhoto/uploadSelectPhotoDetail', { data: [{ selectPhotoId: added.data, type: 0, picUrl: '/local-media/test', name: 'test.jpg' }] });
  const project = await api('/selectPhoto/getByIdV2', { data: { id: added.data } });
  assert.equal(project.data.oriPicTotal, 1);
  assert.equal((await api('/selectPhoto/getByIdPage', { data: { id: added.data + 1, type: 0 } })).data.total, 0);
});

test('拒绝错误导入、存储失败和未接入的支付，不伪造成功', async () => {
  const { repo, api } = create();
  assert.throws(() => repo.replace({ schema: 2, tables: {} }));
  await assert.rejects(api('/pay/wxPcPay'), /尚未接入/);
  await assert.rejects(api('/file/unknownOperation'), /后端尚未接入/);
  const failing = new Repository({ getItem: () => null, setItem: () => { throw new Error('quota'); } });
  assert.throws(() => failing.upsert('opus', { name: '无法保存' }), /quota/);
});
