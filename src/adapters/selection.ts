export async function selectionPhotos(id: string | number, type = 1) {
  const photos: Record<string, any>[] = [];
  const ids = new Set<string>();
  let total = 0;
  for (let pageIndex = 1; ; pageIndex++) {
    const reply = await window.__YINGJI_LOCAL_REQUEST__('/selectPhoto/getByIdPage', {
      method: 'POST', data: {id, type, pageIndex, pageSize: 200},
    });
    const items = reply.data.items || [];
    const nextTotal = Number(reply.data.total);
    if (!Number.isSafeInteger(nextTotal) || nextTotal < 0 || pageIndex > 1 && nextTotal !== total)
      throw new Error('选片结果已变化，请刷新后重试导出');
    total = nextTotal;
    for (const item of items) {
      if (item.id == null || ids.has(String(item.id))) throw new Error('选片结果已变化，请刷新后重试导出');
      ids.add(String(item.id));
    }
    photos.push(...items);
    if (photos.length >= total) return photos;
    if (!items.length) throw new Error('选片结果已变化，请刷新后重试导出');
  }
}

export function installSelection() {
  window.__ONEFOLIO_SELECTION__ = {
    photos: selectionPhotos,
    reopen: (id: string | number, preserveSelected: boolean) => window.__YINGJI_LOCAL_REQUEST__(
      '/selectPhoto/reopen', {method: 'POST', data: {id, preserveSelected}},
    ),
  };
}
