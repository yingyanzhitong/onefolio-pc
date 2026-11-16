import {processBrowserImage, type ImageResult} from './wasm-images';

let queue = Promise.resolve();
export function processRawImage(source: () => Promise<Blob>, options: {preview?: boolean; shortSide?: number; quality?: number; signal?: AbortSignal} = {}): Promise<ImageResult> {
  const task = queue.then(async () => {
    options.signal?.throwIfAborted();
    const blob = await source();
    if (blob.size > 100 * 1024 * 1024) throw new Error('RAW 文件不能超过 100 MB。');
    const bytes = new Uint8Array(await blob.arrayBuffer());
    options.signal?.throwIfAborted();
    const worker = new Worker(new URL('./raw-worker.ts', import.meta.url), {type: 'module'});
    let abort: () => void = () => {};
    let timer: ReturnType<typeof setTimeout> | undefined;
    let image: ImageResult;
    try {
      image = await new Promise<ImageResult>((resolve, reject) => {
        abort = () => reject(new DOMException('已取消 RAW 处理', 'AbortError'));
        options.signal?.addEventListener('abort', abort, {once: true});
        timer = setTimeout(() => reject(new Error('RAW 转换超时，请重试或分批上传。')), 120000);
        worker.onerror = event => {event.preventDefault(); reject(new Error('RAW 处理线程异常，请重试或分批上传。'));};
        worker.onmessageerror = () => reject(new Error('RAW 处理结果读取失败，请重试。'));
        worker.onmessage = ({data}) => data.error
          ? reject(new Error('RAW 无法解码，文件可能已损坏或相机型号暂不支持。' + data.error)) : resolve(data.result);
        worker.postMessage({bytes, preview: !!options.preview}, [bytes.buffer]);
      });
    } finally {
      clearTimeout(timer); options.signal?.removeEventListener('abort', abort); worker.terminate();
    }
    if (options.shortSide) {
      const compressed = await processBrowserImage(new Blob([image.buffer! as BlobPart], {type: 'image/png'}),
        {operation: 'resize', short_side: options.shortSide, quality: options.quality ?? 90});
      return {...compressed, shootingTime: image.shootingTime};
    }
    return image;
  });
  queue = task.then(() => undefined, () => undefined);
  return task;
}
