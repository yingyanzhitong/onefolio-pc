import {serverRequest, ServerError} from '../adapters/server';
import {imageUrl} from '../adapters/image-url';
import {changeFollow, consumePortfolioFollow, followState, portfolioLogin, portfolioPath, socialToken} from '../adapters/social';
import type {SocialRuntime} from './social';

interface Media {id: string; url: string; type: 0 | 1 | 2; poster?: string}
interface Work {
  id: string; name: string; cover: string; cutCover?: string; locked?: boolean;
  description?: string; images: string[]; videoUrl?: string; detail?: {media: Media[]};
}
interface Portfolio {id: string; name: string; synopsis?: string; logo?: string; covers: string[]; watermarkSuffix?: string}
interface WorksPage {items: Work[]; nextCursor: string}
type FollowStatus = 'guest' | 'loading' | 'own' | 'following' | 'unfollowed' | 'failed';
const homePattern = /^[a-zA-Z0-9_-]{1,80}$/;
const workPattern = /^[a-zA-Z0-9_-]{1,100}$/;
const homeEndpoint = (id: string) => '/v1/public/homes/' + encodeURIComponent(id);
const errorText = (error: unknown) => error instanceof Error ? error.message : '暂时无法加载，请重试';

export function createPublicPortfolio(runtime: SocialRuntime, WorkPhotoViewer: any) {
  const {h, defineComponent, watch, ref, onUnmounted, router, Button} = runtime;
  const button = (label: string, onClick: () => void, props = {}) => h(Button, {onClick, ...props}, {default: () => label});
  const displayImage = (src: string, alt = '', width = 1000) => h('img', {src: imageUrl(src, width), alt, loading: 'lazy'});
  return defineComponent({
    name: 'PublicPortfolio',
    setup() {
      const route = runtime.useRoute();
      const previewIndex = ref<number | null>(null);
      const home = ref<Portfolio | null>(null), work = ref<Work | null>(null), works = ref<Work[]>([]);
      const loading = ref(false), error = ref(''), needsLogin = ref(false), nextCursor = ref('');
      const follow = ref<FollowStatus>('guest'), updating = ref(false), followError = ref('');
      const loadingMore = ref(false), moreError = ref('');
      const password = ref(''), unlocking = ref(false), unlockError = ref('');
      let request: AbortController | undefined;
      const homeId = () => String(route.params.homeId ?? '');
      const workId = () => String(route.params.workId ?? '');
      const currentPath = () => portfolioPath(homeId(), workId());
      const publicOptions = (signal?: AbortSignal) => ({signal, redirectOnUnauthorized: false});
      const openLogin = (autoFollow = false) => void router.push(portfolioLogin(currentPath(), autoFollow));

      async function loadFollow(id: string, signal: AbortSignal) {
        const token = socialToken();
        follow.value = token ? 'loading' : 'guest';
        if (!token) return;
        try {
          const result = await followState(id, signal);
          if (!signal.aborted && token === socialToken()) {
            const status = result.canFollow === false ? 'own' : result.following ? 'following' : 'unfollowed';
            follow.value = status;
            return status;
          }
        } catch (failure) {
          if (signal.aborted || token !== socialToken()) return;
          follow.value = failure instanceof ServerError && failure.status === 401 ? 'guest' : 'failed';
        }
      }
      async function updateFollow(id: string, enabled: boolean) {
        if (updating.value) return;
        const token = socialToken(), page = request;
        updating.value = true; followError.value = '';
        try {
          if (!enabled) {
            try {
              await window.__ONEFOLIO_UI__.confirm({title: '取消关注', message: '取消关注后将停止接收对方的新作品通知。', confirmButtonText: '取消关注', cancelButtonText: '保留'});
            } catch {return;}
          }
          if (page?.signal.aborted || token !== socialToken()) return;
          const result = await changeFollow(id, enabled);
          if (page?.signal.aborted || token !== socialToken()) return;
          follow.value = result.following ? 'following' : 'unfollowed';
          window.__ONEFOLIO_UI__.message(result.following ? '已关注，新作将在通知中提醒' : '已取消关注');
        } catch (failure) {
          if (page?.signal.aborted) return;
          if (failure instanceof ServerError && failure.status === 401) openLogin(enabled);
          else followError.value = errorText(failure);
        } finally {updating.value = false;}
      }
      async function load() {
        request?.abort();
        const current = new AbortController();
        request = current;
        const id = homeId(), selected = workId(), token = socialToken();
        const resumeFollow = consumePortfolioFollow(currentPath());
        previewIndex.value = null;
        home.value = null; work.value = null; works.value = []; nextCursor.value = '';
        error.value = ''; followError.value = ''; moreError.value = ''; unlockError.value = '';
        password.value = ''; needsLogin.value = false; loadingMore.value = false;
        if (!homePattern.test(id) || (selected && !workPattern.test(selected))) {
          loading.value = false; error.value = '主页或作品链接无效'; return;
        }
        loading.value = true; follow.value = 'loading';
        try {
          const path = homeEndpoint(id), options = publicOptions(current.signal);
          const profile = await serverRequest<Portfolio>(path + '?view=cards', options);
          if (current.signal.aborted || token !== socialToken()) return;
          home.value = profile;
          if (selected) {
            const result = await serverRequest<{work: Work}>(path + '/works/' + encodeURIComponent(selected), options);
            if (!current.signal.aborted) work.value = result.work;
          } else {
            const result = await serverRequest<WorksPage>(path + '/works?limit=24', options);
            if (!current.signal.aborted) {
              works.value = result.items; nextCursor.value = result.nextCursor;
            }
          }
        } catch (failure) {
          if (!current.signal.aborted) {
            error.value = errorText(failure);
            needsLogin.value = failure instanceof ServerError && failure.code === 'VISITOR_LOGIN_REQUIRED';
          }
        } finally {
          if (!current.signal.aborted) {
            loading.value = false;
            if (home.value) {
              const status = await loadFollow(id, current.signal);
              if (resumeFollow && !current.signal.aborted && status === 'unfollowed') await updateFollow(id, true);
            }
          }
        }
      }
      async function more() {
        const current = request, id = homeId(), token = socialToken();
        if (!current || !nextCursor.value || loadingMore.value) return;
        loadingMore.value = true; moreError.value = '';
        try {
          const result = await serverRequest<WorksPage>(homeEndpoint(id) + '/works?limit=24&cursor=' + encodeURIComponent(nextCursor.value), publicOptions(current.signal));
          if (!current.signal.aborted && token === socialToken()) {
            works.value = [...works.value, ...result.items];
            nextCursor.value = result.nextCursor;
          }
        } catch (failure) {
          if (!current.signal.aborted) {
            if (failure instanceof ServerError && failure.code === 'PAGE_CHANGED') await load();
            else moreError.value = errorText(failure);
          }
        } finally {if (!current.signal.aborted) loadingMore.value = false;}
      }
      async function unlock(event: Event) {
        event.preventDefault();
        const current = request, token = socialToken();
        if (!current || unlocking.value) return;
        unlocking.value = true; unlockError.value = '';
        try {
          const result = await serverRequest<{work: Work}>(homeEndpoint(homeId()) + '/works/' + encodeURIComponent(workId()) + '/unlock', {
            ...publicOptions(current.signal), method: 'POST', data: {password: password.value.trim()},
          });
          if (!current.signal.aborted && token === socialToken()) {work.value = result.work; password.value = '';}
        } catch (failure) {if (!current.signal.aborted) unlockError.value = errorText(failure);}
        finally {unlocking.value = false;}
      }
      async function copyLink() {
        try {
          await navigator.clipboard.writeText(new URL('#' + currentPath(), location.href).href);
          window.__ONEFOLIO_UI__.message('链接已复制');
        } catch {window.__ONEFOLIO_UI__.message('复制失败，请使用浏览器地址栏分享');}
      }
      watch(() => route.fullPath, () => {if (route.path.startsWith('/portfolio/')) void load();}, {immediate: true});
      const onStorage = (event: StorageEvent) => {if (event.key === 'LOGIN_TOKEN') void load();};
      window.addEventListener('storage', onStorage);
      onUnmounted(() => {request?.abort(); window.removeEventListener('storage', onStorage);});

      const followButton = () => {
        if (follow.value === 'own') return null;
        if (follow.value === 'failed')
          return button('重试关注状态', () => {if (request) void loadFollow(homeId(), request.signal);});
        const selected = follow.value === 'following';
        return button(selected ? '已关注' : '＋关注', () => follow.value === 'guest' ? openLogin(true) : void updateFollow(homeId(), !selected), {
          type: selected ? 'default' : 'primary', loading: updating.value || follow.value === 'loading', disabled: updating.value || follow.value === 'loading',
          'aria-pressed': selected,
        });
      };
      const portfolioHeader = (profile: Portfolio) => h('header', {class: 'portfolio-profile'}, [
        !workId() && profile.covers[0] && h('div', {class: 'portfolio-cover'}, [displayImage(profile.covers[0], '', 1600)]),
        h('div', {class: 'portfolio-profile-info'}, [
          profile.logo ? h('div', {class: 'portfolio-avatar'}, [displayImage(profile.logo, '', 160)])
            : h('div', {class: 'portfolio-avatar social-avatar-fallback', 'aria-hidden': true}, profile.name.slice(0, 1)),
          h('div', {class: 'portfolio-profile-name'}, [
            h(workId() ? 'p' : 'h1', profile.name),
            !workId() && profile.synopsis && h('p', {class: 'portfolio-summary'}, profile.synopsis),
          ]),
          h('div', {class: 'portfolio-actions'}, [followButton(), button('复制链接', () => void copyLink())]),
        ]),
        followError.value && h('p', {class: 'social-error', role: 'alert'}, followError.value),
      ]);
      const workCards = () => h('section', {class: 'portfolio-works', 'aria-label': '公开作品'}, [
        h('h2', '作品'),
        works.value.length ? h('ul', {class: 'portfolio-grid'}, works.value.map(item => {
          const cover = item.cutCover || item.cover || item.images[0];
          return h('li', {key: item.id}, [h('a', {href: '#' + portfolioPath(homeId(), item.id), class: 'portfolio-card'}, [
            h('div', {class: 'portfolio-card-media'}, cover && !item.locked ? [displayImage(cover, '', 640)]
              : [h('span', item.locked ? '需访问密码' : '作品')]),
            h('strong', item.name),
          ])]);
        })) : h('p', {class: 'social-state'}, '暂无公开作品'),
        moreError.value && h('p', {role: 'alert', class: 'social-error'}, moreError.value),
        nextCursor.value && button(moreError.value ? '重试' : '加载更多', () => void more(), {loading: loadingMore.value, class: 'social-more'}),
      ]);
      const workDetail = (item: Work) => {
        const raw = item.detail?.media?.length ? item.detail.media
          : [...item.images.map((url, i) => ({id: String(i), type: 0, url} as Media)), ...(item.videoUrl ? [{id: 'video', type: 1, url: item.videoUrl} as Media] : [])];
        const photos = raw.filter(media => media.type === 0 && media.url);
        const marked = (url: string) => home.value?.watermarkSuffix ? imageUrl(url, home.value.watermarkSuffix) : url;
        return h('article', {class: 'portfolio-work'}, [
          h('a', {class: 'portfolio-back', href: '#' + portfolioPath(homeId())}, '← 返回主页'),
          h('h1', item.name),
          item.locked ? h('form', {class: 'portfolio-password', onSubmit: unlock}, [
            h('label', {for: 'portfolio-work-password'}, '输入作品访问密码'),
            h('div', [
              h('input', {id: 'portfolio-work-password', type: 'password', autocomplete: 'off', maxlength: 6, required: true,
                value: password.value, onInput: (event: Event) => {password.value = (event.target as HTMLInputElement).value;}}),
              h(Button, {nativeType: 'submit', type: 'primary', loading: unlocking.value}, {default: () => '查看作品'}),
            ]),
            unlockError.value && h('p', {class: 'social-error', role: 'alert'}, unlockError.value),
          ]) : [
            previewIndex.value !== null && h(WorkPhotoViewer, {urls: photos.map(photo => marked(photo.url)),
              initialIndex: previewIndex.value, onClose: () => {previewIndex.value = null;}}),
            item.description && h('p', {class: 'portfolio-description'}, item.description),
            h('div', {class: 'portfolio-work-media'}, raw.map(media => media.type === 0 && media.url
              ? h('figure', {key: media.id}, [h('button', {class: 'portfolio-view-photo', type: 'button', 'aria-label': '查看大图',
                onClick: () => {previewIndex.value = photos.indexOf(media);}}, [displayImage(marked(media.url), item.name, 1600)])])
              : media.type === 1 && media.url ? h('video', {key: media.id, src: media.url, poster: media.poster, controls: true, preload: 'metadata'})
              : h('p', {key: media.id}, '视频号内容请在微信小程序查看'))),
          ],
        ]);
      };
      return () => h('main', {class: 'web-portfolio'}, [
        h('div', {class: 'portfolio-topbar'}, [
          h('a', {class: 'portfolio-brand', href: '#/home/home-manage'}, [
            h('img', {src: import.meta.env.BASE_URL + 'brand/pianke-liuguang-32.png', alt: ''}), '片刻留光',
          ]),
          socialToken() && follow.value !== 'guest' ? h('a', {class: 'portfolio-back', href: '#/home/home-manage'}, '进入管理后台')
            : h('button', {class: 'portfolio-back portfolio-login-link', type: 'button', onClick: () => openLogin()}, '登录'),
        ]),
        h('div', {class: 'portfolio-inner'}, [
          home.value && portfolioHeader(home.value),
          loading.value ? h('p', {class: 'social-state', role: 'status'}, '正在加载…')
            : error.value ? h('div', {class: 'social-state', role: 'alert'}, [
              h('span', error.value), needsLogin.value ? button('微信扫码登录', () => openLogin(), {type: 'primary'}) : button('重试', () => void load()),
            ]) : work.value ? workDetail(work.value) : home.value ? workCards() : null,
        ]),
      ]);
    },
  });
}
