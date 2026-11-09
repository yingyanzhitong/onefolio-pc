import {
  d as Z,
  bz as Be,
  o as T,
  c as z,
  b as o,
  bA as Se,
  bI as Ue,
  fY as $e,
  y as ee,
  ae as Re,
  bJ as Ve,
  u as se,
  _ as le,
  r as u,
  f as a,
  e as i,
  X as ge,
  ag as Ae,
  s as ye,
  Z as Me,
  k as V,
  m as Y,
  C as Oe,
  U as Ne,
  D as Qe,
  fZ as Ce,
  am as be,
  f_ as he,
  T as y,
  af as _e,
  l as ae,
  P as Le,
  H as oe,
  B as Fe,
  n as ie,
  w as X,
  t as te,
  aK as He,
  F as K,
  j as q,
  E as Ye,
  h as Pe,
  x as ne,
  z as Je,
  J as ze,
  I as Q,
  Y as We,
  f$ as de,
  eF as qe,
  ah as Xe,
  a as j,
  g0 as re,
} from "./index-H5P69xwE.js";
import { E as Ze } from "./el-switch-CzX65GcR.js";
import { _ as ue } from "./type-edit-CA_FYodf.js";
import { _ as ce } from "./type-del-D_3bGgqr.js";
import { U as me, _ as Ge, T as pe } from "./type-more-Dldxx4ZK.js";
import { u as Ke, a as je } from "./upload-CJtf3NzT.js";
import { l as fe } from "./vue-draggable-plus-BfExMZG1.js";
import "./checkCapacity-Dfpk5eFm.js";
var et = Z({
    name: "ElCollapseTransition",
    __name: "collapse-transition",
    setup(x) {
      const M = Be("collapse-transition"),
        k = (e) => {
          ((e.style.maxHeight = ""),
            (e.style.overflow = e.dataset.oldOverflow),
            (e.style.paddingTop = e.dataset.oldPaddingTop),
            (e.style.paddingBottom = e.dataset.oldPaddingBottom));
        },
        h = {
          beforeEnter(e) {
            (e.dataset || (e.dataset = {}),
              (e.dataset.oldPaddingTop = e.style.paddingTop),
              (e.dataset.oldPaddingBottom = e.style.paddingBottom),
              e.style.height && (e.dataset.elExistsHeight = e.style.height),
              (e.style.maxHeight = 0),
              (e.style.paddingTop = 0),
              (e.style.paddingBottom = 0));
          },
          enter(e) {
            requestAnimationFrame(() => {
              ((e.dataset.oldOverflow = e.style.overflow),
                e.dataset.elExistsHeight
                  ? (e.style.maxHeight = e.dataset.elExistsHeight)
                  : e.scrollHeight !== 0
                    ? (e.style.maxHeight = `${e.scrollHeight}px`)
                    : (e.style.maxHeight = 0),
                (e.style.paddingTop = e.dataset.oldPaddingTop),
                (e.style.paddingBottom = e.dataset.oldPaddingBottom),
                (e.style.overflow = "hidden"));
            });
          },
          afterEnter(e) {
            ((e.style.maxHeight = ""),
              (e.style.overflow = e.dataset.oldOverflow));
          },
          enterCancelled(e) {
            k(e);
          },
          beforeLeave(e) {
            (e.dataset || (e.dataset = {}),
              (e.dataset.oldPaddingTop = e.style.paddingTop),
              (e.dataset.oldPaddingBottom = e.style.paddingBottom),
              (e.dataset.oldOverflow = e.style.overflow),
              (e.style.maxHeight = `${e.scrollHeight}px`),
              (e.style.overflow = "hidden"));
          },
          leave(e) {
            e.scrollHeight !== 0 &&
              ((e.style.maxHeight = 0),
              (e.style.paddingTop = 0),
              (e.style.paddingBottom = 0));
          },
          afterLeave(e) {
            k(e);
          },
          leaveCancelled(e) {
            k(e);
          },
        };
      return (e, C) => (
        T(),
        z(
          Re,
          Ue({ name: ee(M).b() }, $e(h)),
          { default: o(() => [Se(e.$slots, "default")]), _: 3 },
          16,
          ["name"],
        )
      );
    },
  }),
  tt = et;
const st = Ve(tt),
  lt =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAICAYAAADJEc7MAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABFSURBVBiVlc07DQAgEATRxQlScIoVnBxOhoIQCn7H9C8TgCwpqRflqwTAPsCoCoiA4c+APvrAE40ceEUOfEYX/EYbfEQNeh/Uz2VfwIQAAAAASUVORK5CYII=",
  at =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAYCAYAAAD+vg1LAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACGSURBVEiJ7ZW5DYAwEATHFgVQgqkQOmApgQpxCZRAwCPrEgQ2CfJE1gYTrO7ODoOkBQg2vyFK6tLAPxT8GHc+XnZrubquHV84SQPQk9/vyQpMDTACbSEph6tvEmknKeYYJQVgAYJPwiypdXw2blVcxb8SH+uYRepwhX4Oy+qBmf3UlSIC0wZVViKoTXRBiAAAAABJRU5ErkJggg==",
  ve =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAE5SURBVEiJvZTBQYNAFEQfmAIogXSQDiQ3j1qBUkG0gowVRCuQDrQDtoPQgSmBEjzsYjBmlyWCc2Q/M//P39kEQJKAeyBnGAfgVdJLRC1XkgrgDchifnB1N0VRJMYYM1S84GfXZYTABlgBW0nd9EGBb0iqhtglfQB1rEgi6QFrEcBySMAhA945Tv8MnDbXSmoTSY/ALpJ4DFqgTLGezoEM2PWXvJR0mIJZUg58Anna+zgJ+SlXGqgLERSSonIzWsBdyRrYOyumFcA+FWB3Vw+JLHwHrtNrz3GLvSWdyNq3Q68AsA111kOOTfVogRL/BLccH8fKPR9nEbKo4nf8O+s68gZ4CjT5pyU3wFpSGyoOWXQWkipJJjaYlwYtivxigTH4P4GY2Meiz5VI2mODMgdMCtwBZgbyBii/AF9JZ+84huv+AAAAAElFTkSuQmCC",
  ot = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  it = ["onClick"],
  nt = ["src"],
  dt = { class: "mt-9 flex justify-end" },
  rt = Z({
    __name: "editType",
    props: { visible: { type: Boolean }, collectionId: {} },
    emits: ["close", "refresh"],
    setup(x, { expose: M, emit: k }) {
      const h = x,
        e = k,
        C = u(!1),
        v = u(),
        E = oe({
          name: [
            { required: !0, message: "请输入分类名称", trigger: "change" },
          ],
        }),
        _ = u(!1),
        s = u({ name: "", orderNumber: 0, picUrl: "" }),
        D = se(),
        A = u(me),
        B = u(null),
        n = u(null),
        c = u(""),
        L = Le(() => D.indexInfo),
        U = u(""),
        $ = (b) =>
          b
            ? b.startsWith("blob:") || b.startsWith("data:")
              ? b
              : b + "?imageView2/2/w/400/q/85"
            : me,
        w = () => {
          e("close");
        },
        R = async (b) => {
          if (b && b.length > 0) {
            const p = b[0],
              F = 20 * 1024 * 1024;
            if (p.size > F) {
              y({ message: "图片大小不能超过20M" });
              return;
            }
            try {
              const m = await Fe(p, 2e3, 0.85);
              ((n.value = m),
                c.value && URL.revokeObjectURL(c.value),
                (c.value = URL.createObjectURL(m)),
                (A.value = c.value));
            } catch (m) {
              (console.error("图片压缩失败:", m),
                y({ message: "图片压缩失败，请重试" }));
              return;
            }
          }
        },
        G = async (b) => {
          b &&
            (await b.validate(async (p, F) => {
              if (p)
                try {
                  C.value = !0;
                  let m = "";
                  if (n.value) {
                    _.value = !0;
                    const { data: O } = await Oe(),
                      N = n.value,
                      H = {
                        ...O,
                        file: N,
                        Key: `/${L.value.userId}/${Ne.opusClassify}/${Qe(N.name)}`,
                      },
                      { promise: P } = await Ke(H),
                      I = await P;
                    ((s.value.picUrl = I), (U.value = I));
                    const W = {
                      fileUrl: I,
                      size: Number((N.size / 1024).toFixed(2)),
                      source: 11,
                      userId: D.userInfo.id,
                    };
                    ((B.value = W), (_.value = !1));
                  }
                  if (s.value.id !== void 0)
                    ((m = "修改成功"), await Ce(s.value));
                  else {
                    m = "新增成功";
                    const O =
                      h.collectionId ?? be().activeCollectionId ?? void 0;
                    await he({ ...s.value, collectionId: O });
                  }
                  (B.value && (await je(B.value)),
                    D.getStrong(),
                    c.value && (URL.revokeObjectURL(c.value), (c.value = "")),
                    (n.value = null),
                    y({
                      message: m,
                      onClose: () => {
                        (e("close"), e("refresh"), (C.value = !1));
                      },
                    }));
                } catch (m) {
                  ((C.value = !1), (_.value = !1), y({ message: m.data.msg }));
                }
            }));
        };
      return (
        M({ form: s, imageUrl: A }),
        (b, p) => {
          const F = Ae,
            m = ge,
            O = _e,
            N = Ge,
            H = ae,
            P = Me;
          return (
            T(),
            z(
              le,
              { visible: x.visible, "class-name": "w-[400px]", onClose: w },
              {
                title: o(() => [
                  ...(p[2] ||
                    (p[2] = [
                      a(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        [a("span", null, "编辑分类")],
                        -1,
                      ),
                    ])),
                ]),
                default: o(() => [
                  a("div", ot, [
                    i(
                      O,
                      {
                        model: s.value,
                        ref_key: "formRef",
                        ref: v,
                        "label-width": "100px",
                        rules: E,
                        "label-position": "top",
                        "hide-required-asterisk": "",
                      },
                      {
                        default: o(() => [
                          i(
                            m,
                            {
                              label: "分类名称",
                              class: "reset-el-style",
                              prop: "name",
                            },
                            {
                              default: o(() => [
                                i(
                                  F,
                                  {
                                    placeholder: "请输入分类名称",
                                    modelValue: s.value.name,
                                    "onUpdate:modelValue":
                                      p[0] ||
                                      (p[0] = (I) => (s.value.name = I)),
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
                    p[5] ||
                      (p[5] = a(
                        "div",
                        { class: "mt-5 text-sm text-white" },
                        "分类封面",
                        -1,
                      )),
                    i(
                      N,
                      {
                        "class-name": "text-[0px]",
                        "max-size": 1024 * 1024 * 20,
                        accept: ["image/*"],
                        multiple: "",
                        onFileSelected: R,
                      },
                      {
                        default: o(({ triggerUpload: I }) => [
                          ye(
                            (T(),
                            V(
                              "div",
                              {
                                class: "image-uploader",
                                onClick: I,
                                "element-loading-background":
                                  "rgba(0, 0, 0, 0.5)",
                              },
                              [
                                a(
                                  "img",
                                  {
                                    src: $(A.value),
                                    class: "h-full w-full object-cover",
                                  },
                                  null,
                                  8,
                                  nt,
                                ),
                              ],
                              8,
                              it,
                            )),
                            [[P, _.value]],
                          ),
                        ]),
                        _: 1,
                      },
                    ),
                    a("div", dt, [
                      i(
                        H,
                        { class: "cancel-btn", onClick: w },
                        {
                          default: o(() => [
                            ...(p[3] || (p[3] = [Y("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      i(
                        H,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: p[1] || (p[1] = (I) => G(v.value)),
                          loading: C.value,
                        },
                        {
                          default: o(() => [
                            ...(p[4] || (p[4] = [Y("确定", -1)])),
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
  ut = ie(rt, [["__scopeId", "data-v-4db167de"]]),
  ct = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  mt = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  pt = { class: "mt-9 flex justify-end" },
  ft = Z({
    __name: "editChildType",
    props: {
      visible: { type: Boolean },
      parentTypeData: {},
      childTypeData: {},
      collectionId: {},
    },
    emits: ["close", "refresh"],
    setup(x, { expose: M, emit: k }) {
      const h = x,
        e = k,
        C = u(!1),
        v = u(),
        E = u(!1),
        _ = u(h.parentTypeData),
        s = () => {
          e("close");
        },
        D = oe({
          name: [
            { required: !0, message: "请输入子分类名称", trigger: "change" },
          ],
        }),
        A = u({ name: "", orderNumber: 0 });
      (X(
        () => h.childTypeData,
        (n) => {
          n
            ? ((E.value = !0),
              (A.value = {
                name: n.name,
                orderNumber: n.orderNumber || 0,
                id: n.id,
                picUrl: n.picUrl,
              }))
            : ((E.value = !1), (A.value = { name: "", orderNumber: 0 }));
        },
        { immediate: !0 },
      ),
        se());
      const B = async (n) => {
        n &&
          (await n.validate(async (c, L) => {
            var U, $;
            if (c)
              try {
                if (((C.value = !0), E.value)) {
                  const w = {
                    id: (U = h.childTypeData) == null ? void 0 : U.id,
                    name: A.value.name,
                    parentId: _.value.id,
                    userId: _.value.userId,
                    orderNumber: A.value.orderNumber,
                  };
                  (await Ce(w),
                    y({
                      message: "修改成功",
                      onClose: () => {
                        (e("close"), e("refresh"), (C.value = !1));
                      },
                    }));
                } else {
                  const w = h.collectionId ?? be().activeCollectionId ?? void 0,
                    R = {
                      name: A.value.name,
                      parentId: _.value.id,
                      userId: _.value.userId,
                      orderNumber: 0,
                      collectionId: w,
                    };
                  (await he(R),
                    y({
                      message: "添加成功",
                      onClose: () => {
                        (e("close"), e("refresh"), (C.value = !1));
                      },
                    }));
                }
              } catch (w) {
                ((C.value = !1),
                  y({
                    message:
                      (($ = w.data) == null ? void 0 : $.msg) || "操作失败",
                  }));
              }
          }));
      };
      return (
        M({ form: A }),
        (n, c) => {
          const L = Ae,
            U = ge,
            $ = _e,
            w = ae;
          return (
            T(),
            z(
              le,
              { visible: x.visible, "class-name": "w-[400px]", onClose: s },
              {
                title: o(() => [
                  a("div", ct, [
                    a(
                      "span",
                      null,
                      te(E.value ? "编辑子分类" : "添加子分类"),
                      1,
                    ),
                  ]),
                ]),
                default: o(() => [
                  a("div", mt, [
                    i(
                      $,
                      {
                        model: A.value,
                        ref_key: "formRef",
                        ref: v,
                        "label-width": "100px",
                        rules: D,
                        "hide-required-asterisk": "",
                        "label-position": "top",
                      },
                      {
                        default: o(() => [
                          i(
                            U,
                            {
                              label: "子分类名称",
                              class: "reset-el-style",
                              prop: "name",
                            },
                            {
                              default: o(() => [
                                i(
                                  L,
                                  {
                                    placeholder: "请输入子分类名称",
                                    modelValue: A.value.name,
                                    "onUpdate:modelValue":
                                      c[0] ||
                                      (c[0] = (R) => (A.value.name = R)),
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
                    a("div", pt, [
                      i(
                        w,
                        {
                          class:
                            "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px]",
                          onClick: s,
                        },
                        {
                          default: o(() => [
                            ...(c[2] || (c[2] = [Y("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      i(
                        w,
                        {
                          type: "primary",
                          class:
                            "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[64px]",
                          onClick: c[1] || (c[1] = (R) => B(v.value)),
                          loading: C.value,
                        },
                        {
                          default: o(() => [
                            ...(c[3] || (c[3] = [Y("确定", -1)])),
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
  vt = ie(ft, [["__scopeId", "data-v-2628fe0c"]]),
  gt = { class: "category-options" },
  At = { class: "switch-container" },
  yt = { class: "category-list" },
  Ct = { key: 0, class: "category-item center" },
  bt = ["onClick"],
  ht = { class: "flex items-center" },
  _t = { class: "category-actions" },
  wt = ["onClick"],
  Tt = ["onClick"],
  kt = ["onClick"],
  xt = { class: "child-list-container" },
  Et = { class: "category-item child" },
  It = { class: "category-actions" },
  Dt = ["onClick"],
  Bt = ["onClick"],
  St = { class: "add-category-btn" },
  Ut = Z({
    __name: "workType",
    props: { visible: { type: Boolean }, collectionId: {} },
    emits: ["close"],
    setup(x, { emit: M }) {
      const k = se(),
        h = He(),
        e = M,
        C = u(),
        v = oe({
          editTypeDialog: !1,
          confirmDialog: !1,
          editChildTypeDialog: !1,
        }),
        E = u({}),
        _ = u(void 0),
        s = u(!1),
        D = u(!1),
        A = x,
        B = u({ showAllCategories: !1 }),
        n = u([]);
      (X(
        () => h.opusClassify,
        (l) => {
          B.value.showAllCategories = !Number(l.configValue);
        },
        { deep: !0, immediate: !0 },
      ),
        X(
          () => A.visible,
          (l) => {
            (console.log("fafasfa", l), l === !0 && m());
          },
          { deep: !0 },
        ));
      const c = () => {
          v.editTypeDialog = !0;
        },
        L = async (l) => {
          if (!(!l.childList || l.childList.length === 0))
            try {
              const t = n.value.find((d) => d.id === l.id);
              if (!t || !t.childList) return;
              const g = t.childList.map((d, J) => ({
                id: d.id,
                orderNumber: J + 1,
              }));
              (await de(g), m());
            } catch (t) {
              (y({ message: t.data.msg || "子分类排序失败" }),
                console.error("子分类排序失败:", t),
                y({ message: "子分类排序失败" }));
            } finally {
              D.value = !1;
            }
        },
        U = (l) => {
          ((v.editChildTypeDialog = !0), (E.value = l), (_.value = void 0));
        },
        $ = (l, t) => {
          ((v.editChildTypeDialog = !0), (E.value = l), (_.value = t));
        },
        w = () => {
          j.confirm({
            title: "迁移分类作品",
            message: "您可以在手机端-分类管理中迁移分类下作品。",
            showCancelButton: !0,
            confirmButtonText: "知道了",
          });
        },
        R = () => {
          v.editChildTypeDialog = !1;
        },
        G = (l) => {
          ((v.editTypeDialog = !0),
            Xe(() => {
              const t = {
                id: l.id,
                name: l.name,
                orderNumber: l.orderNumber,
                picUrl: l.picUrl,
              };
              ((C.value.form = t), l.picUrl && (C.value.imageUrl = l.picUrl));
            }));
        },
        b = async (l) => {
          await j.confirm({ title: "删除分类", message: "是否删除该分类？" });
          try {
            (await re({ id: l.id }),
              (v.confirmDialog = !1),
              y({ message: "删除成功" }),
              m(),
              k.getStrong());
          } catch (t) {
            y({ message: t.data.msg });
          }
        },
        p = async (l) => {
          await j.confirm({
            title: "删除子分类",
            message: "是否确认删除该子分类？删除后不影响分类下作品。",
          });
          try {
            (await re({ id: l.id }),
              (v.confirmDialog = !1),
              y({ message: "删除成功" }),
              m(),
              k.getStrong());
          } catch (t) {
            y({ message: t.data.msg });
          }
        };
      X(
        () => k.workType,
        (l) => {
          if (!l || D.value) return;
          const t = new Map();
          (n.value.forEach((g) => {
            g.id !== void 0 && t.set(g.id, !!g.isOpen);
          }),
            (n.value = l.map((g) => {
              const d = t.has(g.id) ? t.get(g.id) : !1;
              return { ...g, isOpen: d };
            })));
        },
        { deep: !0, immediate: !0 },
      );
      const F = (l) => {
          l.isOpen = !l.isOpen;
        },
        m = async () => {
          k.fetchWorkType(A.collectionId);
        },
        O = () => {
          v.editTypeDialog = !1;
        },
        N = async () => {
          var g;
          (JSON.parse(JSON.stringify(n.value)), (D.value = !0));
          const t = JSON.parse(JSON.stringify(n.value)).map(
            (d, J) => (
              (d.orderNumber = J + 1),
              { id: d.id, orderNumber: d.orderNumber }
            ),
          );
          try {
            (await de(t), m());
          } catch (d) {
            y({
              message: ((g = d.data) == null ? void 0 : g.msg) || "排序失败",
            });
          }
        },
        H = async (l) => {
          var g;
          const t = {
            configKey: h.opusClassify.configKey,
            configValue: l ? 0 : 1,
            id: h.opusClassify.id,
          };
          try {
            (await qe(t),
              y({ message: l ? "已显示" : "已隐藏" }),
              await h.getOpusClassify());
          } catch (d) {
            y({
              message: ((g = d.data) == null ? void 0 : g.msg) || "设置失败",
            });
          }
        },
        P = (l) => {
          ((s.value = !0), G(l));
        },
        I = (l) => {
          ((s.value = !0), U(l));
        },
        W = () => {
          ((s.value = !0), w());
        },
        we = (l) => {
          ((s.value = !0), b(l));
        },
        Te = (l, t) => {
          ((s.value = !0), $(l, t));
        },
        ke = (l) => {
          ((s.value = !0), p(l));
        };
      return (l, t) => {
        const g = Ze,
          d = ze,
          J = st,
          xe = Pe,
          Ee = ae,
          Ie = Ye;
        return (
          T(),
          V(
            K,
            null,
            [
              i(
                le,
                {
                  visible: x.visible,
                  "class-name": "w-[572px]",
                  onClose: t[20] || (t[20] = (f) => e("close")),
                },
                {
                  title: o(() => [
                    ...(t[21] ||
                      (t[21] = [
                        a(
                          "div",
                          {
                            class:
                              "flex h-full w-full items-center pl-6 text-base text-white",
                          },
                          " 作品分类管理 ",
                          -1,
                        ),
                      ])),
                  ]),
                  default: o(() => [
                    i(
                      Ie,
                      { class: "bg-[#17181A] rounded-b-[8px] p-6" },
                      {
                        default: o(() => [
                          a("div", gt, [
                            a("div", At, [
                              t[22] ||
                                (t[22] = a(
                                  "div",
                                  null,
                                  [
                                    a("span", null, "显示分类“全部”"),
                                    a(
                                      "div",
                                      { class: "tips" },
                                      "显示分类首位全部页签，其下为全部作品",
                                    ),
                                  ],
                                  -1,
                                )),
                              i(
                                g,
                                {
                                  modelValue: B.value.showAllCategories,
                                  "onUpdate:modelValue":
                                    t[0] ||
                                    (t[0] = (f) =>
                                      (B.value.showAllCategories = f)),
                                  style: {
                                    "--el-switch-on-color": "#0067FF",
                                    "--el-switch-off-color": "#808080",
                                  },
                                  onChange: H,
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                            ]),
                            a("div", yt, [
                              t[23] ||
                                (t[23] = a(
                                  "div",
                                  { class: "category-title" },
                                  " 点击编辑分类 ",
                                  -1,
                                )),
                              n.value.length === 0
                                ? (T(), V("div", Ct, "暂无数据"))
                                : q("", !0),
                              i(
                                xe,
                                { class: "category-scrollbar" },
                                {
                                  default: o(() => [
                                    i(
                                      ee(fe),
                                      {
                                        modelValue: n.value,
                                        "onUpdate:modelValue":
                                          t[19] ||
                                          (t[19] = (f) => (n.value = f)),
                                        animation: 150,
                                        handle: ".handle",
                                        onEnd: N,
                                      },
                                      {
                                        default: o(() => [
                                          (T(!0),
                                          V(
                                            K,
                                            null,
                                            ne(
                                              n.value,
                                              (f, De) => (
                                                T(),
                                                V("div", { key: De }, [
                                                  a(
                                                    "div",
                                                    {
                                                      class: "category-item",
                                                      onClick: (r) => F(f),
                                                    },
                                                    [
                                                      a("span", ht, [
                                                        Y(te(f.name) + " ", 1),
                                                        f.childList &&
                                                        f.childList.length > 0
                                                          ? (T(),
                                                            V(
                                                              "img",
                                                              {
                                                                key: 0,
                                                                class: Je([
                                                                  "w-[6px] ml-[6px] -rotate-0 transition-transform duration-300 ease-in-out",
                                                                  {
                                                                    "!rotate-180":
                                                                      f.isOpen,
                                                                  },
                                                                ]),
                                                                src: lt,
                                                              },
                                                              null,
                                                              2,
                                                            ))
                                                          : q("", !0),
                                                      ]),
                                                      a("div", _t, [
                                                        i(
                                                          d,
                                                          {
                                                            content: "编辑分类",
                                                            placement: "top",
                                                            "show-after": 300,
                                                            disabled: s.value,
                                                            onMouseleave:
                                                              t[2] ||
                                                              (t[2] = (r) =>
                                                                (s.value = !1)),
                                                          },
                                                          {
                                                            default: o(() => [
                                                              a(
                                                                "img",
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  onClick: Q(
                                                                    (r) => P(f),
                                                                    ["stop"],
                                                                  ),
                                                                  onMouseenter:
                                                                    t[1] ||
                                                                    (t[1] = (
                                                                      r,
                                                                    ) =>
                                                                      (s.value =
                                                                        !1)),
                                                                  src: ue,
                                                                },
                                                                null,
                                                                40,
                                                                wt,
                                                              ),
                                                            ]),
                                                            _: 2,
                                                          },
                                                          1032,
                                                          ["disabled"],
                                                        ),
                                                        i(
                                                          d,
                                                          {
                                                            content:
                                                              "添加子分类",
                                                            placement: "top",
                                                            "show-after": 300,
                                                            disabled: s.value,
                                                            onMouseleave:
                                                              t[4] ||
                                                              (t[4] = (r) =>
                                                                (s.value = !1)),
                                                          },
                                                          {
                                                            default: o(() => [
                                                              a(
                                                                "img",
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  onClick: Q(
                                                                    (r) => I(f),
                                                                    ["stop"],
                                                                  ),
                                                                  onMouseenter:
                                                                    t[3] ||
                                                                    (t[3] = (
                                                                      r,
                                                                    ) =>
                                                                      (s.value =
                                                                        !1)),
                                                                  src: at,
                                                                },
                                                                null,
                                                                40,
                                                                Tt,
                                                              ),
                                                            ]),
                                                            _: 2,
                                                          },
                                                          1032,
                                                          ["disabled"],
                                                        ),
                                                        i(
                                                          d,
                                                          {
                                                            content: "迁移作品",
                                                            placement: "top",
                                                            "show-after": 300,
                                                            disabled: s.value,
                                                            onMouseleave:
                                                              t[6] ||
                                                              (t[6] = (r) =>
                                                                (s.value = !1)),
                                                          },
                                                          {
                                                            default: o(() => [
                                                              a(
                                                                "img",
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  onClick: Q(
                                                                    W,
                                                                    ["stop"],
                                                                  ),
                                                                  onMouseenter:
                                                                    t[5] ||
                                                                    (t[5] = (
                                                                      r,
                                                                    ) =>
                                                                      (s.value =
                                                                        !1)),
                                                                  src: ve,
                                                                },
                                                                null,
                                                                32,
                                                              ),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["disabled"],
                                                        ),
                                                        i(
                                                          d,
                                                          {
                                                            content: "删除分类",
                                                            placement: "top",
                                                            "show-after": 300,
                                                            disabled: s.value,
                                                            onMouseleave:
                                                              t[8] ||
                                                              (t[8] = (r) =>
                                                                (s.value = !1)),
                                                          },
                                                          {
                                                            default: o(() => [
                                                              a(
                                                                "img",
                                                                {
                                                                  class:
                                                                    "item-icon",
                                                                  onClick: Q(
                                                                    (r) =>
                                                                      we(f),
                                                                    ["stop"],
                                                                  ),
                                                                  onMouseenter:
                                                                    t[7] ||
                                                                    (t[7] = (
                                                                      r,
                                                                    ) =>
                                                                      (s.value =
                                                                        !1)),
                                                                  src: ce,
                                                                },
                                                                null,
                                                                40,
                                                                kt,
                                                              ),
                                                            ]),
                                                            _: 2,
                                                          },
                                                          1032,
                                                          ["disabled"],
                                                        ),
                                                        i(
                                                          d,
                                                          {
                                                            content: "拖动排序",
                                                            placement: "top",
                                                            "show-after": 300,
                                                            disabled: s.value,
                                                            onMouseleave:
                                                              t[10] ||
                                                              (t[10] = (r) =>
                                                                (s.value = !1)),
                                                          },
                                                          {
                                                            default: o(() => [
                                                              a(
                                                                "img",
                                                                {
                                                                  class:
                                                                    "item-icon handle",
                                                                  onMouseenter:
                                                                    t[9] ||
                                                                    (t[9] = (
                                                                      r,
                                                                    ) =>
                                                                      (s.value =
                                                                        !1)),
                                                                  src: pe,
                                                                },
                                                                null,
                                                                32,
                                                              ),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["disabled"],
                                                        ),
                                                      ]),
                                                    ],
                                                    8,
                                                    bt,
                                                  ),
                                                  i(
                                                    J,
                                                    null,
                                                    {
                                                      default: o(() => [
                                                        ye(
                                                          a(
                                                            "div",
                                                            xt,
                                                            [
                                                              i(
                                                                ee(fe),
                                                                {
                                                                  modelValue:
                                                                    f.childList,
                                                                  "onUpdate:modelValue":
                                                                    (r) =>
                                                                      (f.childList =
                                                                        r),
                                                                  animation: 150,
                                                                  handle:
                                                                    ".handle",
                                                                  onEnd: (r) =>
                                                                    L(f),
                                                                },
                                                                {
                                                                  default: o(
                                                                    () => [
                                                                      (T(!0),
                                                                      V(
                                                                        K,
                                                                        null,
                                                                        ne(
                                                                          f.childList,
                                                                          (
                                                                            r,
                                                                          ) => (
                                                                            T(),
                                                                            V(
                                                                              "div",
                                                                              {
                                                                                key: r.id,
                                                                                class:
                                                                                  "h-[45px]",
                                                                              },
                                                                              [
                                                                                a(
                                                                                  "div",
                                                                                  Et,
                                                                                  [
                                                                                    a(
                                                                                      "span",
                                                                                      null,
                                                                                      te(
                                                                                        r.name,
                                                                                      ),
                                                                                      1,
                                                                                    ),
                                                                                    a(
                                                                                      "div",
                                                                                      It,
                                                                                      [
                                                                                        i(
                                                                                          d,
                                                                                          {
                                                                                            content:
                                                                                              "编辑分类",
                                                                                            placement:
                                                                                              "top",
                                                                                            "show-after": 300,
                                                                                            disabled:
                                                                                              s.value,
                                                                                            onMouseleave:
                                                                                              t[12] ||
                                                                                              (t[12] =
                                                                                                (
                                                                                                  S,
                                                                                                ) =>
                                                                                                  (s.value =
                                                                                                    !1)),
                                                                                          },
                                                                                          {
                                                                                            default:
                                                                                              o(
                                                                                                () => [
                                                                                                  a(
                                                                                                    "img",
                                                                                                    {
                                                                                                      class:
                                                                                                        "item-icon",
                                                                                                      onClick:
                                                                                                        Q(
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            Te(
                                                                                                              f,
                                                                                                              r,
                                                                                                            ),
                                                                                                          [
                                                                                                            "stop",
                                                                                                          ],
                                                                                                        ),
                                                                                                      onMouseenter:
                                                                                                        t[11] ||
                                                                                                        (t[11] =
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            (s.value =
                                                                                                              !1)),
                                                                                                      src: ue,
                                                                                                    },
                                                                                                    null,
                                                                                                    40,
                                                                                                    Dt,
                                                                                                  ),
                                                                                                ],
                                                                                              ),
                                                                                            _: 2,
                                                                                          },
                                                                                          1032,
                                                                                          [
                                                                                            "disabled",
                                                                                          ],
                                                                                        ),
                                                                                        i(
                                                                                          d,
                                                                                          {
                                                                                            content:
                                                                                              "迁移作品",
                                                                                            placement:
                                                                                              "top",
                                                                                            "show-after": 300,
                                                                                            disabled:
                                                                                              s.value,
                                                                                            onMouseleave:
                                                                                              t[14] ||
                                                                                              (t[14] =
                                                                                                (
                                                                                                  S,
                                                                                                ) =>
                                                                                                  (s.value =
                                                                                                    !1)),
                                                                                          },
                                                                                          {
                                                                                            default:
                                                                                              o(
                                                                                                () => [
                                                                                                  a(
                                                                                                    "img",
                                                                                                    {
                                                                                                      class:
                                                                                                        "item-icon",
                                                                                                      onClick:
                                                                                                        Q(
                                                                                                          W,
                                                                                                          [
                                                                                                            "stop",
                                                                                                          ],
                                                                                                        ),
                                                                                                      onMouseenter:
                                                                                                        t[13] ||
                                                                                                        (t[13] =
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            (s.value =
                                                                                                              !1)),
                                                                                                      src: ve,
                                                                                                    },
                                                                                                    null,
                                                                                                    32,
                                                                                                  ),
                                                                                                ],
                                                                                              ),
                                                                                            _: 1,
                                                                                          },
                                                                                          8,
                                                                                          [
                                                                                            "disabled",
                                                                                          ],
                                                                                        ),
                                                                                        i(
                                                                                          d,
                                                                                          {
                                                                                            content:
                                                                                              "删除分类",
                                                                                            placement:
                                                                                              "top",
                                                                                            "show-after": 300,
                                                                                            disabled:
                                                                                              s.value,
                                                                                            onMouseleave:
                                                                                              t[16] ||
                                                                                              (t[16] =
                                                                                                (
                                                                                                  S,
                                                                                                ) =>
                                                                                                  (s.value =
                                                                                                    !1)),
                                                                                          },
                                                                                          {
                                                                                            default:
                                                                                              o(
                                                                                                () => [
                                                                                                  a(
                                                                                                    "img",
                                                                                                    {
                                                                                                      class:
                                                                                                        "item-icon",
                                                                                                      onClick:
                                                                                                        Q(
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            ke(
                                                                                                              r,
                                                                                                            ),
                                                                                                          [
                                                                                                            "stop",
                                                                                                          ],
                                                                                                        ),
                                                                                                      onMouseenter:
                                                                                                        t[15] ||
                                                                                                        (t[15] =
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            (s.value =
                                                                                                              !1)),
                                                                                                      src: ce,
                                                                                                    },
                                                                                                    null,
                                                                                                    40,
                                                                                                    Bt,
                                                                                                  ),
                                                                                                ],
                                                                                              ),
                                                                                            _: 2,
                                                                                          },
                                                                                          1032,
                                                                                          [
                                                                                            "disabled",
                                                                                          ],
                                                                                        ),
                                                                                        i(
                                                                                          d,
                                                                                          {
                                                                                            content:
                                                                                              "拖动排序",
                                                                                            placement:
                                                                                              "top",
                                                                                            "show-after": 300,
                                                                                            disabled:
                                                                                              s.value,
                                                                                            onMouseleave:
                                                                                              t[18] ||
                                                                                              (t[18] =
                                                                                                (
                                                                                                  S,
                                                                                                ) =>
                                                                                                  (s.value =
                                                                                                    !1)),
                                                                                          },
                                                                                          {
                                                                                            default:
                                                                                              o(
                                                                                                () => [
                                                                                                  a(
                                                                                                    "img",
                                                                                                    {
                                                                                                      class:
                                                                                                        "item-icon handle",
                                                                                                      onMouseenter:
                                                                                                        t[17] ||
                                                                                                        (t[17] =
                                                                                                          (
                                                                                                            S,
                                                                                                          ) =>
                                                                                                            (s.value =
                                                                                                              !1)),
                                                                                                      src: pe,
                                                                                                    },
                                                                                                    null,
                                                                                                    32,
                                                                                                  ),
                                                                                                ],
                                                                                              ),
                                                                                            _: 1,
                                                                                          },
                                                                                          8,
                                                                                          [
                                                                                            "disabled",
                                                                                          ],
                                                                                        ),
                                                                                      ],
                                                                                    ),
                                                                                  ],
                                                                                ),
                                                                              ],
                                                                            )
                                                                          ),
                                                                        ),
                                                                        128,
                                                                      )),
                                                                    ],
                                                                  ),
                                                                  _: 2,
                                                                },
                                                                1032,
                                                                [
                                                                  "modelValue",
                                                                  "onUpdate:modelValue",
                                                                  "onEnd",
                                                                ],
                                                              ),
                                                            ],
                                                            512,
                                                          ),
                                                          [[We, f.isOpen]],
                                                        ),
                                                      ]),
                                                      _: 2,
                                                    },
                                                    1024,
                                                  ),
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
                            a("div", St, [
                              i(
                                Ee,
                                { type: "primary", onClick: c },
                                {
                                  default: o(() => [
                                    ...(t[24] || (t[24] = [Y("添加分类", -1)])),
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
              v.editTypeDialog
                ? (T(),
                  z(
                    ut,
                    {
                      key: 0,
                      ref_key: "editTypeRef",
                      ref: C,
                      visible: v.editTypeDialog,
                      "collection-id": x.collectionId,
                      onClose: O,
                      onRefresh: m,
                    },
                    null,
                    8,
                    ["visible", "collection-id"],
                  ))
                : q("", !0),
              v.editChildTypeDialog
                ? (T(),
                  z(
                    vt,
                    {
                      key: 1,
                      ref: "editChildTypeRef",
                      parentTypeData: E.value,
                      childTypeData: _.value,
                      visible: v.editChildTypeDialog,
                      "collection-id": x.collectionId,
                      onClose: R,
                      onRefresh: m,
                    },
                    null,
                    8,
                    [
                      "parentTypeData",
                      "childTypeData",
                      "visible",
                      "collection-id",
                    ],
                  ))
                : q("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  Ft = ie(Ut, [["__scopeId", "data-v-455292cc"]]);
export { Ft as default };
