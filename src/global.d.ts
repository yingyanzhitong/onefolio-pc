export {};
declare global {
  const __APP_VERSION__: string;
  interface Window {
    __ONEFOLIO_SELECTION__: {photos: (id: string | number, type?: number) => Promise<Record<string, any>[]>; reopen: (id: string | number, preserve: boolean) => Promise<any>};
    __ONEFOLIO_RAW__: {isRawFile: typeof import('./adapters/raw-formats').isRawFile; accept: string};
    __ONEFOLIO_INSTALL_UI__: typeof import("./ui/element-system").installElementSystem;
    __ONEFOLIO_UI__: import("./ui/element-system").ElementSystem;
    __ONEFOLIO_SCHEDULE__: typeof import('./domain/schedule');
    __ONEFOLIO_THEME_MOUNT__: typeof import("./theme").mountThemeSwitch;
    __ONEFOLIO_BACK__: () => void;
    __ONEFOLIO_NAVIGATION__: typeof import("./shell").installNavigation;
    __ONEFOLIO_SYSTEM_ASSET_URL__: (name: string) => string;
    __ONEFOLIO_IMAGE_URL__: typeof import("./adapters/image-url").imageUrl;
    ipcRenderer: any;
    __ONEFOLIO_SERVER__: boolean;
    __ONEFOLIO_WECHAT_MOUNT__: typeof import("./adapters/wechat-login").mountWechatLogin;
    __ONEFOLIO_STORAGE_MOUNT__: typeof import("./adapters/storage").mountStorage;
    __YINGJI_LOCAL_REQUEST__: (url: string, options?: any) => Promise<any>;
    __YINGJI_FILE_URL__: (path: string) => string;
    __YINGJI_RESOLVE_MEDIA__: (value: string) => string;
    __YINGJI_COS__: any;
    __YINGJI_SMOKE__: boolean;
    __YINGJI_READY__: boolean;
    __YINGJI_LOCAL_STATE__: any;
  }
}

declare global {
interface ImportMetaEnv {readonly VITE_API_BASE_URL?: string; readonly VITE_DATA_MODE?: string;}
interface ImportMeta {readonly env: ImportMetaEnv;}
}
