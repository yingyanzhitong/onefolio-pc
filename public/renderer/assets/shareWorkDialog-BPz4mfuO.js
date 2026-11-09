import {
  d as R,
  o as m,
  c as I,
  _ as L,
  b as p,
  e as w,
  E as H,
  f as a,
  t as T,
  s as O,
  k as C,
  j as E,
  Z as W,
  T as u,
  n as z,
  u as j,
  am as M,
  w as Z,
  F as $,
  x as G,
  l as J,
  m as q,
  r as _,
  P as D,
  g5 as K,
  g6 as N,
  g7 as X,
} from "./index-H5P69xwE.js";
import { E as Y, a as ee } from "./el-select-Dbs4rbt-.js";
import "./index-BcpYX-RA.js";
const te = { class: "layout" },
  le = { class: "title" },
  ae = { class: "image" },
  se = ["src"],
  oe = { class: "tips" },
  ne = R({
    __name: "qr-code",
    props: {
      visible: { type: Boolean },
      url: {},
      loading: { type: Boolean, default: !1 },
      title: { default: "分享作品" },
      tips: { default: "微信扫一扫浏览" },
      zIndex: {},
    },
    emits: ["close"],
    setup(o, { emit: S }) {
      const n = o,
        B = S,
        i = () => {
          var t;
          return !!(
            (t = window == null ? void 0 : window.ipcRenderer) != null &&
            t.invoke
          );
        },
        g = async (t) => {
          const l = await (await fetch(t)).blob();
          return new Promise((v, y) => {
            const b = new FileReader();
            ((b.onload = () => v(b.result)),
              (b.onerror = y),
              b.readAsDataURL(l));
          });
        },
        h = async () => {
          if (!n.url) return u({ message: "分享码未加载完成" });
          try {
            if (i()) {
              const l = await g(n.url);
              if (
                (await window.ipcRenderer.invoke("copyImageToClipboard", l)) !==
                "success"
              )
                throw new Error("copy failed");
              return u({ message: "分享码已复制到剪切板" });
            }
            const t = await (await fetch(n.url)).blob();
            (await navigator.clipboard.write([
              new ClipboardItem({ [t.type]: t }),
            ]),
              u({ message: "分享码已复制到剪贴板" }));
          } catch (t) {
            (console.error("复制图片失败:", t),
              u({ message: "复制失败，请重试" }));
          }
        },
        d = async () => {
          if (!n.url) return u({ message: "分享码未加载完成" });
          try {
            if (i()) {
              const l = await window.ipcRenderer.invoke("saveImage", n.url);
              return l === "success"
                ? u({ message: "保存成功" })
                : l === "cancelled"
                  ? void 0
                  : u({ message: "保存失败" });
            }
            const t = document.createElement("a");
            ((t.href = n.url),
              (t.download = `${n.title}_${Date.now()}.png`),
              (t.target = "_blank"),
              t.click());
          } catch {
            u({ message: "保存失败" });
          }
        };
      return (t, l) => {
        const v = H,
          y = W;
        return (
          m(),
          I(
            L,
            {
              visible: o.visible,
              "class-name": "w-[390px]",
              "background-color": "#17181A",
              zIndex: o.zIndex ?? 2002,
              onClose: l[0] || (l[0] = (b) => B("close")),
            },
            {
              title: p(() => [
                ...(l[1] ||
                  (l[1] = [
                    a(
                      "div",
                      {
                        class:
                          "flex h-full w-full items-center pl-6 text-base text-white",
                      },
                      null,
                      -1,
                    ),
                  ])),
              ]),
              default: p(() => [
                w(
                  v,
                  { class: "p-6 !pb-[40px]" },
                  {
                    default: p(() => [
                      a("div", te, [
                        a("div", le, T(o.title), 1),
                        O(
                          (m(),
                          C("div", ae, [
                            o.url
                              ? (m(),
                                C(
                                  "img",
                                  { key: 0, src: o.url, alt: "分享码" },
                                  null,
                                  8,
                                  se,
                                ))
                              : E("", !0),
                          ])),
                          [[y, o.loading]],
                        ),
                        a("div", oe, T(o.tips), 1),
                        a("div", { class: "actions" }, [
                          a("div", { class: "action-btn", onClick: h }, "复制"),
                          a(
                            "div",
                            { class: "action-btn", onClick: d },
                            "保存到本地",
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              _: 1,
            },
            8,
            ["visible", "zIndex"],
          )
        );
      };
    },
  }),
  ie = z(ne, [["__scopeId", "data-v-8ac8be04"]]),
  re = { class: "px-6 pb-6 pt-3 bg-[#1B1B1C]" },
  ce = { class: "flex items-center text-[14px]" },
  ue = { key: 0, class: "ml-1 text-[#808080]" },
  de = { class: "mt-4 flex items-center gap-3" },
  me = { class: "mt-9 flex justify-end" },
  pe = "https://www.yuque.com/txzy/toshow/uvtn545cggw5q48o",
  ve = R({
    __name: "shareWorkDialog",
    props: { visible: { type: Boolean }, collectionName: {} },
    emits: ["close"],
    setup(o, { emit: S }) {
      const n = o,
        B = S,
        i = j(),
        g = M(),
        h = _("form"),
        d = _("home"),
        t = _("all"),
        l = _(!1),
        v = _(""),
        y = D(() => g.activeCollectionId != null),
        b = D(() => {
          const s = g.activeCollectionId;
          return s != null ? (g.nameOf(s) ?? n.collectionName ?? "") : "";
        }),
        Q = D(() =>
          (i.workType || []).flatMap((e) => {
            const f = e.id != null ? [{ id: e.id, name: e.name }] : [],
              x = (e.childList || [])
                .filter((r) => r.id != null)
                .map((r) => ({ id: r.id, name: r.name }));
            return [...f, ...x];
          }),
        );
      Z(
        () => n.visible,
        (s) => {
          s &&
            ((h.value = "form"),
            (d.value = "home"),
            (t.value = "all"),
            (v.value = ""),
            i.fetchWorkType(g.activeCollectionId ?? void 0).catch(() => {}));
        },
        { immediate: !0 },
      );
      async function P() {
        var x, r, c, V;
        if (d.value === "home") {
          const k =
            ((r = (x = i.indexInfo) == null ? void 0 : x.cardInfo) == null
              ? void 0
              : r.exclusiveShareUrl) ||
            ((V = (c = i.indexInfo) == null ? void 0 : c.cardInfo) == null
              ? void 0
              : V.homePageShareUrl) ||
            "";
          if (!k) throw new Error("主页码未生成，请稍后重试");
          return k;
        }
        const s = i.userInfo.id,
          e = g.activeCollectionId;
        if (t.value === "all") {
          if (e == null) throw new Error("请先选择作品集");
          const { data: k } = await K({
            collectionId: e,
            userId: s,
            qrCodeType: N(i.indexInfo),
          });
          return k;
        }
        const { data: f } = await X({
          classifyId: t.value,
          userId: s,
          qrCodeType: N(i.indexInfo),
        });
        return f;
      }
      const A = async () => {
          var s;
          if (!l.value) {
            if (d.value !== "home" && !y.value)
              return u({ message: "请先选择作品集" });
            l.value = !0;
            try {
              ((v.value = await P()), (h.value = "qr"));
            } catch (e) {
              u({
                message:
                  ((s = e == null ? void 0 : e.data) == null
                    ? void 0
                    : s.msg) ||
                  (e == null ? void 0 : e.message) ||
                  "分享码生成失败",
              });
            } finally {
              l.value = !1;
            }
          }
        },
        F = () => window.open(pe, "_blank"),
        U = () => B("close");
      return (s, e) => {
        const f = ee,
          x = Y,
          r = J;
        return (
          m(),
          C(
            $,
            null,
            [
              w(
                L,
                { visible: o.visible, "class-name": "w-[470px]", onClose: U },
                {
                  title: p(() => [
                    a(
                      "div",
                      {
                        class:
                          "flex h-full w-full items-center pl-6 text-[16px] text-white",
                      },
                      [
                        e[2] || (e[2] = a("span", null, "分享作品", -1)),
                        a(
                          "span",
                          {
                            class:
                              "ml-[10px] cursor-pointer text-[12px] text-[#7294BC] underline hover:opacity-80",
                            onClick: F,
                          },
                          "分享使用说明",
                        ),
                      ],
                    ),
                  ]),
                  default: p(() => [
                    a("div", re, [
                      a("div", ce, [
                        e[3] ||
                          (e[3] = a(
                            "span",
                            { class: "text-[#D9D9D9]" },
                            "选择分享范围",
                            -1,
                          )),
                        d.value !== "home"
                          ? (m(),
                            C(
                              "span",
                              ue,
                              " （当前作品集：" + T(b.value || "-") + "） ",
                              1,
                            ))
                          : E("", !0),
                      ]),
                      a("div", de, [
                        w(
                          x,
                          {
                            modelValue: d.value,
                            "onUpdate:modelValue":
                              e[0] || (e[0] = (c) => (d.value = c)),
                            class: "scope-select",
                            "popper-class": "share-scope-popper",
                          },
                          {
                            default: p(() => [
                              w(f, { label: "分享主页", value: "home" }),
                              w(
                                f,
                                {
                                  label: "分享分类",
                                  value: "category",
                                  disabled: !y.value,
                                },
                                null,
                                8,
                                ["disabled"],
                              ),
                            ]),
                            _: 1,
                          },
                          8,
                          ["modelValue"],
                        ),
                        d.value === "category"
                          ? (m(),
                            I(
                              x,
                              {
                                key: 0,
                                modelValue: t.value,
                                "onUpdate:modelValue":
                                  e[1] || (e[1] = (c) => (t.value = c)),
                                class: "scope-select",
                                "popper-class": "share-scope-popper",
                              },
                              {
                                default: p(() => [
                                  w(f, { label: "全部", value: "all" }),
                                  (m(!0),
                                  C(
                                    $,
                                    null,
                                    G(
                                      Q.value,
                                      (c) => (
                                        m(),
                                        I(
                                          f,
                                          {
                                            key: c.id,
                                            label: c.name,
                                            value: c.id,
                                          },
                                          null,
                                          8,
                                          ["label", "value"],
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ]),
                                _: 1,
                              },
                              8,
                              ["modelValue"],
                            ))
                          : E("", !0),
                      ]),
                      a("div", me, [
                        w(
                          r,
                          { class: "cancel-btn", onClick: U },
                          {
                            default: p(() => [
                              ...(e[4] || (e[4] = [q("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        w(
                          r,
                          {
                            type: "primary",
                            class: "confirm-btn",
                            loading: l.value,
                            onClick: A,
                          },
                          {
                            default: p(() => [
                              ...(e[5] || (e[5] = [q("分享", -1)])),
                            ]),
                            _: 1,
                          },
                          8,
                          ["loading"],
                        ),
                      ]),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["visible"],
              ),
              h.value === "qr"
                ? (m(),
                  I(
                    ie,
                    { key: 0, visible: !0, url: v.value, onClose: U },
                    null,
                    8,
                    ["url"],
                  ))
                : E("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  be = z(ve, [["__scopeId", "data-v-160601d6"]]);
export { be as default };
