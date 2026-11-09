import {
  d as I,
  u as R,
  w as $,
  p as A,
  o as c,
  c as G,
  b as n,
  e as i,
  E as H,
  f as a,
  z as d,
  s as k,
  k as v,
  F as h,
  x as V,
  y as x,
  eE as W,
  m as p,
  t as _,
  Y as N,
  ar as Y,
  l as j,
  _ as J,
  r as S,
  H as K,
  P as Q,
  ao as X,
  as as Z,
  at as ee,
  T,
  n as se,
} from "./index-H5P69xwE.js";
import { E as ae, a as le } from "./el-radio-B8vcGEdN.js";
/* empty css                       */ const te = {
    class: "flex h-full w-full items-center pl-6 text-base text-white",
  },
  oe = { class: "relative top-[2px] ml-[5px] text-[12px] text-[#808080]" },
  ne = { class: "tabs" },
  ie = { class: "tabs-bar" },
  ue = { class: "panel" },
  ce = { class: "layout-options" },
  re = { class: "layout-preview" },
  de = { class: "preview-images" },
  ve = ["onClick"],
  pe = ["src", "alt"],
  ye = { class: "panel" },
  me = { class: "layout-options" },
  _e = { class: "layout-preview" },
  fe = { class: "preview-images" },
  ge = ["onClick"],
  Ce = ["src", "alt"],
  be = { class: "panel" },
  we = { class: "layout-options" },
  ke = { class: "layout-preview" },
  he = { class: "preview-images" },
  Ve = ["onClick"],
  xe = ["src", "alt"],
  Ne = { class: "footer" },
  Se = I({
    __name: "layoutStyleDialog",
    props: { visible: { type: Boolean }, layout: {} },
    emits: ["close"],
    setup(U, { emit: q }) {
      const f = R(),
        g = q,
        o = U,
        y = S(!1),
        u = S(0),
        m = S([]),
        t = K({ layout: 0, style: "0", opusName: 0 });
      function C() {
        var l, s, r;
        ((t.layout =
          Number(
            ((l = o.layout.listLayoutConfig.value) == null
              ? void 0
              : l.configValue) ?? 0,
          ) || 0),
          (t.style =
            ((s = o.layout.classifyStyleConfig.value) == null
              ? void 0
              : s.configValue) ?? "0"),
          (t.opusName =
            Number(
              ((r = o.layout.showPositionConfig.value) == null
                ? void 0
                : r.configValue) ?? 0,
            ) || 0));
      }
      $(
        () => [
          o.layout.listLayoutConfig.value,
          o.layout.classifyStyleConfig.value,
          o.layout.showPositionConfig.value,
        ],
        () => {
          y.value || C();
        },
      );
      const B = Q(
          () =>
            ({
              0: "(作品列表分类排版样式)",
              1: "(小程序主页作品列表布局)",
              2: "(作品名称显示位置样式)",
            })[u.value] || "",
        ),
        b = (l) => {
          u.value = l;
        },
        O = async () => {
          try {
            const { data: l } = await X();
            m.value = l || [];
          } catch {
            m.value = [];
          }
        };
      (A(() => {
        (O(), C());
      }),
        $(
          () => o.visible,
          (l) => {
            l && C();
          },
        ));
      const P = (l) => {
          t.layout = l;
        },
        D = (l) => {
          t.style = l;
        },
        M = (l) => {
          t.opusName = l;
        },
        F = async () => {
          y.value = !0;
          try {
            (await o.layout.saveEditConfig(
              o.layout.listLayoutConfig,
              Z,
              "opus_layout",
              String(t.layout),
            ),
              await o.layout.saveEditConfig(
                o.layout.classifyStyleConfig,
                ee,
                "classify_style",
                t.style,
              ));
            const l = m.value.find((s) => +s.configValue === t.opusName) || {};
            (await o.layout.saveShowPosition(String(t.opusName), {
              name: l.name ?? null,
              picUrl: l.picUrl ?? null,
            }),
              T({
                message: "保存成功",
                onClose: () => {
                  (g("close"),
                    f._queryUserLayoutType(),
                    f.queryUserStyleType(),
                    f.queryUserOpusName(),
                    (y.value = !1));
                },
              }));
          } catch {
            ((y.value = !1), T({ message: "保存失败" }));
          }
        };
      return (l, s) => {
        const r = le,
          w = ae,
          E = j,
          z = H;
        return (
          c(),
          G(
            J,
            {
              visible: U.visible,
              "class-name": "w-[762px]",
              onClose: s[7] || (s[7] = (e) => g("close")),
            },
            {
              title: n(() => [
                a("div", te, [
                  s[8] || (s[8] = p(" 作品布局", -1)),
                  a("span", oe, _(x(B)), 1),
                ]),
              ]),
              default: n(() => [
                i(
                  z,
                  { class: "bg-[#17181A] rounded-b-[8px] p-6 h-[400px]" },
                  {
                    default: n(() => [
                      a("div", ne, [
                        a("div", ie, [
                          a(
                            "span",
                            {
                              class: d({ current: u.value === 0 }),
                              onClick: s[0] || (s[0] = (e) => b(0)),
                            },
                            "作品布局",
                            2,
                          ),
                          a(
                            "span",
                            {
                              class: d({ current: u.value === 1 }),
                              onClick: s[1] || (s[1] = (e) => b(1)),
                            },
                            "分类样式",
                            2,
                          ),
                          a(
                            "span",
                            {
                              class: d({ current: u.value === 2 }),
                              onClick: s[2] || (s[2] = (e) => b(2)),
                            },
                            "作品名称",
                            2,
                          ),
                        ]),
                        k(
                          a(
                            "div",
                            ue,
                            [
                              a("div", ce, [
                                a("div", re, [
                                  i(
                                    w,
                                    {
                                      modelValue: t.layout,
                                      "onUpdate:modelValue":
                                        s[3] || (s[3] = (e) => (t.layout = e)),
                                    },
                                    {
                                      default: n(() => [
                                        a("div", de, [
                                          (c(!0),
                                          v(
                                            h,
                                            null,
                                            V(
                                              x(W),
                                              (e) => (
                                                c(),
                                                v(
                                                  "div",
                                                  {
                                                    class: "preview-item",
                                                    key: e.name,
                                                    onClick: (L) => P(e.value),
                                                  },
                                                  [
                                                    a(
                                                      "img",
                                                      {
                                                        src: e.img,
                                                        alt: e.name,
                                                        class: d({
                                                          selected:
                                                            t.layout ===
                                                            e.value,
                                                        }),
                                                      },
                                                      null,
                                                      10,
                                                      pe,
                                                    ),
                                                    i(
                                                      r,
                                                      {
                                                        value: e.value,
                                                        label: e.name,
                                                      },
                                                      {
                                                        default: n(() => [
                                                          p(_(e.name), 1),
                                                        ]),
                                                        _: 2,
                                                      },
                                                      1032,
                                                      ["value", "label"],
                                                    ),
                                                  ],
                                                  8,
                                                  ve,
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["modelValue"],
                                  ),
                                ]),
                              ]),
                            ],
                            512,
                          ),
                          [[N, u.value === 0]],
                        ),
                        k(
                          a(
                            "div",
                            ye,
                            [
                              a("div", me, [
                                a("div", _e, [
                                  i(
                                    w,
                                    {
                                      modelValue: t.style,
                                      "onUpdate:modelValue":
                                        s[4] || (s[4] = (e) => (t.style = e)),
                                    },
                                    {
                                      default: n(() => [
                                        a("div", fe, [
                                          (c(!0),
                                          v(
                                            h,
                                            null,
                                            V(
                                              x(Y),
                                              (e) => (
                                                c(),
                                                v(
                                                  "div",
                                                  {
                                                    class:
                                                      "preview-item style-item",
                                                    key: e.name,
                                                    onClick: (L) => D(e.value),
                                                  },
                                                  [
                                                    a(
                                                      "img",
                                                      {
                                                        src: e.img,
                                                        alt: e.name,
                                                        class: d({
                                                          selected:
                                                            t.style === e.value,
                                                        }),
                                                      },
                                                      null,
                                                      10,
                                                      Ce,
                                                    ),
                                                    i(
                                                      r,
                                                      {
                                                        value: e.value,
                                                        label: e.name,
                                                      },
                                                      {
                                                        default: n(() => [
                                                          p(_(e.name), 1),
                                                        ]),
                                                        _: 2,
                                                      },
                                                      1032,
                                                      ["value", "label"],
                                                    ),
                                                  ],
                                                  8,
                                                  ge,
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["modelValue"],
                                  ),
                                ]),
                              ]),
                            ],
                            512,
                          ),
                          [[N, u.value === 1]],
                        ),
                        k(
                          a(
                            "div",
                            be,
                            [
                              a("div", we, [
                                a("div", ke, [
                                  i(
                                    w,
                                    {
                                      modelValue: t.opusName,
                                      "onUpdate:modelValue":
                                        s[5] ||
                                        (s[5] = (e) => (t.opusName = e)),
                                    },
                                    {
                                      default: n(() => [
                                        a("div", he, [
                                          (c(!0),
                                          v(
                                            h,
                                            null,
                                            V(
                                              m.value,
                                              (e) => (
                                                c(),
                                                v(
                                                  "div",
                                                  {
                                                    class:
                                                      "preview-item style-item",
                                                    key: e.configValue,
                                                    onClick: (L) =>
                                                      M(e.configValue),
                                                  },
                                                  [
                                                    a(
                                                      "img",
                                                      {
                                                        src: e.picUrl,
                                                        alt: e.name,
                                                        class: d({
                                                          selected:
                                                            t.opusName ===
                                                            e.configValue,
                                                        }),
                                                      },
                                                      null,
                                                      10,
                                                      xe,
                                                    ),
                                                    i(
                                                      r,
                                                      {
                                                        value: e.configValue,
                                                        label: e.name,
                                                      },
                                                      {
                                                        default: n(() => [
                                                          p(_(e.name), 1),
                                                        ]),
                                                        _: 2,
                                                      },
                                                      1032,
                                                      ["value", "label"],
                                                    ),
                                                  ],
                                                  8,
                                                  Ve,
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["modelValue"],
                                  ),
                                ]),
                              ]),
                            ],
                            512,
                          ),
                          [[N, u.value === 2]],
                        ),
                      ]),
                      a("div", Ne, [
                        i(
                          E,
                          {
                            onClick: s[6] || (s[6] = (e) => g("close")),
                            class: "cancel-btn",
                          },
                          {
                            default: n(() => [
                              ...(s[9] || (s[9] = [p("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        i(
                          E,
                          {
                            type: "primary",
                            onClick: F,
                            class: "confirm-btn",
                            loading: y.value,
                          },
                          {
                            default: n(() => [
                              ...(s[10] || (s[10] = [p("确定", -1)])),
                            ]),
                            _: 1,
                          },
                          8,
                          ["loading"],
                        ),
                      ]),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              _: 1,
            },
            8,
            ["visible"],
          )
        );
      };
    },
  }),
  $e = se(Se, [["__scopeId", "data-v-056a962d"]]);
export { $e as default };
