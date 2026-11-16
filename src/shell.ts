interface Route {
  path: string;
  fullPath: string;
}
interface Router {
  afterEach(callback: (to: Route, from: Route, failure?: unknown) => void): void;
  replace(path: string): Promise<unknown>;
  back(): void;
  options: { history: { state: { back?: string } } };
}

export function installNotices() {
  const pending: string[] = [];
  window.addEventListener('yingji:notice', (event: Event) => {
    const message = String((event as CustomEvent).detail);
    if (window.__ONEFOLIO_UI__) window.__ONEFOLIO_UI__.message(message);
    else pending.push(message);
  });
  window.addEventListener('onefolio:ui-ready', () => {
    for (const message of pending.splice(0)) window.__ONEFOLIO_UI__.message(message);
  }, {once: true});
}

export function installNavigation(router: Router) {
  const button = document.createElement('div');
  button.className = 'app-subpage-back';
  button.hidden = true;
  document.body.append(button);
  let parent = '/home/home-manage';
  let source: string | undefined;
  router.afterEach((to, from, failure) => {
    if (failure) return;
    const pages: [RegExp, string][] = [
      [/^\/home\/admin\//, 'admin'], [/^\/home\/home-manage/, 'homepage'],
      [/^\/home\/work-manage/, 'works'], [/^\/home\/package-manage/, 'packages'],
      [/^\/home\/schedule\/set/, 'schedule-settings'], [/^\/home\/schedule\/order/, 'orders'],
      [/^\/home\/schedule/, 'calendar'], [/^\/home\/select/, 'selection'],
      [/^\/home\/customer-manage\/detail\//, 'customer-detail'], [/^\/home\/customer-manage/, 'customers'],
      [/^\/home\/strong/, 'storage'], [/^\/newWorks/, 'work-editor'], [/^\/selectInfo/, 'selection-editor'],
      [/^\/login/, 'login'], [/^\/(updateApp|business-update)/, 'update'],
    ];
    document.body.dataset.page = pages.find(([pattern]) => pattern.test(to.path))?.[1] || '';
    const nested = /^\/home\/(schedule\/(set|order)|customer-manage\/detail\/)/.test(to.path);
    const standalone = ['/newWorks', '/selectInfo', '/updateApp', '/business-update'].includes(to.path);
    button.hidden = !['/updateApp', '/business-update'].includes(to.path)
      || document.documentElement.dataset.runtime === 'browser';
    document.body.dataset.subpage = nested ? 'nested' : standalone ? 'standalone' : '';
    parent = to.path.startsWith('/home/schedule/') ? '/home/schedule'
      : to.path.startsWith('/home/customer-manage/detail/') ? '/home/customer-manage'
      : to.path === '/newWorks' ? '/home/work-manage'
      : to.path === '/selectInfo' ? '/home/select' : '/home/home-manage';
    source = from.path && from.path !== '/' && from.path !== '/login' && from.fullPath !== to.fullPath
      ? from.fullPath : undefined;
  });
  window.__ONEFOLIO_BACK__ = () => {
    if (source && router.options.history.state.back === source) router.back();
    else void router.replace(parent);
  };
  window.__ONEFOLIO_UI__.mountBack(button, window.__ONEFOLIO_BACK__);
}
