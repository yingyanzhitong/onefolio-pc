import {serverMode, serverRequest} from "./server";
import "./storage.css";

type Expansion = {id: string; additionalGiB: number; status: "pending" | "applied" | "cancelled"; createdAt: number; quotaAfterBytes: number | null};
type StorageInfo = {eligible: boolean; remainingMonths: number | null; quota: {totalBytes: number; usedBytes: number; reservedBytes: number; availableBytes: number; baseBytes: number; expansionBytes: number}; offers: {id: string; additionalGiB: number; monthlyPrice: number}[]; requests: Expansion[]};
const amount = (bytes: number) => bytes === 0 ? "0G" : bytes < 1024 ** 3 ? `${(bytes / 1024 ** 2).toFixed(1)}M` : `${Number((bytes / 1024 ** 3).toFixed(2))}G`;

export function mountStorage(host: HTMLElement, onClose: () => void, onUpdated: () => void) {
  host.className = "storage-expansion-dialog";
  host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-label", "扩容空间");
  host.innerHTML = `<header><h2>扩容空间</h2><button type="button" class="storage-close">关闭</button></header>
    <div class="storage-content"><p role="status">正在读取存储空间…</p></div>`;
  const content = host.querySelector<HTMLDivElement>(".storage-content")!;
  const close = host.querySelector<HTMLButtonElement>(".storage-close")!;
  let active = true, loading = false, info: StorageInfo | undefined, selected = "20g", requestKey = "", generation = 0;
  const controller = new AbortController();
  const previousFocus = document.activeElement;
  close.onclick = onClose;
  function button(label: string, action: () => void, className = "", disabled = false) {
    const el = document.createElement("button"); el.type = "button"; el.textContent = label; el.className = className; el.disabled = disabled; el.onclick = action; return el;
  }
  function line(label: string, value: string) {
    const row = document.createElement("div"); row.className = "storage-line";
    const name = document.createElement("span"), text = document.createElement("span"); name.textContent = label; text.textContent = value; row.append(name, text); return row;
  }
  function paragraph(text: string, className = "") {const p = document.createElement("p"); p.textContent = text; p.className = className; return p;}
  function heading(text: string) {const h = document.createElement("h3"); h.textContent = text; return h;}
  function failure(error: unknown) {
    if (!active) return;
    const message = paragraph(error instanceof Error ? error.message : "读取失败，请重试", "storage-error");
    message.setAttribute("role", "alert"); content.prepend(message);
  }
  function render() {
    if (!active || !info) return;
    const data = info, q = data.quota, pending = data.requests.find(item => item.status === "pending");
    content.replaceChildren();
    const overview = document.createElement("div"); overview.className = "storage-overview";
    overview.append(paragraph(`剩余空间：${amount(q.availableBytes)}`, "storage-remaining"), button("刷新", () => void refresh(), "storage-refresh", loading));
    const track = document.createElement("div"), fill = document.createElement("div"); track.className = "storage-track"; fill.style.width = `${Math.min(100, (q.usedBytes + q.reservedBytes) / q.totalBytes * 100)}%`; track.append(fill);
    content.append(overview, track, paragraph(`已用 ${amount(q.usedBytes)} / 共 ${amount(q.totalBytes)}`, "storage-muted"),
      line("套餐空间", amount(q.baseBytes)), line("已开通扩容", amount(q.expansionBytes)), line("上传预占", amount(q.reservedBytes)), heading("选择增加的容量"));
    const offers = document.createElement("div"); offers.className = "storage-offers";
    for (const offer of data.offers) {
      const el = button(`+${offer.additionalGiB}G`, () => {selected = offer.id; requestKey = ""; render();}, selected === offer.id ? "selected" : "", loading || !!pending || !data.eligible);
      el.append(paragraph(`参考 ¥${offer.monthlyPrice}/月`, "storage-offer-price"));
      el.setAttribute("aria-pressed", String(selected === offer.id)); offers.append(el);
    }
    const chosen = data.offers.find(item => item.id === selected);
    content.append(offers);
    if (chosen) content.append(paragraph(`开通后总空间 ${amount(q.totalBytes + chosen.additionalGiB * 1024 ** 3)}`));
    if (chosen) content.append(paragraph(data.remainingMonths ? `按剩余会员期限${data.remainingMonths}个月估算，参考费用 ¥${(chosen.monthlyPrice * data.remainingMonths).toFixed(2)}` : "会员有效期未设置或已到期，参考费用待后台确认", "storage-muted"));
    content.append(paragraph("参考费用按剩余天数每30天向上取整估算。内测由后台处理申请，提交不扣费、不立即增加容量。具体费用、开通时间及有效期会在处理前确认。", "storage-muted"));
    if (!data.eligible) content.append(paragraph("请先开通或续费会员，再申请扩容。", "storage-error"));
    else if (pending) {
      content.append(paragraph(`已申请增加 ${pending.additionalGiB}G，等待处理`, "storage-pending"));
      content.append(button(loading ? "处理中…" : "取消申请", () => void mutate(async () => {await serverRequest(`/v1/me/storage/requests/${pending.id}`, {method: "DELETE", signal: controller.signal});}), "storage-cancel", loading));
    } else content.append(button(loading ? "提交中…" : "提交扩容申请", () => void mutate(async () => {
      requestKey ||= crypto.randomUUID();
      await serverRequest("/v1/me/storage/requests", {method: "POST", data: {offerId: selected, requestKey}, signal: controller.signal});
      requestKey = "";
    }), "storage-submit", loading || !chosen));
    content.append(heading("最近申请"));
    if (!data.requests.length) content.append(paragraph("暂无扩容申请", "storage-muted"));
    for (const item of data.requests) {
      const row = document.createElement("div"); row.className = "storage-record";
      row.append(line(`增加 ${item.additionalGiB}G`, {pending: "待处理", applied: "已开通", cancelled: "已取消"}[item.status]),
        paragraph(new Date(item.createdAt * 1000).toLocaleDateString() + (item.status === "applied" && item.quotaAfterBytes !== null ? ` · 开通后总空间 ${amount(item.quotaAfterBytes)}` : ""), "storage-muted"));
      content.append(row);
    }
    content.append(paragraph("显示最近20条申请。扩容仅增加存储空间，不改变会员等级和其他权益。", "storage-muted storage-footer"));
  }
  async function refresh() {
    const current = ++generation;
    try {
      const result = await serverRequest("/v1/me/storage", {signal: controller.signal});
      if (active && current === generation) {info = result; render(); onUpdated();}
    } catch (error) {
      if (!active || current !== generation) return;
      info = undefined; content.replaceChildren(); content.append(button("重试", () => void refresh()));
      failure(error);
    }
  }
  async function mutate(action: () => Promise<void>) {
    if (loading) return;
    loading = true; render();
    let error: unknown;
    try {await action();} catch (value) {error = value;}
    loading = false; await refresh();
    if (error) failure(error);
  }
  const keydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {event.preventDefault(); onClose();}
    if (event.key === "Tab") {
      const controls = [...host.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
      const first = controls[0], last = controls.at(-1);
      if (!host.contains(document.activeElement)) {event.preventDefault(); first?.focus();}
      else if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last?.focus();}
      else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first?.focus();}
    }
  };
  document.addEventListener("keydown", keydown); close.focus();
  if (serverMode) void refresh();
  else content.replaceChildren(paragraph("请登录线上账号后使用扩容功能。本地模式不会增加云端空间。"));
  return () => {active = false; controller.abort(); document.removeEventListener("keydown", keydown); if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();};
}
