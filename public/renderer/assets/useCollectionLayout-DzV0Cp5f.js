import {
  am as F,
  b3 as A,
  a0 as M,
  b4 as N,
  b5 as G,
  r as s,
  b6 as Q,
  b7 as O,
  b8 as J,
  as as K,
  at as L,
  av as R,
  au as X,
} from "./index-H5P69xwE.js";
const H =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGgSURBVGiB7Zm9TgJBFIXPNRQUFBQWlBaaaGdhQUlBQemj+Ai0PIGPYWvJQ5hgAgUdJlqQYAKFybEYMLt3YWcXBi5r5utmZ+/uOfOzhDlAJHIQ4ruBZBPAFYDm0dUoRGS4dzHJHskRyQXtWJIck+yWFd9fF58LS5L9ouK7PC/xG5Yke1pvZg+QHAO4TlxaAfgG8FNqGsPQUu13EbnLrWB29NvH05cPybbSs6D7qOws6CjxsxPq3aXpU2m6T/ZfWAkrgV66qRmogoFcogFrar5+ko8nUbKbRl6nz8AlgJdwWsJT+SVUeQO+JQQAQ09/C8Btov0F4G1fQVt4gGcf/LHPLzHJJ1XzfKhi9fyZen4n2V/5JRQNWBMNWBMNWBMNWBMNWBMNWBMNWBMNWPPvDMxVu8h/ZlO0gSlcFrChYX28jnRGsNK52baAY4T0KQMAfOS8p470ifEcLhQ5lBrcaUQ9cW0iIje5VXThXmUipswmFpFXAAOEGcVQrAAM1tqKQRf2jWk7Gwu6qDcz8hu8QffaTKew83DMAUxFRH8ZI5GQ/AIMiKf3jXTIoAAAAABJRU5ErkJggg==";
function V() {
  const c = F(),
    i = s(null),
    w = s(null),
    y = s(null),
    v = s(null),
    m = s(null),
    u = s(null);
  async function B() {
    var o;
    try {
      const { data: a } = await O({ pageIndex: 1, pageSize: 50 });
      return (
        ((o = ((a == null ? void 0 : a.items) || [])
          .map(J)
          .find((t) => t.common)) == null
          ? void 0
          : o.id) ?? null
      );
    } catch (a) {
      return (console.error("兜底查询作品集列表失败:", a), null);
    }
  }
  async function g(o) {
    var n;
    if ((await c.ensureLoaded(), o != null && o !== 0)) {
      if (c.list.some((t) => t.id === o)) return o;
      try {
        const { data: t } = await N(o);
        if (t != null && t.id) return t.id;
      } catch (t) {
        console.error("单查作品集失败:", t);
      }
    }
    if (c.firstCommon) return c.firstCommon.id;
    const a = await B();
    if (a != null) return a;
    try {
      const { data: t } = await G();
      if (t != null && t.id) return t.id;
    } catch (t) {
      console.error("获取默认作品集失败:", t);
    }
    return ((n = c.sortedList[0]) == null ? void 0 : n.id) ?? null;
  }
  async function l(o, a, n) {
    try {
      const { data: t } = await a(n);
      if (i.value !== n) return;
      const e = t ?? null;
      (e && (e.collectionId ?? (e.collectionId = n)), (o.value = e));
    } catch (t) {
      (console.error("查询作品布局配置失败:", t), (o.value = null));
    }
  }
  async function b(o) {
    var t;
    if ((await l(u, A, o), i.value !== o || ((t = u.value) != null && t.id)))
      return;
    const a = u.value ?? {},
      n = {
        configKey: a.configKey || "opus_show_position",
        configValue: a.configValue ?? "0",
      };
    (a.name != null && (n.name = a.name),
      a.picUrl != null && (n.picUrl = a.picUrl));
    try {
      const e = await h(o, n);
      if (i.value !== o) return;
      const r = e != null && typeof e == "object" ? e : { id: e };
      u.value = {
        ...a,
        ...r,
        id: r.id != null ? Number(r.id) : void 0,
        collectionId: o,
      };
    } catch (e) {
      console.error("初始化作品名称显示配置失败:", e);
    }
  }
  async function d(o) {
    await Promise.all([l(w, K, o), l(y, L, o), l(v, R, o), l(m, X, o), b(o)]);
  }
  async function U(o) {
    const a = await g(o);
    return ((i.value = a), a != null && (await d(a)), a);
  }
  async function W(o) {
    i.value !== o && ((i.value = o), await d(o));
  }
  function f(o, a, n) {
    const t = o ? { ...o } : {};
    return (
      (t.configKey = (o == null ? void 0 : o.configKey) || a || void 0),
      (t.configValue = n),
      (t.collectionId = (o == null ? void 0 : o.collectionId) ?? i.value),
      t
    );
  }
  async function P(o, a, n, t) {
    return (
      await M(f(o.value, n, t)),
      i.value != null && (await l(o, a, i.value)),
      !0
    );
  }
  async function C(o, a, n) {
    await Q({ ...o, ...a }, n ?? void 0);
  }
  async function h(o, a, n) {
    const { data: t } = await Q({ ...a, ...n }, o);
    return t;
  }
  async function S(o, a) {
    var t, e;
    if (i.value == null)
      throw new Error("当前作品集未确定，无法保存作品名称显示配置");
    ((t = u.value) != null && t.id) || (await l(u, A, i.value));
    const n = f(u.value, "", o);
    try {
      if (n.id == null) {
        const r = await h(i.value, n, a),
          p = r != null && typeof r == "object" ? r.id : r;
        ((n.id = p != null ? Number(p) : void 0),
          (u.value = { ...n, ...a, collectionId: i.value }));
      }
      await C(n, a, i.value);
    } catch (r) {
      if (
        n.id != null ||
        (await l(u, A, i.value), !((e = u.value) != null && e.id))
      )
        throw r;
      await C(f(u.value, "", o), a, i.value);
    }
    return (await l(u, A, i.value), !0);
  }
  return {
    currentCollectionId: i,
    listLayoutConfig: w,
    classifyStyleConfig: y,
    showAllConfig: v,
    showHeadersConfig: m,
    showPositionConfig: u,
    resolveCollectionId: g,
    reloadConfigs: d,
    bootstrap: U,
    switchTo: W,
    buildSaveModel: f,
    saveEditConfig: P,
    saveShowPosition: S,
  };
}
export { H as _, V as u };
