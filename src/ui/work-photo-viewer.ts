import {imageUrl, originalImageUrl} from '../adapters/image-url';
import type {SocialRuntime} from './social';

export function createWorkPhotoViewer({h, defineComponent, ref, onUnmounted, ImageViewer}:
  Pick<SocialRuntime, 'h' | 'defineComponent' | 'ref' | 'onUnmounted'> & {ImageViewer: any}) {
  return defineComponent({
    name: 'WorkPhotoViewer',
    props: {urls: {type: Array, required: true}, initialIndex: {type: Number, default: 0}},
    emits: ['close'],
    setup(props: {urls: string[]; initialIndex: number}, {emit}: {emit: (event: string) => void}) {
      const previews = props.urls.map(url => imageUrl(url, 'imageView2/2/w/2048/h/2048/q/85'));
      const index = ref(props.initialIndex);
      const state = ref<'preview' | 'loading' | 'original' | 'failed'>('preview');
      let pending: HTMLImageElement | undefined;
      function cancel() {
        pending?.removeAttribute('src');
        pending = undefined;
      }
      onUnmounted(cancel);
      async function loadOriginal() {
        if (pending || state.value === 'original') return;
        state.value = 'loading';
        const image = new Image();
        pending = image;
        image.setAttribute('data-onefolio-original', '');
        image.src = originalImageUrl(props.urls[index.value]);
        try {
          await image.decode();
          if (pending === image) state.value = 'original';
        } catch {
          if (pending === image) state.value = 'failed';
        } finally {
          if (pending === image) pending = undefined;
        }
      }
      return () => {
        const urls = previews.slice();
        const full = originalImageUrl(props.urls[index.value]);
        const label = /\.preview\.jpg\?/.test(full) && full.includes('watermark/') ? '高清图' : '原图';
        if (state.value === 'original') urls[index.value] = full;
        return h(ImageViewer, {
          urlList: urls, initialIndex: props.initialIndex, teleported: true, preparedUrls: true,
          hideOnClickModal: true, showProgress: true,
          onSwitch: (next: number) => {cancel(); index.value = next; state.value = 'preview';},
          onClose: () => {cancel(); emit('close');},
        }, {
          default: () => h('button', {
            type: 'button', class: 'work-original-button', onClick: loadOriginal,
            disabled: state.value === 'loading' || state.value === 'original', 'aria-live': 'polite',
          }, {preview: '查看' + label, loading: label + '加载中…', original: '已是' + label, failed: label + '加载失败，重试'}[state.value]),
          'viewer-error': () => h('span', {class: 'work-preview-error'}, '预览暂时不可用'),
        });
      };
    },
  });
}
