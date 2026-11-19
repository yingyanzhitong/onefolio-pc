import {
  changeFollow, followPage, followSummary, followsPath, markNoticesRead, noticePage, noticeSummary,
  notificationDestination, notificationsPath, portfolioPath, socialToken, webSocialChange, webSocialEnabled,
  type CursorPage, type FollowKind, type FollowProfile, type FollowSummary, type Notice, type NoticeSummary,
} from '../adapters/social';
import {imageUrl} from '../adapters/image-url';
import './social.css';

export interface SocialRuntime {
  h: (component: any, props?: any, children?: any) => any;
  defineComponent: (options: any) => any;
  ref: <T>(value: T) => {value: T};
  watch: <T>(source: () => T, callback: (value: T) => void, options?: {immediate?: boolean}) => void;
  onUnmounted: (callback: () => void) => void;
  useRoute: () => {path: string; fullPath: string; query: Record<string, unknown>; params: Record<string, unknown>};
  router: {push: (path: string) => Promise<unknown>; replace: (path: string) => Promise<unknown>;
    afterEach: (callback: () => void) => () => void; addRoute: (...args: any[]) => void};
  Button: any;
  ChoiceBar: any;
}

const number = new Intl.NumberFormat('zh-CN');
const compactNumber = new Intl.NumberFormat('zh-CN', {notation: 'compact', maximumFractionDigits: 1});
const timestamp = new Intl.DateTimeFormat('zh-CN', {dateStyle: 'medium', timeStyle: 'short'});
const message = (error: unknown) => error instanceof Error ? error.message : '暂时无法加载，请重试';

export function createSocialPanels(runtime: SocialRuntime) {
  const {defineComponent, h, ref, watch, onUnmounted, router, Button, ChoiceBar} = runtime;
  const button = (label: string, onClick: () => void, props = {}) => h(Button, {onClick, ...props}, {default: () => label});
  const stateLine = (loading: boolean, error: string, empty: string, retry: () => void) =>
    error ? h('div', {class: 'social-state', role: 'alert'}, [h('span', error), button('重试', retry)])
      : loading ? h('p', {class: 'social-state', role: 'status'}, '正在加载…')
      : empty ? h('p', {class: 'social-state'}, empty) : null;

  function useCursor<T, P extends CursorPage<T>>(request: (cursor: number, signal: AbortSignal) => Promise<P>) {
    const items = ref<T[]>([]), status = ref<P | null>(null), loading = ref(false), error = ref('');
    let controller: AbortController | undefined;
    let cursor = 0;
    async function load(reset = false) {
      if (!reset && (!cursor || loading.value)) return;
      controller?.abort();
      const current = new AbortController(), token = socialToken();
      controller = current;
      if (reset) {items.value = []; status.value = null; cursor = 0;}
      loading.value = true; error.value = '';
      try {
        const page = await request(cursor, current.signal);
        if (current.signal.aborted || token !== socialToken()) return;
        status.value = page;
        items.value = reset ? page.items : [...items.value, ...page.items];
        cursor = page.nextBefore;
      } catch (failure) {
        if (!current.signal.aborted) error.value = message(failure);
      } finally {if (!current.signal.aborted) loading.value = false;}
    }
    onUnmounted(() => controller?.abort());
    return {items, status, loading, error, load};
  }

  const AccountLinks = defineComponent({
    name: 'WebSocialAccountLinks',
    props: {home: String},
    setup(props: {home?: string}) {
      const summary = ref<FollowSummary | null>(null);
      let pending: AbortController | undefined;
      async function refresh() {
        const token = socialToken();
        if (!props.home || !token) {summary.value = null; return;}
        pending?.abort();
        const current = new AbortController();
        pending = current;
        try {
          const data = await followSummary(current.signal);
          if (!current.signal.aborted && token === socialToken()) summary.value = data;
        } catch {
          if (!current.signal.aborted) summary.value = null;
        }
      }
      watch(() => props.home, () => {summary.value = null; void refresh();}, {immediate: true});
      window.addEventListener('focus', refresh);
      window.addEventListener(webSocialChange, refresh);
      onUnmounted(() => {pending?.abort(); window.removeEventListener('focus', refresh); window.removeEventListener(webSocialChange, refresh);});
      const stat = (label: string, kind: FollowKind, count?: number) =>
        h('a', {class: 'social-stat-link', href: `#${followsPath}?kind=${kind}`,
          'aria-label': count === undefined ? label : `${label} ${number.format(count)}`}, [
          label, h('strong', count === undefined ? '–' : compactNumber.format(count)), h('span', {'aria-hidden': true}, '›'),
        ]);
      return () => !props.home ? null : h('nav', {class: 'social-account-links', 'aria-label': '关注与粉丝入口'}, [
        stat('关注', 'following', summary.value?.followingCount),
        stat('粉丝', 'followers', summary.value?.followerCount),
      ]);
    },
  });

  const ProfileStats = defineComponent({
    name: 'WebProfileStats',
    props: {home: String, published: Boolean, visits: Number},
    setup(props: {home?: string; published?: boolean; visits?: number}) {
      return () => {
        const home = props.home;
        return home ? h('nav', {class: 'social-stats', 'aria-label': '主页数据'}, [
          props.visits !== undefined && h('span', {class: 'social-visits'}, ['浏览量 ', number.format(props.visits)]),
          h('a', {class: 'social-stat-link', href: '#/home/work-manage'}, ['作品', h('span', {'aria-hidden': true}, '›')]),
          props.published && h('a', {class: 'social-stat-link social-web-link', href: '#' + portfolioPath(home)}, ['查看网页主页', h('span', {'aria-hidden': true}, '›')]),
        ]) : null;
      };
    },
  });

  const Bell = defineComponent({
    name: 'WebSocialBell',
    setup() {
      const badge = ref(0);
      let controller: AbortController | undefined, identity = '';
      async function refresh() {
        const token = socialToken();
        if (token !== identity) {identity = token; badge.value = 0;}
        if (!token || document.hidden) return;
        controller?.abort();
        const current = new AbortController();
        controller = current;
        try {
          const summary = await noticeSummary(current.signal);
          if (!current.signal.aborted && token === socialToken()) badge.value = summary.unreadCount;
        } catch {}
      }
      void refresh();
      const timer = window.setInterval(refresh, 30_000);
      const unsubscribe = router.afterEach(refresh);
      document.addEventListener('visibilitychange', refresh);
      window.addEventListener(webSocialChange, refresh);
      onUnmounted(() => {
        controller?.abort(); window.clearInterval(timer); unsubscribe();
        document.removeEventListener('visibilitychange', refresh); window.removeEventListener(webSocialChange, refresh);
      });
      return () => h('a', {class: 'social-bell', href: '#' + notificationsPath,
        'aria-label': badge.value ? `通知，${badge.value} 条未读` : '通知', title: '通知'}, [
        h('svg', {viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': true}, [
          h('path', {d: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4'}),
        ]),
        badge.value > 0 && h('span', {class: 'social-badge', 'aria-hidden': true}, badge.value > 99 ? '99+' : String(badge.value)),
      ]);
    },
  });

  const Follows = defineComponent({
    name: 'WebFollows',
    setup() {
      const route = runtime.useRoute();
      const kind = ref<FollowKind>('following');
      const pending = ref(''), actionError = ref('');
      const page = useCursor<FollowProfile, CursorPage<FollowProfile>>((before, signal) => followPage(kind.value, before, signal));
      watch(() => route.query.kind, (value) => {
        kind.value = value === 'followers' ? 'followers' : 'following';
        actionError.value = '';
        void page.load(true);
      }, {immediate: true});
      async function unfollow(item: FollowProfile) {
        if (pending.value) return;
        pending.value = item.id; actionError.value = '';
        const token = socialToken();
        try {
          try {
            await window.__ONEFOLIO_UI__.confirm({title: '取消关注', message: `取消关注「${item.name}」？`, confirmButtonText: '取消关注', cancelButtonText: '保留'});
          } catch {return;}
          if (token !== socialToken()) return;
          await changeFollow(item.id, false);
          if (token === socialToken() && kind.value === 'following') {
            page.items.value = page.items.value.filter(profile => profile.id !== item.id);
            if (!page.items.value.length) await page.load(true);
          }
        } catch (failure) {actionError.value = message(failure);}
        finally {pending.value = '';}
      }
      return () => h('section', {class: 'social-panel'}, [
        h('h1', '关注与粉丝'),
        h(ChoiceBar, {modelValue: kind.value, appearance: 'tabs', label: '关注与粉丝', panelId: 'social-follow-list',
          options: [{value: 'following', label: '关注'}, {value: 'followers', label: '粉丝'}],
          onChange: (value: FollowKind) => void router.replace(`${followsPath}?kind=${value}`)}),
        h('div', {id: 'social-follow-list', role: 'tabpanel', 'aria-labelledby': 'social-follow-list-' + kind.value}, [
          actionError.value && h('p', {class: 'social-error', role: 'alert'}, actionError.value),
          h('ul', {class: 'social-list'}, page.items.value.map(item => {
            const info = [
              item.avatarUrl ? h('img', {class: 'social-avatar', src: imageUrl(item.avatarUrl, 120), alt: '', loading: 'lazy'})
                : h('span', {class: 'social-avatar social-avatar-fallback', 'aria-hidden': true}, item.name.slice(0, 1)),
              h('span', [h('strong', item.name), !item.canVisit && h('small', '主页暂不可访问')]),
              item.canVisit && h('span', {class: 'social-person-arrow', 'aria-hidden': true}, '›'),
            ];
            return h('li', {key: item.id, class: 'social-list-row'}, [
              item.canVisit ? h('a', {class: 'social-person', href: '#' + portfolioPath(item.id)}, info) : h('div', {class: 'social-person'}, info),
              kind.value === 'following' && button('取消关注', () => void unfollow(item), {loading: pending.value === item.id, disabled: Boolean(pending.value)}),
            ]);
          })),
          stateLine(page.loading.value, page.error.value, !page.items.value.length ? kind.value === 'following' ? '还没有关注任何人' : '还没有粉丝' : '', () => void page.load(true)),
          page.status.value?.nextBefore && !page.error.value
            ? button('加载更多', () => void page.load(), {disabled: page.loading.value, class: 'social-more'}) : null,
        ]),
      ]);
    },
  });

  const Notifications = defineComponent({
    name: 'WebNotifications',
    setup() {
      const page = useCursor<Notice, CursorPage<Notice> & NoticeSummary>(noticePage);
      const reading = ref(false), actionError = ref('');
      void page.load(true);
      async function read(item?: Notice) {
        const snapshot = page.status.value;
        if (!snapshot || reading.value) return;
        const token = socialToken();
        reading.value = true; actionError.value = '';
        try {
          if (!item?.readAt) {
            const next = await markNoticesRead(item ? {id: item.id} : {throughId: snapshot.throughId});
            if (token !== socialToken()) return;
            page.status.value = {...snapshot, ...next};
            const at = Math.floor(Date.now() / 1000);
            page.items.value = page.items.value.map(row =>
              (item ? row.id === item.id : row.id <= snapshot.throughId) && !row.readAt ? {...row, readAt: at} : row);
          }
          const target = item ? notificationDestination(item) : '';
          if (target) await router.push(target);
        } catch (failure) {actionError.value = message(failure);}
        finally {reading.value = false;}
      }
      return () => h('section', {class: 'social-panel'}, [
        h('header', {class: 'social-panel-head'}, [
          h('div', [h('h1', '通知'), page.status.value && h('p', page.status.value.unreadCount ? `${page.status.value.unreadCount} 条未读` : '全部消息已读')]),
          button('全部已读', () => void read(), {disabled: !page.status.value?.unreadCount || reading.value || page.loading.value}),
        ]),
        actionError.value && h('p', {class: 'social-error', role: 'alert'}, actionError.value),
        h('ul', {class: 'social-list'}, page.items.value.map(item => h('li', {key: item.id, class: 'social-list-row'}, [
          h('button', {class: ['social-notice', {'is-unread': !item.readAt}], type: 'button', disabled: reading.value || page.loading.value, onClick: () => void read(item)}, [
            h('span', {class: 'social-notice-title'}, [h('strong', item.title), !item.readAt && h('span', {class: 'social-notice-dot', title: '未读'})]),
            h('span', {class: 'social-notice-body'}, item.content),
            h('time', {datetime: new Date(item.createdAt * 1000).toISOString()}, timestamp.format(item.createdAt * 1000)),
            notificationDestination(item) && h('span', {class: 'social-notice-action'}, item.path?.startsWith('/packages/works/') ? '查看作品 ›' : '查看详情 ›'),
          ]),
        ]))),
        stateLine(page.loading.value, page.error.value, !page.items.value.length ? '暂无通知' : '', () => void page.load(true)),
        page.status.value?.nextBefore && !page.error.value
          ? button('加载更多', () => void page.load(), {disabled: reading.value || page.loading.value, class: 'social-more'}) : null,
      ]);
    },
  });

  const enabled = webSocialEnabled();
  if (enabled) {
    router.addRoute('Home', {path: 'follows', component: Follows, meta: {login: true}});
    router.addRoute('Home', {path: 'notifications', component: Notifications, meta: {login: true}});
  }
  const Empty = defineComponent({setup: () => () => null});
  return enabled ? {AccountLinks, ProfileStats, Bell} : {AccountLinks: Empty, ProfileStats: Empty, Bell: Empty};
}
