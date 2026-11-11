export type ImageOptions =
  | { operation: 'info' }
  | { operation: 'thumbnail' }
  | { operation: 'compress'; target_mb: number }
  | { operation: 'resize'; short_side: number; quality: number }
  | { operation: 'export'; max_dimension: number; quality: number };

export interface ImageResult {
  width: number;
  height: number;
  size: number;
  shootingTime: string;
  format?: string;
  compressed?: boolean;
  buffer?: Uint8Array;
}

const MAX_FILE_BYTES = 256 * 1024 * 1024;
let worker: Worker | undefined;
let queue = Promise.resolve();
let idleTimer: ReturnType<typeof setTimeout> | undefined;

export function processBrowserImage(source: Blob | (() => Promise<Blob>), options: ImageOptions, watermark?: Blob): Promise<ImageResult> {
  clearTimeout(idleTimer);
  // Read bytes only when this task starts so batches keep a single decoded image in flight.
  const task = queue.then(async () => {
    clearTimeout(idleTimer);
    const blob = typeof source === 'function' ? await source() : source;
    if (blob.size > MAX_FILE_BYTES || (watermark?.size ?? 0) > MAX_FILE_BYTES) throw new Error('图片超过 256 MB。');
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const mark = watermark ? new Uint8Array(await watermark.arrayBuffer()) : new Uint8Array();
    worker ??= new Worker(new URL('./image-worker.ts', import.meta.url), { type: 'module' });
    const active = worker;
    return new Promise<ImageResult>((resolve, reject) => {
      const fail = (message: string) => {
        active.terminate(); worker = undefined;
        reject(new Error(message));
      };
      active.onerror = event => { event.preventDefault(); fail(event.message || '图片处理线程异常，请重试。'); };
      active.onmessageerror = () => fail('图片处理结果读取失败，请重试。');
      active.onmessage = ({ data }) => {
        if (data.fatal) { fail(data.error); return; }
        if (data.error) reject(new Error(data.error));
        else resolve(data.result);
      };
      active.postMessage({ bytes, options, watermark: mark }, [bytes.buffer, mark.buffer]);
    });
  });
  const result = task.finally(() => {
    const active = worker;
    if (active) idleTimer = setTimeout(() => {
      if (worker === active) { active.terminate(); worker = undefined; }
    }, 30000);
  });
  queue = result.then(() => undefined, () => undefined);
  return result;
}
