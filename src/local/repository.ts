export type Row = Record<string, any>;
export type Workspace = {
  schema: 1;
  profile: Row;
  tables: Record<string, Row[]>;
  settings: Record<string, any>;
};

export interface StoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const KEY = 'yingji.workspace.v1';
export function emptyWorkspace(): Workspace {
  return {
    schema: 1,
    profile: { id: 1, userId: 1, name: '本地工作室', nickName: '本地工作室', phone: '', logoUrl: '/brand/pianke-liuguang-128.png', intro: '', address: '', province: '', city: '', area: '', isOpen: 1 },
    tables: {
      opus: [], opusClassify: [], servicePackage: [], servicePackageClassify: [],
      userCustomer: [], selectPhoto: [], schedule: [], onlineBooking: [],
      scheduleType: [{ id: 1, name: '拍摄', color: '#0067ff', sort: 0 }],
      opusCollection: [{ id: 1, name: '默认作品集', isDefault: 0, isCommon: 0, coverUrls: [], opusTotal: 0, orderNumber: 0 }],
      navigationMenu: [], imageText: [], homeCoverVideo: [], selectPhotoPreset: [],
      userCustomerChannelSet: [], userCustomerLevelSet: [],
    },
    settings: {},
  };
}

export class Repository {
  state: Workspace;
  constructor(private storage: StoragePort, private onSave?: (state: Workspace) => void) {
    const saved = storage.getItem(KEY);
    this.state = saved ? Repository.validate(JSON.parse(saved)) : emptyWorkspace();
    if (['/renderer/assets/logo-DrA9ufDz.png', '/brand/folio-icon-128.png', '/brand/folio-f-liquid-glass-128.png', '/brand/folio-f-abstract-128.png', '/brand/folio-gathered-light-128.png'].includes(this.state.profile.logoUrl)) {
      this.state.profile.logoUrl = '/brand/pianke-liuguang-128.png';
    }
  }
  static validate(value: unknown): Workspace {
    const v = value as Workspace;
    if (!v || v.schema !== 1 || !v.profile || !v.tables || !v.settings ||
      Object.values(v.tables).some(rows => !Array.isArray(rows))) {
      throw new Error('工作区文件格式不正确，请选择本地版导出的 JSON 文件。');
    }
    return v;
  }
  save() {
    // localStorage writes first: a quota error must not be reported as a successful save.
    this.storage.setItem(KEY, JSON.stringify(this.state));
    this.onSave?.(this.state);
  }
  replace(value: unknown) {
    const next = Repository.validate(value);
    this.storage.setItem(KEY, JSON.stringify(next));
    this.state = next;
    this.onSave?.(next);
  }
  rows(table: string): Row[] { return this.state.tables[table] ??= []; }
  upsert(table: string, input: Row): Row {
    const rows = this.rows(table);
    const existing = rows.find(row => String(row.id) === String(input.id));
    const now = new Date().toISOString();
    const nextId = Math.max(0, ...rows.map(row => Number(row.id)).filter(Number.isSafeInteger)) + 1;
    const next = { createTime: now, ...existing, ...input, id: existing?.id ?? (input.id !== '' ? input.id : null) ?? nextId, updateTime: now };
    if (existing) rows[rows.indexOf(existing)] = next;
    else rows.unshift(next);
    this.save();
    return next;
  }
  remove(table: string, ids: unknown[]) {
    const strings = new Set(ids.map(String));
    this.state.tables[table] = this.rows(table).filter(row => !strings.has(String(row.id)));
    this.save();
  }
  page(table: string, input: Row = {}, selectedRows?: Row[]): Row {
    const filter = input.param ?? input;
    let rows = (selectedRows ?? this.rows(table)).filter(row => {
      for (const key of ['opusClassifyId', 'collectionId', 'servicePackageClassifyId', 'status', 'isOpen', 'channelId', 'levelId', 'gender']) {
        if (key === 'status' && Number(filter[key]) === 0) continue;
        if (filter[key] == null || filter[key] === '' || filter[key] === 'all' || String(filter[key]) === '-1') continue;
        if (key === 'opusClassifyId' && (row.opusClassifyInfo ?? []).some((item: Row) => String(item.classifyId ?? item.id) === String(filter[key]))) continue;
        if (String(row[key]) !== String(filter[key])) return false;
      }
      for (const key of ['name', 'phone', 'wechatNumber']) {
        if (filter[key] && !String(row[key] ?? '').toLowerCase().includes(String(filter[key]).toLowerCase())) return false;
      }
      const query = String(filter.keyword ?? filter.searchKey ?? '').toLowerCase();
      return !query || JSON.stringify(row).toLowerCase().includes(query);
    });
    if (table === 'opus' && filter.opusClassifyId && filter.opusClassifyId !== 'all') {
      const order = (row: Row) => row.opusClassifyInfo?.find((link: Row) => String(link.classifyId ?? link.id) === String(filter.opusClassifyId))?.orderNumber ?? row.orderNumber ?? 0;
      rows.sort((a, b) => order(a) - order(b));
    }
    const total = rows.length;
    const pageIndex = Math.max(1, Number(input.pageIndex ?? input.pageNum ?? 1));
    const pageSize = Math.min(10000, Math.max(1, Number(input.pageSize ?? 100)));
    rows = rows.slice((pageIndex - 1) * pageSize, pageIndex * pageSize);
    return { items: rows, records: rows, list: rows, total, totalCount: total, pageIndex, pageSize, totalPages: Math.ceil(total / pageSize), hasNext: pageIndex * pageSize < total };
  }
}
