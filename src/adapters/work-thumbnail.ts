// Read only the JPEG thumbnail in EXIF IFD1, bounded by the APP1 segment.
export function embeddedJpeg(bytes: Uint8Array) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return;
  for (let p = 2; p + 4 <= bytes.length && bytes[p] === 0xff;) {
    const marker = bytes[p + 1], length = bytes[p + 2] * 256 + bytes[p + 3];
    const end = p + 2 + length, base = p + 10;
    if (marker === 0xda || length < 2 || end > bytes.length) return;
    p = end;
    if (marker !== 0xe1 || end < base + 8 || String.fromCharCode(...bytes.subarray(base - 6, base)) !== "Exif\0\0") continue;
    const tiff = new DataView(bytes.buffer, bytes.byteOffset + base, end - base);
    const little = tiff.getUint16(0) === 0x4949;
    const short = (offset: number) => tiff.getUint16(offset, little);
    const long = (offset: number) => tiff.getUint32(offset, little);
    if (short(2) !== 42) return;
    const main = long(4);
    if (main + 2 > tiff.byteLength) return;
    const next = main + 2 + 12 * short(main);
    if (next + 4 > tiff.byteLength) return;
    const directory = long(next);
    if (!directory || directory + 2 > tiff.byteLength) return;
    const limit = directory + 2 + 12 * short(directory);
    if (limit > tiff.byteLength) return;
    let start = 0, size = 0;
    for (let tag = directory + 2; tag < limit; tag += 12) {
      if (short(tag) === 0x201) start = long(tag + 8);
      if (short(tag) === 0x202) size = long(tag + 8);
    }
    if (!start || !size || start + 2 > tiff.byteLength || tiff.getUint16(start) !== 0xffd8) return;
    const jpeg = bytes.subarray(base + start, Math.min(end, base + start + size));
    // Some exports omit the JPEG end marker at the APP1 boundary.
    return jpeg.at(-2) === 0xff && jpeg.at(-1) === 0xd9 ? jpeg : new Uint8Array([...jpeg, 0xff, 0xd9]);
  }
}

async function readPreview(original: string) {
  const response = await fetch(original, {headers: {Range: "bytes=0-65535"}});
  if (response.status !== 206) {
    await response.body?.cancel();
    return original;
  }
  const jpeg = embeddedJpeg(new Uint8Array(await response.arrayBuffer()));
  if (!jpeg) return original;
  const preview = new Image();
  preview.src = "data:image/jpeg;base64," + btoa(String.fromCharCode(...jpeg));
  await preview.decode();
  return preview.src;
}

// Only plain, signed work thumbnails can use the original. Never strip a watermark or effect.
export function workPreview(failed: string, previews: Map<string, Promise<string>>) {
  const match = failed.match(/^(https:\/\/media\.one-folio\.cloud\/yingji\/published\/[^?#]+\?sign=[\w-]+&t=\d+)(?:&format=webp)?&imageView2\/2\/w\/(\d+)\/q\/\d+$/i);
  if (!match) return;
  const [, original, width] = match;
  if (Number(width) > 400 || !/\.jpe?g\?/i.test(original)) return Promise.resolve(original);
  const current = previews.get(original);
  if (current) return current;
  const result = readPreview(original).catch(() => original);
  previews.set(original, result);
  return result;
}
