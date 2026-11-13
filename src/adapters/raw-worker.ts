import {LibRaw} from '@colorhythm/libraw-wasm';
import wasmUrl from '@colorhythm/libraw-wasm/libraw.wasm?url';

const worker = self as unknown as {
  onmessage: (event: MessageEvent<{bytes: Uint8Array; preview: boolean}>) => void;
  postMessage: (message: unknown, transfer?: Transferable[]) => void;
};
worker.onmessage = async ({data}) => {
  let decoder: LibRaw | undefined;
  try {
    const response = await fetch(wasmUrl);
    if (!response.ok) throw new Error('RAW 解码模块加载失败，请重试。');
    await LibRaw.initialize(await response.arrayBuffer());
    decoder = new LibRaw();
    await decoder.waitUntilReady();
    decoder.open(data.bytes.buffer);
    const width = decoder.getActiveWidth(), height = decoder.getActiveHeight();
    if (!width || !height || width > 18000 || height > 18000 || width * height * 4 > 512 * 1024 * 1024)
      throw new Error('RAW 图片尺寸超出当前处理范围。');
    const timestamp = Number(decoder.getImgOther().timestamp);
    decoder.setOutputColor(1); // sRGB
    decoder.setOutputBps(8);
    decoder.setUseCameraWb(1);
    decoder.setHalfSize(data.preview ? 1 : 0);
    decoder.unpack();
    decoder.dcrawProcess();
    const image = decoder.dcrawMakeMemImage();
    if (image.type_ !== 'LIBRAW_IMAGE_BITMAP' || image.bits !== 8 || ![1, 3, 4].includes(image.colors))
      throw new Error('此 RAW 格式暂不支持生成预览或 PNG。');
    const pixels = image.data;
    const rgba = new Uint8ClampedArray(image.width * image.height * 4);
    for (let i = 0, j = 0; i < rgba.length; i += 4, j += image.colors) {
      rgba[i] = pixels[j]; rgba[i + 1] = pixels[j + (image.colors === 1 ? 0 : 1)];
      rgba[i + 2] = pixels[j + (image.colors === 1 ? 0 : 2)]; rgba[i + 3] = 255;
    }
    const canvas = new OffscreenCanvas(image.width, image.height);
    const context = canvas.getContext('2d');
    if (!context) throw new Error('当前浏览器无法生成 RAW 图片，请升级浏览器后重试。');
    context.putImageData(new ImageData(rgba, image.width, image.height), 0, 0);
    let output = canvas;
    if (data.preview) {
      const scale = Math.min(1, 480 / Math.max(canvas.width, canvas.height));
      output = new OffscreenCanvas(Math.max(1, Math.round(canvas.width * scale)), Math.max(1, Math.round(canvas.height * scale)));
      output.getContext('2d')!.drawImage(canvas, 0, 0, output.width, output.height);
    }
    const blob = await output.convertToBlob({type: 'image/png'});
    const buffer = new Uint8Array(await blob.arrayBuffer());
    worker.postMessage({result: {width: output.width, height: output.height, size: blob.size,
      shootingTime: timestamp > 0 ? new Date(timestamp * 1000).toISOString() : '', format: 'png', buffer}}, [buffer.buffer]);
  } catch (error) {
    worker.postMessage({error: error instanceof Error ? error.message : String(error)});
  } finally {decoder?.dispose();}
};
