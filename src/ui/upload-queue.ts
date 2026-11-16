import './upload-queue.css';
import {activeUploadProgress} from '../domain/upload-progress';

type FileRow = Record<string, any>;

export function createUploadQueuePanel(runtime: Record<string, any>) {
  const {h, defineComponent, ref, Button, ButtonGroup} = runtime;
  const errorText = (file: FileRow) => String(file.error?.message || file.error?.msg || file.errorMessage || file.error?.data?.msg || '上传未完成，请重试');
  return defineComponent({
    name: 'UploadQueuePanel',
    props: {files: Array, tabs: Array, active: Number, status: Function, formatSize: Function},
    emits: ['change', 'retry', 'remove', 'retryAll', 'removeAll', 'export', 'close'],
    setup(props: Record<string, any>, {emit}: {emit: (event: string, ...args: any[]) => void}) {
      const ready = ref(false), loadError = ref(false);
      let components: Record<string, any>;
      async function load() {
        loadError.value = false;
        try {components = await runtime.loadAdminComponents(); ready.value = true;}
        catch {loadError.value = true;}
      }
      void load();
      const button = (label: string, event: string, options: Record<string, any> = {}) =>
        h(Button, {...options, onClick: () => emit(event)}, {default: () => label});
      return () => {
        const files: FileRow[] = props.files || [], failed = props.active === 2;
        const columns = () => [
          h(components.Column, {label: '文件名称', minWidth: 300}, {default: ({row}: {row: FileRow}) => h('div', {class: 'upload-task-file'}, [
            h('span', {class: 'upload-task-filename', title: row.name}, row.name),
            row.progress === '上传失败' && h('span', {class: 'upload-task-reason', title: errorText(row)}, errorText(row)),
          ])}),
          h(components.Column, {label: '大小', width: 96}, {default: ({row}: {row: FileRow}) => h('span', {class: 'upload-task-size'}, row.size ? props.formatSize(row.size) : '—')}),
          h(components.Column, {label: '状态', width: 150}, {default: ({row}: {row: FileRow}) => {
            const progress = activeUploadProgress(row);
            return h('div', {class: 'upload-task-state'}, [
            h('span', {class: ['upload-task-status', row.progress === '上传失败' ? 'is-error' : row.progress === 100 && row.imageUrl ? 'is-complete' : 'is-pending']}, props.status(row)),
            progress && h('progress', {class: 'queue-file-progress', value: progress.indeterminate ? undefined : progress.percentage, max: 100, 'aria-label': `${row.name}上传进度`}),
          ]);}}),
          h(components.Column, {label: '操作', width: 128, align: 'right'}, {default: ({row}: {row: FileRow}) => h('div', {class: 'upload-task-row-actions'}, [
            row.progress === '上传失败' && h(Button, {link: true, type: 'primary', onClick: () => emit('retry', row)}, {default: () => '重试'}),
            row.progress !== 100 && h(Button, {link: true, type: 'danger', onClick: () => emit('remove', row)}, {default: () => row.progress === '上传失败' ? '移除' : '取消'}),
            row.progress === 100 && h('span', {class: 'upload-task-size'}, '—'),
          ])}),
        ];
        return h('section', {class: 'upload-task-panel'}, [
          h('div', {class: 'upload-task-toolbar'}, [
            h(ButtonGroup, {class: 'upload-task-tabs', role: 'group', 'aria-label': '上传任务分类'}, {default: () => (props.tabs || []).map((tab: FileRow, index: number) =>
              h(Button, {type: props.active === index ? 'primary' : 'default', 'aria-pressed': String(props.active === index), onClick: () => emit('change', index)}, {default: () => [h('span', tab.label), h('span', {class: 'upload-task-count'}, tab.value)]}))}),
            h('div', {class: 'upload-task-actions'}, [
              failed && files.length > 0 && button('全部重试', 'retryAll', {type: 'primary'}),
              failed && files.length > 0 && button('导出 TXT', 'export'),
              files.length > 0 && props.active !== 1 && button(failed ? '清除失败' : '全部取消', 'removeAll', {text: true}),
            ]),
          ]),
          failed && files.length > 0 && h('p', {class: 'upload-task-summary'}, `${files.length} 个文件未上传成功，可查看原因后重试。`),
          !ready.value ? h('div', {class: 'upload-task-loading'}, loadError.value
            ? [h('p', '上传列表加载失败'), h(Button, {onClick: load}, {default: () => '重新加载'})] : '正在加载上传列表…')
            : h(components.Table, {data: files, border: false, maxHeight: 360, class: 'upload-task-table', rowKey: (row: FileRow) => row._uploadId || row.file || row.name,
                emptyText: failed ? '暂无失败文件' : props.active === 1 ? '暂无已完成文件' : '暂无正在上传的文件'}, {default: columns}),
          h('footer', {class: 'upload-task-footer'}, [h('span', `共 ${files.length} 个文件`), button('关闭', 'close', {'aria-label': '关闭上传列表'})]),
        ]);
      };
    },
  });
}

export function createImageUploadProgress(runtime: Record<string, any>) {
  const {h, defineComponent} = runtime;
  return defineComponent({
    name: 'ImageUploadProgress',
    props: {file: Object},
    setup(props: {file: FileRow}) {
      return () => {
        const file = props.file, state = activeUploadProgress(file);
        if (!file._uploadId || file.isCanceled || !state) return null;
        return h('div', {class: ['image-upload-progress', 'selection-image-progress'], 'data-phase': state.phase}, [
          h('progress', {max: 100, value: state.indeterminate ? undefined : state.percentage, 'aria-label': `${file.name}上传进度`}),
          h('span', state.label),
        ]);
      };
    },
  });
}
