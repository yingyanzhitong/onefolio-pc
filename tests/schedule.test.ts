import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeSchedule, schedulePayload, filterSchedules, scheduleStatus, scheduleTime, scheduleTotals} from '../src/domain/schedule';
import {createScheduleApi} from '../src/adapters/schedules';
import {Repository, type Row} from '../src/local/repository';
import {createLocalApi} from '../src/local/api';

const sample = (change: Row = {}) => normalizeSchedule({
  id: 'schedule-1', status: 'reserved', timeSlot: 'afternoon', startTime: '2026-11-12 14:30:00',
  customerName: '客户', company: '婚礼公司', phone: '13800000000', servicePlace: '摄影基地',
  amount: 1000.5, paidAmount: 200.5, isSettle: 0, remark: '拍摄备注',
  contacts: [{role: '策划师', name: '策划联系人', phone: '13900000000'}],
  remarkPic: 'https://media.test/a.jpg,https://media.test/b.jpg', ...change,
});

test('onefolio 档期字段往返保留，三种状态、时段与款项按相同含义处理', () => {
  const row = sample();
  const payload = schedulePayload(row);
  assert.equal(payload.status, 'reserved');
  assert.equal(payload.company, '婚礼公司');
  assert.deepEqual(payload.contacts, row.contacts);
  assert.equal(payload.timeSlot, 'afternoon');
  assert.equal(payload.unpaidAmount, 800);
  assert.equal(payload.remarkPic, 'https://media.test/a.jpg,https://media.test/b.jpg');
  assert.equal(scheduleTime(row), '下午 14:30');
  assert.equal(scheduleStatus(row).label, '预留');
  assert.equal(schedulePayload({...row, isSettle: 1}).unpaidAmount, 0);
  const blocked = schedulePayload({...row, status: 'blocked'});
  assert.equal(blocked.amount, 0);
  assert.equal(blocked.paidAmount, 0);
  assert.equal(blocked.isSettle, 0);
  assert.equal(scheduleStatus(blocked).label, '不接单');
  assert.equal(schedulePayload({...row, isPending: 1}).startTime, '');
});

test('兼容旧数字状态、客户关联和分号备注，编辑后输出 onefolio 字段', () => {
  const row = normalizeSchedule({
    status: 1, userCustomerInfos: [{id: 7, name: '旧客户', phone: '13800000000'}],
    startTime: '2026-11-12 09:00:00', remarkPic: '/old-a;/old-b',
  });
  assert.equal(row.status, 'confirmed');
  assert.equal(row.customerName, '旧客户');
  assert.equal(row.phone, '13800000000');
  assert.deepEqual(row.remarkImages, ['/old-a', '/old-b']);
  assert.equal(schedulePayload(row).remarkPic, '/old-a,/old-b');
  assert.equal(Object.hasOwn(schedulePayload(row), 'userCustomerInfos'), false);
  const multiple = normalizeSchedule({
    customerName: '甲、乙', contacts: [],
    userCustomerInfos: [{name: '甲', phone: '13800000000'}, {name: '乙', phone: '13900000000'}],
  });
  assert.equal(multiple.customerName, '甲');
  assert.deepEqual(multiple.contacts, [{role: '其它', name: '乙', phone: '13900000000'}]);
});

test('拒绝无日期的不接单、空联系人订单、超额付款与不完整联系人', () => {
  assert.throws(() => schedulePayload(sample({status: 'blocked', isPending: 1})), /不接单须选择日期/);
  assert.throws(() => schedulePayload(sample({status: 'confirmed', customerName: ''})), /联系人姓名/);
  assert.throws(() => schedulePayload(sample({paidAmount: 2000})), /不能大于总价/);
  assert.throws(() => schedulePayload(sample({amount: 10.001})), /两位小数/);
  assert.throws(() => schedulePayload(sample({contacts: [{role: '新郎', name: '', phone: ''}]})), /补全联系人/);
  assert.throws(() => schedulePayload(sample({phone: 'abc'})), /电话号码/);
  assert.throws(() => schedulePayload(sample({reservedDays: 0})), /预留天数/);
  assert.throws(() => schedulePayload(sample({startTime: '2026-02-30 12:00:00'})), /档期日期无效/);
});

test('日历按日期与待定过滤，支持公司、地点、备注及角色联系人的搜索', () => {
  const rows = [sample(), sample({id: 2, isPending: 1, startTime: '', status: 'confirmed'}), sample({id: 3, status: 'blocked', startTime: '2026-12-01 12:00:00'})];
  for (const keyword of ['婚礼公司', '摄影基地', '拍摄备注', '策划联系人', '13900000000']) {
    assert.equal(filterSchedules(rows, {nameOrPhone: keyword}).length, 3);
  }
  assert.equal(filterSchedules(rows, {isPending: 0, startTime: '2026-11-01 00:00:00', endTime: '2026-11-30 23:59:59'}).length, 1);
  assert.equal(filterSchedules(rows, {isPending: 1})[0].id, 2);
  assert.deepEqual(scheduleTotals(rows), {total: 3, pendingTotal: 1, confirmedTotal: 1, reservedTotal: 1, blockedTotal: 1});
});

test('PC 日历读写使用 onefolio 同一档期 API，其他业务继续沿用已有入口', async () => {
  (globalThis as any).window = new EventTarget();
  const calls: {path: string; options: any}[] = [];
  const row = sample();
  const legacyCalls: string[] = [];
  const api = createScheduleApi(async url => {legacyCalls.push(url); return {code: 200, data: 'existing'};}, async (path, options) => {
    calls.push({path, options});
    if (path === '/v1/me/schedules' && !options) return {items: [row, sample({id: 2, isPending: 1, startTime: ''})]};
    return {...row, ...(options?.data as Row)};
  });
  assert.equal((await api('/schedule/list', {data: {isPending: 0}})).data.length, 1);
  await api('/schedule/add', {data: row});
  assert.equal(calls.at(-1)?.path, '/v1/me/schedules');
  assert.equal(calls.at(-1)?.options.method, 'POST');
  assert.equal(calls.at(-1)?.options.data.company, '婚礼公司');
  await api('/schedule/editV2', {data: {...row, servicePlace: '新地点'}});
  assert.equal(calls.at(-1)?.path, '/v1/me/schedules/schedule-1');
  assert.equal(calls.at(-1)?.options.method, 'PATCH');
  assert.equal(calls.at(-1)?.options.data.servicePlace, '新地点');
  assert.equal(Object.hasOwn(calls.at(-1)?.options.data, 'id'), false);
  await api('/schedule/getById', {data: {id: 'schedule-1'}});
  assert.equal(calls.at(-1)?.path, '/v1/me/schedules/schedule-1');
  await api('/schedule/remove', {data: {id: 'schedule-1'}});
  assert.equal(calls.at(-1)?.options.method, 'DELETE');
  await api('/scheduleType/add', {data: {name: '婚礼', orderNumber: 9}});
  assert.equal(calls.at(-1)?.path, '/v1/me/schedules/types');
  assert.deepEqual(calls.at(-1)?.options.data, {name: '婚礼'});
  await api('/scheduleType/sortV2', {data: [{id: 'type-2'}, {id: 'type-1'}]});
  assert.equal(calls.at(-1)?.path, '/v1/me/schedules/types/order');
  assert.deepEqual(calls.at(-1)?.options.data, {ids: ['type-2', 'type-1']});
  assert.equal((await api('/scheduleSetting/getCurrentLogin')).data, 'existing');
  assert.deepEqual(legacyCalls, ['/scheduleSetting/getCurrentLogin']);
});

test('本地日历新增、编辑、重载后仍完整读取 onefolio 档期信息', async () => {
  const data = new Map<string, string>();
  const storage = {getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => {data.set(key, value);}};
  const api = createLocalApi(new Repository(storage), () => {});
  const row = (await api('/schedule/add', {data: schedulePayload(sample())})).data;
  await api('/schedule/editV2', {data: {...row, company: '新公司'}});
  const restarted = createLocalApi(new Repository(storage), () => {});
  const saved = (await restarted('/schedule/list', {data: {nameOrPhone: '新公司'}})).data[0];
  assert.equal(saved.status, 'reserved');
  assert.equal(saved.company, '新公司');
  assert.equal(saved.contacts[0].role, '策划师');
  assert.equal(saved.remarkImages.length, 2);
});
