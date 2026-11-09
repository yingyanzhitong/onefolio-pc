import {isTauri} from '@tauri-apps/api/core';
import {check, type Update} from '@tauri-apps/plugin-updater';
import {relaunch} from '@tauri-apps/plugin-process';

type UpdateOffer = Pick<Update, 'version' | 'currentVersion' | 'body' | 'download' | 'install' | 'close'>;
type UpdateServices = {check: () => Promise<UpdateOffer | null>; relaunch: () => Promise<void>};

export function createAppUpdater(services: UpdateServices) {
  let offer: UpdateOffer | null = null;
  let checking: Promise<void> | undefined;
  let checkingGeneration = 0;
  let busy = false;
  let installed = false;
  let generation = 0;
  let overlay: HTMLElement | undefined;
  let status: HTMLParagraphElement;
  let notes: HTMLParagraphElement;
  let progress: HTMLProgressElement;
  let action: HTMLButtonElement;
  let close: HTMLButtonElement;
  let previousFocus: Element | null;

  async function releaseOffer() {
    const previous = offer;
    offer = null;
    await previous?.close().catch(error => console.warn('[Updater resource]', error));
  }

  function dismiss() {
    if (busy) return;
    generation++;
    overlay?.remove();
    overlay = undefined;
    document.removeEventListener('keydown', keydown);
    if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    void releaseOffer();
  }

  function keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {event.preventDefault(); dismiss();}
    if (event.key !== 'Tab' || !overlay) return;
    const buttons = [...overlay.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
    const first = buttons[0], last = buttons.at(-1);
    if (!overlay.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first?.focus();}
  }

  function show() {
    if (overlay) return;
    previousFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'app-update-overlay';
    overlay.innerHTML = `<section class="app-update-dialog" role="dialog" aria-modal="true" aria-labelledby="app-update-title">
      <header><h2 id="app-update-title">版本更新</h2><button type="button" class="update-close">关闭</button></header>
      <p class="update-status" role="status" aria-live="polite"></p><p class="update-notes"></p>
      <progress class="update-progress" max="100" hidden aria-label="更新下载进度"></progress>
      <footer><button type="button" class="update-action">立即更新</button></footer></section>`;
    status = overlay.querySelector('.update-status')!;
    notes = overlay.querySelector('.update-notes')!;
    progress = overlay.querySelector('.update-progress')!;
    action = overlay.querySelector('.update-action')!;
    close = overlay.querySelector('.update-close')!;
    close.onclick = dismiss;
    document.body.append(overlay);
    document.addEventListener('keydown', keydown);
    close.focus();
  }

  async function install() {
    if (busy || (!offer && !installed)) return;
    busy = true;
    action.disabled = true;
    close.disabled = true;
    try {
      if (!installed && offer) {
        status.textContent = '正在下载更新…';
        progress.hidden = false;
        progress.removeAttribute('value');
        let downloaded = 0;
        let total = 0;
        await offer.download(event => {
          if (event.event === 'Started') {total = event.data.contentLength || 0; downloaded = 0;}
          if (event.event === 'Progress') {
            downloaded += event.data.chunkLength;
            if (total) {
              const percent = Math.min(100, Math.round(downloaded / total * 100));
              progress.value = percent;
              status.textContent = `正在下载更新 ${percent}%`;
            }
          }
        }, {timeout: 120_000});
        status.textContent = '正在安装更新…';
        progress.value = 100;
        await offer.install({restartAfterInstall: true});
        installed = true;
      }
      status.textContent = '更新已安装，正在重新启动…';
      await services.relaunch();
    } catch (error) {
      status.textContent = `${installed ? '更新已安装，重启失败' : '更新失败'}。${String(error)}`;
      progress.hidden = true;
      action.textContent = installed ? '重新启动' : '重新检查';
      action.onclick = installed ? () => void install() : () => void checkForUpdate(true);
      if (!installed) await releaseOffer();
    } finally {
      busy = false;
      action.disabled = false;
      close.disabled = false;
    }
  }

  function checkForUpdate(manual = false): Promise<void> {
    if (busy) return Promise.resolve();
    if (installed) {
      show();
      status.textContent = '更新已安装，可以重新启动软件。';
      action.textContent = '重新启动';
      action.onclick = () => void install();
      return Promise.resolve();
    }
    if (manual) {
      show();
      status.textContent = '正在检查 Gitee 版本…';
      notes.textContent = '';
      progress.hidden = true;
      action.hidden = true;
    }
    if (checking) return checkingGeneration === generation ? checking : checking.then(() => checkForUpdate(manual));
    const current = generation;
    checkingGeneration = current;
    checking = (async () => {
      await releaseOffer();
      try {
        const result = await services.check();
        if (current !== generation) {await result?.close(); return;}
        offer = result;
        if (!offer) {
          if (overlay) {status.textContent = `当前已是最新版本 ${__APP_VERSION__}`; notes.textContent = '';}
          return;
        }
        show();
        status.textContent = `发现新版本 ${offer.version}，当前版本 ${offer.currentVersion}`;
        notes.textContent = offer.body || '更新包含功能改进和问题修复。';
        progress.hidden = true;
        action.hidden = false;
        action.textContent = '立即更新';
        action.onclick = () => void install();
        action.focus();
      } catch (error) {
        if (current === generation && overlay) {
          status.textContent = `检查更新失败。${String(error)}`;
          action.hidden = false;
          action.textContent = '重试';
          action.onclick = () => void checkForUpdate(true);
        }
        console.warn('[Updater check]', error);
      }
    })().finally(() => {checking = undefined;});
    return checking;
  }
  return {check: checkForUpdate};
}

const updater = createAppUpdater({check: () => check({timeout: 15_000, headers: {'Cache-Control': 'no-cache'}}), relaunch});
export async function checkAppUpdate(manual = true) {
  if (isTauri() && !window.__YINGJI_SMOKE__) await updater.check(manual);
  return {hasUpdate: false, app: null, business: null, currentVersion: __APP_VERSION__};
}
