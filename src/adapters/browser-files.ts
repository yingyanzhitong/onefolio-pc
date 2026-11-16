import { Zip, ZipPassThrough } from 'fflate';
import {isImageFile, WORK_IMAGE_ACCEPT} from './raw-formats';
import {randomId} from '../id';

export interface BrowserFileEntry { path: string; name: string; size: number }
interface DirectoryHandle extends FileSystemDirectoryHandle {
  values(): AsyncIterableIterator<FileSystemFileHandle | DirectoryHandle>;
  requestPermission(options: { mode: 'readwrite' }): Promise<PermissionState>;
}
const files = new Map<string, File>();
const urls = new Map<string, string>();
const directories = new Map<string, DirectoryHandle>();
let transfers = Promise.resolve();

export function registerBrowserMedia(path: string, url: string) { urls.set(path, url); }
export function browserFileUrl(path: string) { return urls.get(path) ?? ''; }
export function browserFile(path: string): File {
  const file = files.get(path) ?? files.get(path.split('?')[0]);
  if (!file) throw new Error('浏览器中的文件已失效，请重新选择。');
  return file;
}
export function releaseBrowserFiles(paths: string[]) {
  for (const path of paths) {
    if (!files.delete(path)) continue;
    const url = urls.get(path);
    if (url) URL.revokeObjectURL(url);
    urls.delete(path);
  }
}
export function registerBrowserFile(file: File): BrowserFileEntry {
  const path = `browser/${randomId()}/${file.name}`;
  files.set(path, file); urls.set(path, URL.createObjectURL(file));
  return { path, name: file.name, size: file.size };
}

export async function readDroppedEntry(entry: FileSystemEntry): Promise<File[]> {
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) => (entry as FileSystemFileEntry).file(resolve, reject));
    return isImageFile(file.name, true) ? [file] : [];
  }
  const reader = (entry as FileSystemDirectoryEntry).createReader();
  const result: File[] = [];
  for (;;) {
    const entries = await new Promise<FileSystemEntry[]>((resolve, reject) => reader.readEntries(resolve, reject));
    if (!entries.length) return result;
    for (const child of entries) result.push(...await readDroppedEntry(child));
  }
}

export async function chooseBrowserFiles(kind: string): Promise<BrowserFileEntry[] | BrowserFileEntry | null> {
  const single = kind === 'video' || kind === 'watermark';
  const folder = kind === 'folder' || kind === 'work-folder';
  const picker = (window as Window & {showDirectoryPicker?: (options: {mode: 'read'}) => Promise<DirectoryHandle>}).showDirectoryPicker;
  if (folder && picker) {
    let directory: DirectoryHandle;
    try {directory = await picker.call(window, {mode: 'read'});}
    catch (error) {if ((error as DOMException).name === 'AbortError') return []; throw error;}
    const selected: File[] = [];
    async function collect(current: DirectoryHandle) {
      for await (const entry of current.values()) {
        if (entry.kind === 'directory') await collect(entry);
        else if (isImageFile(entry.name, kind === 'work-folder')) selected.push(await entry.getFile());
      }
    }
    await collect(directory);
    return selected.map(registerBrowserFile);
  }
  return new Promise(resolve => {
    const input = document.createElement('input'); input.type = 'file'; input.multiple = !single;
    const finish = (result: BrowserFileEntry[] | BrowserFileEntry | null) => {
      input.value = ''; input.onchange = null; input.oncancel = null; input.remove();
      resolve(result);
    };
    input.accept = kind === 'video' ? 'video/*' : kind === 'watermark' ? 'image/png' : kind.startsWith('work-') ? WORK_IMAGE_ACCEPT : '.jpg,.jpeg,.png,.webp,.gif,.bmp,.tif,.tiff';
    if (folder) input.webkitdirectory = true;
    input.oncancel = () => finish(single ? null : []);
    input.onchange = () => {
      const selected = Array.from(input.files ?? []);
      const filtered = kind.endsWith('folder') ? selected.filter(file => isImageFile(file.name, kind === 'work-folder')) : selected;
      const result = filtered.map(registerBrowserFile);
      finish(single ? result[0] ?? null : result);
    };
    input.click();
  });
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function pickDirectory(): Promise<DirectoryHandle | null> {
  const picker = (window as Window & { showDirectoryPicker?: (options: { mode: 'readwrite' }) => Promise<DirectoryHandle> }).showDirectoryPicker;
  if (!picker) return null;
  try { return await picker.call(window, { mode: 'readwrite' }); }
  catch (error) { if ((error as DOMException).name === 'AbortError') return null; throw error; }
}

export async function chooseMatchingFolder() {
  if (!('showDirectoryPicker' in window)) throw new Error('文件夹匹配与复制/移动需要支持目录读写的浏览器，请使用 Chrome 或 Edge 并通过 HTTPS 访问。');
  const directory = await pickDirectory();
  if (!directory) return { success: false, message: '已取消选择' };
  const path = `directory/${randomId()}`;
  directories.set(path, directory);
  const names = [];
  for await (const entry of directory.values()) if (entry.kind === 'file') names.push(entry.name);
  return { success: true, folderName: directory.name, folderPath: path, files: names };
}

function leafName(name: string) {
  if (!name || /[\/\\\0]/.test(name) || name === '.' || name === '..') throw new Error('文件名不能包含路径分隔符。');
  return name;
}

// Reserve names within a batch as well as checking existing directory entries.
async function uniqueName(name: string, used: Set<string>, directory?: DirectoryHandle): Promise<string> {
  leafName(name);
  const dot = name.lastIndexOf('.');
  const stem = dot > 0 ? name.slice(0, dot) : name, ext = dot > 0 ? name.slice(dot) : '';
  for (let index = 0; index < 10000; index++) {
    const candidate = index ? `${stem}-${index}${ext}` : name;
    const key = candidate.normalize('NFC').toLowerCase();
    if (used.has(key)) continue;
    if (directory) {
      try { await directory.getFileHandle(candidate); used.add(key); continue; }
      catch (error) { if ((error as DOMException).name !== 'NotFoundError') throw error; }
    }
    used.add(key); return candidate;
  }
  throw new Error('同名文件过多，请选择其他导出目录。');
}

async function writeUniqueFile(directory: DirectoryHandle, name: string, content: Blob, used: Set<string>) {
  return navigator.locks.request('onefolio-file-write', async () => {
    const unique = await uniqueName(name, used, directory);
    const file = await directory.getFileHandle(unique, { create: true });
    let writable: FileSystemWritableFileStream | undefined;
    try {
      writable = await file.createWritable({ keepExistingData: false });
      await writable.write(content); await writable.close();
      return unique;
    } catch (error) {
      await writable?.abort().catch(() => {});
      await directory.removeEntry(unique).catch(() => {});
      throw error;
    }
  });
}

export interface ExportDestination {
  write(name: string, bytes: Uint8Array): Promise<string>;
  finish(): void;
}

export async function chooseExportDestination(): Promise<ExportDestination | null> {
  const hasPicker = 'showDirectoryPicker' in window;
  const directory = await pickDirectory();
  if (hasPicker && !directory) return null;
  const used = new Set<string>();
  if (directory) {
    // Include directories and case variants in the collision check.
    for await (const entry of directory.values()) used.add(entry.name.normalize('NFC').toLowerCase());
    return {
      async write(name, bytes) {
        return writeUniqueFile(directory, name, new Blob([bytes as BlobPart]), used);
      },
      finish() {},
    };
  }
  const chunks: BlobPart[] = [];
  let zipError: Error | undefined;
  let count = 0;
  let encodedBytes = 0;
  const archive = new Zip((error, data) => {
    if (error) zipError = error;
    else chunks.push(data as BlobPart);
  });
  return {
    async write(name, bytes) {
      if (encodedBytes + bytes.byteLength > 256 * 1024 * 1024) throw new Error('ZIP 导出超过 256 MB，请使用目录导出或分批导出。');
      const unique = await uniqueName(name, used);
      const file = new ZipPassThrough(unique); archive.add(file); file.push(bytes, true);
      if (zipError) throw zipError;
      encodedBytes += bytes.byteLength;
      count++;
      return unique;
    },
    finish() {
      archive.end();
      if (zipError) throw zipError;
      if (count) downloadBlob(new Blob(chunks, { type: 'application/zip' }), '片刻留光-图片导出.zip');
    },
  };
}

interface TransferOptions {
  sourceFiles: { name: string; tag?: string }[];
  sourceDir: string;
  targetDir: string;
  newFolderName: string;
  operationType: string;
}

export function transferMatchedFiles(options: TransferOptions) {
  const task = transfers.then(async () => {
    if (!['copy', 'move'].includes(options.operationType)) throw new Error('不支持的文件操作。');
    const source = directories.get(options.sourceDir), target = directories.get(options.targetDir);
    if (!source || !target) throw new Error('目录授权已失效，请重新选择源目录和目标目录。');
    if (await source.requestPermission({ mode: 'readwrite' }) !== 'granted' || await target.requestPermission({ mode: 'readwrite' }) !== 'granted') throw new Error('需要目录读写权限。');
    const destination = await target.getDirectoryHandle(leafName(options.newFolderName), { create: true }) as DirectoryHandle;
    const used = new Set<string>();
    for await (const entry of destination.values()) used.add(entry.name.normalize('NFC').toLowerCase());
    const processedFiles = [], failedFiles = [];
    for (const file of options.sourceFiles) {
      try {
        leafName(file.name); if (file.tag) leafName(file.tag);
        const handle = await source.getFileHandle(file.name);
        const content = await handle.getFile();
        const dot = file.name.lastIndexOf('.');
        const stem = dot > 0 ? file.name.slice(0, dot) : file.name, ext = dot > 0 ? file.name.slice(dot) : '';
        const name = await writeUniqueFile(destination, `${stem}${file.tag ?? ''}${ext}`, content, used);
        if (options.operationType === 'move') {
          try { await source.removeEntry(file.name); }
          catch { throw new Error(`文件已复制至 ${name}，但原文件未能删除。`); }
        }
        processedFiles.push({ originalPath: file.name, newPath: `${options.newFolderName}/${name}`, action: options.operationType === 'move' ? 'moved' : 'copied' });
      } catch (error) { failedFiles.push({ filePath: file.name, error: error instanceof Error ? error.message : String(error) }); }
    }
    return { success: !failedFiles.length, message: `成功 ${processedFiles.length} 个，失败 ${failedFiles.length} 个`, newFolderPath: options.newFolderName, successCount: processedFiles.length, failedCount: failedFiles.length, processedFiles, failedFiles };
  });
  transfers = task.then(() => undefined, () => undefined);
  return task;
}
