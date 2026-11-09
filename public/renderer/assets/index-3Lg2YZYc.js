import {
  d as re,
  u as xe,
  r as p,
  w as ae,
  o as g,
  k as J,
  e,
  X as ve,
  b as t,
  ag as _e,
  m as G,
  f as d,
  h as Re,
  y as ee,
  F as le,
  x as ne,
  z as ke,
  A as He,
  T as H,
  B as Be,
  D as Je,
  U as je,
  n as ce,
  c as W,
  _ as Ce,
  af as Ae,
  l as me,
  t as ue,
  H as Ie,
  j as K,
  P as ye,
  b9 as il,
  a as Xe,
  ba as nl,
  bb as ul,
  bc as Oe,
  aK as rl,
  E as cl,
  ah as pe,
  bd as dl,
  be as pl,
  p as qe,
  s as Pe,
  Y as we,
  V as ie,
  Q as Qe,
  C as ml,
  bf as fl,
  bg as We,
  bh as vl,
  aN as ge,
  K as gl,
  aL as yl,
  M as _l,
  q as bl,
  al as hl,
  bi as kl,
  bj as $e,
  ad as xl,
  aQ as Ue,
  aO as Ge,
  bk as Ke,
  aR as Cl,
  bl as Al,
  aa as Il,
  aT as Tl,
  ac as Sl,
  aV as Vl,
  a8 as El,
  a9 as Dl,
  aM as Nl,
  bm as Pl,
  bn as wl,
  bo as $l,
  bp as Ul,
} from "./index-H5P69xwE.js";
import { E as Te, a as Se } from "./el-select-Dbs4rbt-.js";
import { _ as Rl } from "./edit-CcSTqXIJ.js";
import { s as Ol } from "./share-Bl6dbdhf.js";
import { _ as Fl } from "./del-DowMvQZh.js";
import { l as Fe } from "./vue-draggable-plus-BfExMZG1.js";
import { u as ze, b as Ll } from "./upload-CJtf3NzT.js";
import { d as Ml, a as Bl } from "./delete-from-cos-B40PtnLp.js";
import { _ as Jl, U as Ye, T as jl } from "./type-more-Dldxx4ZK.js";
import { _ as Wl } from "./pic-del-Cy9CBxfk.js";
import { a as Gl } from "./el-radio-B8vcGEdN.js";
import { E as Kl } from "./el-switch-CzX65GcR.js";
import { _ as zl } from "./type-edit-CA_FYodf.js";
import { _ as Hl } from "./type-del-D_3bGgqr.js";
import { _ as Xl } from "./index.vue_vue_type_script_setup_true_lang-D3nRnbON.js";
import { c as ql } from "./checkCapacity-Dfpk5eFm.js";
import { R as Ql } from "./refreshButton-CVCCYqAN.js";
import "./index-BcpYX-RA.js";
const Yl =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEbSURBVEiJ7ZVvDcIwEMVfCQImoRKQMBSAhEnAAXOAhEmYhOEACdQBOHh8uSVluystf8KXvWTJsrb362vurcCiRf8WyZbkjaTXxteFxTyA8QGAO4Czc+4+wgAcAQQZe3vXDckLbQ0kO3m/Wu6yHEmBXH0EawpATzCSm1JYnSjayWYaaY4prJVv+5JjvBkwH81rEzCmOnUKHAx3JbBR/btHObyAVcY6kqxjxmrCrKErYJ6zrXMuAIDkMBhrdymH3thlrzmL1mU71KBdYrGas0SEBp0yd6mF3YJZXZ3XpVJkb8FkzJPckDwl/kRNFiyC9gpMa/2vwHJzlnXsr2AHBeYTPwTKTZLlyroPpzkLALYkK8lqFc0L47xFi36iB7xZdNwoB3VRAAAAAElFTkSuQmCC",
  Zl = { class: "panel" },
  ea = { class: "display:block;width:100%" },
  la = ["src", "onClick"],
  aa = ["src"],
  ta = re({
    __name: "BasicInfo",
    props: { form: {}, packageImage: {} },
    emits: [
      "update:form",
      "update:packageImage",
      "image-change",
      "image-delete",
    ],
    setup(P, { expose: R, emit: h }) {
      const v = P,
        x = h,
        E = xe(),
        C = p(),
        b = p(!1),
        s = [],
        L = p([...v.packageImage]),
        r = p([]);
      ae(
        () => v.packageImage,
        (_) => {
          L.value = [..._];
        },
        { deep: !0 },
      );
      const A = (_) => {
          (_ && _.length > 9 && (_ = _.slice(0, 9)),
            x("update:form", { ...v.form, amount: _ }));
        },
        S = (_) => {
          (_ && _.length > 9 && (_ = _.slice(0, 9)),
            x("update:form", { ...v.form, deposit: _ }));
        },
        I = async (_) => {
          var D, q, O;
          if (b.value) return !1;
          const y = v.packageImage.filter((c) => c.url && !c._pending).length;
          if (_.length > 30) {
            (H({
              message: `至多上传30张图片，您还可以上传${30 - _.length}张图片`,
              duration: 2e3,
            }),
              (D = C.value) == null || D.clearInput());
            return;
          }
          if (y + _.length > 30) {
            (H({
              message: `至多上传30张图片，您已经上传${y}张图片`,
              duration: 2e3,
            }),
              (q = C.value) == null || q.clearInput());
            return;
          }
          const m = Array.from(_);
          for (const c of m) {
            const k = await Be(c, 2e3, 0.85),
              i = Symbol(),
              z = URL.createObjectURL(k),
              Y = Je(c.name);
            r.value.push({ file: k, localUrl: z, id: i, fileName: Y });
            const B = [...v.packageImage];
            (B.push({
              url: z,
              _pending: !0,
              _pendingId: i,
              name: Y,
              isCover: 0,
            }),
              B[0].type ||
                B.unshift({ url: "", name: "", type: "uploader", isCover: 0 }),
              x("update:packageImage", B));
          }
          (O = C.value) == null || O.clearInput();
        },
        a = async (_, y) => {
          const m = await Be(_, 2e3, 0.85),
            D = Je(_.name),
            q = { ...y, file: m, Key: `/${E.userInfo.id}/${je.opusPic}/${D}` },
            { promise: O, abort: c } = await ze(q),
            k = await O;
          s.push(c);
          const i = [...v.packageImage];
          (i.length === 0
            ? i.push({ url: k, name: D, isCover: 0 })
            : i.push({ url: k, name: D, isCover: 1 }),
            i[0].type ||
              i.unshift({ url: "", name: "", type: "uploader", isCover: 0 }),
            x("update:packageImage", i));
        },
        u = async (_) => {
          if (r.value.length === 0) return !0;
          const y = [...v.packageImage];
          for (const m of r.value)
            try {
              const D = {
                  ..._,
                  file: m.file,
                  Key: `/${E.userInfo.id}/${je.opusPic}/${m.fileName}`,
                },
                { promise: q, abort: O } = await ze(D),
                c = await q;
              s.push(O);
              const k = y.find((i) => i._pending && i._pendingId === m.id);
              (k && ((k.url = c), delete k._pending, delete k._pendingId),
                URL.revokeObjectURL(m.localUrl));
            } catch (D) {
              return (
                console.error("上传图片失败:", D),
                H({ message: "图片上传失败，请重试" }),
                !1
              );
            }
          return (x("update:packageImage", y), (r.value = []), !0);
        },
        w = (_, y) => {
          if (_._pending) {
            const m = r.value.findIndex((D) => D.id === _._pendingId);
            m > -1 &&
              (URL.revokeObjectURL(r.value[m].localUrl), r.value.splice(m, 1));
          } else {
            x("image-delete", { work: _, index: y });
            return;
          }
          x("image-delete", { work: _, index: y });
        },
        M = (_) => {
          const y = [...L.value];
          x("update:packageImage", y);
        };
      return (
        R({ upload: a, uploadPendingFiles: u, pendingFiles: r }),
        (_, y) => {
          const m = _e,
            D = ve,
            q = Jl,
            O = He,
            c = Re;
          return (
            g(),
            J("div", Zl, [
              e(
                D,
                {
                  label: "总价(￥)：",
                  class: "reset-el-style",
                  prop: "amount",
                },
                {
                  default: t(() => [
                    e(
                      m,
                      {
                        placeholder: "输入总价，不填代表”面议“",
                        type: "number",
                        "model-value": P.form.amount,
                        "onUpdate:modelValue": A,
                      },
                      {
                        append: t(() => [...(y[1] || (y[1] = [G("元", -1)]))]),
                        _: 1,
                      },
                      8,
                      ["model-value"],
                    ),
                  ]),
                  _: 1,
                },
              ),
              e(
                D,
                {
                  label: "定金(￥)：",
                  class: "reset-el-style",
                  prop: "deposit",
                },
                {
                  default: t(() => [
                    e(
                      m,
                      {
                        placeholder: "输入总价，不填代表”面议“",
                        type: "number",
                        "model-value": P.form.deposit,
                        "onUpdate:modelValue": S,
                      },
                      {
                        append: t(() => [...(y[2] || (y[2] = [G("元", -1)]))]),
                        _: 1,
                      },
                      8,
                      ["model-value"],
                    ),
                  ]),
                  _: 1,
                },
              ),
              e(
                D,
                {
                  label: "套餐图片：",
                  class: "reset-el-style package",
                  prop: "name",
                },
                {
                  default: t(() => [
                    d("div", ea, [
                      e(
                        c,
                        {
                          style: {
                            height: "170px",
                            backgroundColor: "transparent",
                            borderColor: "transparent",
                          },
                        },
                        {
                          default: t(() => [
                            e(
                              q,
                              {
                                "max-size": 1024 * 1024 * 10,
                                accept: [".jpg", ".png", ".jpeg"],
                                multiple: "",
                                onFileSelected: I,
                                class: "upload-image",
                                ref_key: "uploadImgRef",
                                ref: C,
                              },
                              {
                                default: t(({ triggerUpload: k }) => [
                                  d(
                                    "img",
                                    {
                                      class: "h-full w-full object-cover",
                                      src: ee(Ye),
                                      onClick: k,
                                    },
                                    null,
                                    8,
                                    la,
                                  ),
                                ]),
                                _: 1,
                              },
                              512,
                            ),
                            e(
                              ee(Fe),
                              {
                                modelValue: L.value,
                                "onUpdate:modelValue":
                                  y[0] || (y[0] = (k) => (L.value = k)),
                                class: "work-list-row flex-drop",
                                filter: ".unDrop",
                                draggable: ".Drop",
                                animation: 150,
                                onUpdate: M,
                              },
                              {
                                default: t(() => [
                                  (g(!0),
                                  J(
                                    le,
                                    null,
                                    ne(
                                      L.value,
                                      (k, i) => (
                                        g(),
                                        J(
                                          "div",
                                          {
                                            class: ke([
                                              "package-card",
                                              k.type ? "unDrop" : "Drop",
                                            ]),
                                            key: i,
                                          },
                                          [
                                            d(
                                              "img",
                                              {
                                                src: k._pending
                                                  ? k.url
                                                  : k.url +
                                                    "?imageView2/2/w/400/q/85",
                                                class:
                                                  "h-full w-full object-cover",
                                              },
                                              null,
                                              8,
                                              aa,
                                            ),
                                            e(
                                              O,
                                              {
                                                src: ee(Wl),
                                                fit: "fill",
                                                class:
                                                  "handle-icon-first hover",
                                                onClick: (z) => w(k, i),
                                              },
                                              null,
                                              8,
                                              ["src", "onClick"],
                                            ),
                                          ],
                                          2,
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
                            ),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                  _: 1,
                },
              ),
            ])
          );
        }
      );
    },
  }),
  sa = ce(ta, [["__scopeId", "data-v-645697c3"]]),
  oa = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  ia = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  na = { class: "mt-9 flex justify-end" },
  ua = re({
    __name: "Custom",
    props: {
      visible: { type: Boolean },
      title: {},
      fieldLabel: {},
      inputType: {},
      maxLength: {},
      defaultValue: {},
    },
    emits: ["close", "refresh"],
    setup(P, { expose: R, emit: h }) {
      const v = P,
        x = h,
        E = p(),
        C = () => {
          x("close");
        },
        b = Ie({
          name: [{ required: !0, message: "请输入内容", trigger: "change" }],
        }),
        s = p({ name: v.defaultValue || "" });
      ae(
        () => v.defaultValue,
        (r) => {
          s.value.name = r || "";
        },
      );
      const L = () => {
        x("refresh", s.value.name, v.fieldLabel);
      };
      return (
        R({ form: s }),
        (r, A) => {
          const S = _e,
            I = ve,
            a = Ae,
            u = me;
          return (
            g(),
            W(
              Ce,
              { visible: P.visible, "class-name": "w-[400px]", onClose: C },
              {
                title: t(() => [
                  d("div", oa, [d("span", null, ue(P.title), 1)]),
                ]),
                default: t(() => [
                  d("div", ia, [
                    e(
                      a,
                      {
                        model: s.value,
                        ref_key: "formRef",
                        ref: E,
                        "label-width": "100px",
                        rules: b,
                        "hide-required-asterisk": "",
                        "label-position": "top",
                      },
                      {
                        default: t(() => [
                          e(
                            I,
                            {
                              label: P.fieldLabel,
                              class: "reset-el-style",
                              prop: "name",
                            },
                            {
                              default: t(() => [
                                e(
                                  S,
                                  {
                                    placeholder: `请输入${P.fieldLabel}`,
                                    modelValue: s.value.name,
                                    "onUpdate:modelValue":
                                      A[0] ||
                                      (A[0] = (w) => (s.value.name = w)),
                                    maxlength: P.maxLength,
                                    type: P.inputType,
                                  },
                                  null,
                                  8,
                                  [
                                    "placeholder",
                                    "modelValue",
                                    "maxlength",
                                    "type",
                                  ],
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["label"],
                          ),
                        ]),
                        _: 1,
                      },
                      8,
                      ["model", "rules"],
                    ),
                    d("div", na, [
                      e(
                        u,
                        {
                          class:
                            "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px]",
                          onClick: C,
                        },
                        {
                          default: t(() => [
                            ...(A[1] || (A[1] = [G("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      e(
                        u,
                        {
                          type: "primary",
                          class:
                            "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[64px]",
                          onClick: L,
                        },
                        {
                          default: t(() => [
                            ...(A[2] || (A[2] = [G("确定", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["visible"],
            )
          );
        }
      );
    },
  }),
  ra = ce(ua, [["__scopeId", "data-v-4d76a073"]]),
  ca = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  da = { class: "bg-[#17181A] p-[20px] pt-5 pb-0 rounded-b-[8px]" },
  pa = { class: "flex items-center space-x-4" },
  ma = { class: "flex items-center space-x-4" },
  fa = {
    class:
      "flex justify-center pt-[70px] pl-6 pr-6 pb-4 bg-[#17181A] rounded-b-[8px]",
  },
  va = re({
    __name: "ServerConfig",
    props: { visible: { type: Boolean }, type: {}, serviceParam: {} },
    emits: ["close", "update-service-param"],
    setup(P, { emit: R }) {
      const h = P,
        v = R,
        x = p("");
      xe();
      const E = p(),
        C = p(!1),
        b = p(!1),
        s = p(""),
        L = p(""),
        r = p("text"),
        A = p(12),
        S = p(""),
        I = p(),
        a = [
          { label: "1小时内", value: "1小时内" },
          { label: "1-3小时", value: "1-3小时" },
          { label: "3小时以上", value: "3小时以上" },
          { label: "自定义", value: "custom" },
        ],
        u = [
          { label: "网盘", value: "网盘" },
          { label: "U盘", value: "U盘" },
          { label: "实体相册", value: "实体相册" },
          { label: "自定义", value: "custom" },
        ],
        w = [
          { label: "单机位", value: "单机位" },
          { label: "双机位", value: "双机位" },
          { label: "三机位", value: "三机位" },
          { label: "四机位", value: "四机位" },
          { label: "五机位", value: "五机位" },
          { label: "六机位", value: "六机位" },
          { label: "七机位", value: "七机位" },
          { label: "八机位", value: "八机位" },
          { label: "九机位", value: "九机位" },
        ],
        M = p([]),
        _ = ye(() => [...a.slice(0, -1), ...M.value, a[3]]),
        y = p([]),
        m = ye(() => [...u.slice(0, -1), ...y.value, u[3]]),
        D = ye(() => (h.type === 1 ? "服务参数：摄影" : "服务参数：摄像")),
        q = (l, f) => {
          (console.log(l, f),
            (b.value = !1),
            f === "拍摄时长" ? z(l) : f === "交付方式" && Y(l));
        },
        O = (l) => {
          ((s.value = l.title),
            (L.value = l.fieldLabel),
            (r.value = l.inputType || "text"),
            (A.value = l.maxLength || 12),
            (S.value = l.defaultValue || ""),
            (b.value = !0));
        },
        c = () => {
          O({
            title: "自定义",
            fieldLabel: "拍摄时长",
            inputType: "text",
            maxLength: 5,
          });
        },
        k = () => {
          O({
            title: "自定义",
            fieldLabel: "交付方式",
            inputType: "text",
            maxLength: 5,
          });
        },
        i = p({
          type: h.type,
          shootTime: "",
          ypTotal: void 0,
          jxTotal: void 0,
          takePosition: "",
          timeTotal: void 0,
          finishWay: "",
          dressNumber: void 0,
          makeup: 0,
        });
      (ae(
        () => i.value.shootTime,
        (l) => {
          l === "custom" &&
            (c(),
            setTimeout(() => {
              i.value.shootTime = "";
            }, 0));
        },
      ),
        ae(
          () => i.value.finishWay,
          (l) => {
            l === "custom" &&
              (k(),
              setTimeout(() => {
                i.value.finishWay = "";
              }, 0));
          },
        ),
        ae(
          [() => h.serviceParam, () => h.type],
          ([l, f]) => {
            (console.log("这是个啥 param", l),
              (i.value = {
                type: f,
                shootTime: l == null ? void 0 : l.shootTime,
                ypTotal: l == null ? void 0 : l.ypTotal,
                jxTotal: l == null ? void 0 : l.jxTotal,
                takePosition: l == null ? void 0 : l.takePosition,
                timeTotal: l == null ? void 0 : l.timeTotal,
                finishWay: l == null ? void 0 : l.finishWay,
                dressNumber: l == null ? void 0 : l.dressNumber,
                makeup: (l == null ? void 0 : l.makeup) || 0,
              }),
              (x.value = l != null && l.dressNumber ? "yes" : "no"),
              l &&
                ((i.value = { ...i.value, ...l }),
                (i.value.makeup = i.value.makeup || 0),
                l.shootTime &&
                  !a.some((F) => F.value === l.shootTime) &&
                  !M.value.some((F) => F.value === l.shootTime) &&
                  M.value.push({ label: l.shootTime, value: l.shootTime }),
                l.finishWay &&
                  !u.some((F) => F.value === l.finishWay) &&
                  !y.value.some((F) => F.value === l.finishWay) &&
                  y.value.push({ label: l.finishWay, value: l.finishWay })));
          },
          { deep: !0, immediate: !0 },
        ));
      const z = (l) => {
          ((C.value = !1),
            l &&
              (M.value.some((F) => F.value === l) ||
                M.value.push({ label: l, value: l }),
              (i.value.shootTime = l)));
        },
        Y = (l) => {
          ((C.value = !1),
            l &&
              (y.value.some((F) => F.value === l) ||
                y.value.push({ label: l, value: l }),
              (i.value.finishWay = l)));
        },
        B = () => {
          v("close");
        },
        Z = async () => {
          var f;
          const l = await ((f = E.value) == null ? void 0 : f.validate());
          if ((console.log(l), !!l)) {
            if (!i.value.shootTime) {
              H({ message: "请选择拍摄时长" });
              return;
            }
            if (
              (h.type === 1 && i.value.ypTotal === void 0) ||
              i.value.ypTotal === null
            ) {
              H({ message: "请输入原片数量" });
              return;
            }
            if (
              (h.type === 1 && i.value.jxTotal === void 0) ||
              i.value.jxTotal === null
            ) {
              H({ message: "请输入精修数量" });
              return;
            }
            if (
              (h.type === 2 && i.value.timeTotal === void 0) ||
              i.value.timeTotal === null
            ) {
              H({ message: "请输入成片时长" });
              return;
            }
            if (!i.value.finishWay) {
              H({ message: "请选择交付方式" });
              return;
            }
            (v("update-service-param", { ...i.value, type: h.type }), B());
          }
        };
      return (l, f) => {
        const F = Se,
          de = Te,
          $ = ve,
          te = _e,
          X = Gl,
          Ve = Ae,
          be = me;
        return (
          g(),
          J(
            le,
            null,
            [
              e(
                Ce,
                { visible: P.visible, "class-name": "w-[400px]", onClose: B },
                {
                  title: t(() => [
                    d("div", ca, [d("span", null, ue(D.value), 1)]),
                  ]),
                  default: t(() => [
                    d("div", da, [
                      e(
                        Ve,
                        {
                          ref_key: "formRef",
                          ref: E,
                          model: i.value,
                          "label-position": "left",
                          "label-width": "80px",
                          class: "space-y-4",
                        },
                        {
                          default: t(() => [
                            e(
                              $,
                              {
                                label: "拍摄时长",
                                prop: "shootTime",
                                class: "reset-el-style",
                              },
                              {
                                default: t(() => [
                                  e(
                                    de,
                                    {
                                      modelValue: i.value.shootTime,
                                      "onUpdate:modelValue":
                                        f[0] ||
                                        (f[0] = (T) => (i.value.shootTime = T)),
                                      placeholder: "选择拍摄时长",
                                      class: "!w-[214px]",
                                    },
                                    {
                                      default: t(() => [
                                        (g(!0),
                                        J(
                                          le,
                                          null,
                                          ne(
                                            _.value,
                                            (T) => (
                                              g(),
                                              W(
                                                F,
                                                {
                                                  key: T.value,
                                                  label: T.label,
                                                  value: T.value,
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
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                            P.type === 1
                              ? (g(),
                                W(
                                  $,
                                  {
                                    key: 0,
                                    label: "原片数量",
                                    prop: "ypTotal",
                                    class: "reset-el-style",
                                  },
                                  {
                                    default: t(() => [
                                      e(
                                        te,
                                        {
                                          modelValue: i.value.ypTotal,
                                          "onUpdate:modelValue":
                                            f[1] ||
                                            (f[1] = (T) =>
                                              (i.value.ypTotal = T)),
                                          modelModifiers: { number: !0 },
                                          type: "number",
                                          placeholder: "填写原片数量",
                                          class: "!w-[214px]",
                                          oninput:
                                            "if(this.value.length > 8) this.value = this.value.slice(0, 8)",
                                        },
                                        null,
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ))
                              : P.type === 2
                                ? (g(),
                                  W(
                                    $,
                                    {
                                      key: 1,
                                      label: "成片时长",
                                      prop: "timeTotal",
                                      class: "reset-el-style",
                                    },
                                    {
                                      default: t(() => [
                                        e(
                                          te,
                                          {
                                            modelValue: i.value.timeTotal,
                                            "onUpdate:modelValue":
                                              f[2] ||
                                              (f[2] = (T) =>
                                                (i.value.timeTotal = T)),
                                            modelModifiers: { number: !0 },
                                            type: "number",
                                            placeholder: "填写成片时长（分钟）",
                                            class: "!w-[214px]",
                                            oninput:
                                              "if(this.value.length > 8) this.value = this.value.slice(0, 8)",
                                          },
                                          null,
                                          8,
                                          ["modelValue"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : K("", !0),
                            P.type === 1
                              ? (g(),
                                W(
                                  $,
                                  {
                                    key: 2,
                                    label: "精修数量",
                                    prop: "jxTotal",
                                    class: "reset-el-style",
                                  },
                                  {
                                    default: t(() => [
                                      e(
                                        te,
                                        {
                                          modelValue: i.value.jxTotal,
                                          "onUpdate:modelValue":
                                            f[3] ||
                                            (f[3] = (T) =>
                                              (i.value.jxTotal = T)),
                                          modelModifiers: { number: !0 },
                                          type: "number",
                                          placeholder: "填写精修数量",
                                          class: "!w-[214px]",
                                          oninput:
                                            "if(this.value.length > 8) this.value = this.value.slice(0, 8)",
                                        },
                                        null,
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ))
                              : K("", !0),
                            P.type === 2
                              ? (g(),
                                W(
                                  $,
                                  {
                                    key: 3,
                                    label: "拍摄机位",
                                    prop: "takePosition",
                                    class: "reset-el-style",
                                  },
                                  {
                                    default: t(() => [
                                      e(
                                        de,
                                        {
                                          modelValue: i.value.takePosition,
                                          "onUpdate:modelValue":
                                            f[4] ||
                                            (f[4] = (T) =>
                                              (i.value.takePosition = T)),
                                          placeholder: "选择拍摄机位",
                                          class: "!w-[214px]",
                                        },
                                        {
                                          default: t(() => [
                                            (g(),
                                            J(
                                              le,
                                              null,
                                              ne(w, (T) =>
                                                e(
                                                  F,
                                                  {
                                                    key: T.value,
                                                    label: T.label,
                                                    value: T.value,
                                                  },
                                                  null,
                                                  8,
                                                  ["label", "value"],
                                                ),
                                              ),
                                              64,
                                            )),
                                          ]),
                                          _: 1,
                                        },
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ))
                              : K("", !0),
                            e(
                              $,
                              {
                                label: "产品交付",
                                prop: "finishWay",
                                class: "reset-el-style",
                              },
                              {
                                default: t(() => [
                                  e(
                                    de,
                                    {
                                      modelValue: i.value.finishWay,
                                      "onUpdate:modelValue":
                                        f[5] ||
                                        (f[5] = (T) => (i.value.finishWay = T)),
                                      placeholder: "选择交付产品",
                                      class: "!w-[214px]",
                                    },
                                    {
                                      default: t(() => [
                                        (g(!0),
                                        J(
                                          le,
                                          null,
                                          ne(
                                            m.value,
                                            (T) => (
                                              g(),
                                              W(
                                                F,
                                                {
                                                  key: T.value,
                                                  label: T.label,
                                                  value: T.value,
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
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                            e(
                              $,
                              {
                                label: "服装",
                                prop: "dressNumber",
                                class: "reset-el-style",
                              },
                              {
                                default: t(() => [
                                  d("div", pa, [
                                    e(
                                      X,
                                      {
                                        modelValue: x.value,
                                        "onUpdate:modelValue":
                                          f[6] || (f[6] = (T) => (x.value = T)),
                                        label: "no",
                                      },
                                      {
                                        default: t(() => [
                                          ...(f[12] ||
                                            (f[12] = [G("不提供", -1)])),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                    e(
                                      X,
                                      {
                                        modelValue: x.value,
                                        "onUpdate:modelValue":
                                          f[7] || (f[7] = (T) => (x.value = T)),
                                        label: "yes",
                                      },
                                      {
                                        default: t(() => [
                                          ...(f[13] ||
                                            (f[13] = [G("提供", -1)])),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                    x.value === "yes"
                                      ? (g(),
                                        W(
                                          te,
                                          {
                                            key: 0,
                                            modelValue: i.value.dressNumber,
                                            "onUpdate:modelValue":
                                              f[8] ||
                                              (f[8] = (T) =>
                                                (i.value.dressNumber = T)),
                                            placeholder: "填写服装数量",
                                            class: "w-32 ml-2",
                                            type: "number",
                                            min: "0",
                                            oninput:
                                              "if(this.value.length > 8) this.value = this.value.slice(0, 8)",
                                          },
                                          null,
                                          8,
                                          ["modelValue"],
                                        ))
                                      : K("", !0),
                                  ]),
                                ]),
                                _: 1,
                              },
                            ),
                            e(
                              $,
                              {
                                label: "化妆",
                                prop: "makeup",
                                class: "reset-el-style",
                              },
                              {
                                default: t(() => [
                                  d("div", ma, [
                                    e(
                                      X,
                                      {
                                        modelValue: i.value.makeup,
                                        "onUpdate:modelValue":
                                          f[9] ||
                                          (f[9] = (T) => (i.value.makeup = T)),
                                        label: 0,
                                      },
                                      {
                                        default: t(() => [
                                          ...(f[14] ||
                                            (f[14] = [G("不提供", -1)])),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
                                    ),
                                    e(
                                      X,
                                      {
                                        modelValue: i.value.makeup,
                                        "onUpdate:modelValue":
                                          f[10] ||
                                          (f[10] = (T) => (i.value.makeup = T)),
                                        label: 1,
                                      },
                                      {
                                        default: t(() => [
                                          ...(f[15] ||
                                            (f[15] = [G("提供", -1)])),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["modelValue"],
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
                        ["model"],
                      ),
                    ]),
                    d("div", fa, [
                      e(
                        be,
                        {
                          class: "!bg-[#2c2c2c] !text-white !border-[#494949]",
                          onClick: B,
                        },
                        {
                          default: t(() => [
                            ...(f[16] || (f[16] = [G("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      e(
                        be,
                        {
                          type: "primary",
                          class: "!bg-[#0067FF] !text-white !border-[#0067FF]",
                          onClick: Z,
                        },
                        {
                          default: t(() => [
                            ...(f[17] || (f[17] = [G("确定", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["visible"],
              ),
              b.value
                ? (g(),
                  W(
                    ra,
                    {
                      key: 0,
                      visible: b.value,
                      title: s.value,
                      "field-label": L.value,
                      "input-type": r.value,
                      "max-length": A.value,
                      "default-value": S.value,
                      onClose: f[11] || (f[11] = (T) => (b.value = !1)),
                      onRefresh: q,
                      ref_key: "customRef",
                      ref: I,
                    },
                    null,
                    8,
                    [
                      "visible",
                      "title",
                      "field-label",
                      "input-type",
                      "max-length",
                      "default-value",
                    ],
                  ))
                : K("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  ga = ce(va, [["__scopeId", "data-v-a0db35e2"]]),
  ya = { class: "panel" },
  _a = { class: "flex flex-1 gap-[10px]" },
  ba = re({
    __name: "ServiceInfo",
    props: { form: {}, serviceParam: {} },
    emits: ["update:form"],
    setup(P, { emit: R }) {
      const h = P,
        v = R,
        x = p(!1),
        E = p(h.serviceParam.type || 0),
        C = p(h.serviceParam);
      ae(
        () => h.serviceParam,
        (a) => {
          ((C.value = a), (E.value = a.type || 0));
        },
        { immediate: !0 },
      );
      const b = p(!1);
      ae(
        () => h.serviceParam,
        (a) => {
          try {
            b.value = !!(
              a.shootTime ||
              a.ypTotal ||
              a.jxTotal ||
              a.takePosition ||
              a.timeTotal ||
              a.finishWay ||
              a.dressNumber !== void 0 ||
              a.makeup !== void 0
            );
          } catch {
            b.value = !1;
          }
        },
        { immediate: !0 },
      );
      const s = (a) => {
          const u = { ...h.form, serviceParam: JSON.stringify(a) };
          ((C.value = a), v("update:form", u));
        },
        L = (a) => {
          v("update:form", { ...h.form, serviceDetails: a.trim() });
        },
        r = (a) => {
          v("update:form", { ...h.form, tips: a.trim() });
        },
        A = (a) =>
          a
            ? !!(
                a.shootTime ||
                a.ypTotal ||
                a.jxTotal ||
                a.takePosition ||
                a.timeTotal ||
                a.finishWay ||
                (a.dressNumber !== void 0 && a.dressNumber !== null) ||
                (a.makeup !== void 0 && a.makeup !== null)
              )
            : !1,
        S = async (a) => {
          const u = C.value.type || 0;
          if (A(C.value))
            try {
              await Xe.confirm({
                title: "提示",
                message: "切换服务类型，将清空当前设置的服务参数，是否确认？",
              });
              const w = {
                ...h.form,
                type: a,
                serviceParam: JSON.stringify({}),
              };
              ((C.value = {}), (b.value = !1), v("update:form", w));
            } catch {
              E.value = u;
            }
          else if (a === 0) {
            const w = {
                shootTime: void 0,
                ypTotal: void 0,
                jxTotal: void 0,
                takePosition: void 0,
                timeTotal: void 0,
                finishWay: void 0,
                dressNumber: void 0,
                makeup: void 0,
                type: 0,
              },
              M = { ...h.form, type: a, serviceParam: JSON.stringify(w) };
            ((C.value = w), (b.value = !1), v("update:form", M));
          }
        },
        I = () => {
          ((x.value = !0), console.log(C.value));
        };
      return (a, u) => {
        const w = Se,
          M = Te,
          _ = me,
          y = ve,
          m = _e;
        return (
          g(),
          J(
            le,
            null,
            [
              d("div", ya, [
                e(
                  y,
                  {
                    label: "服务类型：",
                    class: "reset-el-style",
                    prop: "type",
                  },
                  {
                    default: t(() => [
                      d("div", _a, [
                        e(
                          M,
                          {
                            class: "search-select !w-[215px]",
                            modelValue: E.value,
                            "onUpdate:modelValue":
                              u[0] || (u[0] = (D) => (E.value = D)),
                            onChange: S,
                          },
                          {
                            default: t(() => [
                              e(w, { label: "通用", value: 0 }),
                              e(w, { label: "摄影", value: 1 }),
                              e(w, { label: "摄像", value: 2 }),
                            ]),
                            _: 1,
                          },
                          8,
                          ["modelValue"],
                        ),
                        E.value !== 0
                          ? (g(),
                            W(
                              _,
                              {
                                key: 0,
                                class:
                                  "w-[100px] h-[32px] !text-white !text-[12px] !bg-[#17181A] !border-[#666666] border-dashed",
                                icon: ee(il),
                                onClick: I,
                              },
                              {
                                default: t(() => [
                                  G(ue(b.value ? "已设置" : "服务参数"), 1),
                                ]),
                                _: 1,
                              },
                              8,
                              ["icon"],
                            ))
                          : K("", !0),
                      ]),
                    ]),
                    _: 1,
                  },
                ),
                e(
                  y,
                  {
                    label: "服务详情：",
                    class: "reset-el-style",
                    prop: "serviceDetails",
                  },
                  {
                    default: t(() => [
                      e(
                        m,
                        {
                          type: "textarea",
                          "model-value": P.form.serviceDetails,
                          "onUpdate:modelValue": L,
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "请填写服务详情",
                        },
                        null,
                        8,
                        ["model-value"],
                      ),
                    ]),
                    _: 1,
                  },
                ),
                e(
                  y,
                  {
                    label: "温馨提示：",
                    class: "reset-el-style btMargin",
                    prop: "tips",
                  },
                  {
                    default: t(() => [
                      e(
                        m,
                        {
                          type: "textarea",
                          "model-value": P.form.tips,
                          "onUpdate:modelValue": r,
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "请填写温馨提示",
                        },
                        null,
                        8,
                        ["model-value"],
                      ),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              x.value
                ? (g(),
                  W(
                    ga,
                    {
                      key: 0,
                      visible: x.value,
                      onClose: u[1] || (u[1] = (D) => (x.value = !1)),
                      type: E.value,
                      "service-param": C.value,
                      onUpdateServiceParam: s,
                    },
                    null,
                    8,
                    ["visible", "type", "service-param"],
                  ))
                : K("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  ha = ce(ba, [["__scopeId", "data-v-c70d00ef"]]),
  ka = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  xa = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  Ca = { class: "mt-9 flex justify-end" },
  Aa = re({
    __name: "editType",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(P, { expose: R, emit: h }) {
      const v = h,
        x = p(!1),
        E = p(),
        C = Ie({
          name: [
            { required: !0, message: "请输入分类名称", trigger: "change" },
          ],
        }),
        b = p({ name: "", orderNumber: 0 }),
        s = p(Ye),
        L = ye(() => (b.value.id ? "编辑分类" : "新增分类")),
        r = () => {
          v("close");
        },
        A = async (S) => {
          S &&
            (await S.validate(async (I, a) => {
              if (I)
                try {
                  x.value = !0;
                  let u = "";
                  (b.value.id !== void 0
                    ? ((u = "修改成功"), await nl(b.value))
                    : ((u = "新增成功"), await ul(b.value)),
                    H({
                      message: u,
                      onClose: () => {
                        (v("close"), v("refresh"), (x.value = !1));
                      },
                    }));
                } catch (u) {
                  ((x.value = !1), H({ message: u.data.msg }));
                }
            }));
        };
      return (
        R({ form: b, imageUrl: s }),
        (S, I) => {
          const a = _e,
            u = ve,
            w = Ae,
            M = me;
          return (
            g(),
            W(
              Ce,
              { visible: P.visible, "class-name": "w-[400px]", onClose: r },
              {
                title: t(() => [
                  d("div", ka, [d("span", null, ue(L.value), 1)]),
                ]),
                default: t(() => [
                  d("div", xa, [
                    e(
                      w,
                      {
                        model: b.value,
                        ref_key: "formRef",
                        ref: E,
                        "label-width": "100px",
                        rules: C,
                        "label-position": "top",
                        "hide-required-asterisk": "",
                      },
                      {
                        default: t(() => [
                          e(
                            u,
                            {
                              label: "分类名称",
                              class: "reset-el-style",
                              prop: "name",
                            },
                            {
                              default: t(() => [
                                e(
                                  a,
                                  {
                                    placeholder: "请输入分类名称",
                                    modelValue: b.value.name,
                                    "onUpdate:modelValue":
                                      I[0] ||
                                      (I[0] = (_) => (b.value.name = _)),
                                    class: "h-10",
                                    maxlength: "12",
                                    "show-word-limit": "",
                                  },
                                  null,
                                  8,
                                  ["modelValue"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                        ]),
                        _: 1,
                      },
                      8,
                      ["model", "rules"],
                    ),
                    d("div", Ca, [
                      e(
                        M,
                        { class: "cancel-btn", onClick: r },
                        {
                          default: t(() => [
                            ...(I[2] || (I[2] = [G("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      e(
                        M,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: I[1] || (I[1] = (_) => A(E.value)),
                          loading: x.value,
                        },
                        {
                          default: t(() => [
                            ...(I[3] || (I[3] = [G("确定", -1)])),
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
            )
          );
        }
      );
    },
  }),
  Ia = ce(Aa, [["__scopeId", "data-v-64ab55bf"]]),
  Ta = { class: "category-options" },
  Sa = { class: "category-list" },
  Va = { key: 0, class: "category-item center" },
  Ea = { class: "category-item" },
  Da = { class: "flex items-center" },
  Na = { class: "category-actions" },
  Pa = ["onClick"],
  wa = ["onClick"],
  $a = { class: "add-category-btn" },
  Ua = re({
    __name: "packageType",
    props: { visible: { type: Boolean } },
    emits: ["close"],
    setup(P, { emit: R }) {
      const h = Oe(),
        v = xe();
      rl();
      const x = R,
        E = p(),
        C = Ie({
          editTypeDialog: !1,
          confirmDialog: !1,
          editChildTypeDialog: !1,
        }),
        b = p([]),
        s = () => {
          C.editTypeDialog = !0;
        },
        L = (a) => {
          ((C.editTypeDialog = !0),
            pe(() => {
              const u = {
                id: a.id,
                name: a.name,
                orderNumber: a.orderNumber,
                picUrl: a.picUrl,
              };
              ((E.value.form = u), a.picUrl && (E.value.imageUrl = a.picUrl));
            }));
        },
        r = async (a) => {
          await Xe.confirm({ title: "删除分类", message: "是否删除该分类？" });
          try {
            (await dl({ id: a.id }),
              (C.confirmDialog = !1),
              H({ message: "删除成功" }),
              A(),
              v.getStrong());
          } catch (u) {
            H({ message: u.data.msg });
          }
        },
        A = async () => {
          h.fetchPackageType();
        },
        S = () => {
          C.editTypeDialog = !1;
        },
        I = async () => {
          const u = JSON.parse(JSON.stringify(b.value)).map(
            (w, M) => (
              (w.orderNumber = M + 1),
              { id: w.id, orderNumber: w.orderNumber }
            ),
          );
          (await pl(u), A());
        };
      return (
        ae(
          () => h.packageType,
          (a) => {
            b.value = a;
          },
          { deep: !0, immediate: !0 },
        ),
        (a, u) => {
          const w = Re,
            M = me,
            _ = cl;
          return (
            g(),
            J(
              le,
              null,
              [
                e(
                  Ce,
                  {
                    visible: P.visible,
                    "class-name": "w-[572px]",
                    onClose: u[1] || (u[1] = (y) => x("close")),
                  },
                  {
                    title: t(() => [
                      ...(u[2] ||
                        (u[2] = [
                          d(
                            "div",
                            {
                              class:
                                "flex h-full w-full items-center pl-6 text-base text-white",
                            },
                            " 套餐分类管理 ",
                            -1,
                          ),
                        ])),
                    ]),
                    default: t(() => [
                      e(
                        _,
                        { class: "bg-[#17181A] rounded-b-[8px] p-6" },
                        {
                          default: t(() => [
                            d("div", Ta, [
                              d("div", Sa, [
                                u[4] ||
                                  (u[4] = d(
                                    "div",
                                    { class: "category-title" },
                                    " 点击编辑分类 ",
                                    -1,
                                  )),
                                b.value.length === 0
                                  ? (g(), J("div", Va, "暂无数据"))
                                  : K("", !0),
                                e(
                                  w,
                                  { class: "category-scrollbar" },
                                  {
                                    default: t(() => [
                                      e(
                                        ee(Fe),
                                        {
                                          modelValue: b.value,
                                          "onUpdate:modelValue":
                                            u[0] ||
                                            (u[0] = (y) => (b.value = y)),
                                          animation: 150,
                                          handle: ".handle",
                                          onEnd: I,
                                        },
                                        {
                                          default: t(() => [
                                            (g(!0),
                                            J(
                                              le,
                                              null,
                                              ne(
                                                b.value,
                                                (y, m) => (
                                                  g(),
                                                  J("div", { key: m }, [
                                                    d("div", Ea, [
                                                      d(
                                                        "span",
                                                        Da,
                                                        ue(y.name),
                                                        1,
                                                      ),
                                                      d("div", Na, [
                                                        d(
                                                          "img",
                                                          {
                                                            class: "item-icon",
                                                            onClick: (D) =>
                                                              L(y),
                                                            src: zl,
                                                          },
                                                          null,
                                                          8,
                                                          Pa,
                                                        ),
                                                        d(
                                                          "img",
                                                          {
                                                            class: "item-icon",
                                                            onClick: (D) =>
                                                              r(y),
                                                            src: Hl,
                                                          },
                                                          null,
                                                          8,
                                                          wa,
                                                        ),
                                                        u[3] ||
                                                          (u[3] = d(
                                                            "img",
                                                            {
                                                              class:
                                                                "item-icon handle",
                                                              src: jl,
                                                            },
                                                            null,
                                                            -1,
                                                          )),
                                                      ]),
                                                    ]),
                                                  ])
                                                ),
                                              ),
                                              128,
                                            )),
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
                              ]),
                              d("div", $a, [
                                e(
                                  M,
                                  { type: "primary", onClick: s },
                                  {
                                    default: t(() => [
                                      ...(u[5] || (u[5] = [G("添加分类", -1)])),
                                    ]),
                                    _: 1,
                                  },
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
                  ["visible"],
                ),
                C.editTypeDialog
                  ? (g(),
                    W(
                      Ia,
                      {
                        key: 0,
                        ref_key: "editTypeRef",
                        ref: E,
                        visible: C.editTypeDialog,
                        onClose: S,
                        onRefresh: A,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  Ze = ce(Ua, [["__scopeId", "data-v-711493d6"]]),
  Ra = { class: "panel" },
  Oa = re({
    __name: "OtherDetails",
    props: { form: {} },
    emits: ["update:form"],
    setup(P, { emit: R }) {
      const h = Oe(),
        v = P,
        x = p(null),
        E = R,
        C = p(!1),
        b = p(null),
        s = ye(() => h.packageType || []);
      ae(
        () => v.form.classifyRels,
        (S) => {
          S && Array.isArray(S) && S.length > 0
            ? (b.value = S[0].classifyId || null)
            : (b.value = null);
        },
        { immediate: !0, deep: !0 },
      );
      const L = () => {
          var S;
          ((C.value = !0), (S = x.value) == null || S.blur());
        },
        r = (S) => {
          let I = [];
          if (S !== null) {
            const a = s.value.find((u) => u.id === S);
            I = [{ classifyId: S, classifyName: a == null ? void 0 : a.name }];
          }
          E("update:form", { ...v.form, classifyRels: I });
        },
        A = (S) => {
          E("update:form", { ...v.form, isOpen: S });
        };
      return (S, I) => {
        const a = Kl,
          u = ve,
          w = Se,
          M = me,
          _ = Te;
        return (
          g(),
          J("div", Ra, [
            e(
              u,
              { label: "公开套餐：", class: "reset-el-style", prop: "isOpen" },
              {
                default: t(() => [
                  e(
                    a,
                    {
                      "model-value": P.form.isOpen,
                      "onUpdate:modelValue": A,
                      "active-value": 0,
                      "inactive-value": 1,
                      "inline-prompt": "",
                      "active-text": "开",
                      "inactive-text": "关",
                      style: {
                        "--el-switch-on-color": "#0067FF",
                        "--el-switch-off-color": "#808080",
                      },
                    },
                    null,
                    8,
                    ["model-value"],
                  ),
                ]),
                _: 1,
              },
            ),
            e(
              u,
              {
                label: "套餐分类：",
                class: "reset-el-style !mb-0",
                prop: "classifyRels",
              },
              {
                default: t(() => [
                  e(
                    _,
                    {
                      class: "!w-[215px]",
                      ref_key: "searchSelect",
                      ref: x,
                      modelValue: b.value,
                      "onUpdate:modelValue":
                        I[0] || (I[0] = (y) => (b.value = y)),
                      placeholder: "选择套餐分类",
                      onChange: r,
                    },
                    {
                      footer: t(() => [
                        e(
                          M,
                          { text: "", bg: "", size: "small", onClick: L },
                          {
                            default: t(() => [
                              ...(I[2] || (I[2] = [G(" 编辑分类 ", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                      default: t(() => [
                        (g(!0),
                        J(
                          le,
                          null,
                          ne(
                            s.value,
                            (y) => (
                              g(),
                              W(
                                w,
                                { label: y.name, value: y.id, key: y.id },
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
                  ),
                ]),
                _: 1,
              },
            ),
            C.value
              ? (g(),
                W(
                  Ze,
                  {
                    key: 0,
                    visible: C.value,
                    onClose: I[1] || (I[1] = (y) => (C.value = !1)),
                  },
                  null,
                  8,
                  ["visible"],
                ))
              : K("", !0),
          ])
        );
      };
    },
  }),
  Fa = ce(Oa, [["__scopeId", "data-v-2082ad16"]]),
  La = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  Ma = { class: "bg-[#17181A] p-20 pt-5 pb-0 rounded-b-[8px]" },
  Ba = { class: "tabs" },
  Ja = { class: "tabs-bar" },
  ja = {
    class: "flex justify-end pl-6 pr-6 pb-4 pt-5 bg-[#17181A] rounded-b-[8px]",
  },
  Wa = re({
    __name: "package",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(P, { expose: R, emit: h }) {
      const v = p(!1),
        x = h,
        E = xe(),
        C = p(),
        b = p(),
        s = p({
          name: "",
          amount: "",
          deposit: "",
          isOpen: 0,
          serviceDetails: "",
          tips: "",
          servicePackagePics: [],
          userId: E.userInfo.id,
          type: 0,
        }),
        L = p({}),
        r = p(0),
        A = p([]),
        S = p(!1),
        I = [],
        a = p([]),
        u = p([]),
        w = (O) => {
          r.value = O;
        };
      ae(
        () => A.value,
        (O) => {
          const c = O.filter((k) => k.url);
          s.value.servicePackagePics = c.map((k, i) => ({
            url: k.url.split("?imageView2")[0],
            isCover: k.isCover,
            id: k.id,
          }));
        },
        { deep: !0 },
      );
      const M = async (O) => {},
        _ = ({ work: O, index: c }) => {
          (A.value.splice(c, 1), A.value.length === 1 && (A.value = []));
          const k = a.value.find((i) => {
            if (i.name === O.name) return a.value.splice(a.value.indexOf(i), 1);
          });
          k && Bl(k.url);
        },
        y = () => {
          if (((S.value = !0), I.forEach((O) => O()), a.value.length > 0)) {
            const O = a.value.map((c) => c.url);
            Ml(O);
          }
          (x("close"), D());
        },
        m = async (O) => {
          var i, z, Y, B;
          if (s.value.name === "") return H({ message: "请输入套餐名称" });
          if (!(
            A.value.length > 0 && A.value.some((Z) => Z.url && Z.url !== "")
          ))
            return H({ message: "请上传套餐图片" });
          const k = E.vipInfo;
          if (![ie.SELFPRO, ie.BUSINESS, ie.TEAM].includes(k)) {
            await Qe("套餐为高级版VIP功能，请升级后使用", "高级版会员特权");
            return;
          }
          v.value = !0;
          try {
            if (
              (((i = b.value) == null ? void 0 : i.pendingFiles) || []).length >
              0
            ) {
              const { data: $ } = await ml(1);
              if (
                !(await ((z = b.value) == null
                  ? void 0
                  : z.uploadPendingFiles($)))
              ) {
                v.value = !1;
                return;
              }
            }
            await pe();
            let l = JSON.parse(JSON.stringify(s.value));
            l.servicePackagePics &&
              l.servicePackagePics.length > 0 &&
              ((l.servicePackagePics = l.servicePackagePics.filter(
                ($) => $.url && $.url !== "",
              )),
              l.servicePackagePics.forEach(($) => {
                $.isCover = 0;
              }),
              l.servicePackagePics.length > 0 &&
                (l.servicePackagePics[0].isCover = 1));
            let f = "",
              F = null;
            const de = s.value.id !== void 0;
            if (de) {
              ((f = "修改成功"), await fl(l));
              try {
                const $ = await We({ id: s.value.id });
                $ != null &&
                  $.data &&
                  (F = { ...$.data, classifyRels: l.classifyRels });
              } catch {}
              F || (F = l);
            } else {
              f = "新增成功";
              const $ = await vl(l),
                te = ((Y = $.data) == null ? void 0 : Y.id) ?? $.data;
              if (te != null)
                try {
                  const X = await We({ id: te });
                  X != null && X.data && (F = X.data);
                } catch {}
              if (!F) {
                const X = $.data && typeof $.data == "object" ? $.data : null;
                F = X && X.id != null ? { ...l, ...X } : { ...l, id: te };
              }
            }
            (u.value.length > 0 && (await Ll(u.value)),
              H({
                message: f,
                onClose: () => {
                  (x("close"),
                    D(),
                    (v.value = !1),
                    E.getStrong(),
                    F &&
                      (de
                        ? ge.$emit("packageMessage", F)
                        : ge.$emit("newPackage", F)));
                },
              }));
          } catch (Z) {
            ((v.value = !1),
              H({
                message:
                  ((B = Z == null ? void 0 : Z.data) == null
                    ? void 0
                    : B.msg) || "操作失败",
              }));
          }
        },
        D = () => {
          ((s.value = {
            name: "",
            amount: "",
            deposit: "",
            isOpen: 0,
            serviceDetails: "",
            tips: "",
            servicePackagePics: [],
            userId: E.userInfo.id,
          }),
            (A.value = []));
        };
      return (
        R({
          form: s,
          edit: (O) => {
            var k;
            const c = JSON.parse(JSON.stringify(O));
            ((s.value.id = c.id),
              (s.value.name = c.name),
              (s.value.amount = c.amount),
              (s.value.deposit = c.deposit),
              (s.value.isOpen = c.isOpen),
              (s.value.serviceDetails = c.serviceDetails),
              (s.value.tips = c.tips),
              (s.value.type = c.type || 0),
              (s.value.serviceParam = c.serviceParam),
              (s.value.classifyRels = c.classifyRels || []),
              (L.value = c.serviceParam ? JSON.parse(c.serviceParam) : {}),
              (A.value =
                ((k = c.servicePackagePics) == null
                  ? void 0
                  : k
                      .map((i) => ({ ...i, url: i.url }))
                      .sort((i, z) => i.orderNumber - z.orderNumber)) || []),
              (A.value.length === 0 || !A.value[0].type) &&
                A.value.unshift({
                  url: "",
                  name: "",
                  type: "uploader",
                  isCover: 0,
                }));
          },
          reset: D,
        }),
        qe(() => {
          a.value = [];
        }),
        (O, c) => {
          const k = _e,
            i = ve,
            z = Ae,
            Y = me;
          return (
            g(),
            W(
              Ce,
              { visible: P.visible, "class-name": "w-[668px]", onClose: y },
              {
                title: t(() => [
                  d("div", La, [
                    d(
                      "span",
                      null,
                      ue(s.value.id != null ? "编辑套餐" : " 新建套餐"),
                      1,
                    ),
                  ]),
                ]),
                default: t(() => [
                  d("div", Ma, [
                    e(
                      z,
                      {
                        model: s.value,
                        ref_key: "formRef",
                        ref: C,
                        "label-width": "82px",
                      },
                      {
                        default: t(() => [
                          e(
                            i,
                            {
                              label: "套餐名称：",
                              class: "reset-el-style onle-name",
                              prop: "name",
                            },
                            {
                              default: t(() => [
                                e(
                                  k,
                                  {
                                    placeholder: "输入套餐名称",
                                    modelValue: s.value.name,
                                    "onUpdate:modelValue":
                                      c[0] ||
                                      (c[0] = (B) => (s.value.name = B)),
                                    modelModifiers: { trim: !0 },
                                    maxlength: "18",
                                    "show-word-limit": "",
                                  },
                                  null,
                                  8,
                                  ["modelValue"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          d("div", Ba, [
                            d("div", Ja, [
                              d(
                                "span",
                                {
                                  class: ke({ current: r.value === 0 }),
                                  onClick: c[1] || (c[1] = (B) => w(0)),
                                },
                                "基本信息",
                                2,
                              ),
                              d(
                                "span",
                                {
                                  class: ke({ current: r.value === 1 }),
                                  onClick: c[2] || (c[2] = (B) => w(1)),
                                },
                                "服务信息",
                                2,
                              ),
                              d(
                                "span",
                                {
                                  class: ke({ current: r.value === 2 }),
                                  onClick: c[3] || (c[3] = (B) => w(2)),
                                },
                                "其它详情",
                                2,
                              ),
                            ]),
                            Pe(
                              d(
                                "div",
                                null,
                                [
                                  e(
                                    sa,
                                    {
                                      form: s.value,
                                      "onUpdate:form":
                                        c[4] || (c[4] = (B) => (s.value = B)),
                                      packageImage: A.value,
                                      "onUpdate:packageImage":
                                        c[5] || (c[5] = (B) => (A.value = B)),
                                      onImageChange: M,
                                      onImageDelete: _,
                                      ref_key: "basicInfoRef",
                                      ref: b,
                                    },
                                    null,
                                    8,
                                    ["form", "packageImage"],
                                  ),
                                ],
                                512,
                              ),
                              [[we, r.value === 0]],
                            ),
                            Pe(
                              d(
                                "div",
                                null,
                                [
                                  e(
                                    ha,
                                    {
                                      form: s.value,
                                      "onUpdate:form":
                                        c[6] || (c[6] = (B) => (s.value = B)),
                                      "service-param": L.value,
                                    },
                                    null,
                                    8,
                                    ["form", "service-param"],
                                  ),
                                ],
                                512,
                              ),
                              [[we, r.value === 1]],
                            ),
                            Pe(
                              d(
                                "div",
                                null,
                                [
                                  e(
                                    Fa,
                                    {
                                      form: s.value,
                                      "onUpdate:form":
                                        c[7] || (c[7] = (B) => (s.value = B)),
                                    },
                                    null,
                                    8,
                                    ["form"],
                                  ),
                                ],
                                512,
                              ),
                              [[we, r.value === 2]],
                            ),
                          ]),
                        ]),
                        _: 1,
                      },
                      8,
                      ["model"],
                    ),
                  ]),
                  d("div", ja, [
                    e(
                      Y,
                      { class: "cancel-btn", onClick: y },
                      {
                        default: t(() => [
                          ...(c[8] || (c[8] = [G("取消", -1)])),
                        ]),
                        _: 1,
                      },
                    ),
                    e(
                      Y,
                      {
                        type: "primary",
                        class: "confirm-btn",
                        onClick: m,
                        loading: v.value,
                      },
                      {
                        default: t(() => [
                          ...(c[9] || (c[9] = [G("确定", -1)])),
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
              8,
              ["visible"],
            )
          );
        }
      );
    },
  }),
  Ga = ce(Wa, [["__scopeId", "data-v-d05bda6a"]]),
  Ka = { key: 0, class: "h-[38px] bg-[#492424] flex items-center pl-[38px]" },
  za = { class: "app-container" },
  Ha = { class: "filter-bar" },
  Xa = { class: "filter-row" },
  qa = ["onClick"],
  Qa = { key: 0, class: "item-icon top-icon", src: Yl },
  Ya = { class: "work-type" },
  Za = ["title"],
  et = { class: "package-meta" },
  lt = { class: "package-title" },
  at = { class: "package-stats" },
  tt = { key: 0, class: "package-price" },
  st = { key: 1, class: "package-price" },
  ot = { class: "el-dropdown-link outline-none" },
  it = { key: 2, class: "no-more" },
  nt = re({
    name: "package-manage",
    __name: "index",
    setup(P) {
      var Me;
      const {
          hasPermission: R,
          checkSubAccountPermission: h,
          PermissionCodes: v,
        } = gl(),
        x = Al(),
        E = p(!0),
        C = async () => {
          try {
            const { data: n } = await xl(),
              o = n == null ? void 0 : n.find((V) => V.menuType === 4);
            E.value = o ? o.isEnabled === 0 : !0;
          } catch (n) {
            console.error("获取导航菜单状态失败:", n);
          }
        },
        b = p(),
        s = Oe(),
        L = xe(),
        r = Ie({
          editTypeDialog: !1,
          packageDialog: !1,
          shareDialog: !1,
          deleteDialog: !1,
          spaceDialog: !1,
          flowDialog: !1,
          packageTypeDialog: !1,
        }),
        A = p(),
        S = p(),
        I = p({}),
        a = p(!1),
        u = p(!0),
        w = p(!0),
        M = p(null);
      let _ = null;
      const y = p(0),
        m = Cl([]),
        D = p(),
        q = p(!1),
        O = (n, o) => {
          const V = m.value.findIndex((j) => j.id === o.id);
          V !== -1 && (m.value[V].isLoaded = !0);
        },
        c = (n, o, V) => {
          n.stopPropagation();
          const j = I.value[V.id];
          j &&
            (V.dropdownShow
              ? (j.handleClose(), (V.dropdownShow = !1))
              : (j.handleOpen(), (V.dropdownShow = !0)));
        },
        k = () => {
          x.push({ path: "/home/home-manage", query: { tab: "navigation" } });
        },
        i = (n) => {
          let o = "";
          if (n.servicePackagePics.length === 0) return o;
          const V = n.servicePackagePics.filter((j) => j.isCover === 1);
          return (
            V.length > 0
              ? (o = V[0].url + "?imageView2/2/w/400/q/85")
              : (o = n.servicePackagePics[0].url + "?imageView2/2/w/400/q/85"),
            o
          );
        },
        z = p({
          classifyId: "all",
          isOpen: "all",
          name: "",
          userId: (Me = L.userInfo) == null ? void 0 : Me.id,
        }),
        Y = p("auto"),
        B = ye(() => s.packageType || []);
      (ae(
        () => z.value,
        (n) => {
          ((a.value = !1), (u.value = !0), Ve());
        },
        { deep: !0 },
      ),
        ae(
          () => s.packageNavBarStatus,
          (n) => {
            (n && Z(), s.setNavBarStatus(!1));
          },
          { deep: !0 },
        ),
        ae(
          () => L.vipInfo,
          (n) => {
            [ie.UNOPEN, ie.DATELINE, ie.SELF].includes(n) &&
              pe(() => {
                he();
              });
          },
          { deep: !0 },
        ));
      const Z = () => {
          let n = s.packageParams;
          ((n.pageIndex = 1),
            s.setParams(n),
            (a.value = !1),
            (u.value = !0),
            (m.value = []),
            pe(() => {
              Ne();
            }));
        },
        l = () => {
          var n;
          if (R(v.SERVICE_PACKAGE_MANAGE_F) || R(v.SERVICE_PACKAGE_MANAGE_J))
            return h();
          ((r.packageTypeDialog = !0), (n = A.value) == null || n.blur());
        },
        f = async () => {
          const n = L.vipInfo;
          if (![ie.SELFPRO, ie.BUSINESS, ie.TEAM].includes(n)) {
            await Qe("套餐为高级版VIP功能，请升级后使用", "高级版会员特权");
            return;
          }
          if (R(v.SERVICE_PACKAGE_MANAGE_F) || R(v.SERVICE_PACKAGE_MANAGE_J))
            return h();
          try {
            (await ql(), (r.packageDialog = !0));
          } catch {}
        },
        F = (n) => {
          ((D.value = n), (r.shareDialog = !0));
        },
        de = (n) => {
          if (
            R(v.SERVICE_PACKAGE_MANAGE_XBF) ||
            R(v.SERVICE_PACKAGE_MANAGE_F) ||
            R(v.SERVICE_PACKAGE_MANAGE_J)
          )
            return h();
          ((D.value = n), (r.deleteDialog = !0));
        },
        $ = () => {
          (S.value.reset(), (r.packageDialog = !1));
        },
        te = async (n) => {
          if (R(v.SERVICE_PACKAGE_MANAGE_F) || R(v.SERVICE_PACKAGE_MANAGE_J))
            return h();
          try {
            const { data: o } = await Nl();
            if (o.surplusStorage <= 0) return (r.spaceDialog = !0);
            if (o.surplusFlow <= 0) return (r.flowDialog = !0);
            ((r.packageDialog = !0),
              pe(() => {
                (console.log(n), S.value.edit(n));
              }));
          } catch {}
        },
        X = async () => {
          var n;
          if (
            R(v.SERVICE_PACKAGE_MANAGE_XBF) ||
            R(v.SERVICE_PACKAGE_MANAGE_F) ||
            R(v.SERVICE_PACKAGE_MANAGE_J)
          )
            return h();
          try {
            (await Ul({ id: D.value.id }),
              (r.deleteDialog = !1),
              H({ message: "删除成功" }),
              L.getStrong());
            const o = m.value.findIndex((V) => V.id === D.value.id);
            (o !== -1 && (m.value.splice(o, 1), Ue(m)),
              (s.packageParams.pageIndex =
                Math.floor(m.value.length / s.packageParams.pageSize) + 1),
              u.value && !a.value && (await Ee()));
          } catch (o) {
            H({
              message: ((n = o.data) == null ? void 0 : n.msg) || "删除失败",
            });
          }
        },
        Ve = async () => {
          ((a.value = !1), (u.value = !0));
          let n = JSON.parse(JSON.stringify(z.value));
          ((n = Ge(n, "all")),
            (s.packageParams.pageIndex = 1),
            (s.packageParams.param = n),
            s.setParams(s.packageParams),
            (m.value = []),
            Ne());
        },
        be = (n) => {
          var j;
          const o = (j = n.detail) == null ? void 0 : j[0];
          if (!o || o.id == null) return;
          const V = m.value.findIndex((U) => Number(U.id) === Number(o.id));
          V !== -1 &&
            ((m.value[V] = {
              ...m.value[V],
              ...o,
              isLoaded: m.value[V].isLoaded,
            }),
            Ue(m));
        },
        T = async () => {
          var j;
          const n = JSON.parse(JSON.stringify(z.value)),
            o = Ge(n, "all"),
            V = { ...s.packageParams, pageIndex: 1, param: o };
          console.log("参数大投影2", JSON.stringify(V));
          try {
            const { data: U } = await Ke(V);
            if (!((j = U == null ? void 0 : U.items) != null && j.length))
              return;
            const oe = U.items.filter(
              (se) => !m.value.some((fe) => Number(fe.id) === Number(se.id)),
            );
            if (oe.length > 0) {
              const se = oe.map((fe) => ({ ...fe, isLoaded: !1 }));
              ((m.value = [...se, ...m.value]), Ue(m));
            }
          } finally {
            pe(() => {
              De();
            });
          }
        },
        el = async (n) => {
          const V = JSON.parse(JSON.stringify(m.value)).map(
              (U, oe) => (
                (U.orderNumber = oe + 1),
                { id: U.id, orderNumber: U.orderNumber }
              ),
            ),
            j = new Set(m.value.map((U) => String(U.id)));
          (Object.keys(I.value).forEach((U) => {
            j.has(U) || delete I.value[U];
          }),
            await Pl(V));
          try {
            const U = await wl();
            U.code === 200 &&
              $l({
                configKey: "user_package_sort",
                configValue: "3",
                id: U.data.id,
              });
          } catch (U) {
            console.log("排序配置数据更新报错了", U);
          }
        },
        Le = () => {
          H({ message: "暂未开放" });
        },
        ll = yl(async () => {
          (Z(), await new Promise((n) => setTimeout(n, 1950)));
        }, 1950),
        he = () => {
          let n = 0;
          (E.value || (n = 38),
            (Y.value = window.innerHeight - 56 - 48 - 42 - n + "px"),
            pe(() => {
              Ne();
            }));
        },
        Ee = async () => {
          if (!(a.value || !u.value) && s.packageParams.param.userId) {
            ((a.value = !0),
              (q.value = !0),
              console.log("参数大投影1", JSON.stringify(s.packageParams)));
            try {
              const { data: n } = await Ke(s.packageParams),
                o = n.items.filter((j) => !m.value.some((U) => U.id === j.id));
              ((m.value = [...m.value, ...o].sort(
                (j, U) => (j.orderNumber || 0) - (U.orderNumber || 0),
              )),
                (n.total === 0 || m.value.length >= n.total) && (u.value = !1),
                s.packageParams.pageIndex++);
              const V = Math.ceil(n.total / s.packageParams.pageSize);
              s.packageParams.pageIndex > V && (u.value = !1);
            } finally {
              ((a.value = !1),
                (w.value = !1),
                (q.value = !1),
                await pe(),
                De());
            }
          }
        },
        De = () => {
          var n;
          (_ && _.disconnect(),
            (_ = new IntersectionObserver(
              (o) => {
                o[0].isIntersecting && Ee();
              },
              {
                root: (n = b.value) == null ? void 0 : n.wrapRef,
                threshold: 0.1,
              },
            )),
            M.value && _.observe(M.value));
        },
        Ne = async () => {
          var oe;
          if (!((oe = b.value) != null && oe.wrapRef)) return;
          const n = b.value.wrapRef.offsetWidth,
            o = b.value.wrapRef.offsetHeight;
          if (!n || !o) return;
          const V = 184,
            j = 222;
          y.value = (n * o) / (V * j);
          const U = Math.max(1, Math.ceil(y.value / s.packageParams.pageSize));
          for (let se = 0; se < U; se++) await Ee();
        };
      return (
        qe(async () => {
          (window.addEventListener("resize", he, !0),
            await C(),
            he(),
            De(),
            s.fetchPackageType(),
            ge.$on("packageMessage", be),
            ge.$on("newPackage", T));
        }),
        _l(async () => {
          (await C(), he());
        }),
        bl(() => {
          let n = s.packageParams;
          ((n.pageIndex = 1),
            s.setParams(n),
            window.removeEventListener("resize", he, !0),
            ge.$off("packageMessage", be),
            ge.$off("newPackage", T));
        }),
        (n, o) => {
          const V = Se,
            j = me,
            U = Te,
            oe = Il,
            se = He,
            fe = Dl,
            al = El,
            tl = Sl,
            sl = Re;
          return (
            g(),
            J(
              le,
              null,
              [
                E.value
                  ? K("", !0)
                  : (g(),
                    J("div", Ka, [
                      o[8] ||
                        (o[8] = d(
                          "span",
                          { class: "text-[14px] text-white" },
                          "套餐菜单未启用，将不在主页中显示，可前往导航菜单中开启",
                          -1,
                        )),
                      d(
                        "span",
                        {
                          class:
                            "ml-[10px] text-[#00A8FF] text-[14px] underline cursor-pointer",
                          onClick: k,
                        },
                        "前往设置",
                      ),
                    ])),
                d("div", za, [
                  d("div", Ha, [
                    d("div", Xa, [
                      e(
                        U,
                        {
                          class: "search-select",
                          ref_key: "searchSelect",
                          ref: A,
                          modelValue: z.value.classifyId,
                          "onUpdate:modelValue":
                            o[0] || (o[0] = (N) => (z.value.classifyId = N)),
                        },
                        {
                          footer: t(() => [
                            e(
                              j,
                              { text: "", bg: "", size: "small", onClick: l },
                              {
                                default: t(() => [
                                  ...(o[9] || (o[9] = [G(" 编辑分类 ", -1)])),
                                ]),
                                _: 1,
                              },
                            ),
                          ]),
                          default: t(() => [
                            e(V, { label: "全部分类", value: "all" }),
                            (g(!0),
                            J(
                              le,
                              null,
                              ne(
                                ee(B),
                                (N) => (
                                  g(),
                                  W(
                                    V,
                                    { label: N.name, value: N.id, key: N.id },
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
                      ),
                      e(
                        U,
                        {
                          class: "search-select",
                          modelValue: z.value.isOpen,
                          "onUpdate:modelValue":
                            o[1] || (o[1] = (N) => (z.value.isOpen = N)),
                        },
                        {
                          default: t(() => [
                            e(V, { label: "全部属性", value: "all" }),
                            e(V, { label: "公开套餐", value: "0" }),
                            e(V, { label: "非公开套餐", value: "1" }),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue"],
                      ),
                      o[10] || (o[10] = d("span", null, "*套餐可拖动排序", -1)),
                    ]),
                    d("div", null, [
                      e(
                        Ql,
                        {
                          text: "刷新",
                          "button-color": "#303030",
                          "button-class": "!w-[72px]",
                          "on-refresh": ee(ll),
                        },
                        null,
                        8,
                        ["on-refresh"],
                      ),
                      e(
                        j,
                        { class: "create-btn", type: "primary", onClick: f },
                        {
                          default: t(() => [
                            e(
                              oe,
                              { class: "el-icon--right" },
                              { default: t(() => [e(ee(Tl))]), _: 1 },
                            ),
                            o[11] || (o[11] = G("新建套餐 ", -1)),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                  e(
                    sl,
                    {
                      ref_key: "scrollRef",
                      ref: b,
                      style: hl({
                        height: Y.value,
                        backgroundColor: "transparent",
                        borderColor: "transparent",
                      }),
                    },
                    {
                      default: t(() => [
                        m.value.length === 0 && !a.value && !w.value
                          ? (g(),
                            W(Xl, {
                              key: 0,
                              class: "mt-[220px]",
                              text: "暂无套餐，点击右上角新建",
                            }))
                          : K("", !0),
                        e(
                          ee(Fe),
                          {
                            modelValue: m.value,
                            "onUpdate:modelValue":
                              o[2] || (o[2] = (N) => (m.value = N)),
                            class: "package-list-row",
                            animation: 150,
                            onUpdate: el,
                          },
                          {
                            default: t(() => [
                              (g(!0),
                              J(
                                le,
                                null,
                                ne(
                                  m.value,
                                  (N, ol) => (
                                    g(),
                                    J(
                                      "div",
                                      {
                                        class: "package-card",
                                        key: N.id,
                                        onClick: (Q) => te(N),
                                      },
                                      [
                                        N.isOpen
                                          ? (g(), J("img", Qa))
                                          : K("", !0),
                                        e(
                                          se,
                                          {
                                            src: i(N),
                                            class: ke([
                                              "package-image",
                                              { loaded: N.isLoaded },
                                            ]),
                                            fit: "cover",
                                            onLoad: (Q) => O(Q, N),
                                          },
                                          {
                                            error: t(() => [
                                              ...(o[12] ||
                                                (o[12] = [
                                                  d(
                                                    "div",
                                                    {
                                                      class:
                                                        "image-placeholder",
                                                    },
                                                    "无效图片",
                                                    -1,
                                                  ),
                                                ])),
                                            ]),
                                            _: 1,
                                          },
                                          8,
                                          ["src", "class", "onLoad"],
                                        ),
                                        d("div", Ya, [
                                          (g(!0),
                                          J(
                                            le,
                                            null,
                                            ne(
                                              N.classifyRels,
                                              (Q) => (
                                                g(),
                                                J(
                                                  "div",
                                                  {
                                                    class: "type",
                                                    key: Q.classifyId,
                                                    title: Q.classifyName,
                                                  },
                                                  ue(Q.classifyName),
                                                  9,
                                                  Za,
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                        d("div", et, [
                                          d("div", lt, ue(N.name), 1),
                                          d("div", at, [
                                            N.amount
                                              ? (g(),
                                                J(
                                                  "div",
                                                  tt,
                                                  "￥" + ue(N.amount),
                                                  1,
                                                ))
                                              : (g(), J("div", st, "面议")),
                                            e(
                                              tl,
                                              {
                                                ref_for: !0,
                                                ref: (Q) => {
                                                  Q &&
                                                    (N == null
                                                      ? void 0
                                                      : N.id) != null &&
                                                    (I.value[N.id] = Q);
                                                },
                                                trigger: "click",
                                              },
                                              {
                                                dropdown: t(() => [
                                                  e(
                                                    al,
                                                    null,
                                                    {
                                                      default: t(() => [
                                                        e(
                                                          fe,
                                                          {
                                                            onClick: (Q) =>
                                                              te(N),
                                                          },
                                                          {
                                                            default: t(() => [
                                                              e(
                                                                se,
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  src: ee(Rl),
                                                                  fit: "fill",
                                                                },
                                                                null,
                                                                8,
                                                                ["src"],
                                                              ),
                                                              o[13] ||
                                                                (o[13] = G(
                                                                  "编辑 ",
                                                                  -1,
                                                                )),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["onClick"],
                                                        ),
                                                        e(
                                                          fe,
                                                          {
                                                            onClick: (Q) =>
                                                              F(N),
                                                          },
                                                          {
                                                            default: t(() => [
                                                              e(
                                                                se,
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  src: ee(Ol),
                                                                  fit: "fill",
                                                                },
                                                                null,
                                                                8,
                                                                ["src"],
                                                              ),
                                                              o[14] ||
                                                                (o[14] = G(
                                                                  "分享 ",
                                                                  -1,
                                                                )),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["onClick"],
                                                        ),
                                                        e(
                                                          fe,
                                                          {
                                                            onClick: (Q) =>
                                                              de(N),
                                                          },
                                                          {
                                                            default: t(() => [
                                                              e(
                                                                se,
                                                                {
                                                                  class:
                                                                    "item-icon del",
                                                                  src: ee(Fl),
                                                                  fit: "fill",
                                                                },
                                                                null,
                                                                8,
                                                                ["src"],
                                                              ),
                                                              o[15] ||
                                                                (o[15] = G(
                                                                  "删除 ",
                                                                  -1,
                                                                )),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["onClick"],
                                                        ),
                                                      ]),
                                                      _: 2,
                                                    },
                                                    1024,
                                                  ),
                                                ]),
                                                default: t(() => [
                                                  d("span", ot, [
                                                    e(
                                                      j,
                                                      {
                                                        text: "",
                                                        class: "more-btn",
                                                        color: "#3F3F40",
                                                        onClick: (Q) =>
                                                          c(Q, ol, N),
                                                      },
                                                      {
                                                        default: t(() => [
                                                          e(oe, null, {
                                                            default: t(() => [
                                                              e(ee(Vl), {
                                                                color:
                                                                  "#D9D9D9",
                                                                class:
                                                                  "MoreFilled",
                                                              }),
                                                            ]),
                                                            _: 1,
                                                          }),
                                                        ]),
                                                        _: 1,
                                                      },
                                                      8,
                                                      ["onClick"],
                                                    ),
                                                  ]),
                                                ]),
                                                _: 2,
                                              },
                                              1536,
                                            ),
                                          ]),
                                        ]),
                                      ],
                                      8,
                                      qa,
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
                        ),
                        u.value && a.value && m.value.length > 0
                          ? (g(),
                            J(
                              "div",
                              {
                                key: 1,
                                ref_key: "loader",
                                ref: M,
                                class: "loading-indicator",
                              },
                              [
                                ...(o[16] ||
                                  (o[16] = [d("span", null, "加载中...", -1)])),
                              ],
                              512,
                            ))
                          : K("", !0),
                        !u.value && m.value.length > 0
                          ? (g(),
                            J("div", it, [
                              ...(o[17] ||
                                (o[17] = [
                                  d("span", null, "没有更多套餐了", -1),
                                ])),
                            ]))
                          : K("", !0),
                      ]),
                      _: 1,
                    },
                    8,
                    ["style"],
                  ),
                ]),
                r.shareDialog
                  ? (g(),
                    W(
                      kl,
                      {
                        key: 1,
                        visible: r.shareDialog,
                        onClose: o[3] || (o[3] = (N) => (r.shareDialog = !1)),
                        title: "分享套餐",
                        tips: "微信扫码分享",
                        work: D.value,
                      },
                      null,
                      8,
                      ["visible", "work"],
                    ))
                  : K("", !0),
                r.deleteDialog
                  ? (g(),
                    W(
                      $e,
                      {
                        key: 2,
                        visible: r.deleteDialog,
                        onClose: o[4] || (o[4] = (N) => (r.deleteDialog = !1)),
                        onSure: X,
                        title: "删除套餐",
                        message: "删除后将无法找回，是否确认删除该套餐？",
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
                r.packageDialog
                  ? (g(),
                    W(
                      Ga,
                      {
                        key: 3,
                        visible: r.packageDialog,
                        onClose: $,
                        ref_key: "packageRef",
                        ref: S,
                        onRefresh: Z,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
                r.packageTypeDialog
                  ? (g(),
                    W(
                      Ze,
                      {
                        key: 4,
                        visible: r.packageTypeDialog,
                        onClose:
                          o[5] || (o[5] = (N) => (r.packageTypeDialog = !1)),
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
                r.spaceDialog
                  ? (g(),
                    W(
                      $e,
                      {
                        key: 5,
                        visible: r.spaceDialog,
                        onClose: o[6] || (o[6] = (N) => (r.spaceDialog = !1)),
                        onSure: Le,
                        title: "存储空间不足",
                        message:
                          "空间已满，无法继续上传，请删除图片或升级会员、购买存储包",
                        confirmButtonText: "管理空间",
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
                r.flowDialog
                  ? (g(),
                    W(
                      $e,
                      {
                        key: 6,
                        visible: r.flowDialog,
                        onClose: o[7] || (o[7] = (N) => (r.flowDialog = !1)),
                        onSure: Le,
                        title: "流量不足",
                        message:
                          "流量已用完，无法继续上传，请删除图片或升级会员、购买流量包",
                        confirmButtonText: "管理流量",
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : K("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  Tt = ce(nt, [["__scopeId", "data-v-0b2bc70c"]]);
export { Tt as default };
