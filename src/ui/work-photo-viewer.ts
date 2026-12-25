import {imageUrl, originalImageUrl} from '../adapters/image-url';
import type {SocialRuntime} from './social';

export function createWorkPhotoViewer({h, defineComponent, ref, onUnmounted, ImageViewer}:
  Pick<SocialRuntime, 'h' | 'defineComponent' | 'ref' | 'onUnmounted'> & {ImageViewer: any}) {
  return defineComponent({
    name: 'WorkPhotoViewer',
    props: {urls: {type: Array, required: true}, initialIndex: {type: Number, default: 0}},
    emits: ['close'],
    setup(props: {urls: string[]; initialIndex: number}, {emit}: {emit: (event: string) => void}) {
      const thumbnails = props.urls.map(url => imageUrl(url, 400));
      const index = ref(props.initialIndex);
      const state = ref<'previewLoading' | 'previewFailed' | 'preview' | 'loading' | 'original' | 'failed'>('previewLoading');
      const progress = ref('0%');
      const displayed = ref('');
      let pending: XMLHttpRequest | undefined;
      let decoding = '';
      function cancel() {
        const request = pending;
        pending = undefined;
        request?.abort();
        if (decoding) URL.revokeObjectURL(decoding);
        decoding = '';
      }
      function clearPhoto() {
        cancel();
        if (displayed.value) URL.revokeObjectURL(displayed.value);
        displayed.value = '';
      }
      onUnmounted(clearPhoto);
      function load(original: boolean) {
        if (state.value === 'loading' || state.value === 'original') return;
        cancel();
        state.value = original ? 'loading' : 'previewLoading';
        progress.value = '0%';
        const source = props.urls[index.value];
        const request = new XMLHttpRequest();
        pending = request;
        const fail = () => {
          if (pending !== request) return;
          cancel();
          state.value = original ? 'failed' : 'previewFailed';
        };
        request.onprogress = ({loaded, total}) => {
          if (pending !== request) return;
          progress.value = total > 0 ? Math.min(100, Math.floor(loaded * 100 / total)) + '%'
            : (loaded / 1048576).toFixed(1) + ' MB';
        };
        request.onerror = request.ontimeout = fail;
        request.onload = async () => {
          if (pending !== request) return;
          if (request.status !== 200) return fail();
          try {
            progress.value = '100%';
            // Keep the current photo visible until the replacement is decoded.
            decoding = URL.createObjectURL(request.response);
            const image = new Image();
            image.src = decoding;
            await image.decode();
            if (pending !== request) return;
            pending = undefined;
            if (displayed.value) URL.revokeObjectURL(displayed.value);
            displayed.value = decoding;
            decoding = '';
            state.value = original ? 'original' : 'preview';
          } catch {fail();}
        };
        try {
          request.open('GET', original ? originalImageUrl(source) : imageUrl(source, 'imageView2/2/w/2048/h/2048/q/85'));
          request.responseType = 'blob';
          request.send();
        } catch {fail();}
      }
      function select(next: number) {
        clearPhoto();
        index.value = next;
        state.value = 'previewLoading';
        load(false);
      }
      select(props.initialIndex);
      return () => {
        const urls = thumbnails.slice();
        const full = originalImageUrl(props.urls[index.value]);
        const label = /\.preview\.jpg\?/.test(full) && full.includes('watermark/') ? '高清图' : '原图';
        if (displayed.value) urls[index.value] = displayed.value;
        return h(ImageViewer, {
          urlList: urls, initialIndex: props.initialIndex, teleported: true, preparedUrls: true,
          hideOnClickModal: true, showProgress: true, onSwitch: select,
          onClose: () => {clearPhoto(); emit('close');},
        }, {
          default: () => [
            state.value === 'previewLoading' && h('div', {class: 'work-preview-status', role: 'status'}, '大图加载中 ' + progress.value),
            state.value === 'previewFailed' && h('button', {
              class: 'work-preview-status', type: 'button', onClick: () => load(false),
            }, '大图加载失败，重试'),
            h('button', {
              type: 'button', class: 'work-original-button', onClick: () => load(true),
              disabled: state.value === 'loading' || state.value === 'original', 'aria-live': 'polite',
            }, state.value === 'loading' ? label + '加载中 ' + progress.value
              : state.value === 'original' ? '已是' + label : state.value === 'failed' ? label + '加载失败，重试' : '查看' + label),
          ],
          'viewer-error': () => null,
        });
      };
    },
  });
}
