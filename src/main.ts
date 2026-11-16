import {installTheme, mountThemeSwitch} from './theme';
import {mountWechatLogin} from './adapters/wechat-login';
import {mountStorage} from './adapters/storage';
import {checkAppUpdate} from './adapters/updater';
import './adapters/updater.css';
import {isRawFile, WORK_IMAGE_ACCEPT} from './adapters/raw-formats';
import {imageUrl} from './adapters/image-url';
import {installSelection} from './adapters/selection';
import { invoke } from '@tauri-apps/api/core';
import {listen} from '@tauri-apps/api/event';
import { getCurrentWindow } from '@tauri-apps/api/window';
import {createServerApi, installServerMedia, serverMode, serverRequest, apiBase} from './adapters/server';
import {createScheduleApi} from './adapters/schedules';
import * as schedule from './domain/schedule';
import { createLocalApi } from './local/api';
import { Repository } from './local/repository';
import { fileUrl, installNativeBridge, native, notify } from './adapters/native';
import { hydrateMedia, installLocalCos } from './local/media';
import { installNotices, installNavigation } from './shell';
import './shell.css';
import {installElementSystem} from './ui/element-system';
import './ui/element-message-box.css';
import './ui/element-message.css';
import './ui/element-system.css';
import './ui/page-layout.css';
import './ui/selection-reference.css';

async function start() {
  window.__ONEFOLIO_INSTALL_UI__ = installElementSystem;
  window.__ONEFOLIO_IMAGE_URL__ = imageUrl;
  window.__ONEFOLIO_RAW__ = {isRawFile, accept: WORK_IMAGE_ACCEPT};
  installSelection();
  window.__YINGJI_SMOKE__ = native ? await invoke<boolean>('smoke_mode') : false;
  if (window.__YINGJI_SMOKE__) await invoke('smoke_trace', { message: 'startup' });
  installTheme();
  window.__ONEFOLIO_THEME_MOUNT__ = mountThemeSwitch;
  installNativeBridge();
  if (!native) {
    const filing = document.createElement('footer');
    filing.className = 'site-filing';
    const link = document.createElement('a');
    link.href = 'https://beian.miit.gov.cn/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '粤ICP备2026133185号-3';
    filing.append(link);
    document.body.append(filing);
  }
  if (native) await listen('check-app-update', () => void checkAppUpdate(true));
  window.__ONEFOLIO_WECHAT_MOUNT__ = mountWechatLogin;
  window.__ONEFOLIO_STORAGE_MOUNT__ = mountStorage;
  const online = serverMode && !window.__YINGJI_SMOKE__;
  window.__ONEFOLIO_SERVER__ = online;
  window.__ONEFOLIO_SYSTEM_ASSET_URL__ = name => online
    ? `${apiBase}/v1/public/system-assets/${encodeURIComponent(name)}`
    : new URL("../public/renderer/assets/default-water-maker-Cry8gsO9.png", import.meta.url).href;
  if (online) installServerMedia();
  else {await hydrateMedia(); installLocalCos();}
  let backupQueue = Promise.resolve();
  const repo = new Repository(localStorage, native ? state => {
    const content = JSON.stringify(state);
    backupQueue = backupQueue.then(() => invoke<void>('save_workspace', { content })).catch(error => notify(`工作区备份失败：${error}`));
  } : undefined);
  if (!online && !localStorage.getItem('yingji.session.disabled')) localStorage.setItem('LOGIN_TOKEN', 'yingji-local-session');
  if (online && !/^[a-f0-9]{64}$/.test(localStorage.getItem('LOGIN_TOKEN') || '')) localStorage.removeItem('LOGIN_TOKEN');
  const today = new Date();
  localStorage.setItem('vipTipClosedDate', `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`);
  window.__YINGJI_LOCAL_REQUEST__ = online ? createScheduleApi(createServerApi(), serverRequest) : createLocalApi(repo, notify);
  window.__ONEFOLIO_SCHEDULE__ = schedule;
  window.__YINGJI_LOCAL_STATE__ = repo;
  installNotices();
  window.__ONEFOLIO_NAVIGATION__ = installNavigation;
  if (!location.hash || location.hash === '#/') location.hash = '#/home/home-manage';
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.type = 'module'; script.src = `${import.meta.env.BASE_URL}renderer/assets/index-H5P69xwE.js`;
    script.onload = () => resolve(); script.onerror = () => reject(new Error('原版界面资源加载失败。'));
    document.head.append(script);
  });
  window.__YINGJI_READY__ = true;
  if (native && !window.__YINGJI_SMOKE__) void checkAppUpdate(false);
  if (window.__YINGJI_SMOKE__) {
    setTimeout(async () => {
      try {
        const result = await invoke('native_smoke_test');
        await invoke('smoke_trace', { message: 'fixtures ready' });
        const output = (result as any).output;
        const image = await window.ipcRenderer.invoke('get-image-info', output);
        await invoke('smoke_trace', { message: 'image info ready' });
        if (image.width !== 320 || image.height !== 240 || !(image.buffer instanceof Uint8Array)) throw new Error('原生图片 IPC 契约验证失败。');
        const thumbnail = await window.ipcRenderer.invoke('generate-thumbnail', output);
        const thumbnailResponse = await fetch(fileUrl(thumbnail));
        if (!thumbnailResponse.ok || (await thumbnailResponse.arrayBuffer()).byteLength === 0) throw new Error('缩略图资源协议验证失败。');
        await invoke('smoke_trace', { message: 'thumbnail ready' });
        const compressed = await window.ipcRenderer.invoke('compress-image', output, 160, 85);
        if (Math.min(compressed.width, compressed.height) !== 160 || !(compressed.buffer instanceof Uint8Array)) throw new Error('原生压缩 IPC 契约验证失败。');
        const bufferCompressed = await window.ipcRenderer.invoke('compress-buffer-image', image.buffer, 'fixture.jpg', 160, 85);
        if (Math.min(bufferCompressed.width, bufferCompressed.height) !== 160 || !(bufferCompressed.buffer instanceof Uint8Array)) throw new Error('原生缓冲区压缩契约验证失败。');
        const exif = await window.ipcRenderer.invoke('get-exif-from-urls', [output]);
        if (!exif[0]?.success || exif[0].exifData.width !== 320) throw new Error('原生图片元数据契约验证失败。');
        const win = getCurrentWindow();
        const sizes = [];
        for (const expected of [{ width: 1442, height: 900 }, { width: 480, height: 630 }, { width: 1442, height: 900 }]) {
          await window.ipcRenderer.invoke('setWindowSize', expected);
          let size = (await win.innerSize()).toLogical(await win.scaleFactor());
          for (let i = 0; i < 20 && (Math.abs(size.width - expected.width) > 1 || Math.abs(size.height - expected.height) > 1); i++) {
            await new Promise(resolve => setTimeout(resolve, 50));
            size = (await win.innerSize()).toLogical(await win.scaleFactor());
          }
          if (Math.abs(size.width - expected.width) > 1 || Math.abs(size.height - expected.height) > 1 || await win.isVisible()) throw new Error('原生登录窗口尺寸或后台运行契约验证失败。');
          sizes.push([size.width, size.height]);
        }
        const imageBenchmark = [];
        await invoke('smoke_trace', { message: 'hidden window checks ready' });
        for (const fixture of (result as any).benchmarkFixtures ?? []) {
          const samples = [];
          for (let index = 0; index < ((result as any).benchmarkSamples ?? 6); index++) {
            await invoke('smoke_trace', { message: `${fixture.name} sample ${index} begin` });
            const started = performance.now();
            const encoded = await window.ipcRenderer.invoke('compress-image', fixture.path, 2000, 90);
            const elapsedMs = performance.now() - started;
            await invoke('smoke_trace', { message: `${fixture.name} sample ${index} returned` });
            let checksum = 2166136261;
            for (const byte of encoded.buffer as Uint8Array) checksum = Math.imul(checksum ^ byte, 16777619) >>> 0;
            const fnv1a = checksum.toString(16).padStart(8, '0');
            samples.push({ elapsedMs, width: encoded.width, height: encoded.height, size: encoded.size, fnv1a });
          }
          imageBenchmark.push({ name: fixture.name, samples });
        }
        await invoke('finish_smoke_test', { result: { native: result, bridge: { dimensions: [image.width, image.height], bytes: image.buffer.length, thumbnail: true, uploadShortSide: Math.min(compressed.width, compressed.height) }, hiddenWindowSizes: sizes, imageBenchmark, page: document.body.innerText, error: null } });
      } catch (error) { await invoke('finish_smoke_test', { result: { error: String(error) } }); }
    }, 2000);
  }
}
start().catch(error => {
  console.error('[Startup]', error);
  if (window.__YINGJI_SMOKE__) {
    void invoke('finish_smoke_test', { result: { error: `启动失败 ${String(error)}` } });
    return;
  }
  const root = document.getElementById('app')!;
  root.replaceChildren();
  const title = document.createElement('h1'); title.textContent = '客户端启动失败';
  const detail = document.createElement('p'); detail.textContent = String(error);
  const retry = document.createElement('button'); retry.textContent = '重新加载'; retry.onclick = () => location.reload();
  root.append(title, detail, retry);
  if (native) void window.ipcRenderer?.invoke('window-ready');
});
