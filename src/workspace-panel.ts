import {apiBase} from './adapters/server';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { chooseFiles, chooseJson, fileUrl, native, notify, saveBytes } from './adapters/native';
import { emptyWorkspace, type Repository } from './local/repository';

export function installWorkspacePanel(repo: Repository, online = false) {
  const panel = document.createElement('dialog'); panel.className = 'local-panel';
  panel.innerHTML = `<header><h2>本地工作区</h2><button class="local-close" aria-label="关闭">×</button></header>
    <p class="local-muted">片刻留光。数据只保存在本机，后端尚未接入。</p>
    <section><h3>工作区数据</h3><p class="local-stats"></p><div class="local-actions"><button data-action="export">导出工作区 JSON</button><button data-action="import">导入工作区 JSON</button></div><p class="local-muted">JSON 包含页面数据及媒体引用，适合同机备份，不包含图片文件。</p></section>
    <section><h3>本地图片工具</h3><p>选择图片，生成预览并导出 JPEG。原始文件保持不变。</p><div class="local-actions"><button data-action="choose">选择图片</button><button data-action="folder">选择文件夹</button></div><div class="local-files"></div><div class="local-options"><label>最长边 <input name="maxWidth" type="number" value="2560" min="128" max="18000"> px</label><label>JPEG 质量 <input name="quality" type="number" value="90" min="1" max="100"></label><label><input name="watermark" type="checkbox"> 叠加 PNG 水印</label><button data-action="watermark">选择水印</button></div><div class="local-actions"><button data-action="export-images" class="local-primary">导出处理后的图片</button><button data-action="open-media">打开媒体目录</button></div><p class="local-export-status" role="status"></p></section>
    <section><h3>本地模式</h3><p class="local-muted">在线账号、短信、支付及云端分享暂不可用。作品、客户、套餐等编辑使用本地数据适配器。</p><div class="local-actions"><button data-action="enter">进入本地工作区</button><button data-action="reset" class="local-danger">清空工作区数据…</button></div></section>`;
  const connection = document.createElement('section');
  const heading = document.createElement('h3'); heading.textContent = online ? '后端连接' : '本地模式';
  const address = document.createElement('input'); address.value = apiBase; address.setAttribute('aria-label', '后端服务地址');
  const connect = document.createElement('button'); connect.textContent = '连接后端';
  connect.onclick = () => {
    const value = address.value.trim().replace(/\/$/, '');
    if (!(value === '/api' || value === 'http://43.142.59.122' || /^https:\/\//.test(value) || /^http:\/\/127\.0\.0\.1:\d+$/.test(value))) {notify('请输入HTTPS服务地址、测试IP地址或本机服务地址'); return;}
    localStorage.setItem('onefolio.apiBase', value); localStorage.setItem('onefolio.mode', 'server');
    if (localStorage.getItem('LOGIN_TOKEN') === 'yingji-local-session') localStorage.removeItem('LOGIN_TOKEN');
    location.reload();
  };
  connection.append(heading, address, connect); panel.querySelector('header')!.after(connection);
  if (online) {
    panel.querySelector('h2')!.textContent = '工作区';
    panel.querySelector('.local-muted')!.textContent = '业务数据保存在 片刻留光 后端，使用账号会话访问。';
    panel.querySelector('[data-action=export]')!.closest('section')!.remove();
    panel.querySelector('[data-action=reset]')!.closest('section')!.remove();
    const offline = document.createElement('button'); offline.textContent = '切换到本地工作区';
    offline.onclick = () => {localStorage.setItem('onefolio.mode', 'local'); localStorage.removeItem('LOGIN_TOKEN'); location.reload();};
    connection.append(offline);
  }
  document.body.append(panel);
  const notices = document.createElement('div'); notices.className = 'local-notices'; notices.setAttribute('role', 'status'); document.body.append(notices);
  window.addEventListener('yingji:notice', (event: Event) => {
    const item = document.createElement('div'); item.textContent = (event as CustomEvent).detail;
    notices.append(item); setTimeout(() => item.remove(), 5500);
  });
  window.addEventListener('unhandledrejection', event => { console.error('[Client]', event.reason); });
  const renderStats = () => { if (panel.querySelector('.local-stats')) panel.querySelector('.local-stats')!.textContent = `作品 ${repo.rows('opus').length} · 选片任务 ${repo.rows('selectPhoto').length} · 客户 ${repo.rows('userCustomer').length} · 档期 ${repo.rows('schedule').length}`; };
  const openPanel = () => { renderStats(); if (!panel.open) panel.showModal(); };
  window.addEventListener('folio:open-workspace', openPanel);
  window.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.code === 'KeyL') {
      event.preventDefault(); if (!event.repeat) openPanel();
    }
  });
  if (native) void listen('open-local-workspace', openPanel);
  panel.querySelector('.local-close')!.addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => { if (event.target === panel) panel.close(); });
  let selected: { path: string; name: string; size: number }[] = [];
  let watermarkPath: string | null = null;
  const renderFiles = () => {
    const list = panel.querySelector('.local-files')!; list.replaceChildren();
    for (const file of selected.slice(0, 20)) {
      const figure = document.createElement('figure'); const image = document.createElement('img');
      image.src = fileUrl(file.path); image.alt = file.name; image.loading = 'lazy';
      const caption = document.createElement('figcaption'); caption.textContent = file.name;
      figure.append(image, caption); list.append(figure);
    }
    if (selected.length > 20) { const more = document.createElement('p'); more.textContent = `另有 ${selected.length - 20} 张图片`; list.append(more); }
  };
  panel.addEventListener('click', async event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-action]');
    if (!button) return;
    button.disabled = true;
    try {
      switch (button.dataset.action) {
        case 'export':
          await saveBytes(new TextEncoder().encode(JSON.stringify(repo.state, null, 2)), `片刻留光工作区-${new Date().toISOString().slice(0, 10)}.json`); break;
        case 'import': {
          const data = await chooseJson(); if (data && confirm('导入将替换当前工作区，请先导出备份。确认继续？')) { repo.replace(data); location.reload(); } break;
        }
        case 'enter': localStorage.setItem('onefolio.mode', 'local'); localStorage.removeItem('yingji.session.disabled'); localStorage.setItem('LOGIN_TOKEN', 'yingji-local-session'); location.hash = '#/home/home-manage'; location.reload(); break;
        case 'reset': if (confirm('确认清空作品、客户、档期等本地数据？已导入的媒体文件不会被删除。')) { repo.replace(emptyWorkspace()); location.reload(); } break;
        case 'choose': case 'folder': selected = await chooseFiles(button.dataset.action === 'folder' ? 'folder' : 'images'); renderFiles(); break;
        case 'watermark': { const result = await chooseFiles('watermark'); if (result) { watermarkPath = result.path; button.textContent = result.name; } break; }
        case 'open-media': if (native) await invoke('open_media_directory'); else notify('媒体保存在此浏览器的 IndexedDB 中。'); break;
        case 'export-images': {
          if (!native) throw new Error('批量导出请在 Tauri 桌面客户端中使用。');
          if (!selected.length) throw new Error('请先选择要处理的图片。');
          const maxDimension = Number(panel.querySelector<HTMLInputElement>('[name=maxWidth]')!.value);
          const quality = Number(panel.querySelector<HTMLInputElement>('[name=quality]')!.value);
          const useWatermark = panel.querySelector<HTMLInputElement>('[name=watermark]')!.checked;
          if (useWatermark && !watermarkPath) throw new Error('请先选择 PNG 水印图片。');
          const status = panel.querySelector('.local-export-status')!; status.textContent = '正在处理图片…';
          const result = await invoke<any>('export_images', { paths: selected.map(file => file.path), maxDimension, quality, watermarkPath: useWatermark ? watermarkPath : null });
          status.textContent = result.canceled ? '已取消导出。' : `已导出 ${result.exported} 张图片${result.failed?.length ? `，${result.failed.length} 张失败：${result.failed.join('；')}` : ''}`;
          break;
        }
      }
      renderStats();
    } catch (error) { notify(error instanceof Error ? error.message : String(error)); }
    finally { button.disabled = false; }
  });
}
