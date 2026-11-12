import type {Row} from '../local/repository';

export const scheduleStatuses = [
  {value: 'confirmed', label: '已定', color: '#0067ff'},
  {value: 'reserved', label: '预留', color: '#b7791f'},
  {value: 'blocked', label: '不接单', color: '#868e99'},
];
export const scheduleTimeSlots = [
  {value: 'morning', label: '上午'}, {value: 'noon', label: '中午'},
  {value: 'afternoon', label: '下午'}, {value: 'evening', label: '晚上'},
  {value: 'all-day', label: '全天'}, {value: 'specific', label: '具体时间'},
];
export const scheduleContactRoles = ['新郎', '新娘', '策划师', '助理', '督导师', 'DJ师', 'VJ师', '主持人', '化妆师', '摄影师', '摄像师', '其它'];

export function normalizeSchedule(input: Row = {}): Row {
  const status = scheduleStatuses.some(item => item.value === input.status) ? input.status : 'confirmed';
  const legacyCustomers = input.userCustomerInfos ?? [];
  const legacyName = legacyCustomers.map((item: Row) => item.name).filter(Boolean).join('、');
  const images = input.remarkImages ?? String(input.remarkPic || '').split(/[;,]/).filter(Boolean);
  return {
    ...input, status,
    timeSlot: input.timeSlot || 'specific',
    customerName: legacyCustomers.length && (!input.customerName || input.customerName === legacyName)
      ? legacyCustomers[0].name || '' : input.customerName || '',
    phone: input.phone || legacyCustomers[0]?.phone || '',
    company: input.company || '',
    contacts: input.contacts?.length ? input.contacts : legacyCustomers.slice(1).map((customer: Row) => ({
      role: '其它', name: customer.name || '', phone: customer.phone || '',
    })),
    servicePlace: input.servicePlace || '', lat: input.lat ?? '', lon: input.lon ?? '',
    typeId: input.typeId ?? '', typeName: input.typeName || '',
    servicePackageId: input.servicePackageId ?? '', servicePackageName: input.servicePackageName || '',
    startTime: input.startTime || '', isPending: Number(input.isPending || 0),
    amount: Number(input.amount || 0), paidAmount: Number(input.paidAmount || 0),
    isSettle: Number(input.isSettle || 0),
    unpaidAmount: Number(input.unpaidAmount ?? (input.isSettle ? 0 : Number(input.amount || 0) - Number(input.paidAmount || 0))),
    remark: input.remark || '', remarkImages: images, reservedDays: input.reservedDays ?? 3,
  };
}

export function scheduleStatus(row: Row) {
  return scheduleStatuses.find(item => item.value === row.status) || scheduleStatuses[0];
}
export function scheduleTitle(row: Row) {
  return `${scheduleStatus(row).label} · ${row.customerName || row.company || row.typeName || '档期'}`;
}
export function scheduleTime(row: Row) {
  if (Number(row.isPending) === 1) return '日期待定';
  if (row.status === 'blocked') return '不接单';
  const time = String(row.startTime || '').slice(11, 16);
  const slot = scheduleTimeSlots.find(item => item.value === row.timeSlot && item.value !== 'specific');
  return [slot?.label, time].filter(Boolean).join(' ');
}

export function filterSchedules(rows: Row[], filter: Row): Row[] {
  const keyword = String(filter.nameOrPhone || filter.keyword || '').trim();
  const start = filter.startTime ?? filter.startDateStr;
  const end = filter.endTime ?? filter.endDateStr;
  return rows.map(normalizeSchedule).filter(row => {
    if (filter.userCustomerId && String(row.userCustomerId) !== String(filter.userCustomerId) &&
      !(row.userCustomerInfos ?? []).some((customer: Row) => String(customer.id) === String(filter.userCustomerId))) return false;
    if (filter.isPending != null && row.isPending !== Number(filter.isPending)) return false;
    if (start && (!row.startTime || row.startTime < start)) return false;
    if (end && (!row.startTime || row.startTime > end)) return false;
    return !keyword || [row.customerName, row.phone, row.company, row.servicePlace, row.remark,
      ...row.contacts.flatMap((contact: Row) => [contact.name, contact.phone])]
      .some(value => String(value || '').includes(keyword));
  });
}

export function schedulePayload(input: Row): Row {
  const row = normalizeSchedule(input);
  const blocked = row.status === 'blocked';
  const amount = blocked ? 0 : row.amount, paidAmount = blocked ? 0 : row.paidAmount;
  if (row.status === 'confirmed' && !row.customerName.trim()) throw new Error('请填写联系人姓名');
  if (blocked && row.isPending) throw new Error('不接单须选择日期');
  if (!row.isPending && !/^\d{4}-\d{2}-\d{2} (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(row.startTime)) throw new Error('请选择档期日期与开始时间');
  if (!row.isPending) {
    const date = new Date(row.startTime.replace(' ', 'T') + 'Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 19).replace('T', ' ') !== row.startTime) throw new Error('档期日期无效');
  }
  if (!Number.isInteger(row.reservedDays) || row.reservedDays < 1 || row.reservedDays > 365) throw new Error('预留天数须为1至365');
  if ([amount, paidAmount].some(value => !Number.isFinite(value) || value < 0 || value > 1e9 || Math.abs(value * 100 - Math.round(value * 100)) > 1e-5)) throw new Error('金额须为非负数，最多保留两位小数');
  if (paidAmount > amount) throw new Error('已付金额不能大于总价');
  if (row.phone && !/^\d{1,20}$/.test(row.phone)) throw new Error('电话号码须为 1 至 20 位数字');
  if (row.contacts.length > 20) throw new Error('联系人最多20位');
  if (row.contacts.some((contact: Row) => !contact.role?.trim() || !contact.name?.trim() || contact.phone && !/^\d{1,20}$/.test(contact.phone))) throw new Error('请补全联系人角色、姓名和有效电话');
  const isSettle = blocked ? 0 : row.isSettle;
  return {
    customerName: row.customerName.trim(), phone: row.phone,
    typeId: row.typeId, typeName: row.typeName,
    servicePackageId: row.servicePackageId, servicePackageName: row.servicePackageName,
    servicePlace: row.servicePlace, lat: row.lat, lon: row.lon,
    startTime: row.isPending ? '' : row.startTime, isPending: row.isPending,
    amount, paidAmount, unpaidAmount: isSettle ? 0 : Math.round((amount - paidAmount) * 100) / 100, isSettle,
    remark: row.remark, remarkPic: row.remarkImages.join(','),
    status: row.status, timeSlot: row.timeSlot, company: row.company,
    contacts: row.contacts.map(({role, name, phone}: Row) => ({role, name, phone: phone || ''})),
    reservedDays: row.reservedDays,
  };
}

export function scheduleTotals(rows: Row[]) {
  return {
    total: rows.length,
    pendingTotal: rows.filter(row => Number(row.isPending) === 1).length,
    confirmedTotal: rows.filter(row => scheduleStatus(row).value === 'confirmed').length,
    reservedTotal: rows.filter(row => row.status === 'reserved').length,
    blockedTotal: rows.filter(row => row.status === 'blocked').length,
  };
}
