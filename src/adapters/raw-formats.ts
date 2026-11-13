export const RAW_EXTENSIONS = ['raw', 'dng', 'cr2', 'cr3', 'crw', 'nef', 'nrw', 'arw', 'srf', 'sr2', 'raf', 'orf', 'rw2', 'rwl', 'pef', 'ptx', 'srw', '3fr', 'fff', 'iiq', 'kdc', 'dcr', 'mos', 'mrw', 'x3f'] as const;
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tif', 'tiff'];
export const WORK_IMAGE_ACCEPT = [...IMAGE_EXTENSIONS, ...RAW_EXTENSIONS].map(ext => '.' + ext).join(',');
export function isRawFile(name: string) {
  return name.includes('.') && (RAW_EXTENSIONS as readonly string[]).includes(name.split('.').pop()?.toLowerCase() || '');
}
export function isImageFile(name: string, includeRaw = false) {
  return name.includes('.') && IMAGE_EXTENSIONS.includes(name.split('.').pop()?.toLowerCase() || '') || includeRaw && isRawFile(name);
}
