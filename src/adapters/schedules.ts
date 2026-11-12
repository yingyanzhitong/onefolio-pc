import type {Row} from '../local/repository';
import {filterSchedules, normalizeSchedule, schedulePayload, scheduleTotals} from '../domain/schedule';

type Request = (url: string, options?: any) => Promise<any>;
type Send = (path: string, options?: {method?: string; data?: unknown}) => Promise<any>;

// Translate the existing calendar's request contract to the same API used by onefolio.
export function createScheduleApi(legacy: Request, send: Send): Request {
  const root = '/v1/me/schedules';
  return async (url, options = {}) => {
    const parsed = new URL(url, 'http://folio.local');
    if (!parsed.pathname.startsWith('/schedule/') && !parsed.pathname.startsWith('/scheduleType/')) return legacy(url, options);
    const input = JSON.parse(JSON.stringify({
      ...Object.fromEntries(parsed.searchParams), ...options.params,
      ...(Array.isArray(options.data) ? {items: options.data} : options.data),
    })) as Row;
    const action = parsed.pathname;
    let data: any;
    switch (action) {
      case '/schedule/list': {
        const result = await send(root);
        data = filterSchedules(result.items, input.param ?? input);
        break;
      }
      case '/schedule/getScheduleTotal': {
        const result = await send(root);
        data = scheduleTotals(result.items);
        break;
      }
      case '/schedule/getById':
        data = normalizeSchedule(await send(`${root}/${encodeURIComponent(input.id)}`));
        break;
      case '/schedule/add':
        data = normalizeSchedule(await send(root, {method: 'POST', data: schedulePayload(input)}));
        break;
      case '/schedule/editV2':
        data = normalizeSchedule(await send(`${root}/${encodeURIComponent(input.id)}`, {method: 'PATCH', data: schedulePayload(input)}));
        break;
      case '/schedule/remove':
        data = await send(`${root}/${encodeURIComponent(input.id)}`, {method: 'DELETE'});
        break;
      case '/scheduleType/list':
        data = await send(root + '/types');
        break;
      case '/scheduleType/add':
        data = await send(root + '/types', {method: 'POST', data: {name: input.name}});
        break;
      case '/scheduleType/edit':
        data = await send(`${root}/types/${encodeURIComponent(input.id)}`, {method: 'PATCH', data: {name: input.name}});
        break;
      case '/scheduleType/remove':
        data = await send(`${root}/types/${encodeURIComponent(input.id)}`, {method: 'DELETE'});
        break;
      case '/scheduleType/sortV2':
        data = await send(root + '/types/order', {method: 'PATCH', data: {ids: input.items.map((item: Row) => item.id)}});
        break;
      default:
        return legacy(url, options);
    }
    window.dispatchEvent(new CustomEvent('yingji:data-changed', {detail: {path: action}}));
    return {code: 200, data, msg: '操作成功'};
  };
}
