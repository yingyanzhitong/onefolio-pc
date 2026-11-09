import {
  d as re,
  aK as ie,
  u as ue,
  U as pe,
  w as E,
  o as p,
  c as U,
  b as s,
  e as o,
  E as me,
  f as r,
  al as x,
  k as g,
  F as B,
  x as de,
  t as P,
  j as h,
  af as ve,
  X as ce,
  m as c,
  ag as fe,
  l as ye,
  y as D,
  _ as ge,
  r as S,
  P as m,
  V as F,
  Q as xe,
  T as M,
  fT as we,
  fU as ke,
  n as be,
} from "./index-H5P69xwE.js";
import { E as Se, a as ze } from "./el-radio-B8vcGEdN.js";
import { E as _e } from "./el-slider-Fsc0OHc9.js";
import {
  u as Ie,
  E as Ue,
  d as he,
  W as L,
} from "./useWatermarkUpload-BzVHlI6e.js";
/* empty css                       */ import "./index-Coii66PB.js";
import "./upload-CJtf3NzT.js";
const Te = { class: "watermark-main" },
  Ee = ["src"],
  Ve = ["src"],
  We = { class: "flex" },
  $e = { class: "upload-wrapper relative inline-block" },
  Ce = { key: 0, class: "mt-[20px] w-[270px]" },
  Pe = { class: "slider-row" },
  Me = { class: "slider-value" },
  Ne = { class: "slider-row" },
  je = { class: "slider-value" },
  Ae = { class: "mt-9 flex justify-end" },
  Be = re({
    __name: "waterMark",
    props: { visible: { type: Boolean } },
    emits: ["close"],
    setup(R, { emit: q }) {
      const w = ie(),
        N = ue(),
        z = S(!1),
        {
          uploadLoading: O,
          handleElectronImageSelect: X,
          uploadDefaultWatermarkImage: G,
        } = Ie(pe.workWatermark),
        k = S(""),
        e = S({
          position: "无",
          text: "片刻留光",
          watermarkType: 1,
          imageUrl: "",
          transparency: 50,
          fontsize: 50,
        }),
        Y = S(L),
        _ = (a) =>
          !a || typeof a != "string"
            ? !1
            : a.startsWith("http") || a.startsWith("data:image");
      E(
        () => w.waterConfig,
        (a) => {
          a
            ? _(a.content) || (e.value.text = a.content || "片刻留光")
            : (e.value.text = "片刻留光");
        },
        { deep: !0, immediate: !0 },
      );
      const j = S(),
        V = q,
        W = S({
          text: [
            { required: !1, message: "请输入水印内容", trigger: "change" },
          ],
        }),
        H = { 无: 0, 右下: 0, 居中: 1, 平铺: 2 },
        K = { 0: "右下", 1: "居中", 2: "平铺" },
        Q = m(() => {
          const a = A.value;
          return {
            color: `rgba(255, 255, 255, ${e.value.transparency / 100})`,
            fontSize: a,
          };
        });
      (E(
        () => [w.waterImage, w.waterConfig],
        (a) => {
          if (((Y.value = a[0]), a[1])) {
            const t = a[1],
              l = t.content || "",
              u = t.watermarkType || 1,
              d = _(l),
              n = d || u === 2 ? 2 : 1;
            ((e.value.watermarkType = n),
              (e.value.transparency = t.transparency ?? 0),
              (e.value.fontsize = t.fontsize ?? 0),
              d
                ? ((e.value.imageUrl = l),
                  (e.value.text = "片刻留光"),
                  l && (k.value = l))
                : ((e.value.text = l || "片刻留光"), (e.value.imageUrl = "")),
              (e.value.position = t.onOff ? K[t.spreadType] || "右下" : "无"));
          }
        },
        { deep: !0, immediate: !0 },
      ),
        E(
          () => e.value.watermarkType,
          (a, t) => {
            if (a === 1 && t === 2)
              (e.value.imageUrl && (k.value = e.value.imageUrl),
                (e.value.text = "片刻留光"),
                (e.value.imageUrl = ""));
            else if (a === 2 && t === 1)
              if (((e.value.text = ""), k.value)) e.value.imageUrl = k.value;
              else {
                const l = e.value.text;
                l &&
                  (l.startsWith("http") || l.startsWith("data:image")) &&
                  (e.value.imageUrl = l);
              }
          },
        ));
      const A = m(() => {
          const l = 8 + (e.value.fontsize / 100) * 12;
          return Math.round(l);
        }),
        $ = m(() => {
          const l = 20 + (e.value.fontsize / 100) * 60;
          return Math.round(l);
        }),
        C = m(() =>
          e.value.watermarkType === 2
            ? e.value.imageUrl || he
            : _(e.value.text)
              ? e.value.text
              : "",
        ),
        J = m(() => !!(e.value.watermarkType === 2 || _(e.value.text))),
        Z = m(() =>
          e.value.watermarkType !== 1 || _(e.value.text)
            ? !1
            : e.value.position !== "无" && !!e.value.text.trim(),
        ),
        ee = m(() => {
          const a = $.value,
            t = e.value.transparency / 100,
            l = {
              width: `${a}px`,
              height: `${a}px`,
              objectFit: "contain",
              opacity: t,
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 10,
            };
          switch (e.value.position) {
            case "右下":
              return {
                ...l,
                position: "absolute",
                right: "10px",
                bottom: "10px",
                objectPosition: "bottom center",
              };
            case "居中":
              return {
                ...l,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              };
            default:
              return l;
          }
        }),
        te = m(() => {
          const a = e.value.transparency / 100,
            t = A.value;
          return {
            color: `rgba(255, 255, 255, ${a})`,
            fontSize: `${t}px`,
            pointerEvents: "none",
            userSelect: "none",
            whiteSpace: "nowrap",
          };
        }),
        ae = m(() => {
          const a = $.value;
          return {
            width: `${a}px`,
            height: `${a}px`,
            objectFit: "contain",
            transform: "rotate(45deg)",
            pointerEvents: "none",
            userSelect: "none",
          };
        }),
        le = m(() => {
          const a = $.value,
            t = 20,
            l = 10,
            u = 110,
            d = 110,
            n = a * Math.sqrt(2),
            b = n + t,
            f = n + l,
            y = [];
          for (let v = -n; v < d + n; v += f)
            for (let I = -n; I < u + n; I += b)
              y.push({
                style: {
                  position: "absolute",
                  left: `${I}px`,
                  top: `${v}px`,
                  width: `${a}px`,
                  height: `${a}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                },
              });
          return y;
        });
      E(
        () => e.value.position,
        (a) => {
          a === "无"
            ? (W.value.text[0].required = !1)
            : (W.value.text[0].required = !0);
        },
        { immediate: !0, deep: !0 },
      );
      const se = m(() => ({
          position: "relative",
          width: "110px",
          height: "110px",
          borderRadius: "4px",
          backgroundColor: "#f5f7fa",
          backgroundImage: `url(${window.__ONEFOLIO_IMAGE_URL__(L, 1000)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        })),
        oe = m(() => {
          const t = {
            color: `rgba(255, 255, 255, ${e.value.transparency / 100})`,
            fontSize: "14px",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 10,
          };
          switch (e.value.position) {
            case "右下":
              return {
                ...t,
                position: "absolute",
                right: "10px",
                bottom: "10px",
              };
            case "居中":
              return {
                ...t,
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "100%",
                textAlign: "center",
                transform: "translate(-50%, -50%)",
              };
            case "平铺":
              return {
                ...t,
                position: "absolute",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "flex-start",
              };
            default:
              return { display: "none" };
          }
        }),
        ne = (a) => {
          a &&
            a.validate(async (t, l) => {
              var u, d, n, b;
              if (t) {
                if ([F.UNOPEN, F.DATELINE].includes(N.vipInfo)) {
                  await xe("作品水印为VIP专属功能，请开通VIP后使用");
                  return;
                }
                z.value = !0;
                try {
                  if (
                    e.value.watermarkType === 2 &&
                    !e.value.imageUrl &&
                    e.value.position !== "无"
                  )
                    try {
                      const v = await G();
                      ((e.value.imageUrl = v), (k.value = v));
                    } catch {
                      (M({ message: "默认水印图片上传失败" }), (z.value = !1));
                      return;
                    }
                  let y = {
                    content:
                      e.value.position === "无"
                        ? ""
                        : e.value.watermarkType === 2
                          ? e.value.imageUrl
                          : e.value.text,
                    onOff: e.value.position === "无" ? 0 : 1,
                    spreadType: H[e.value.position],
                    transparency: e.value.transparency,
                    watermarkType: e.value.watermarkType,
                    fontsize: e.value.fontsize,
                    userId: (u = N.userInfo) == null ? void 0 : u.id,
                  };
                  ((d = w.waterConfig) != null && d.id
                    ? ((y.id = (n = w.waterConfig) == null ? void 0 : n.id),
                      await we(y))
                    : await ke(y),
                    M({
                      message: "保存成功",
                      onClose: () => {
                        (V("close"), (z.value = !1), w.getWater());
                      },
                    }));
                } catch (f) {
                  ((z.value = !1),
                    M({
                      message:
                        ((b = f.data) == null ? void 0 : b.msg) || "保存失败",
                    }));
                }
              }
            });
        };
      return (a, t) => {
        const l = Ue,
          u = ze,
          d = Se,
          n = ce,
          b = fe,
          f = ye,
          y = ve,
          v = _e,
          I = me;
        return (
          p(),
          U(
            ge,
            {
              visible: R.visible,
              "class-name": "w-[572px]",
              onClose: t[8] || (t[8] = (i) => V("close")),
            },
            {
              title: s(() => [
                ...(t[9] ||
                  (t[9] = [
                    r(
                      "div",
                      {
                        class:
                          "flex h-full w-full items-center pl-6 text-base text-white",
                      },
                      [r("span", null, "水印设置")],
                      -1,
                    ),
                  ])),
              ]),
              default: s(() => [
                o(
                  I,
                  { class: "p-6 bg-[#17181A]" },
                  {
                    default: s(() => [
                      r("div", Te, [
                        r(
                          "div",
                          { class: "preview-area", style: x(se.value) },
                          [
                            J.value && e.value.position !== "无" && C.value
                              ? (p(),
                                g(
                                  B,
                                  { key: 0 },
                                  [
                                    e.value.position === "平铺"
                                      ? (p(),
                                        g(
                                          "div",
                                          {
                                            key: 0,
                                            class: "tiled-watermark-container",
                                            style: x({
                                              opacity:
                                                e.value.transparency / 100,
                                            }),
                                          },
                                          [
                                            (p(!0),
                                            g(
                                              B,
                                              null,
                                              de(
                                                le.value,
                                                (i, T) => (
                                                  p(),
                                                  g(
                                                    "div",
                                                    {
                                                      key: T,
                                                      class:
                                                        "tiled-watermark-item",
                                                      style: x(i.style),
                                                    },
                                                    [
                                                      r(
                                                        "img",
                                                        {
                                                          src: C.value,
                                                          style: x(ae.value),
                                                        },
                                                        null,
                                                        12,
                                                        Ee,
                                                      ),
                                                    ],
                                                    4,
                                                  )
                                                ),
                                              ),
                                              128,
                                            )),
                                          ],
                                          4,
                                        ))
                                      : (p(),
                                        g(
                                          "img",
                                          {
                                            key: 1,
                                            src: C.value,
                                            style: x(ee.value),
                                          },
                                          null,
                                          12,
                                          Ve,
                                        )),
                                  ],
                                  64,
                                ))
                              : Z.value
                                ? (p(),
                                  g(
                                    "div",
                                    {
                                      key: 1,
                                      class: "watermark",
                                      style: x(oe.value),
                                    },
                                    [
                                      e.value.position === "平铺"
                                        ? (p(),
                                          U(
                                            l,
                                            {
                                              key: 0,
                                              content: e.value.text,
                                              font: Q.value,
                                              zIndex: "10",
                                              gap: [10, 20],
                                              rotate: "45",
                                              alpha: e.value.transparency / 100,
                                            },
                                            {
                                              default: s(() => [
                                                ...(t[10] ||
                                                  (t[10] = [
                                                    r(
                                                      "div",
                                                      {
                                                        style: {
                                                          height: "110px",
                                                          width: "110px",
                                                        },
                                                      },
                                                      null,
                                                      -1,
                                                    ),
                                                  ])),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["content", "font", "alpha"],
                                          ))
                                        : (p(),
                                          g(
                                            "span",
                                            { key: 1, style: x(te.value) },
                                            P(e.value.text),
                                            5,
                                          )),
                                    ],
                                    4,
                                  ))
                                : h("", !0),
                          ],
                          4,
                        ),
                        o(
                          y,
                          {
                            model: e.value,
                            "label-width": "90px",
                            ref_key: "formRef",
                            ref: j,
                            rules: W.value,
                            "hide-required-asterisk": "",
                          },
                          {
                            default: s(() => [
                              o(
                                n,
                                { label: "水印分布：", class: "label-style" },
                                {
                                  default: s(() => [
                                    o(
                                      d,
                                      {
                                        modelValue: e.value.position,
                                        "onUpdate:modelValue":
                                          t[0] ||
                                          (t[0] = (i) =>
                                            (e.value.position = i)),
                                      },
                                      {
                                        default: s(() => [
                                          o(
                                            u,
                                            { value: "无" },
                                            {
                                              default: s(() => [
                                                ...(t[11] ||
                                                  (t[11] = [c("无", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                          o(
                                            u,
                                            { value: "右下" },
                                            {
                                              default: s(() => [
                                                ...(t[12] ||
                                                  (t[12] = [c("右下", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                          o(
                                            u,
                                            { value: "居中" },
                                            {
                                              default: s(() => [
                                                ...(t[13] ||
                                                  (t[13] = [c("居中", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                          o(
                                            u,
                                            { value: "平铺" },
                                            {
                                              default: s(() => [
                                                ...(t[14] ||
                                                  (t[14] = [c("平铺", -1)])),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ),
                              e.value.position !== "无"
                                ? (p(),
                                  U(
                                    n,
                                    {
                                      key: 0,
                                      label: "水印类型：",
                                      class: "label-style",
                                    },
                                    {
                                      default: s(() => [
                                        r("div", We, [
                                          o(
                                            d,
                                            {
                                              modelValue: e.value.watermarkType,
                                              "onUpdate:modelValue":
                                                t[1] ||
                                                (t[1] = (i) =>
                                                  (e.value.watermarkType = i)),
                                              class: "shrink-0",
                                            },
                                            {
                                              default: s(() => [
                                                o(
                                                  u,
                                                  { value: 2 },
                                                  {
                                                    default: s(() => [
                                                      ...(t[15] ||
                                                        (t[15] = [
                                                          c("图片", -1),
                                                        ])),
                                                    ]),
                                                    _: 1,
                                                  },
                                                ),
                                                o(
                                                  u,
                                                  { value: 1 },
                                                  {
                                                    default: s(() => [
                                                      ...(t[16] ||
                                                        (t[16] = [
                                                          c("文字", -1),
                                                        ])),
                                                    ]),
                                                    _: 1,
                                                  },
                                                ),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["modelValue"],
                                          ),
                                          e.value.watermarkType === 1
                                            ? (p(),
                                              U(
                                                n,
                                                {
                                                  key: 0,
                                                  "label-width": "0",
                                                  class:
                                                    "reset-el-style label-style",
                                                  prop: "text",
                                                },
                                                {
                                                  default: s(() => [
                                                    o(
                                                      b,
                                                      {
                                                        modelValue:
                                                          e.value.text,
                                                        "onUpdate:modelValue":
                                                          t[2] ||
                                                          (t[2] = (i) =>
                                                            (e.value.text = i)),
                                                        placeholder:
                                                          "请输入水印文字内容",
                                                        maxlength: "10",
                                                        "show-word-limit": "",
                                                      },
                                                      null,
                                                      8,
                                                      ["modelValue"],
                                                    ),
                                                  ]),
                                                  _: 1,
                                                },
                                              ))
                                            : h("", !0),
                                          e.value.watermarkType === 2
                                            ? (p(),
                                              U(
                                                n,
                                                {
                                                  key: 1,
                                                  "label-width": " 0",
                                                  class: "relative",
                                                },
                                                {
                                                  default: s(() => [
                                                    r("div", $e, [
                                                      o(
                                                        f,
                                                        {
                                                          type: "primary",
                                                          class: "upload-btn",
                                                          loading: D(O),
                                                          onClick:
                                                            t[3] ||
                                                            (t[3] = (i) => {
                                                              D(X)((T) => {
                                                                ((e.value.imageUrl =
                                                                  T),
                                                                  (k.value = T),
                                                                  (e.value.text =
                                                                    ""));
                                                              });
                                                            }),
                                                        },
                                                        {
                                                          default: s(() => [
                                                            ...(t[17] ||
                                                              (t[17] = [
                                                                c(
                                                                  "上传水印图片",
                                                                  -1,
                                                                ),
                                                              ])),
                                                          ]),
                                                          _: 1,
                                                        },
                                                        8,
                                                        ["loading"],
                                                      ),
                                                      t[18] ||
                                                        (t[18] = r(
                                                          "div",
                                                          {
                                                            class:
                                                              "upload-tip absolute text-[#808080] text-[12px] top-full left-0 mt-1 whitespace-nowrap",
                                                          },
                                                          " (支持PNG格式，大小不超过2M)",
                                                          -1,
                                                        )),
                                                    ]),
                                                  ]),
                                                  _: 1,
                                                },
                                              ))
                                            : h("", !0),
                                        ]),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : h("", !0),
                            ]),
                            _: 1,
                          },
                          8,
                          ["model", "rules"],
                        ),
                      ]),
                      e.value.position !== "无"
                        ? (p(),
                          g("div", Ce, [
                            r("div", Pe, [
                              t[19] ||
                                (t[19] = r(
                                  "span",
                                  { class: "slider-label" },
                                  "不透明度",
                                  -1,
                                )),
                              o(
                                v,
                                {
                                  modelValue: e.value.transparency,
                                  "onUpdate:modelValue":
                                    t[4] ||
                                    (t[4] = (i) => (e.value.transparency = i)),
                                  min: 0,
                                  max: 100,
                                  "show-tooltip": !1,
                                  size: "small",
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                              r("span", Me, P(e.value.transparency) + "%", 1),
                            ]),
                            r("div", Ne, [
                              t[20] ||
                                (t[20] = r(
                                  "span",
                                  { class: "slider-label" },
                                  "水印大小",
                                  -1,
                                )),
                              o(
                                v,
                                {
                                  modelValue: e.value.fontsize,
                                  "onUpdate:modelValue":
                                    t[5] ||
                                    (t[5] = (i) => (e.value.fontsize = i)),
                                  min: 0,
                                  max: 100,
                                  "show-tooltip": !1,
                                  size: "small",
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                              r("span", je, P(e.value.fontsize) + "%", 1),
                            ]),
                          ]))
                        : h("", !0),
                      r("div", Ae, [
                        o(
                          f,
                          {
                            class: "cancel-btn",
                            onClick: t[6] || (t[6] = (i) => V("close")),
                          },
                          {
                            default: s(() => [
                              ...(t[21] || (t[21] = [c("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        o(
                          f,
                          {
                            type: "primary",
                            class: "confirm-btn",
                            onClick: t[7] || (t[7] = (i) => ne(j.value)),
                            loading: z.value,
                          },
                          {
                            default: s(() => [
                              ...(t[22] || (t[22] = [c("保存", -1)])),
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
  Ge = be(Be, [["__scopeId", "data-v-a614ddaa"]]);
export { Ge as default };
