export interface SelectionPhoto {id: string; name: string; url: string; selected: boolean; note: string; labels: string[];}
export interface SelectionProject {
  id: string; name: string; status: number; optionalTotal: number; addPhotoAmount: number;
  noteEnabled: boolean; labelEnabled: boolean; labels: string[]; remarks: string;
  allowDownloadDp: number; allowDownloadJx: number; screenshotAllowed: boolean;
  watermark: null | {type: number; content: string; opacity: number; size: number};
  revision: string; round: string; originalTotal: number; selectedTotal: number; retouchedTotal: number;
  selectedIds: string[]; items: SelectionPhoto[]; page: number; hasMore: boolean;
  downloadUrl: string; extractedCode: string; expiresAt: number; home: {id: string; name: string};
}
export interface SelectionDraft {
  ids: string[]; notes: Record<string, string>; labels: Record<string, string[]>;
  requestKey: string; expiresAt: number; revision: string; round: string;
}
export const selectionStatuses = ['', '待上传', '待选片', '待精修', '待下载', '已完成'];
export function selectionExtra(count: number, optional: number, amount: number) {
  const total = optional > 0 ? Math.max(0, count - optional) : 0;
  return {total, amount: Math.round(total * amount * 100) / 100};
}
export function selectionPayload(draft: SelectionDraft, project: SelectionProject) {
  const selected = new Set(draft.ids);
  return {requestKey: draft.requestKey, selectedIds: [...selected], revision: draft.revision,
    notes: project.noteEnabled ? Object.fromEntries(Object.entries(draft.notes).filter(([id]) => selected.has(id))) : {},
    labels: project.labelEnabled ? Object.fromEntries(Object.entries(draft.labels).filter(([id]) => selected.has(id))
      .map(([id, labels]) => [id, labels.filter(label => project.labels.includes(label))])) : {}, acknowledgeExtra: true};
}
export function restoreSelectionDraft(value: unknown, project: SelectionProject): SelectionDraft {
  const draft = value as Partial<SelectionDraft> | null;
  const valid = project.status === 2 && draft && (draft.round || '') === project.round && Number(draft.expiresAt) > Date.now()
    && Array.isArray(draft.ids) && draft.ids.length <= 10000 && draft.ids.every(id => typeof id === 'string')
    && draft.notes && typeof draft.notes === 'object' && !Array.isArray(draft.notes)
    && draft.labels && typeof draft.labels === 'object' && !Array.isArray(draft.labels)
    && Object.values(draft.notes).every(note => typeof note === 'string' && note.length <= 500)
    && Object.values(draft.labels).every(labels => Array.isArray(labels) && labels.every(label => typeof label === 'string'));
  return valid ? {...draft, ids: [...new Set(draft.ids)], revision: project.revision,
    requestKey: draft.revision === project.revision && typeof draft.requestKey === 'string' ? draft.requestKey : ''} as SelectionDraft
    : {ids: [...project.selectedIds], notes: {}, labels: {}, requestKey: '', revision: project.revision, round: project.round, expiresAt: Date.now() + 7 * 86400000};
}
