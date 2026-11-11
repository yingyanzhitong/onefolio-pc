import init, { image_info, process_image } from '../generated/image-core/image_core.js';
import wasmUrl from '../generated/image-core/image_core_bg.wasm?url';
import type { ImageOptions } from './wasm-images';

let ready: ReturnType<typeof init> | undefined;
const worker = self as unknown as {
  onmessage: (event: MessageEvent<{ bytes: Uint8Array; options: ImageOptions; watermark: Uint8Array }>) => void;
  postMessage: (message: unknown, transfer?: Transferable[]) => void;
};

worker.onmessage = async ({ data }) => {
  let initialized = false;
  try {
    ready ??= init({ module_or_path: wasmUrl });
    await ready;
    initialized = true;
    if (data.options.operation === 'info') {
      worker.postMessage({ result: JSON.parse(image_info(data.bytes)) });
      return;
    }
    const image = process_image(data.bytes, JSON.stringify(data.options), data.watermark);
    try {
      const result = { ...JSON.parse(image.metadata()), buffer: image.take_bytes() };
      worker.postMessage({ result }, [result.buffer.buffer]);
    } finally {
      image.free();
    }
  } catch (error) {
    const fatal = !initialized || error instanceof WebAssembly.RuntimeError;
    if (fatal) ready = undefined;
    worker.postMessage({ error: error instanceof Error ? error.message : String(error), fatal });
  }
};
