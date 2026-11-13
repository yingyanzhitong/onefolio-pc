export interface UploadProgressFile {
  progress?: number | string;
  uploadPhase?: string;
}

export function activeUploadProgress(file: UploadProgressFile) {
  if (typeof file.progress !== 'number' || file.progress >= 100) return null;
  const percentage = Math.max(0, Math.min(99, Math.floor(file.progress)));
  const phase = file.uploadPhase === 'processing' ? 'processing'
    : file.uploadPhase === 'confirming' ? 'confirming'
    : file.uploadPhase === 'uploading' || percentage > 0 ? 'uploading' : 'waiting';
  return {phase, percentage, indeterminate: phase === 'processing', label: phase === 'processing' ? '处理中…'
    : phase === 'confirming' ? `确认中 ${percentage}%`
    : phase === 'uploading' ? `上传中 ${percentage}%` : '等待上传'};
}
