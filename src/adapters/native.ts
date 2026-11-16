import {approvedServerMedia, logoutServer, serverMode} from './server';
import {checkAppUpdate} from './updater';
import { Channel, convertFileSrc, invoke, isTauri } from '@tauri-apps/api/core';
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { openUrl, revealItemInDir } from '@tauri-apps/plugin-opener';
import { writeImage } from '@tauri-apps/plugin-clipboard-manager';
import { browserFile, browserFileUrl, chooseBrowserFiles, chooseMatchingFolder, downloadBlob, readDroppedEntry, registerBrowserFile, transferMatchedFiles } from './browser-files';
import {isRawFile} from './raw-formats';
import {processRawImage} from './raw-images';
import { processBrowserImage, type ImageOptions } from './wasm-images';
export { registerBrowserMedia } from './browser-files';

type Listener = (event: unknown, ...args: any[]) => void;
const listeners = new Map<string, Set<Listener>>();
let rawPreviewController = new AbortController();
const browserThumbnails = new Map<string, Promise<string>>();
export const native = isTauri();

function nativeImageResult(result: ArrayBuffer | Record<string, any>) {
  if (!(result instanceof ArrayBuffer)) return { ...result, buffer: new Uint8Array(result.buffer) };
  if (result.byteLength < 4) throw new Error('图片处理结果不完整。');
  const length = new DataView(result).getUint32(0, true);
  if (length > result.byteLength - 4) throw new Error('图片处理元数据不完整。');
  const metadata = JSON.parse(new TextDecoder().decode(new Uint8Array(result, 4, length)));
  return { ...metadata, buffer: new Uint8Array(result, 4 + length) };
}

async function invokeNativeImage(command: string, args: Record<string, unknown>) {
  const chunks: Uint8Array[] = [];
  let received = 0;
  let expected = 0;
  let complete: (() => void) | undefined;
  const channel = new Channel<ArrayBuffer>(bytes => {
    chunks.push(new Uint8Array(bytes)); received += bytes.byteLength;
    if (expected && received >= expected) complete?.();
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const response = await invoke<ArrayBuffer | Record<string, any>>(command, { ...args, onChunk: channel });
    if (response instanceof ArrayBuffer || !('binaryBytes' in response)) return nativeImageResult(response);
    expected = response.binaryBytes;
    if (!Number.isSafeInteger(expected) || expected < 4 || expected > 512 * 1024 * 1024) throw new Error('图片传输大小无效。');
    if (received < expected) await new Promise<void>((resolve, reject) => {
      complete = resolve;
      timer = setTimeout(() => reject(new Error('图片传输超时，请重试。')), 120000);
    });
    if (received !== expected) throw new Error('图片传输长度不一致。');
    const bytes = new Uint8Array(expected);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return nativeImageResult(bytes.buffer);
  } finally { clearTimeout(timer); channel.onmessage = () => {}; }
}

export function emit(channel: string, ...args: any[]) {
  for (const fn of listeners.get(channel) ?? []) fn({}, ...args);
}
export function fileUrl(path: string): string {
  if (!path) return '';
  if (/^(blob:|data:|https?:|asset:|\/renderer\/|\/brand\/)/.test(path)) return path;
  return native ? convertFileSrc(path.replace(/^file:\/\//, '')) : browserFileUrl(path);
}
export function notify(message: string) {
  window.dispatchEvent(new CustomEvent('yingji:notice', { detail: message }));
}

export async function chooseFiles(kind: 'images' | 'folder' | 'video' | 'watermark' | 'mixed' | 'work-images' | 'work-folder' = 'images'): Promise<any> {
  if (native) return invoke('choose_files', { kind });
  return chooseBrowserFiles(kind);
}

export async function bytesFromSource(source: string): Promise<Uint8Array> {
  if (!native && source.startsWith('browser/')) return new Uint8Array(await browserFile(source).arrayBuffer());
  source = browserFileUrl(source.split('?')[0]) || source;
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
    downloadBlob(new Blob([bytes as BlobPart]), defaultName);
  }
  return true;
}

async function rawBlob(path: string): Promise<Blob> {
  return native ? new Blob([await bytesFromSource(path) as BlobPart]) : browserFile(path);
}
async function rawThumbnail(path: string): Promise<string> {
  let pending = browserThumbnails.get(path);
  if (!pending) {
    pending = processRawImage(() => rawBlob(path), {preview: true, signal: rawPreviewController.signal})
      .then(result => URL.createObjectURL(new Blob([result.buffer! as BlobPart], {type: 'image/png'})));
    browserThumbnails.set(path, pending);
    pending.catch(() => browserThumbnails.delete(path));
  }
  return pending;
}

async function browserImageInfo(path: string) {
  const file = browserFile(path);
  const info = await processBrowserImage(file, { operation: 'info' });
  return { ...info, name: file.name, lastModified: file.lastModified, buffer: new Uint8Array(await file.arrayBuffer()), format: file.name.split('.').pop()?.toLowerCase() };
}

async function browserThumbnail(path: string): Promise<string> {
  let pending = browserThumbnails.get(path);
  if (!pending) {
    pending = processBrowserImage(async () => browserFile(path), { operation: 'thumbnail' }).then(result => URL.createObjectURL(new Blob([result.buffer! as BlobPart], { type: 'image/jpeg' })));
    browserThumbnails.set(path, pending);
    pending.catch(() => browserThumbnails.delete(path));
  }
  return pending;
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
    case 'open-work-file-dialog': return chooseFiles('work-images');
    case 'open-work-folder-dialog': return chooseFiles('work-folder');
    case 'open-file-dialog': return chooseFiles('images');
    case 'open-video-dialog': return chooseFiles('video');
    case 'open-watermark-dialog': return chooseFiles('watermark');
    case 'open-folder-dialog': return chooseFiles('folder');
    case 'open-file-or-folder-dialog': return chooseFiles('mixed');
    case 'read-drag-folder': {
      const paths: string[] = Array.isArray(args[0]) ? args[0] : [args[0]];
      if (native) return invoke('scan_selected_paths', { paths });
      return paths.filter(path => path?.startsWith('browser/')).map(path => {
        const file = browserFile(path);
        return { path, name: file.name, size: file.size };
      });
    }
    case 'read-file-buffer': return bytesFromSource(args[0]);
    case 'get-image-info': {
      if (isRawFile(args[0])) return processRawImage(() => rawBlob(args[0]));
      if (!native) return browserImageInfo(args[0]);
      return invokeNativeImage('image_info', { path: args[0], includeBuffer: true });
    }
    case 'generate-thumbnail': return isRawFile(args[0]) ? rawThumbnail(args[0]) : native ? invoke('create_thumbnail', { path: args[0] }) : browserThumbnail(args[0]);
    case 'cancel-all-thumbnails': rawPreviewController.abort(); rawPreviewController = new AbortController(); return;
    case 'compress-image': case 'compress-image-to-size': {
      if (isRawFile(args[0]) && channel === 'compress-image')
        return processRawImage(() => rawBlob(args[0]), {shortSide: Number(args[1] ?? 2000), quality: Number(args[2] ?? 90)});
      if (native) {
        return invokeNativeImage('compress_image', channel === 'compress-image'
          ? { path: args[0], targetMb: null, fixedWidth: Number(args[1] ?? 2000), quality: Number(args[2] ?? 90) }
          : { path: args[0], targetMb: Number(args[1] ?? 30), fixedWidth: null, quality: null });
      }
      const file = browserFile(args[0]);
      const options: ImageOptions = channel === 'compress-image'
        ? { operation: 'resize', short_side: Number(args[1] ?? 2000), quality: Number(args[2] ?? 90) }
        : { operation: 'compress', target_mb: Number(args[1] ?? 30) };
      const result = await processBrowserImage(file, options);
      const name = result.compressed ? file.name.replace(/\.[^.]+$/, '') + '.jpg' : file.name;
      return { ...result, name, lastModified: file.lastModified, compressed: true };
    }
    case 'compress-buffer-image': {
      const bytes = args[0] instanceof Uint8Array ? args[0] : new Uint8Array(args[0].data ?? args[0]);
      if (native) {
        return invokeNativeImage('compress_buffer', { bytes: Array.from(bytes), name: args[1], fixedWidth: Number(args[2] ?? 2000), quality: Number(args[3] ?? 90) });
      }
      const result = await processBrowserImage(new Blob([bytes as BlobPart]), { operation: 'resize', short_side: Number(args[2] ?? 2000), quality: Number(args[3] ?? 90) });
      return { ...result, name: args[1] };
    }
    case 'get-exif-from-urls':
      return Promise.all((args[0] as string[]).map(async url => {
        try {
          const path = /^(asset:|http:\/\/asset\.localhost)/.test(url) ? decodeURIComponent(new URL(url).pathname) : url;
          const exifData = native ? await invoke('image_info', { path, includeBuffer: false, onChunk: new Channel<ArrayBuffer>() }) : await processBrowserImage(async () => new Blob([await bytesFromSource(path) as BlobPart]), { operation: 'info' });
          return { url, exifData, success: true };
        } catch (error) { return { url, exifData: {}, success: false, error: String(error) }; }
      }));
    case 'imageUrlToBuffer': case 'base64ToBuffer': return bytesFromSource(args[0]);
    case 'save-txt-file': return await saveBytes(new TextEncoder().encode(args[0].content), args[0].defaultFilename ?? '选片清单.txt') ? '导出成功' : '取消导出选片名';
    case 'saveImage': return await saveBytes(await bytesFromSource(args[0]), '图片.png') ? 'success' : 'cancelled';
    case 'copyImageToClipboard':
      if (native) { await writeImage(await bytesFromSource(args[0])); return 'success'; }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Blob([await bytesFromSource(args[0]) as BlobPart], { type: 'image/png' }) })]); return 'success';
    case 'open-folder': return native ? invoke('choose_matching_folder') : chooseMatchingFolder();
    case 'copy-or-move-files': {
      if (!native) return transferMatchedFiles(args[0]);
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
  document.documentElement.dataset.runtime = native ? 'desktop' : 'browser';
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
      const entries = Array.from(event.dataTransfer?.items ?? []).map(item => item.webkitGetAsEntry?.());
      if (entries.some(entry => entry?.isDirectory)) {
        event.preventDefault(); event.stopImmediatePropagation();
        const target = event.target;
        void (async () => {
          const files: File[] = [];
          for (const entry of entries) if (entry) files.push(...await readDroppedEntry(entry));
          const transfer = new DataTransfer();
          for (const file of files) {
            const { path } = registerBrowserFile(file);
            Object.defineProperty(file, 'path', { value: path });
            transfer.items.add(file);
          }
          target?.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer, clientX: event.clientX, clientY: event.clientY }));
        })().catch(error => notify(`拖入文件夹失败：${error}`));
        return;
      }
      for (const file of Array.from(event.dataTransfer?.files ?? [])) {
        if ((file as any).path) continue;
        const { path } = registerBrowserFile(file);
        Object.defineProperty(file, 'path', { value: path });
      }
    }, true);
  }
}
