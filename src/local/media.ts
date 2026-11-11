import { invoke } from '@tauri-apps/api/core';
import {randomId} from '../id';
import { fileUrl, native, registerBrowserMedia } from '../adapters/native';

const pendingUrls = new Map<string, string>();

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('yingji-media', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMedia(blob: Blob, name: string): Promise<string> {
  if (native) {
    const path = await invoke<string>('store_media', { name, bytes: Array.from(new Uint8Array(await blob.arrayBuffer())) });
    return fileUrl(path);
  }
  const key = randomId();
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put(blob, key);
    tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
  });
  db.close();
  const stable = `/local-media/${key}`;
  const objectUrl = URL.createObjectURL(blob);
  pendingUrls.set(stable, objectUrl);
  registerBrowserMedia(stable, objectUrl);
  return stable;
}

export async function hydrateMedia() {
  if (native) return;
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('files'); const request = tx.objectStore('files').openCursor();
    request.onsuccess = () => { const cursor = request.result; if (!cursor) return resolve(); const stable = `/local-media/${cursor.key}`; const url = URL.createObjectURL(cursor.value); pendingUrls.set(stable, url); registerBrowserMedia(stable, url); cursor.continue(); };
    request.onerror = () => reject(request.error);
  });
  db.close();
}

export function resolveMedia(value: string): string {
  if (!value || value === 'none') return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/%3E';
  return pendingUrls.get(value.split('?')[0]) ?? value;
}

export function installLocalCos() {
  // Keep stable references in saved records; resolve to browser blob URLs only at render time.
  window.__YINGJI_RESOLVE_MEDIA__ = value => value;
  window.__YINGJI_COS__ = class LocalMediaStore {
    private canceled = new Set<string>();
    async uploadFile(options: any, callback?: (error: unknown, result?: any) => void) {
      const id = randomId(); options.onTaskReady?.(id);
      options.onProgress?.({ percent: 0, loaded: 0, total: options.Body?.size ?? 0 });
      try {
        const blob = options.Body instanceof Blob ? options.Body : new Blob([options.Body]);
        const url = await saveMedia(blob, options.Key?.split('/').pop() ?? 'image.jpg');
        if (this.canceled.has(id)) throw new Error('已取消导入。');
        const result = { Location: url, Key: options.Key, statusCode: 200, ETag: id };
        options.onProgress?.({ percent: 1, loaded: blob.size, total: blob.size });
        options.onFileFinish?.(null, result); callback?.(null, result); return result;
      } catch (error) { options.onFileFinish?.(error); callback?.(error); if (!callback && !options.onFileFinish) throw error; }
    }
    putObject(options: any, callback?: any) { return this.uploadFile(options, callback); }
    sliceUploadFile(options: any, callback?: any) { return this.uploadFile(options, callback); }
    cancelTask(id: string) { this.canceled.add(id); }
    // Cloud deletion becomes metadata deletion; originals and imported media remain recoverable.
    deleteObject(_options: any, callback: any) { callback(null, { statusCode: 200 }); }
    deleteMultipleObject(_options: any, callback: any) { callback(null, { statusCode: 200 }); }
    getObjectUrl(options: any, callback?: any) { const url = resolveMedia(options.Key); callback?.(null, { Url: url }); return url; }
  };
  const nativeSetAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    return nativeSetAttribute.call(this, name, name === 'src' ? resolveMedia(value) : value);
  };
  const descriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src')!;
  Object.defineProperty(HTMLImageElement.prototype, 'src', { ...descriptor, set(value: string) { descriptor.set!.call(this, resolveMedia(value)); } });
}
