import {serverRequest} from '../adapters/server';
import {imageUrl} from '../adapters/image-url';
import {createAdminSettings} from './admin-settings';
import './admin.css';

type Row = Record<string, any>;
export const adminPages = [
  {key: 'accounts', name: '账号信息', endpoint: '/v1/admin/accounts'},
  {key: 'payments', name: '付费信息', endpoint: '/v1/admin/payments'},
  {key: 'referrals', name: '拉新信息', endpoint: '/v1/admin/referrals'},
  {key: 'resources', name: '云资源', endpoint: '/v1/admin/resources'},
  {key: 'feedback', name: '反馈信息', endpoint: '/v1/admin/feedback'},
  {key: 'settings', name: '平台设置', endpoint: '/v1/admin/settings'},
];
const plans: Row = {basic: '初级版', advanced: '高级版', professional: '专业版', team: '团队版'};
const labels: Row = {pending: '待支付', delivered: '已到账', refunded: '已退款', closed: '已关闭',
  submitted: '待处理', processing: '处理中', resolved: '已解决', active: '正常', closing: '注销中',
  enabled: '已启用', expired: '已过期', disabled: '未启用'};
const date = (value: any) => value ? new Date(Number(value) * 1000).toLocaleString('zh-CN', {hour12: false}) : '—';
const money = (value: number) => '¥' + (Number(value || 0) / 100).toFixed(2);
const bytes = (value: any) => value == null ? '待查询' : new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 2}).format(Number(value) / 1e9) + ' GB';
const resourceBytes = (value: number | null | undefined) => {
  if (value == null) return '查询不可用';
  const unit = value >= 1024 ** 3 ? 3 : value >= 1024 ** 2 ? 2 : value >= 1024 ? 1 : 0;
  return new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 2}).format(value / 1024 ** unit) + ' ' + ['B','KiB','MiB','GiB'][unit];
};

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
    if (definition.key === 'settings') {
      runtime.router.addRoute('Home', {path: 'admin/settings', name: 'Adminsettings', component: createAdminSettings(runtime), meta: {login: true, admin: true}});
      continue;
    }
    const Component = defineComponent({
      name: 'Admin' + definition.key,
      setup() {
        const loading = ref(false), error = ref(''), result = ref(null as Row | null);
        const keyword = ref(''), status = ref(''), page = ref(1), ready = ref(false);
        const previewUrl = ref(''), previewOpen = ref(false);
        let components: Row, controller: AbortController | undefined, sequence = 0, disposed = false;
        onUnmounted(() => {disposed = true; sequence++; controller?.abort();});
        const resource = definition.key === 'resources';
        async function load(reset = false) {
          if (reset) page.value = 1;
          controller?.abort(); controller = new AbortController();
          const request = ++sequence;
          loading.value = true; error.value = '';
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
        const identity = (row: Row, id: string, name: string, avatar = 'avatarUrl') => {
          const nickname = row[name] && row[name] !== '我的主页' && row[name] !== '未命名账号' ? row[name] : '未设置昵称';
          const fallback = () => h('span', {class: 'admin-account-avatar admin-account-avatar-placeholder', role: 'img', 'aria-label': '暂无头像'}, [
            h('svg', {viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': 'true'}, [
              h('circle', {cx: 12, cy: 8, r: 4}), h('path', {d: 'M4 21v-2a8 8 0 0 1 16 0v2'}),
            ]),
          ]);
          return h('div', {class: 'admin-account-identity'}, [
            row[avatar] ? h(runtime.Image, {class: 'admin-account-avatar', src: imageUrl(row[avatar], 80), fit: 'cover', alt: nickname + '的头像'}, {error: fallback}) : fallback(),
            h('div', {class: 'admin-account-cell'}, [h('strong', nickname), h('small', {title: row[id]}, row[id]),
              row[id] === account.value?.home?.id && h('span', {class: 'admin-current-account'}, '当前账号'),
            ]),
          ]);
        };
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
            case 'referrals': return [column('邀请人', 'inviterId', 230, row => identity(row,'inviterId','inviterName','inviterAvatarUrl')),
              column('新账号', 'inviteeId', 230, row => identity(row,'inviteeId','inviteeName','inviteeAvatarUrl')),
              column('注册时间', 'createdAt', 180, row => date(row.createdAt)),
              column('付费次数', 'purchaseCount', 100), column('已到账奖励', 'appliedDays', 120, row => row.appliedDays + ' 天'),
              column('待领取奖励', 'pendingDays', 120, row => row.pendingDays + ' 天')];
            case 'feedback': return [column('账号', 'accountId', 200, row => identity(row,'accountId','accountName')),
              h(components.Column, {key: 'content', prop: 'content', label: '文案', minWidth: 300, showOverflowTooltip: false, className: 'admin-feedback-column'}, {
                default: ({row}: {row: Row}) => h('div', {class: 'admin-feedback-cell'}, [
                  h('p', {class: 'admin-feedback-content'}, row.content),
                  row.page && h('small', {class: 'admin-muted'}, '页面 ' + row.page),
                ]),
              }),
              h(components.Column, {key: 'imageUrls', prop: 'imageUrls', label: '图片', minWidth: 240, showOverflowTooltip: false}, {
                default: ({row}: {row: Row}) => row.imageUrls?.length > 0
                  ? h('div', {class: 'admin-feedback-images'}, row.imageUrls.map((url: string, index: number) =>
                    h('button', {key: url, type: 'button', class: 'admin-feedback-thumbnail', 'aria-label': `预览反馈图片 ${index + 1}`,
                      onClick: (event: Event) => {event.stopPropagation(); previewUrl.value = url; previewOpen.value = true;}},
                    [h(runtime.Image, {src: url, alt: `反馈图片 ${index + 1}`, fit: 'contain'})])))
                  : h('span', {class: 'admin-muted'}, '—'),
              }),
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
            ? [['COS 当前对象用量', resourceBytes(data.storage?.usedBytes)], ['对象数量', data.storage?.objectCount ?? '查询不可用'],
              ['账号计费用量', resourceBytes(data.usage?.usedBytes)], ['上传预占空间', resourceBytes(data.usage?.reservedBytes)]]
            : [['有效流量包剩余', resourceBytes(data.remainingBytes)], ['有效流量包总量', resourceBytes(data.totalBytes)], ['已用流量', resourceBytes(data.usedBytes)]];
          return h('section', {class: 'admin-resource-section', key: kind, 'aria-label': kind === 'cos' ? 'COS 存储' : 'CDN 流量'}, [
            h('h2', kind === 'cos' ? 'COS 存储' : 'CDN 流量'),
            response.error && h('div', {class: 'admin-error', role: 'alert'}, [h('span', response.error),
              h(Button, {loading: loading.value, onClick: () => load()}, {default: () => '重试'})]),
            data && summary(items),
            data && kind === 'cos' && data.storage && h('div', {class: 'admin-resource-breakdown'}, [
              h('p', {class: 'admin-muted'}, `业务桶 ${data.storage.bucket} · ${data.storage.region}`),
              summary(data.storage.breakdown.map((item: Row) => [item.name, resourceBytes(item.usedBytes)])),
            ]),
            data && h('div', {class: 'admin-resource-note'}, [
              h('p', data.message || '本次直接查询腾讯云，按当前有效且已启用的流量包统计；上游计量数据可能延迟。'),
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
            resource && h('p', '腾讯云实际用量与资源包')]),
            h(Button, {loading: loading.value, disabled: !ready.value, onClick: () => load()}, {default: () => '刷新'})]),
          !ready.value && error.value && h('div', {class: 'admin-error', role: 'alert'}, [
            h('span', error.value),
            h(Button, {onClick: () => location.reload()}, {default: () => '重新加载'}),
          ]),
          resource && loading.value && h('p', {role: 'status', class: 'admin-muted'}, result.value ? '正在查询最新云资源，当前显示上次结果…' : '正在查询腾讯云实时用量…'),
          result.value && (resource ? ['cos', 'cdn'].map(kind => resourcePanel(kind as 'cos' | 'cdn')) : summary(summaries())),
          definition.key === 'payments' && h('p', {class: 'admin-payment-note admin-muted'}, '此表包含待支付订单；“正式”表示支付环境，只有已到账订单计入金额。'),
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
          definition.key === 'feedback' && h(runtime.Dialog, {visible: previewOpen.value, closeOnClickModal: true, className: 'w-[960px]', onClose: () => {previewOpen.value = false;}}, {
            title: () => '反馈图片', default: () => previewUrl.value
              ? h('img', {'data-onefolio-original': '', src: previewUrl.value, class: 'admin-feedback-preview', alt: '反馈图片原图'}) : null,
          }),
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
