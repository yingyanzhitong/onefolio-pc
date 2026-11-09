import {approvedServerMedia, logoutServer, serverMode} from './server';
import {checkAppUpdate} from './updater';
import { convertFileSrc, invoke, isTauri } from '@tauri-apps/api/core';
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { openUrl, revealItemInDir } from '@tauri-apps/plugin-opener';
import { writeImage } from '@tauri-apps/plugin-clipboard-manager';

type Listener = (event: unknown, ...args: any[]) => void;
const listeners = new Map<string, Set<Listener>>();
const browserFiles = new Map<string, File>();
const browserUrls = new Map<string, string>();
export const native = isTauri();
export function registerBrowserMedia(path: string, url: string) { browserUrls.set(path, url); }

export function emit(channel: string, ...args: any[]) {
  for (const fn of listeners.get(channel) ?? []) fn({}, ...args);
}
export function fileUrl(path: string): string {
  if (!path) return '';
  if (/^(blob:|data:|https?:|asset:|\/renderer\/|\/brand\/)/.test(path)) return path;
  return native ? convertFileSrc(path.replace(/^file:\/\//, '')) : browserUrls.get(path) ?? '';
}
export function notify(message: string) {
  window.dispatchEvent(new CustomEvent('yingji:notice', { detail: message }));
}

export async function chooseFiles(kind: 'images' | 'folder' | 'video' | 'watermark' | 'mixed' = 'images'): Promise<any> {
  if (native) return invoke('choose_files', { kind });
  return new Promise(resolve => {
    const input = document.createElement('input');
    input.type = 'file'; input.multiple = !['watermark', 'video'].includes(kind);
    input.accept = kind === 'video' ? 'video/*' : kind === 'watermark' ? 'image/png' : 'image/*';
    if (kind === 'folder') input.webkitdirectory = true;
    input.addEventListener('cancel', () => resolve(kind === 'video' || kind === 'watermark' ? null : []), { once: true });
    input.onchange = () => {
      const files = Array.from(input.files ?? []);
      const result = files.map(file => {
        const path = `browser/${crypto.randomUUID()}/${file.name}`;
        browserFiles.set(path, file); browserUrls.set(path, URL.createObjectURL(file));
        return { path, size: file.size, name: file.name };
      });
      resolve(kind === 'video' || kind === 'watermark' ? result[0] ?? null : result);
    };
    input.click();
  });
}

export async function bytesFromSource(source: string): Promise<Uint8Array> {
  source = browserUrls.get(source.split('?')[0]) ?? source;
  if (browserFiles.has(source)) return new Uint8Array(await browserFiles.get(source)!.arrayBuffer());
  if (!/^(data:|blob:|https?:|asset:|\/)/.test(source) && native) return new Uint8Array(await invoke<number[]>('read_selected_file', { path: source }));
  if (source.startsWith('/') && native && !source.startsWith('/renderer/') && !source.startsWith('/brand/')) return new Uint8Array(await invoke<number[]>('read_selected_file', { path: source }));
  const url = new URL(source, location.href);
  if (['http:', 'https:'].includes(url.protocol) && url.origin !== location.origin && !url.hostname.endsWith('.localhost') && !approvedServerMedia(source)) throw new Error('本地版不下载远程文件。');
  const response = await fetch(source);
  if (!response.ok) throw new Error(`读取图片失败：${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

export async function saveBytes(bytes: Uint8Array, defaultName: string) {
  if (native) {
    return invoke<boolean>('save_export_bytes', { defaultName, bytes: Array.from(bytes) });
  } else {
    const url = URL.createObjectURL(new Blob([bytes as BlobPart]));
    const link = document.createElement('a'); link.href = url; link.download = defaultName; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return true;
}

async function browserImageInfo(path: string) {
  const file = browserFiles.get(path);
  if (!file) throw new Error('浏览器预览中的文件已失效，请重新导入。');
  const bitmap = await createImageBitmap(file);
  const result = { name: file.name, size: file.size, lastModified: file.lastModified, width: bitmap.width, height: bitmap.height, buffer: new Uint8Array(await file.arrayBuffer()), format: file.name.split('.').pop(), shootingTime: '' };
  bitmap.close(); return result;
}

async function nativeInvoke(channel: string, ...args: any[]): Promise<any> {
  const win = native ? getCurrentWindow() : null;
  switch (channel) {
    case 'platform': return native ? invoke('platform') : navigator.platform.includes('Mac') ? 'darwin' : 'win32';
    case 'getAppVersion': return __APP_VERSION__;
    case 'check-architecture': return { isCompatible: true, arch: 'arm64', systemArch: 'arm64' };
    case 'get-system-arch': return native ? invoke('system_arch') : 'browser';
    case 'setWindowSize':
      if (win) {
        const width = Math.max(args[0]?.width ?? 1442, 480);
        const height = Math.max(args[0]?.height ?? 900, 630);
        await win.setMinSize(new LogicalSize(width <= 520 ? 480 : 1000, width <= 520 ? 630 : 680));
        await win.setSize(new LogicalSize(width, height));
      }
      return;
    case 'window-min': await win?.minimize(); return;
    case 'window-max': await win?.toggleMaximize(); emit('window-state-changed', { isMaximized: await win?.isMaximized() ?? false }); return;
    case 'window-hide': case 'hide-main-window': await win?.hide(); return;
    case 'window-show': case 'show-main-window': case 'window-ready':
      if (!window.__YINGJI_SMOKE__) await win?.show(); return;
    case 'window-close': case 'closeCurrentwindow': await win?.close(); return;
    case 'set-login-status':
      if (serverMode && args[0] === false) await logoutServer().catch(error => notify(String(error)));
      if (args[0] === false) localStorage.setItem('yingji.session.disabled', '1');
      else localStorage.removeItem('yingji.session.disabled');
      return true;
    case 'main:set-user-context': return true;
    case 'get-update-window-size': return { width: 520, height: 640 };
    case 'open-file-dialog': return chooseFiles('images');
    case 'open-video-dialog': return chooseFiles('video');
    case 'open-watermark-dialog': return chooseFiles('watermark');
    case 'open-folder-dialog': return chooseFiles('folder');
    case 'open-file-or-folder-dialog': return chooseFiles('mixed');
    case 'read-drag-folder': return native ? invoke('scan_selected_paths', { paths: Array.isArray(args[0]) ? args[0] : [args[0]] }) : browserFiles.has(args[0]) ? [{ path: args[0], size: browserFiles.get(args[0])!.size }] : [];
    case 'read-file-buffer': return bytesFromSource(args[0]);
    case 'get-image-info': {
      if (!native) return browserImageInfo(args[0]);
      const result = await invoke<any>('image_info', { path: args[0], includeBuffer: true });
      return { ...result, buffer: new Uint8Array(result.buffer) };
    }
    case 'generate-thumbnail': return native ? invoke('create_thumbnail', { path: args[0] }) : fileUrl(args[0]);
    case 'cancel-all-thumbnails': return;
    case 'compress-image': case 'compress-image-to-size': {
      if (native) {
        const result = await invoke<any>('compress_image', channel === 'compress-image'
          ? { path: args[0], targetMb: null, fixedWidth: Number(args[1] ?? 2000), quality: Number(args[2] ?? 90) }
          : { path: args[0], targetMb: Number(args[1] ?? 30), fixedWidth: null, quality: null });
        return { ...result, buffer: new Uint8Array(result.buffer) };
      }
      const info = await browserImageInfo(args[0]);
      const target = (channel === 'compress-image' ? 30 : Number(args[1] ?? 30)) * 1024 * 1024;
      const image = await createImageBitmap(browserFiles.get(args[0])!);
      const ratio = channel === 'compress-image' ? Math.min(1, Number(args[1] ?? 2000) / Math.min(image.width, image.height)) : 1;
      const canvas = document.createElement('canvas'); canvas.width = Math.round(image.width * ratio); canvas.height = Math.round(image.height * ratio);
      canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
      let blob: Blob | null = null;
      for (let q = .95; q >= .3; q -= .1) { blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', q)); if (blob && blob.size <= target) break; }
      if (!blob || blob.size > target) throw new Error('图片无法压缩到指定大小，请提高目标大小。');
      return { ...info, width: canvas.width, height: canvas.height, size: blob.size, buffer: new Uint8Array(await blob.arrayBuffer()), format: 'jpeg', compressed: true };
    }
    case 'compress-buffer-image': {
      const bytes = args[0] instanceof Uint8Array ? args[0] : new Uint8Array(args[0].data ?? args[0]);
      if (native) {
        const result = await invoke<any>('compress_buffer', { bytes: Array.from(bytes), name: args[1], fixedWidth: Number(args[2] ?? 2000), quality: Number(args[3] ?? 90) });
        return { ...result, buffer: new Uint8Array(result.buffer) };
      }
      const image = await createImageBitmap(new Blob([bytes as BlobPart]));
      const ratio = Math.min(1, Number(args[2] ?? 2000) / Math.min(image.width, image.height));
      const canvas = document.createElement('canvas'); canvas.width = Math.round(image.width * ratio); canvas.height = Math.round(image.height * ratio);
      canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', Number(args[3] ?? 90) / 100));
      if (!blob) throw new Error('图片处理失败。');
      return { name: args[1], width: canvas.width, height: canvas.height, size: blob.size, buffer: new Uint8Array(await blob.arrayBuffer()), format: 'jpeg', shootingTime: '' };
    }
    case 'get-exif-from-urls':
      return Promise.all((args[0] as string[]).map(async url => {
        try {
          const path = /^(asset:|http:\/\/asset\.localhost)/.test(url) ? decodeURIComponent(new URL(url).pathname) : url;
          const exifData = native ? await invoke('image_info', { path, includeBuffer: false }) : {};
          return { url, exifData, success: true };
        } catch (error) { return { url, exifData: {}, success: false, error: String(error) }; }
      }));
    case 'imageUrlToBuffer': case 'base64ToBuffer': return bytesFromSource(args[0]);
    case 'save-txt-file': return await saveBytes(new TextEncoder().encode(args[0].content), args[0].defaultFilename ?? '选片清单.txt') ? '导出成功' : '取消导出选片名';
    case 'saveImage': return await saveBytes(await bytesFromSource(args[0]), '图片.png') ? 'success' : 'cancelled';
    case 'copyImageToClipboard':
      if (native) { await writeImage(await bytesFromSource(args[0])); return 'success'; }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Blob([await bytesFromSource(args[0]) as BlobPart], { type: 'image/png' }) })]); return 'success';
    case 'open-folder': return native ? invoke('choose_matching_folder') : { success: false, message: '文件夹匹配请在桌面客户端中使用。' };
    case 'copy-or-move-files': {
      if (!native) throw new Error('文件匹配与复制/移动请在桌面客户端中使用。');
      return invoke('transfer_matched_files', args[0]);
    }
    case 'prepare-image-for-drag': return null;
    case 'cleanup-drag-temp': return;
    case 'open-folder-path': if (native) await revealItemInDir(args[0]); return;
    case 'open-url': case 'open-win': {
      const url = typeof args[0] === 'string' ? args[0] : args[0]?.url;
      if (!url || !/^https?:\/\//.test(url)) throw new Error('不支持打开此链接。');
      if (/toshow\.(cc|com|cn)/i.test(new URL(url).hostname)) { notify('后端暂未接入，原站在线功能尚不可用。'); return; }
      if (native) await openUrl(url); else window.open(url, '_blank', 'noopener'); return;
    }
    case 'native-drag-file': throw new Error('跨应用拖出暂不支持，请使用导出到文件夹。');
    case 'lock-mouse': case 'unlock-mouse': return;
    case 'network:refresh': return { success: true, localOnly: true };
    case 'business:get-version': return __APP_VERSION__;
    case 'business:get-rollback-versions': return [];
    case 'business:check-update': return { hasUpdate: false, currentVersion: __APP_VERSION__ };
    case 'app:check-update': return checkAppUpdate(true);
    case 'business:skip-update': case 'skip-update': return;
    default:
      throw new Error(`当前本地版不支持此桌面操作：${channel}`);
  }
}

export function installNativeBridge() {
  window.__YINGJI_FILE_URL__ = fileUrl;
  window.ipcRenderer = {
    on(channel: string, listener: Listener) { if (!listeners.has(channel)) listeners.set(channel, new Set()); listeners.get(channel)!.add(listener); },
    off(channel: string, listener: Listener) { listeners.get(channel)?.delete(listener); },
    async invoke(channel: string, ...args: any[]) {
      try { return await nativeInvoke(channel, ...args); }
      catch (error) { console.error('[Tauri bridge]', channel, error); notify(error instanceof Error ? error.message : String(error)); throw error; }
    },
    send(channel: string, ...args: any[]) {
      if (['network:online', 'main:error-report-ack'].includes(channel)) return;
      if (channel === 'check-update') { void checkAppUpdate(true); return; }
      void nativeInvoke(channel, ...args).catch(error => notify(String(error)));
    },
    setWindowSize: (size: any) => nativeInvoke('setWindowSize', size),
    minimizeWindow: () => nativeInvoke('window-min'), maximizeWindow: () => nativeInvoke('window-max'),
    hideWindow: () => nativeInvoke('window-hide'), showWindow: () => nativeInvoke('window-show'),
    windowReady: () => nativeInvoke('window-ready'), closeWindow: () => nativeInvoke('window-close'),
    setLoginStatus: (...args: any[]) => nativeInvoke('set-login-status', ...args),
    checkForUpdates: () => nativeInvoke('app:check-update'),
    manualCheckUpdate: () => nativeInvoke('app:check-update'),
    checkArchitecture: () => nativeInvoke('check-architecture'),
    setUserContext: () => Promise.resolve(), ackMainError: () => {},
    onMainError: () => () => {}, onUpdateAvailable: () => {}, onUpdateDownloaded: () => {},
    onAppUpdateAvailable: () => {}, offAppUpdateAvailable: () => {},
    refreshNetwork: () => nativeInvoke('network:refresh'),
  };
  document.addEventListener('mousedown', event => {
    if (!native || event.button !== 0 || (event.target as HTMLElement).closest('button,input,a,textarea,select,[role=button]')) return;
    const computed = getComputedStyle(event.target as HTMLElement).getPropertyValue('-webkit-app-region');
    const target = event.target as HTMLElement;
    const plainHeader = event.clientY < 56 && event.clientX > 92 && !target.closest('img,svg,[class*=cursor-pointer]');
    if (plainHeader || computed.trim() === 'drag' || target.closest('[data-tauri-drag-region]')) void getCurrentWindow().startDragging();
  });
  if (native) {
    void getCurrentWindow().onResized(async () => emit('window-state-changed', { isMaximized: await getCurrentWindow().isMaximized() }));
    void getCurrentWebview().onDragDropEvent(async event => {
      if (event.payload.type !== 'drop') return;
      try {
        const paths = event.payload.paths;
        const rows = await invoke<any[]>('scan_selected_paths', { paths });
        const transfer = new DataTransfer();
        for (const row of rows) {
          const file = new File([], row.name, { type: 'image/' + row.name.split('.').pop() });
          Object.defineProperties(file, { path: { value: row.path }, size: { value: row.size } });
          transfer.items.add(file);
        }
        const position = event.payload.position;
        const target = document.elementFromPoint(position.x / devicePixelRatio, position.y / devicePixelRatio);
        target?.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer }));
      } catch (error) { notify(`拖入文件失败，请通过选择器重试：${error}`); }
    });
  } else {
    document.addEventListener('drop', event => {
      for (const file of Array.from(event.dataTransfer?.files ?? [])) {
        if ((file as any).path) continue;
        const path = `browser/${crypto.randomUUID()}/${file.name}`;
        browserFiles.set(path, file); browserUrls.set(path, URL.createObjectURL(file));
        Object.defineProperty(file, 'path', { value: path });
      }
    }, true);
  }
}

export async function chooseJson(): Promise<any | null> {
  if (native) {
    const text = await invoke<string | null>('choose_workspace_import');
    return text ? JSON.parse(text) : null;
  }
  return new Promise((resolve, reject) => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = 'application/json';
    input.oncancel = () => resolve(null);
    input.onchange = async () => {
      try { const file = input.files?.[0]; resolve(file ? JSON.parse(await file.text()) : null); }
      catch { reject(new Error('工作区 JSON 无法解析，请检查文件格式。')); }
    }; input.click();
  });
}
