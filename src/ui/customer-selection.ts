import {customerSelectionRequest, SelectionRequestError} from '../adapters/customer-selection';
import {restoreSelectionDraft, selectionExtra, selectionPayload, selectionStatuses, type SelectionDraft, type SelectionPhoto, type SelectionProject} from '../domain/selection';
import {mountThemeSwitch} from '../theme';
import './customer-selection.css';

export function createCustomerSelection(runtime: Record<string, any>) {
  const {h, defineComponent, Button, Input, Dialog, onUnmounted} = runtime;
  const ref: <T>(value: T) => {value: T} = runtime.ref;
  return defineComponent({
    name: 'CustomerSelection',
    setup() {
      let key = '', access = '', initialized = false, sequence = 0, controller: AbortController | undefined;
      const project = ref(null as SelectionProject | null), photos = ref([] as SelectionPhoto[]), type = ref(0);
      const loading = ref(false), saving = ref(false), locked = ref(false), error = ref(''), notice = ref(''), password = ref('');
      const preview = ref(null as SelectionPhoto | null), note = ref(''), labels = ref([] as string[]), downloading = ref('');
      const draft = ref({ids: [], notes: {}, labels: {}, requestKey: '', expiresAt: 0, revision: '', round: ''} as SelectionDraft);
      let themeControl: ReturnType<typeof mountThemeSwitch>;
      const storageKey = () => 'onefolio.selection.draft.' + key;
      const api = <T>(suffix = '', body?: unknown, signal?: AbortSignal) => customerSelectionRequest<T>(key, suffix, access, body, signal);
      const persist = () => {
        draft.value.expiresAt = Date.now() + 7 * 86400000;
        try {localStorage.setItem(storageKey(), JSON.stringify(draft.value));}
        catch {notice.value = '浏览器无法保存草稿，请保持页面打开并及时提交。';}
      };
      async function load(reset = true, nextType = type.value) {
        if (!/^[a-f0-9]{32}$/.test(key)) {error.value = '选片链接无效，请联系摄影师重新分享'; return;}
        if (!reset && (loading.value || !project.value?.hasMore)) return;
        controller?.abort(); controller = new AbortController();
        const request = ++sequence;
        loading.value = true; error.value = '';
        try {
          const page = reset ? 1 : project.value!.page + 1;
          const data = nextType === 1
            ? await api<SelectionProject>('/photos', {page, ids: draft.value.ids}, controller.signal)
            : await api<SelectionProject>(`?page=${page}&type=${nextType}`, undefined, controller.signal);
          if (request !== sequence) return;
          if (!initialized || data.status !== 2 || draft.value.round !== data.round) {
            let saved: unknown = null;
            try {saved = JSON.parse(localStorage.getItem(storageKey()) || 'null');} catch {}
            draft.value = restoreSelectionDraft(saved, data);
            initialized = true;
          } else if (draft.value.revision !== data.revision) {
            draft.value.revision = data.revision; draft.value.requestKey = '';
            notice.value = '项目设置已更新，请核对可选张数和下载规则。';
          }
          project.value = data; locked.value = false; type.value = nextType;
          photos.value = reset ? data.items : [...photos.value, ...data.items];
        } catch (failure) {
          if (request !== sequence || controller.signal.aborted) return;
          if (failure instanceof SelectionRequestError && ['SELECTION_PASSWORD_REQUIRED', 'SELECTION_PASSWORD_INVALID'].includes(failure.code)) {
            access = ''; project.value = null; photos.value = []; preview.value = null; locked.value = true;
          } else error.value = failure instanceof Error ? failure.message : '选片加载失败，请重试';
        } finally {if (request === sequence) loading.value = false;}
      }
      async function unlock() {
        if (loading.value) return;
        loading.value = true; error.value = '';
        try {
          const result = await api<{accessToken: string; expiresAt: number}>('/unlock', {password: password.value});
          access = result.accessToken; password.value = '';
          try {localStorage.setItem('onefolio.selection.access.' + key, JSON.stringify(result));}
          catch {notice.value = '浏览器无法记住访问密码，本次选片可以继续。';}
          await load();
        } catch (failure) {error.value = failure instanceof Error ? failure.message : '验证失败';}
        finally {loading.value = false;}
      }
      function toggle(photo: SelectionPhoto) {
        if (project.value?.status !== 2 || type.value === 2 || saving.value) return;
        const ids = draft.value.ids;
        draft.value.ids = ids.includes(photo.id) ? ids.filter(id => id !== photo.id) : [...ids, photo.id];
        if (!draft.value.ids.includes(photo.id)) {delete draft.value.notes[photo.id]; delete draft.value.labels[photo.id];}
        draft.value.requestKey = ''; persist();
      }
      function open(photo: SelectionPhoto) {
        preview.value = photo; note.value = draft.value.notes[photo.id] ?? photo.note;
        labels.value = [...(draft.value.labels[photo.id] ?? photo.labels)];
      }
      function closePreview() {preview.value = null;}
      function saveNote() {
        const photo = preview.value;
        if (!photo || project.value?.status !== 2 || saving.value) return;
        if (!draft.value.ids.includes(photo.id)) draft.value.ids.push(photo.id);
        draft.value.notes[photo.id] = note.value;
        draft.value.labels[photo.id] = [...labels.value];
        draft.value.requestKey = ''; persist(); preview.value = null;
      }
      async function clear() {
        try {await window.__ONEFOLIO_UI__.confirm({title: '清空已选照片', message: '清空本机草稿中的选择、备注和标记？'});}
        catch {return;}
        draft.value = {...draft.value, ids: [], notes: {}, labels: {}, requestKey: ''}; persist();
        if (type.value === 1) void load(true, 1);
      }
      async function submit() {
        const config = project.value;
        if (!config || config.status !== 2 || !draft.value.ids.length || saving.value) return;
        saving.value = true;
        const extra = selectionExtra(draft.value.ids.length, config.optionalTotal, config.addPhotoAmount);
        try {
          await window.__ONEFOLIO_UI__.confirm({title: '确认提交选片', confirmButtonText: '提交选片',
            message: `已选 ${draft.value.ids.length} 张照片${extra.total ? `，其中加选 ${extra.total} 张，加片金额 ¥${extra.amount.toFixed(2)}，请与摄影师核对` : ''}。提交后将进入精修，继续修改需要摄影师重新开放选片。`});
        } catch {saving.value = false; return;}
        try {
          draft.value.requestKey ||= crypto.randomUUID(); persist();
          await api('/submit', selectionPayload(draft.value, config));
          localStorage.removeItem(storageKey()); initialized = false;
          await load(true, 1); notice.value = '选片已提交，摄影师可以查看您的备注和标记。';
        } catch (failure) {error.value = failure instanceof Error ? failure.message : '提交失败，草稿已保留，请重试';}
        finally {saving.value = false;}
      }
      function canDownload(photo: SelectionPhoto) {
        const config = project.value;
        return !!config && (type.value === 2 ? config.status >= 4 && config.allowDownloadJx === 1
          : config.allowDownloadDp === 1 || config.allowDownloadDp === 2 && photo.selected);
      }
      async function download(photo: SelectionPhoto) {
        if (!canDownload(photo) || downloading.value) return;
        downloading.value = photo.id;
        try {
          const result = await api<{url: string; name: string}>('/download', {id: photo.id});
          const response = await fetch(result.url, {credentials: 'omit'});
          if (!response.ok) throw new Error('图片下载失败，请重试');
          const url = URL.createObjectURL(await response.blob()), anchor = document.createElement('a');
          anchor.href = url; anchor.download = result.name || photo.name; anchor.click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        } catch (failure) {error.value = failure instanceof Error ? failure.message : '下载失败';}
        finally {downloading.value = '';}
      }
      const stopRoute = runtime.router.afterEach((to: Record<string, any>) => {
        if (to.path.startsWith('/selection/') && String(to.params.key) !== key) initialize(String(to.params.key));
      });
      function initialize(nextKey: string) {
        sequence++; controller?.abort(); key = nextKey; access = ''; initialized = false;
        project.value = null; photos.value = []; preview.value = null; type.value = 0; error.value = ''; notice.value = ''; locked.value = false;
        try {const saved = JSON.parse(localStorage.getItem('onefolio.selection.access.' + key) || 'null'); if (saved?.expiresAt > Date.now() / 1000) access = saved.accessToken; } catch {}
        void load();
      }
      const keydown = (event: KeyboardEvent) => {
        if (!preview.value || /INPUT|TEXTAREA/.test((event.target as HTMLElement)?.tagName)) return;
        const index = photos.value.findIndex(photo => photo.id === preview.value!.id);
        if (event.key === 'ArrowLeft' && index > 0) {event.preventDefault(); open(photos.value[index - 1]);}
        if (event.key === 'ArrowRight' && index + 1 < photos.value.length) {event.preventDefault(); open(photos.value[index + 1]);}
      };
      window.addEventListener('keydown', keydown);
      initialize(String((runtime.useRoute() as any).params.key));
      onUnmounted(() => {sequence++; controller?.abort(); stopRoute(); themeControl?.(); window.removeEventListener('keydown', keydown);});
      const button = (text: string, props: Record<string, any>) => h(Button, props, {default: () => text});
      const watermark = () => {
        const config = project.value?.watermark;
        return config?.content ? h('div', {class: 'customer-watermark', 'aria-hidden': true, style: {opacity: config.opacity, fontSize: 10 + config.size / 3 + 'px'}},
          Array.from({length: 9}, () => config.type === 2 ? h('img', {src: config.content, alt: ''}) : h('span', config.content))) : null;
      };
      const picture = (photo: SelectionPhoto) => h('div', {class: 'customer-picture', onContextmenu: (event: Event) => {if (!project.value?.screenshotAllowed) event.preventDefault();}}, [
        h('img', {src: photo.url, alt: photo.name, loading: 'lazy', draggable: false}), watermark(),
      ]);
      return () => h('main', {class: 'customer-selection', 'aria-busy': loading.value}, [
        h('header', {class: 'customer-topbar'}, [h('a', {class: 'customer-brand', href: location.href}, [
          h('img', {src: new URL('brand/pianke-liuguang-128.png', document.baseURI).href, alt: ''}), h('span', '片刻留光'),
        ]), h('div', {class: 'customer-theme', ref: (host: HTMLElement | null) => {if (host && !themeControl) themeControl = mountThemeSwitch(host);}})]),
        h('div', {class: 'customer-content'}, [
          locked.value ? h('section', {class: 'customer-unlock'}, [h('h1', '密码访问'), h('p', '请输入摄影师提供的选片密码。'),
            h(Input, {modelValue: password.value, 'onUpdate:modelValue': (value: string) => password.value = value, type: 'password', showPassword: true,
              placeholder: '选片密码', maxlength: 18, onKeydown: (event: KeyboardEvent) => {if (event.key === 'Enter') void unlock();}}),
            button('进入选片', {type: 'primary', loading: loading.value, onClick: unlock}),
          ]) : project.value ? [
            h('section', {class: 'customer-heading'}, [h('div', [h('h1', project.value.name), h('p', project.value.home.name)]),
              h('span', {class: 'customer-status'}, selectionStatuses[project.value.status]), button('刷新', {loading: loading.value, onClick: () => load(true)})]),
            h('p', {class: 'customer-description'}, project.value.remarks || '点击照片查看大图，选择需要精修的照片。'),
            h('p', {class: 'customer-summary'}, `共 ${project.value.originalTotal} 张底片 · 可选 ${project.value.optionalTotal || '不限'} 张 · 加片 ¥${project.value.addPhotoAmount}/张`),
            !project.value.screenshotAllowed && h('p', {class: 'customer-muted'}, '图片仅供选片，请勿截图或传播。'),
            h('div', {class: 'customer-toolbar'}, [
              h(runtime.ButtonGroup, {}, {default: () => [[0, '全部底片'], [1, '已选照片'], ...(project.value!.status >= 4 ? [[2, '精修照片']] : [])].map(([value, label]) =>
                button(String(label), {type: type.value === value ? 'primary' : 'default', 'aria-pressed': type.value === value, disabled: saving.value,
                  onClick: () => load(true, Number(value))}))}),
              h('span', `${type.value === 2 ? project.value.retouchedTotal + ' 张精修' : '已选 ' + draft.value.ids.length + ' 张'}`),
            ]),
            project.value.downloadUrl && h('section', {class: 'customer-delivery'}, [h('span', '底片网盘交付'),
              button('复制网盘链接', {onClick: async () => {try {await navigator.clipboard.writeText(project.value!.downloadUrl + (project.value!.extractedCode ? '\n提取码 ' + project.value!.extractedCode : '')); notice.value = '网盘链接已复制';} catch {error.value = '复制失败，请手动复制：' + project.value!.downloadUrl;}}})]),
            h('div', {class: 'customer-photo-grid'}, photos.value.filter(photo => type.value !== 1 || draft.value.ids.includes(photo.id)).map(photo => h('article', {class: ['customer-photo', {'is-selected': draft.value.ids.includes(photo.id)}], key: photo.id}, [
              h('button', {class: 'customer-photo-preview', 'aria-label': '查看 ' + photo.name, onClick: () => open(photo)}, [picture(photo)]),
              h('div', {class: 'customer-photo-meta'}, [h('span', {title: photo.name}, photo.name),
                project.value!.status === 2 && type.value !== 2 ? button(draft.value.ids.includes(photo.id) ? '已选' : '选择', {
                  type: draft.value.ids.includes(photo.id) ? 'primary' : 'default', plain: true, 'aria-pressed': draft.value.ids.includes(photo.id), disabled: saving.value, onClick: () => toggle(photo),
                }) : photo.selected ? h('span', {class: 'customer-selected-label'}, '已选') : null]),
              (draft.value.notes[photo.id] || photo.note) && h('p', {class: 'customer-photo-note'}, draft.value.notes[photo.id] ?? photo.note),
              (draft.value.labels[photo.id] ?? photo.labels).length > 0 && h('div', {class: 'customer-photo-labels'}, (draft.value.labels[photo.id] ?? photo.labels).map(label => h('span', label))),
            ]))),
            !photos.value.length && !loading.value && h('p', {class: 'customer-empty'}, type.value === 1 ? '还没有选择照片' : '暂时没有照片'),
            project.value.hasMore && button('加载更多', {class: 'customer-load-more', loading: loading.value, onClick: () => load(false)}),
            h('footer', {class: 'customer-selection-footer'}, [
              h('div', [h('strong', `已选 ${draft.value.ids.length} 张`), h('span', project.value.status === 2
                ? (() => {const extra = selectionExtra(draft.value.ids.length, project.value!.optionalTotal, project.value!.addPhotoAmount); return extra.total ? `加选 ${extra.total} 张 · 加片金额 ¥${extra.amount.toFixed(2)}` : '草稿自动保存在当前浏览器';})()
                : '选片已提交，修改请联系摄影师重新开放')]),
              project.value.status === 2 && h('div', [button('清空已选', {disabled: saving.value || !draft.value.ids.length, onClick: clear}),
                button('提交选片', {type: 'primary', loading: saving.value, disabled: !draft.value.ids.length, onClick: submit})]),
            ]),
          ] : h('p', {class: 'customer-empty', role: 'status'}, loading.value ? '正在加载选片项目…' : '选片项目暂不可用'),
          error.value && h('section', {class: 'customer-error', role: 'alert'}, [h('span', error.value), !locked.value && button('重试', {onClick: () => load(true)})]),
          notice.value && h('p', {class: 'customer-notice', role: 'status'}, notice.value),
        ]),
        h(Dialog, {modelValue: !!preview.value, title: preview.value?.name || '照片预览', width: 'min(960px, calc(100vw - 32px))', alignCenter: true,
          class: 'customer-preview-dialog', closeOnClickModal: false, 'onUpdate:modelValue': (value: boolean) => {if (!value) closePreview();}}, {
          default: () => preview.value && h('div', {class: 'customer-preview-layout'}, [picture(preview.value), h('aside', [
            h('div', {class: 'customer-preview-navigation'}, [button('上一张', {disabled: photos.value[0]?.id === preview.value!.id, onClick: () => open(photos.value[photos.value.findIndex(photo => photo.id === preview.value!.id) - 1])}),
              button('下一张', {disabled: photos.value.at(-1)?.id === preview.value!.id, onClick: () => open(photos.value[photos.value.findIndex(photo => photo.id === preview.value!.id) + 1])})]),
            project.value?.noteEnabled && (project.value.status === 2 && type.value !== 2
              ? [h('label', {for: 'selection-photo-note'}, '照片备注'), h(Input, {id: 'selection-photo-note', type: 'textarea', rows: 4, maxlength: 500, showWordLimit: true,
                modelValue: note.value, 'onUpdate:modelValue': (value: string) => note.value = value})]
              : note.value && h('p', {class: 'customer-preview-note'}, note.value)),
            project.value?.labelEnabled && (project.value.status === 2 && type.value !== 2 ? h('div', {class: 'customer-label-options'}, project.value.labels.map(label => button(label, {
              plain: true, type: labels.value.includes(label) ? 'primary' : 'default', 'aria-pressed': labels.value.includes(label),
              disabled: project.value!.status !== 2 || type.value === 2, onClick: () => {labels.value = labels.value.includes(label) ? labels.value.filter(item => item !== label) : [...labels.value, label];},
            }))) : labels.value.length > 0 && h('div', {class: 'customer-photo-labels'}, labels.value.map(label => h('span', label)))),
            project.value?.status === 2 && type.value !== 2 && button(project.value.noteEnabled || project.value.labelEnabled ? '保存备注并选中' : draft.value.ids.includes(preview.value.id) ? '取消选择' : '选择照片', {
              type: 'primary', disabled: saving.value, onClick: () => {if (project.value!.noteEnabled || project.value!.labelEnabled) saveNote(); else {toggle(preview.value!); closePreview();}},
            }),
            canDownload(preview.value) && button('下载照片', {loading: downloading.value === preview.value.id, onClick: () => download(preview.value!)}),
          ])]),
        }),
      ]);
    },
  });
}
