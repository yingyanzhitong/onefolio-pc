import {createAdminSystem} from './admin';
import {createScheduleComponents} from './schedule';
import './schedule.css';
import {createCustomerSelection} from './customer-selection';
import {createUploadQueuePanel, createImageUploadProgress} from './upload-queue';
import {activeUploadProgress} from '../domain/upload-progress';
import {createMembershipPlans} from './membership';
import {createMembershipCheckout} from './membership-checkout';
import {createSocialPanels, type SocialRuntime} from './social';
import {createWorkPhotoViewer} from './work-photo-viewer';
import {createPublicPortfolio} from './public-portfolio';
import {portfolioAfterLogin, webSocialEnabled} from '../adapters/social';

interface NavigationItem {
  name: string;
  path: string;
  icon?: string;
  symbol?: string;
  isOpen?: boolean;
  children?: NavigationItem[];
}

// Reuse the Vue instance and Element Plus components already loaded by the renderer.
// Components from a second Vue runtime cannot share the existing application context.
interface ElementRuntime {
  h: (component: any, props?: any, children?: any) => any;
  defineComponent: (options: any) => any;
  ref: <T>(value: T) => { value: T };
  render: (node: any, host: HTMLElement) => void;
  ConfigProvider: any;
  locale: Record<string, any>;
  Button: any;
  ButtonGroup: any;
  Icon: any;
  ArrowLeft: any;
  ArrowDown: any;
  User: any;
  Setting: any;
  Calendar: any;
  Picture: any;
  Form: any;
  FormItem: any;
  Dialog: any;
  Dropdown: any;
  DropdownMenu: any;
  DropdownItem: any;
  Link: any;
  Message: (options: Record<string, any>) => any;
  MessageBox: {
    confirm: (message: string, title: string, options: Record<string, any>) => Promise<unknown>;
  };
  useRoute: SocialRuntime['useRoute'];
  watch: SocialRuntime['watch'];
  useRouter: () => { push: (path: string) => Promise<unknown> };
  router: any;
  onUnmounted: any;
  Input: any;
  Image: any;
  ImageViewer: any;
  loadAdminComponents: () => Promise<any>;
  navigation: NavigationItem[];
  permissions: () => {
    hasPermission: (permission: string) => boolean;
    checkSubAccountPermission: () => void;
    PermissionCodes: Record<string, string>;
  };
}

type ComponentContext = {
  attrs: Record<string, any>;
  slots: Record<string, (() => any) | undefined>;
  emit: (name: string, ...args: any[]) => void;
};

export function installElementSystem(runtime: ElementRuntime) {
  const { h, defineComponent, Button, ButtonGroup } = runtime;
  const BackButton = defineComponent({
    name: 'AppBackButton',
    inheritAttrs: false,
    props: { label: { type: String, default: '返回' } },
    emits: ['click'],
    setup(props: { label: string }, { attrs, emit }: ComponentContext) {
      return () =>
        h(
          Button,
          {
            ...attrs,
            class: ['app-page-back', attrs.class],
            icon: runtime.ArrowLeft,
            onClick: (event: MouseEvent) => emit('click', event),
          },
          { default: () => props.label },
        );
    },
  });

  const AccountIcon = defineComponent({
    name: 'AccountActionIcon',
    props: { action: String },
    setup(props: { action: string }) {
      return () =>
        h(
          runtime.Icon,
          { class: 'account-menu-icon' },
          {
            default: () => h(props.action === 'logout' ? runtime.ArrowLeft : runtime.User),
          },
        );
    },
  });
  const AccountChevron = defineComponent({
    name: 'AccountChevron',
    setup: () => () =>
      h(
        runtime.Icon,
        { class: 'account-trigger-chevron' },
        { default: () => h(runtime.ArrowDown) },
      ),
  });

  const UploadIcon = defineComponent({
    name: 'VideoUploadIcon',
    setup: () => () =>
      h(
        'svg',
        {
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.6,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
        [h('path', { d: 'M12 16V3m-4 4 4-4 4 4M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4' })],
      ),
  });
  const VideoIcon = defineComponent({
    name: 'LocalVideoIcon',
    setup: () => () =>
      h(
        'svg',
        {
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.6,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
        [
          h('rect', { x: 3, y: 5, width: 13, height: 14, rx: 2 }),
          h('path', { d: 'm16 9 5-3v12l-5-3' }),
        ],
      ),
  });
  const VideoUploadMenu = defineComponent({
    name: 'VideoUploadMenu',
    props: { disabled: Boolean },
    emits: ['channel', 'local'],
    setup(props: { disabled: boolean }, { emit }: ComponentContext) {
      const dropdown = runtime.ref<{ handleClose: () => void } | null>(null);
      const closeOnEscape = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        dropdown.value?.handleClose();
      };
      return () =>
        h(
          runtime.Dropdown,
          {
            ref: dropdown,
            class: 'video-upload-trigger',
            trigger: 'click',
            placement: 'bottom-start',
            showArrow: false,
            disabled: props.disabled,
            popperClass: 'video-upload-menu',
            popperOptions: {
              modifiers: [
                { name: 'offset', options: { offset: [0, 8] } },
                { name: 'flip', options: { fallbackPlacements: ['top-start', 'bottom-start'] } },
              ],
            },
            onCommand: (command: string) => emit(command === 'channel' ? 'channel' : 'local'),
          },
          {
            default: () =>
              h(
                Button,
                {
                  class: 'w-full upload-btn',
                  disabled: props.disabled,
                  icon: UploadIcon,
                  onKeydown: closeOnEscape,
                },
                { default: () => '上传视频' },
              ),
            dropdown: () =>
              h(
                runtime.DropdownMenu,
                { onKeydown: closeOnEscape },
                {
                  default: () => [
                    h(
                      runtime.DropdownItem,
                      { command: 'channel', icon: runtime.Link, onKeydown: closeOnEscape },
                      { default: () => '视频号视频' },
                    ),
                    h(
                      runtime.DropdownItem,
                      { command: 'local', icon: VideoIcon, onKeydown: closeOnEscape },
                      { default: () => '本地视频' },
                    ),
                  ],
                },
              ),
          },
        );
    },
  });

  const WorkUploadEmpty = defineComponent({
    name: 'WorkUploadEmpty',
    props: {
      title: {type: String, default: '上传作品图片'},
      formats: {type: String, default: '支持 JPG、PNG、WebP 和 RAW，超过 32 MB 需确认压缩上传'},
    },
    emits: ['images', 'folder'],
    setup(props: {title: string; formats: string}, {emit}: ComponentContext) {
      const choose = (type: string, event: MouseEvent) => {event.stopPropagation(); emit(type);};
      return () => h('section', {class: 'work-upload-empty', 'aria-label': props.title}, [
        h(runtime.Icon, {class: 'work-upload-empty-icon', 'aria-hidden': true}, {default: () => h('svg', {
          viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        }, [h('path', {d: 'M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5'})])}),
        h('h2', props.title),
        h('p', {class: 'work-upload-empty-description'}, '点击或拖拽图片/文件夹到此处上传'),
        h('div', {class: 'work-upload-empty-actions'}, [
          h(Button, {type: 'primary', onClick: (event: MouseEvent) => choose('images', event)}, {default: () => '选择照片'}),
          h(Button, {onClick: (event: MouseEvent) => choose('folder', event)}, {default: () => '选择文件夹'}),
        ]),
        h('p', {class: 'work-upload-empty-formats'}, props.formats),
      ]);
    },
  });

  const EmptyState = defineComponent({
    name: 'AppEmptyState',
    props: {title: String, description: String, action: String},
    emits: ['action'],
    setup(props: Record<string, any>, {emit}: ComponentContext) {
      return () => h('section', {class: 'ui-empty-state', role: 'status'}, [
        h('h2', props.title), h('p', props.description),
        props.action && h(Button, {type: 'primary', onClick: () => emit('action')}, {default: () => props.action}),
      ]);
    },
  });

  const Dialog = defineComponent({
    name: 'AppDialog',
    inheritAttrs: false,
    props: {
      className: String,
      title: String,
      visible: Boolean,
      closeOnClickModal: Boolean,
      hideClose: Boolean,
      showTitle: Boolean,
      closeHandler: Function,
      zIndex: [String, Number],
      titleBackgroundColor: String,
      backgroundColor: String,
    },
    emits: ['close'],
    setup(props: Record<string, any>, { slots, emit }: ComponentContext) {
      const close = () => (props.closeHandler ? props.closeHandler() : emit('close'));
      return () =>
        h(
          runtime.Dialog,
          {
            modelValue: props.visible,
            class: ['app-modal-panel', 'element-system-dialog', props.className],
            width: Number(props.className?.match(/w-\[(\d+)px\]/)?.[1]) || 560,
            zIndex: props.zIndex ? Number(props.zIndex) : undefined,
            appendToBody: true,
            alignCenter: true,
            destroyOnClose: true,
            closeOnClickModal: props.closeOnClickModal,
            closeOnPressEscape: !props.hideClose,
            showClose: !props.hideClose,
            headerClass: 'app-modal-header',
            bodyClass: 'app-modal-body',
            modalClass: 'app-modal-mask' + (props.className?.includes('selection-dialog') ? ' selection-modal-mask' : ''),
            beforeClose: close,
            'onUpdate:modelValue': (visible: boolean) => {
              if (!visible && props.visible) close();
            },
          },
          {
            header: props.showTitle
              ? () => null
              : ({ titleId }: { titleId: string }) => h('div', { id: titleId }, slots.title?.() || props.title),
            default: slots.default,
          },
        );
    },
  });

  const UpdateScreen = defineComponent({
    name: 'BrowserUpdateScreen',
    setup() {
      return () => h('main', {class: 'ui-update-page'}, [
        h('header', {class: 'ui-update-header'}, [
          h(BackButton, {onClick: () => window.__ONEFOLIO_BACK__()}), h('h1', '版本更新'),
        ]),
        h(EmptyState, {title: '桌面更新在客户端内完成',
          description: '网页版会自动加载当前发布版本。需要更新桌面软件时，请在客户端打开检查更新。',
          action: '返回后台', onAction: () => window.__ONEFOLIO_BACK__()}),
      ]);
    },
  });

  const ChoiceBar = defineComponent({
    name: 'AppChoiceBar',
    props: {
      modelValue: [String, Number],
      options: { type: Array, required: true },
      label: String,
      appearance: {type: String, default: 'segmented'},
      panelId: String,
    },
    emits: ['update:modelValue', 'change'],
    setup(
      props: {
        modelValue: string | number;
        options: { label: string; value: string | number }[];
        label: string;
        appearance: string;
        panelId?: string;
      },
      { emit }: ComponentContext,
    ) {
      return () =>
        h(
          ButtonGroup,
          { class: ['app-choice-bar', {'is-tabs': props.appearance === 'tabs'}], role: props.appearance === 'tabs' ? 'tablist' : 'group', 'aria-label': props.label },
          {
            default: () =>
              props.options.map((option) =>
                h(
                  Button,
                  {
                    key: option.value,
                    type: props.appearance !== 'tabs' && props.modelValue === option.value ? 'primary' : 'default',
                    class: ['default', { current: props.modelValue === option.value }],
                    role: props.appearance === 'tabs' ? 'tab' : undefined,
                    id: props.panelId ? `${props.panelId}-${option.value}` : undefined,
                    'aria-controls': props.appearance === 'tabs' ? props.panelId : undefined,
                    'aria-selected': props.appearance === 'tabs' ? String(props.modelValue === option.value) : undefined,
                    'aria-pressed': props.appearance === 'tabs' ? undefined : String(props.modelValue === option.value),
                    tabindex: props.appearance === 'tabs' && props.modelValue !== option.value ? -1 : 0,
                    onKeydown: (event: KeyboardEvent) => {
                      if (props.appearance !== 'tabs' || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                      event.preventDefault();
                      const index = props.options.findIndex(item => item.value === option.value);
                      const next = event.key === 'Home' ? 0 : event.key === 'End' ? props.options.length - 1
                        : (index + (event.key === 'ArrowRight' ? 1 : -1) + props.options.length) % props.options.length;
                      emit('update:modelValue', props.options[next].value);
                      emit('change', props.options[next].value);
                      const buttons = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
                      buttons?.[next]?.focus();
                    },
                    onClick: () => {
                      emit('update:modelValue', option.value);
                      emit('change', option.value);
                    },
                  },
                  { default: () => option.label },
                ),
              ),
          },
        );
    },
  });

  const admin = createAdminSystem({...runtime, Dialog});
  runtime.router.addRoute({path: '/selection/:key', component: createCustomerSelection(runtime), meta: {login: false}});
  const WorkPhotoViewer = createWorkPhotoViewer(runtime);
  const socialRuntime = {...runtime, ChoiceBar};
  const Social = createSocialPanels(socialRuntime);
  if (webSocialEnabled()) {
    const component = createPublicPortfolio(socialRuntime, WorkPhotoViewer);
    runtime.router.addRoute({path: '/portfolio/:homeId/work/:workId', component, meta: {login: false}});
    runtime.router.addRoute({path: '/portfolio/:homeId', component, meta: {login: false}});
  }
  const LocationTrail = defineComponent({
    name: 'AppLocationTrail',
    setup() {
      const route = runtime.useRoute();
      const router = runtime.useRouter();
      return () => {
        const groups: NavigationItem[] = [...runtime.navigation, ...(admin.isAdmin.value ? [admin.menu] : [])];
        const group = groups.find(item => item.children?.some(child => route.path.startsWith(child.path)));
        const current = group?.children?.find(item => route.path.startsWith(item.path))
          || groups.filter(item => route.path.startsWith(item.path))
            .sort((a, b) => b.path.length - a.path.length)[0];
        const nested = route.path === '/home/follows' ? {parent: '主页管理', path: '/home/home-manage', name: '关注与粉丝'}
          : route.path.startsWith('/home/schedule/set') ? {parent: '档期管理', path: '/home/schedule', name: '档期设置'}
          : route.path.startsWith('/home/schedule/order') ? {parent: '档期管理', path: '/home/schedule', name: '预约订单'}
          : route.path.startsWith('/home/customer-manage/detail/') ? {parent: '客户管理', path: '/home/customer-manage', name: '客户详情'} : undefined;
        const parentName = nested?.parent || group?.name;
        const parentPath = nested?.path || group?.children?.[0].path;
        return h('nav', {class: 'app-location', 'aria-label': '当前位置'}, [
          parentName && parentPath && h('a', {class: 'app-location-parent', href: '#' + parentPath,
            onClick: (event: Event) => {event.preventDefault(); void router.push(parentPath);}}, parentName),
          parentName && h('span', {class: 'app-location-separator', 'aria-hidden': true}, '/'),
          h('span', {'aria-current': 'page'}, nested?.name || (route.path === '/home/notifications' ? '通知' : route.path === '/home/strong' ? '存储空间' : current?.name) || '片刻留光'),
        ]);
      };
    },
  });

  const Navigation = defineComponent({
    name: 'AppNavigation',
    setup() {
      const route = runtime.useRoute();
      const router = runtime.useRouter();
      const permissions = runtime.permissions();
      const items = runtime.ref(runtime.navigation);
      const expandHome = () => {
        const home = items.value.find(item => item.children?.some(child => child.path === '/home/home-manage'));
        if (home) home.isOpen = true;
      };
      window.addEventListener('onefolio:navigate-home', expandHome);
      runtime.onUnmounted(() => window.removeEventListener('onefolio:navigate-home', expandHome));
      const iconFor = (item: NavigationItem) => item.symbol === 'setting' ? runtime.Setting
        : item.path.startsWith('/home/schedule') ? runtime.Calendar
        : item.path.startsWith('/home/customer') ? runtime.User
        : item.path.startsWith('/home/select') ? runtime.Picture
        : item.children ? runtime.Picture : undefined;
      const navigate = (item: NavigationItem) => {
        const code = (
          {
            '/home/work-manage': 'OPUS_MANAGE_J',
            '/home/package-manage': 'SERVICE_PACKAGE_MANAGE_J',
            '/home/select': 'SELECT_PHOTO_J',
            '/home/customer-manage': 'CUSTOMER_MANAGE_NOT_C',
          } as Record<string, string>
        )[item.path];
        if (code && permissions.hasPermission(permissions.PermissionCodes[code])) {
          permissions.checkSubAccountPermission();
          return;
        }
        void router.push(item.path);
      };
      const link = (item: NavigationItem, child = false) => {
        const active = route.path === item.path || route.path.startsWith(item.path + '/');
        return h(
          Button,
          {
            key: item.path,
            text: true,
            class: ['app-nav-button', { 'is-current': active, 'is-child': child }],
            'aria-current': active ? 'page' : undefined,
            onClick: () => navigate(item),
          },
          {
            default: () => [
              !child && iconFor(item) ? h(runtime.Icon, {class: 'app-nav-symbol', 'aria-hidden': true}, {default: () => h(iconFor(item))}) : null,
              h('span', { class: 'app-nav-label' }, item.name),
            ],
          },
        );
      };
      return () =>
        h(
          'nav',
          { class: 'app-navigation', 'aria-label': '业务导航' },
          [...items.value, ...(admin.isAdmin.value ? [admin.menu] : [])].map((item: NavigationItem) => {
            if (!item.children?.length) return link(item);
            return h('section', { key: item.name, class: 'app-nav-group' }, [
              h(
                Button,
                {
                  text: true,
                  class: 'app-nav-button app-nav-group-toggle',
                  'aria-expanded': Boolean(item.isOpen),
                  'aria-label': item.name,
                  onClick: () => {
                    item.isOpen = !item.isOpen;
                  },
                },
                {
                  default: () => [
                    iconFor(item) ? h(runtime.Icon, {class: 'app-nav-symbol', 'aria-hidden': true}, {default: () => h(iconFor(item))}) : null,
                    h('span', { class: 'app-nav-label' }, item.name),
                    h(
                      runtime.Icon,
                      { class: ['app-nav-chevron', { 'is-open': item.isOpen }] },
                      { default: () => h(runtime.ArrowDown) },
                    ),
                  ],
                },
              ),
              item.isOpen
                ? h(
                    'div',
                    { class: 'app-nav-children' },
                    item.children.map((child) => link(child, true)),
                  )
                : null,
            ]);
          }),
        );
    },
  });

  const MembershipPlans = createMembershipPlans({...runtime, ChoiceBar});
  return {
    Button,
    BackButton,
    AccountIcon,
    AccountChevron,
    VideoUploadMenu,
    Dialog,
    Navigation,
    LocationTrail,
    ChoiceBar,
    MembershipPlans,
    Social,
    portfolioAfterLogin: (path: unknown) => webSocialEnabled() ? portfolioAfterLogin(path) : '/',
    MembershipCheckout: createMembershipCheckout({...runtime, MembershipPlans}),
    WorkPhotoViewer,
    WorkUploadEmpty,
    UploadQueuePanel: createUploadQueuePanel(runtime),
    ImageUploadProgress: createImageUploadProgress(runtime),
    uploadProgress: activeUploadProgress,
    EmptyState,
    Input: runtime.Input,
    UpdateScreen,
    createScheduleComponents(components: Record<string, any>) {
      return createScheduleComponents({...runtime, ...components, Dialog, ChoiceBar,
        confirm: (options: Record<string, any>) => window.__ONEFOLIO_UI__.confirm(options),
      });
    },
    message(message: string) {
      return runtime.Message({
        message,
        type: 'info',
        duration: 3500,
        showClose: true,
        offset: 76,
        grouping: true,
      });
    },
    confirm(options: Record<string, any>) {
      return runtime.MessageBox.confirm(options.message || '', options.title || '提示', {
        confirmButtonText: options.confirmButtonText || '确定',
        cancelButtonText: options.cancelButtonText || '取消',
        showCancelButton: options.showCancelButton !== true,
        dangerouslyUseHTMLString: Boolean(options.dangerouslyUseHTMLString),
        closeOnClickModal: false,
        customClass: 'element-system-confirm',
        zIndex: options.zIndex,
      }).then(
        () => true,
        () => Promise.reject(false),
      );
    },
    mountButton(
      host: HTMLElement,
      options: {
        label: string;
        description?: string;
        pressed?: boolean;
        class?: string;
        disabled?: boolean;
        text?: boolean;
        type?: string;
        onClick: () => void;
      },
    ) {
      const state = runtime.ref(options);
      const component = defineComponent({
        setup: () => () => {
          const { label, description, pressed, ...props } = state.value;
          return h(
            Button,
            { ...props, 'aria-pressed': pressed },
            {
              default: () => [
                label,
                description ? h('small', { class: 'app-button-description' }, description) : null,
              ],
            },
          );
        },
      });
      runtime.render(h(component), host);
      return {
        element: host.querySelector<HTMLButtonElement>('button')!,
        update(props: Partial<typeof options>) {
          state.value = { ...state.value, ...props };
        },
        dispose() {
          runtime.render(null, host);
        },
      };
    },
    mountContentDialog(
      host: HTMLElement,
      options: {
        title: string;
        content: HTMLElement;
        onClose: () => void;
        width?: number;
        className?: string;
      },
    ) {
      const state = runtime.ref({ title: options.title, hideClose: false });
      const panel = defineComponent({
        setup: () => () =>
          h(
            runtime.ConfigProvider,
            { locale: runtime.locale, button: { autoInsertSpace: false } },
            {
              default: () =>
                h(
                  Dialog,
                  {
                    visible: true,
                    hideClose: state.value.hideClose,
                    className: `w-[${options.width || 600}px] ${options.className || ''}`,
                    onClose: options.onClose,
                  },
                  {
                    title: () => state.value.title,
                    default: () =>
                      h('div', {
                        ref: (element: HTMLElement | null) => {
                          if (element && options.content.parentNode !== element)
                            element.append(options.content);
                        },
                      }),
                  },
                ),
            },
          ),
      });
      runtime.render(h(panel), host);
      return {
        update(props: Partial<typeof state.value>) {
          state.value = { ...state.value, ...props };
        },
        dispose() {
          runtime.render(null, host);
        },
      };
    },
    mountBack(host: HTMLElement, onClick: () => void) {
      runtime.render(h(BackButton, { onClick }), host);
    },
    renderTheme(host: HTMLElement, value: string, onChange: (theme: 'system' | 'light' | 'dark') => void) {
      runtime.render(
        h(
          ButtonGroup,
          { 'aria-label': '外观' },
          {
            default: () =>
              (['system', 'light', 'dark'] as const).map((theme) =>
                h(
                  Button,
                  {
                    type: value === theme ? 'primary' : 'default',
                    'aria-pressed': String(value === theme),
                    onClick: () => onChange(theme),
                  },
                  { default: () => (theme === 'system' ? '跟随系统' : theme === 'light' ? '亮色' : '暗色') },
                ),
              ),
          },
        ),
        host,
      );
    },
    unmount(host: HTMLElement) {
      runtime.render(null, host);
    },
  };
}

export type ElementSystem = ReturnType<typeof installElementSystem>;
