import {serverRequest} from '../adapters/server';
import './admin.css';

type Row = Record<string, any>;
export const adminPages = [
  {key: 'accounts', name: '账号信息', endpoint: '/v1/admin/accounts'},
  {key: 'payments', name: '付费信息', endpoint: '/v1/admin/payments'},
  {key: 'referrals', name: '拉新信息', endpoint: '/v1/admin/referrals'},
  {key: 'resources', name: '云资源', endpoint: '/v1/admin/resources'},
  {key: 'feedback', name: '反馈信息', endpoint: '/v1/admin/feedback'},
];
const plans: Row = {basic: '初级版', advanced: '高级版', professional: '专业版', team: '团队版'};
const labels: Row = {pending: '待支付', delivered: '已到账', refunded: '已退款', closed: '已关闭',
  submitted: '待处理', processing: '处理中', resolved: '已解决', active: '正常', closing: '注销中',
  enabled: '已启用', expired: '已过期', disabled: '未启用'};
const date = (value: any) => value ? new Date(Number(value) * 1000).toLocaleString('zh-CN', {hour12: false}) : '—';
const money = (value: number) => '¥' + (Number(value || 0) / 100).toFixed(2);
const bytes = (value: any) => value == null ? '待查询' : new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 2}).format(Number(value) / 1e9) + ' GB';

export function createAdminSystem(runtime: Record<string, any>) {
  const {h, ref, defineComponent, Button, Input, onUnmounted} = runtime;
  const account = ref(null as Row | null);
  const isAdmin = ref(false);
  let accessToken = '', pending: Promise<boolean> | undefined;
  async function refreshAccess(force = false): Promise<boolean> {
    const token = localStorage.getItem('LOGIN_TOKEN') || '';
    if (token !== accessToken) {account.value = null; isAdmin.value = false; pending = undefined;}
    if (!window.__ONEFOLIO_SERVER__ || !token) {accessToken = token; isAdmin.value = false; return false;}
    if (pending && token === accessToken) return pending;
    if (!force && token === accessToken && account.value) return isAdmin.value;
    accessToken = token;
    const request = serverRequest('/v1/me').then(result => {
      if (token === localStorage.getItem('LOGIN_TOKEN')) {
        account.value = result; isAdmin.value = result.role === 'admin';
      }
      return token === localStorage.getItem('LOGIN_TOKEN') && result.role === 'admin';
    }).catch(() => {if (token === accessToken) {account.value = null; isAdmin.value = false;} return false;});
    pending = request;
    try {return await request;} finally {if (pending === request) pending = undefined;}
  }
  const menu = ref({name: '管理', symbol: 'setting', path: '/home/admin', isOpen: false,
    children: adminPages.map(page => ({name: page.name, path: '/home/admin/' + page.key}))}).value;

  for (const definition of adminPages) {
    const Component = defineComponent({
      name: 'Admin' + definition.key,
      setup() {
        const loading = ref(false), error = ref(''), result = ref(null as Row | null);
        const keyword = ref(''), status = ref(''), page = ref(1), ready = ref(false);
        const detail = ref(null as Row | null);
        let components: Row, controller: AbortController | undefined, sequence = 0, disposed = false;
        onUnmounted(() => {disposed = true; sequence++; controller?.abort();});
        const resource = definition.key === 'resources';
        async function load(reset = false) {
          if (reset) page.value = 1;
          controller?.abort(); controller = new AbortController();
          const request = ++sequence;
          loading.value = true; error.value = ''; detail.value = null;
          try {
            const suffix = resource ? '' : '?' + new URLSearchParams({page: String(page.value), keyword: keyword.value.trim(), status: status.value});
            let data: Row;
            if (resource) {
              const responses = await Promise.allSettled(['cos', 'cdn'].map(kind =>
                serverRequest(definition.endpoint + '/' + kind, {signal: controller!.signal})));
              data = Object.fromEntries(responses.map((response, index) => [
                ['cos', 'cdn'][index], response.status === 'fulfilled'
                  ? {data: response.value}
                  : {error: response.reason instanceof Error ? response.reason.message : '查询失败，请重试'},
              ]));
            } else {
              data = await serverRequest(definition.endpoint + suffix, {signal: controller.signal});
            }
            if (sequence === request) result.value = data;
          } catch (failure) {
            if (sequence === request) {result.value = null; error.value = failure instanceof Error ? failure.message : '查询失败，请重试';}
          } finally {if (sequence === request) loading.value = false;}
        }
        runtime.loadAdminComponents().then((loaded: Row) => {
          if (disposed) return;
          components = loaded; ready.value = true; void load();
        }).catch(() => {error.value = '页面组件加载失败，请刷新重试';});
        const column = (label: string, prop: string, width?: number, format?: (row: Row) => any) =>
          h(components.Column, {key: prop, label, prop, minWidth: width || 120, showOverflowTooltip: true},
            format ? {default: ({row}: {row: Row}) => format(row)} : undefined);
        const identity = (row: Row, id: string, name: string) => h('div', {class: 'admin-account-cell'}, [
          h('strong', row[name] || '未命名账号'), h('small', row[id]),
          row[id] === account.value?.home?.id && h('span', {class: 'admin-current-account'}, '当前账号'),
        ]);
        function columns() {
          switch (definition.key) {
            case 'accounts': return [column('账号', 'id', 230, row => identity(row,'id','name')),
              column('角色', 'role', 90, row => row.role === 'admin' ? '管理员' : '普通账号'),
              column('会员', 'plan', 110, row => plans[row.plan] || row.plan),
              column('状态', 'status', 100, row => labels[row.status] || row.status),
              column('到期时间', 'expiresAt', 180, row => date(row.expiresAt)),
              column('已用 / 总空间', 'quotaBytes', 180, row => bytes(row.usedBytes) + ' / ' + bytes(row.quotaBytes)),
              column('注册时间', 'createdAt', 180, row => date(row.createdAt))];
            case 'payments': return [column('账号', 'accountId', 200, row => identity(row,'accountId','accountName')),
              column('订单编号', 'id', 230), column('商品', 'name', 160),
              column('订单金额', 'amountFen', 110, row => money(row.amountFen)),
              column('环境', 'environment', 90, row => row.environment === 1 ? '沙箱' : '正式'),
              column('状态', 'status', 100, row => labels[row.status] || row.status),
              column('创建时间', 'createdAt', 180, row => date(row.createdAt)),
              column('支付时间', 'paidAt', 180, row => date(row.paidAt))];
            case 'referrals': return [column('邀请人', 'inviterId', 230, row => identity(row,'inviterId','inviterName')),
              column('新账号', 'inviteeId', 230, row => identity(row,'inviteeId','inviteeName')),
              column('注册时间', 'createdAt', 180, row => date(row.createdAt)),
              column('付费次数', 'purchaseCount', 100), column('已到账奖励', 'appliedDays', 120, row => row.appliedDays + ' 天'),
              column('待领取奖励', 'pendingDays', 120, row => row.pendingDays + ' 天')];
            case 'feedback': return [column('账号', 'accountId', 200, row => identity(row,'accountId','accountName')),
              column('反馈内容', 'content', 340, row => h(Button, {text: true, class: 'admin-feedback-link', onClick: () => {detail.value = row;}}, {default: () => row.content})),
              column('状态', 'status', 100, row => labels[row.status] || row.status),
              column('图片数量', 'imageCount', 100), column('版本', 'appVersion', 100),
              column('反馈时间', 'createdAt', 180, row => date(row.createdAt))];
            default: return [column('资源包', 'name', 190),column('编号', 'id', 120),
              column('区域', 'area', 100, row => row.area === 'mainland' ? '中国大陆' : row.area === 'overseas' ? '境外' : row.area),
              column('总量', 'totalBytes', 120, row => bytes(row.totalBytes)),
              column('已用', 'usedBytes', 120, row => bytes(row.usedBytes)),
              column('剩余', 'remainingBytes', 120, row => bytes(row.remainingBytes)),
              column('状态', 'status', 100, row => labels[row.status] || row.status),
              column('到期时间', 'expiresAt', 180, row => date(row.expiresAt))];
          }
        }
        function summaries() {
          const data = result.value!, summary = data.summary || {};
          switch (definition.key) {
            case 'accounts': return [['账号总数', data.total]];
            case 'payments': return [['订单数', data.total], ['已到账订单', summary.deliveredCount], ['正式到账金额', money(summary.paidFen)], ['正式退款金额', money(summary.refundedFen)]];
            case 'referrals': return [['新增账号', data.total], ['邀请人数', summary.inviterCount], ['付费新账号', summary.purchasedCount]];
            case 'feedback': return [['反馈总数', data.total], ['待处理', summary.submittedCount], ['处理中', summary.processingCount], ['已解决 / 关闭', summary.resolvedCount]];
            default: return [];
          }
        }
        const summary = (items: any[][]) => h('dl', {class: 'admin-summary', 'aria-label': '记录汇总'}, items.map(([label,value]) =>
          h('div', {class: 'admin-stat'}, [h('dt', label), h('dd', String(value ?? '—'))])));
        function resourcePanel(kind: 'cos' | 'cdn') {
          const response = result.value![kind], data = response.data;
          const items = !data ? [] : kind === 'cos'
            ? [['资源包剩余', bytes(data.remainingBytes)], ['平台已用存储', bytes(data.usage?.usedBytes)], ['上传预占空间', bytes(data.usage?.reservedBytes)]]
            : [['有效流量包剩余', bytes(data.remainingBytes)], ['有效流量包总量', bytes(data.totalBytes)], ['已用流量', bytes(data.usedBytes)]];
          return h('section', {class: 'admin-resource-section', key: kind, 'aria-label': kind === 'cos' ? 'COS 存储' : 'CDN 流量'}, [
            h('h2', kind === 'cos' ? 'COS 存储' : 'CDN 流量'),
            response.error && h('div', {class: 'admin-error', role: 'alert'}, [h('span', response.error),
              h(Button, {loading: loading.value, onClick: () => load()}, {default: () => '重试'})]),
            data && summary(items),
            data && h('div', {class: 'admin-resource-note'}, [
              h('p', data.message || '剩余量按当前有效且已启用的流量包统计，数据缓存 60 秒。'),
              h('span', {class: 'admin-muted'}, '查询时间 ' + date(data.checkedAt)),
              h('a', {href: data.consoleUrl, target: '_blank', rel: 'noopener noreferrer'}, '腾讯云控制台'),
            ]),
            data && kind === 'cdn' && h('section', {class: 'admin-table'}, [
              h(components.Table, {data: data.items, class: 'admin-data-table', border: false, rowKey: 'id', emptyText: '暂无流量包'}, {default: columns}),
            ]),
          ]);
        }
        const search = () => void load(true);
        const reset = () => {
          keyword.value = '';
          status.value = '';
          void load(true);
        };
        function filters() {
          return h(runtime.Form, {
            inline: true,
            class: 'admin-filters',
            onSubmit: (event: Event) => {event.preventDefault(); search();},
          }, {default: () => [
            h(runtime.FormItem, {label: '关键词'}, {default: () => h(Input, {
              modelValue: keyword.value,
              'onUpdate:modelValue': (value: string) => {keyword.value = value;},
              clearable: true,
              maxlength: 100,
              placeholder: definition.key === 'feedback' ? '账号或反馈内容' : definition.key === 'payments' ? '账号或订单编号' : '名称或账号 ID',
              'aria-label': '搜索管理记录',
              onClear: search,
            })}),
            ['payments','feedback'].includes(definition.key) && h(runtime.FormItem, {label: '状态'}, {
              default: () => h(components.Select, {
                modelValue: status.value,
                'onUpdate:modelValue': (value: string) => {status.value = value; search();},
                'aria-label': '筛选状态',
                placeholder: '全部状态',
              }, {default: () => ['', ...(definition.key === 'payments'
                ? ['pending','delivered','refunded','closed'] : ['submitted','processing','resolved','closed'])]
                .map(value => h(components.Option, {label: labels[value] || '全部状态', value, key: value}))}),
            }),
            h(runtime.FormItem, {class: 'admin-filter-actions'}, {default: () => [
              h(Button, {type: 'primary', loading: loading.value, nativeType: 'submit'}, {default: () => '搜索'}),
              h(Button, {disabled: loading.value, onClick: reset}, {default: () => '重置'}),
            ]}),
          ]});
        }
        return () => h('main', {class: 'admin-page', 'aria-busy': loading.value}, [
          h('header', {class: 'admin-heading'}, [h('div', [h('h1', definition.name),
            resource && h('p', '腾讯云资源包')]),
            h(Button, {loading: loading.value, disabled: !ready.value, onClick: () => load()}, {default: () => '刷新'})]),
          !ready.value && error.value && h('div', {class: 'admin-error', role: 'alert'}, [
            h('span', error.value),
            h(Button, {onClick: () => location.reload()}, {default: () => '重新加载'}),
          ]),
          resource && loading.value && !result.value && h('p', {role: 'status', class: 'admin-muted'}, '正在加载云资源…'),
          result.value && (resource ? ['cos', 'cdn'].map(kind => resourcePanel(kind as 'cos' | 'cdn')) : summary(summaries())),
          ready.value && !resource && h('section', {class: 'admin-list-panel'}, [
            filters(),
            h(components.Table, {
              class: 'admin-data-table',
              data: result.value?.items || [],
              border: false,
              rowKey: definition.key === 'referrals' ? 'inviteeId' : 'id',
              emptyText: '暂无记录',
            }, {
              default: columns,
              empty: () => h('div', {class: 'admin-table-state', role: error.value ? 'alert' : 'status'}, [
                h('strong', loading.value ? '正在加载' : error.value ? '加载失败' : '暂无记录'),
                h('p', loading.value ? '正在查询平台记录，请稍候。' : error.value || (keyword.value || status.value
                  ? '请调整筛选条件后重新查询。' : '新增记录会显示在这里。')),
                error.value && h(Button, {type: 'primary', onClick: () => load()}, {default: () => '重试'}),
                !loading.value && !error.value && (keyword.value || status.value)
                  && h(Button, {onClick: reset}, {default: () => '重置筛选'}),
              ]),
            }),
            result.value && h('footer', {class: 'admin-pagination'}, [
              h(components.Pagination, {
                currentPage: page.value,
                pageSize: result.value.pageSize,
                total: result.value.total,
                background: false,
                layout: 'total, ->, prev, pager, next',
                disabled: loading.value,
                'onUpdate:currentPage': (value: number) => {page.value = value; void load();},
              }),
            ]),
          ]),
          detail.value && h(runtime.Dialog, {visible: true, className: 'w-[640px]', onClose: () => {detail.value = null;}},
            {title: () => '反馈详情', default: () => [h('p', {class: 'admin-muted'}, detail.value!.accountName + ' · ' + date(detail.value!.createdAt)),
              h('p', {class: 'admin-feedback-content'}, detail.value!.content),
              h('div', {class: 'admin-feedback-images'}, (detail.value!.imageUrls || []).map((url: string) => h(runtime.Image, {src: url, previewSrcList: detail.value!.imageUrls, previewTeleported: true, fit: 'cover'}))),
              h('p', {class: 'admin-muted'}, '页面 ' + (detail.value!.page || '—'))]}),
        ]);
      },
    });
    runtime.router.addRoute('Home', {path: 'admin/' + definition.key, name: 'Admin' + definition.key, component: Component, meta: {login: true, admin: true}});
  }
  for (const key of ['cos', 'cdn']) {
    runtime.router.addRoute('Home', {path: 'admin/' + key, redirect: '/home/admin/resources', meta: {login: true, admin: true}});
  }
  runtime.router.beforeEach(async (to: Row) => {
    if (to.path.startsWith('/home/admin')) {
      if (!await refreshAccess(true)) return '/home/home-manage';
    } else {await refreshAccess();}
    return true;
  });
  return {isAdmin, menu};
}
