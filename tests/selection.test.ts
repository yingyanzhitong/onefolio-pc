import test from 'node:test';
import assert from 'node:assert/strict';
import {selectionExtra, selectionPayload, restoreSelectionDraft, type SelectionDraft, type SelectionProject} from '../src/domain/selection';
import {selectionPhotos} from '../src/adapters/selection';

const project = {status: 2, selectedIds: ['server-selected'], revision: 'r1', round: 'round1', noteEnabled: true,
  labelEnabled: true, labels: ['入册', '调亮']} as SelectionProject;
const draft: SelectionDraft = {ids: ['a', 'b'], notes: {a: '保留肤色', removed: '不应提交'}, labels: {a: ['入册', '旧标记']},
  requestKey: 'retry-key-12345678', expiresAt: Date.now() + 86400000, revision: 'r1', round: 'round1'};

test('选片草稿保留重试编号；设置变化重新确认；摄影师重开后以正式结果开始新轮次', () => {
  assert.equal(restoreSelectionDraft(draft, project).requestKey, draft.requestKey);
  const changed = restoreSelectionDraft(draft, {...project, revision: 'r2'});
  assert.equal(changed.requestKey, ''); assert.deepEqual(changed.ids, ['a', 'b']);
  assert.deepEqual(restoreSelectionDraft(draft, {...project, round: 'round2', selectedIds: []}).ids, []);
  assert.deepEqual(restoreSelectionDraft(draft, {...project, round: 'round2'}).ids, ['server-selected']);
  assert.deepEqual(restoreSelectionDraft(draft, {...project, status: 3}).ids, ['server-selected']);
  for (const broken of [null, {}, {...draft, ids: [12]}, {...draft, notes: {a: null}}, {...draft, labels: {a: '错误'}}, {...draft, expiresAt: 0}])
    assert.deepEqual(restoreSelectionDraft(broken, project).ids, ['server-selected']);
});
test('只提交已选照片的有效备注标记，关闭的设置不携带旧数据，加片金额保留两位', () => {
  const payload = selectionPayload(draft, project);
  assert.deepEqual(payload.notes, {a: '保留肤色'}); assert.deepEqual(payload.labels, {a: ['入册']});
  assert.equal(payload.revision, 'r1'); assert.equal(payload.acknowledgeExtra, true);
  assert.deepEqual(selectionPayload(draft, {...project, noteEnabled: false, labelEnabled: false}).notes, {});
  assert.deepEqual(selectionPayload(draft, {...project, labelEnabled: false}).labels, {});
  assert.deepEqual(selectionExtra(33, 30, 0.1), {total: 3, amount: 0.3});
  assert.deepEqual(selectionExtra(200, 0, 20), {total: 0, amount: 0});
});
test('选片导出与文件匹配读取全部分页，不能只导出屏幕中的已加载照片', async () => {
  const rows = Array.from({length: 451}, (_, id) => ({id: String(id), name: id + '.jpg'}));
  const calls: any[] = [];
  (globalThis as any).window = {__YINGJI_LOCAL_REQUEST__: async (path: string, {data}: any) => {
    calls.push({path, ...data}); return {data: {total: rows.length, items: rows.slice((data.pageIndex - 1) * 200, data.pageIndex * 200)}};
  }};
  assert.deepEqual(await selectionPhotos('project'), rows);
  assert.deepEqual(calls.map(call => call.pageIndex), [1, 2, 3]); assert(calls.every(call => call.pageSize === 200 && call.type === 1));
});
test('导出期间记录变化或分页缺页必须报错，避免静默生成缺少照片的结果', async () => {
  for (const result of [[], [{id: '1'}]]) {
    let page = 0;
    (globalThis as any).window = {__YINGJI_LOCAL_REQUEST__: async () => ({data: {total: 2, items: ++page === 1 ? [{id: '1'}] : result}})};
    await assert.rejects(selectionPhotos('project'), /选片结果已变化/);
  }
  (globalThis as any).window = {__YINGJI_LOCAL_REQUEST__: async () => ({data: {total: 'unknown', items: []}})};
  await assert.rejects(selectionPhotos('project'), /选片结果已变化/);
});
