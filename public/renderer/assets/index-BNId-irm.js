import {
  d as ce,
  cl as ue,
  u as de,
  r as p,
  L as Se,
  k as z,
  F as te,
  e as s,
  b as r,
  _ as Te,
  c as B,
  j as U,
  o as w,
  f as u,
  af as Ae,
  X as Pe,
  ag as ke,
  m as S,
  J as De,
  x as pe,
  l as me,
  H as ae,
  P as ge,
  T as R,
  cm as Le,
  cn as ze,
  a5 as fe,
  n as ve,
  K as Be,
  w as re,
  aL as Re,
  p as He,
  aN as Ne,
  y as i,
  s as Qe,
  Z as Ue,
  ah as Fe,
  V as j,
  aQ as Oe,
  co as Xe,
  cp as ie,
  cq as V,
  t as v,
  aa as Me,
  aq as Je,
  aT as Ge,
  al as je,
  cr as Ve,
  cs as We,
  ct as Ze,
  Q as qe,
  cu as Ke,
  a as Ye,
  cv as $e,
} from "./index-H5P69xwE.js";
import { E as et, z as tt } from "./zh-cn-ueG00ECS.js";
import { E as at } from "./index-BcpYX-RA.js";
import { E as we, a as he } from "./el-select-Dbs4rbt-.js";
import { E as ot, a as st, b as lt } from "./el-table-column-FuWDKbsR.js";
/* empty css                    */ import { _ as nt } from "./q-CCwFio4T.js";
import {
  P as be,
  _ as rt,
} from "./statusPopover.vue_vue_type_script_setup_true_lang-DcxG4xa1.js";
import { R as it } from "./refreshButton-CVCCYqAN.js";
import "./index-Dh0xwAF8.js";
import "./el-radio-B8vcGEdN.js";
import "./edit-CcSTqXIJ.js";
import "./del-DowMvQZh.js";
import "./el-slider-Fsc0OHc9.js";
import "./index-Coii66PB.js";
import "./el-switch-CzX65GcR.js";
import "./useWatermarkUpload-BzVHlI6e.js";
import "./upload-CJtf3NzT.js";
/* empty css                       */ import "./tip-9gc3PT0m.js";
import "./vue-draggable-plus-BfExMZG1.js";
import "./index.vue_vue_type_script_setup_true_lang-D3nRnbON.js";
import "./index-CN5TXro0.js";
const ct = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  ut = { class: "flex items-center text-white mb-[4px]" },
  dt = { class: "mt-9 flex justify-end" },
  pt = ce({
    __name: "project",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(oe, { expose: C, emit: H }) {
      var O;
      const g = ue(),
        F = de(),
        y = H,
        h = p(!1),
        T = p(),
        A = p(),
        x = p(!1),
        _ = () => {
          y("close");
        },
        W = (o) => !/[\\/:*?"<>|]/g.test(o),
        D = ae({
          name: [
            { required: !0, message: "请输入项目名称", trigger: "change" },
          ],
        }),
        l = p({
          userId: ((O = F.userInfo) == null ? void 0 : O.id) || 0,
          name: "",
          selectPhotoPresetId: "",
          addPhotoAmount: 0,
          addPhotoAmountTotal: 0,
          allowDownload: 0,
          allowDownloadDp: 0,
          allowDownloadJx: 0,
          contact: "",
          coverUrl: "",
          customerName: "",
          extractedCode: "",
          fontsize: 39,
          jxPicTotal: 0,
          labelContent: "",
          labelSwitch: 0,
          netDiskUrl: "",
          noteSwitch: 0,
          optionalTotal: 0,
          oriPicTotal: 0,
          password: "",
          passwordAccessSwitch: 0,
          qrCodeUrl: "",
          remarks: "",
          screenshotSwitch: 0,
          selectPhotoDetails: [],
          selectedTotal: 0,
          serviceItem: "",
          servicePackageId: 0,
          shareUrl: "",
          sortSetting: 0,
          sortType: 0,
          status: 1,
          transparency: 0,
          triggerProtect: 0,
          watermarkContent: "",
          watermarkSwitch: 0,
          watermarkType: 0,
        }),
        Z = ge(() => g.presetList),
        q = () => {
          var o;
          ((x.value = !0), (o = A.value) == null || o.blur());
        },
        N = () => {
          let o = g.presetList.find(
            (n) => n.id === l.value.selectPhotoPresetId,
          );
          o &&
            ((l.value.optionalTotal = o.optionalTotal),
            (l.value.addPhotoAmount = o.addPhotoAmount),
            (l.value.passwordAccessSwitch = o.passwordAccessSwitch),
            (l.value.password =
              o.password ||
              (o.passwordAccessSwitch === 0
                ? Math.random().toString().slice(2, 6)
                : "")),
            (l.value.netDiskUrl = o.netDiskUrl),
            (l.value.extractedCode = o.extractedCode),
            (l.value.noteSwitch = o.noteSwitch),
            (l.value.labelSwitch = o.labelSwitch),
            (l.value.labelContent = o.labelContent),
            (l.value.watermarkContent = o.watermarkContent),
            (l.value.watermarkSwitch = o.watermarkSwitch),
            (l.value.watermarkType = o.watermarkType),
            (l.value.allowDownloadDp = o.allowDownloadDp),
            (l.value.allowDownloadJx = o.allowDownloadJx),
            (l.value.allowDownload = o.allowDownload),
            (l.value.fontsize = o.fontsize),
            (l.value.screenshotSwitch = o.screenshotSwitch),
            (l.value.transparency = o.transparency));
        },
        d = async (o) => {
          o &&
            (await o.validate(async (n, b) => {
              var P;
              if (n) {
                if (/[\\/:*?"<>|]/g.test(l.value.name || "")) {
                  R({
                    message: '项目名称不能包含 \\ / : * ? " < > | 特殊字符',
                  });
                  return;
                }
                try {
                  ((h.value = !0),
                    N(),
                    (l.value.userId =
                      ((P = F.userInfo) == null ? void 0 : P.id) ||
                      l.value.userId));
                  const E = await Le(l.value);
                  R({
                    message: "新增成功",
                    onClose: () => {
                      (y("close"), y("refresh"), (h.value = !1), K(E.data));
                    },
                  });
                } catch (E) {
                  (console.log(E), (h.value = !1), R({ message: E.data.msg }));
                }
              }
            }));
        },
        K = async (o) => {
          const { data: n } = await ze({ id: o });
          (g.setProjectInfo(n),
            fe.push({ path: "/selectInfo", query: { menuName: "全部底片", id: n.id } }));
        };
      return (
        C({ form: l }),
        Se(() => {
          const o = g.presetList.find((n) => n.isDefault === 0);
          l.value.selectPhotoPresetId = (o == null ? void 0 : o.id) || "";
        }),
        (o, n) => {
          const b = ke,
            P = Pe,
            f = De,
            E = he,
            Q = me,
            Y = we,
            $ = Ae;
          return (
            w(),
            z(
              te,
              null,
              [
                s(
                  Te,
                  {
                    visible: oe.visible,
                    "class-name": "w-[400px] selection-dialog",
                    onClose: _,
                  },
                  {
                    title: r(() => [
                      ...(n[5] ||
                        (n[5] = [
                          u(
                            "div",
                            {
                              class:
                                "flex h-full w-full items-center pl-6 text-base text-white",
                            },
                            [u("span", null, "新建项目")],
                            -1,
                          ),
                        ])),
                    ]),
                    default: r(() => [
                      u("div", ct, [
                        s(
                          $,
                          {
                            model: l.value,
                            ref_key: "formRef",
                            ref: T,
                            "label-width": "100px",
                            rules: D,
                            "hide-required-asterisk": "",
                            "label-position": "top",
                          },
                          {
                            default: r(() => [
                              s(
                                P,
                                {
                                  label: "项目名称",
                                  class: "reset-el-style",
                                  prop: "name",
                                },
                                {
                                  default: r(() => [
                                    s(
                                      b,
                                      {
                                        placeholder: "输入项目名称",
                                        modelValue: l.value.name,
                                        "onUpdate:modelValue":
                                          n[0] ||
                                          (n[0] = (m) => (l.value.name = m)),
                                        modelModifiers: { trim: !0 },
                                        maxlength: "20",
                                        "show-word-limit": "",
                                        onKeypress:
                                          n[1] ||
                                          (n[1] = (m) => {
                                            W(m.key) || m.preventDefault();
                                          }),
                                      },
                                      null,
                                      8,
                                      ["modelValue"],
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ),
                              s(
                                P,
                                {
                                  class: "reset-el-style",
                                  prop: "selectPhotoPresetId",
                                },
                                {
                                  default: r(() => [
                                    u("div", ut, [
                                      n[7] || (n[7] = S(" 项目预设 ", -1)),
                                      s(
                                        f,
                                        {
                                          class: "box-item",
                                          effect: "dark",
                                          content:
                                            "选择项目预设，快速对项目进行设置",
                                          placement: "top",
                                        },
                                        {
                                          default: r(() => [
                                            ...(n[6] ||
                                              (n[6] = [
                                                u(
                                                  "img",
                                                  {
                                                    src: nt,
                                                    class: "h-[13px] ml-[6px]",
                                                    alt: "",
                                                  },
                                                  null,
                                                  -1,
                                                ),
                                              ])),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                    ]),
                                    s(
                                      Y,
                                      {
                                        class: "search-select",
                                        ref_key: "searchSelect",
                                        ref: A,
                                        placeholder: "选择项目预设",
                                        modelValue: l.value.selectPhotoPresetId,
                                        "onUpdate:modelValue":
                                          n[2] ||
                                          (n[2] = (m) =>
                                            (l.value.selectPhotoPresetId = m)),
                                      },
                                      {
                                        footer: r(() => [
                                          s(
                                            Q,
                                            {
                                              text: "",
                                              bg: "",
                                              size: "small",
                                              onClick: q,
                                            },
                                            {
                                              default: r(() => [
                                                ...(n[8] ||
                                                  (n[8] = [
                                                    S(" 编辑项目预设 ", -1),
                                                  ])),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                        ]),
                                        default: r(() => [
                                          (w(!0),
                                          z(
                                            te,
                                            null,
                                            pe(
                                              Z.value,
                                              (m) => (
                                                w(),
                                                B(
                                                  E,
                                                  {
                                                    label: m.name,
                                                    value: m.id,
                                                    key: m.id,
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
                            ]),
                            _: 1,
                          },
                          8,
                          ["model", "rules"],
                        ),
                        u("div", dt, [
                          s(
                            Q,
                            {
                              class:
                                "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px]",
                              onClick: _,
                            },
                            {
                              default: r(() => [
                                ...(n[9] || (n[9] = [S("取消", -1)])),
                              ]),
                              _: 1,
                            },
                          ),
                          s(
                            Q,
                            {
                              type: "primary",
                              class:
                                "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[64px]",
                              onClick: n[3] || (n[3] = (m) => d(T.value)),
                              loading: h.value,
                            },
                            {
                              default: r(() => [
                                ...(n[10] || (n[10] = [S("确定", -1)])),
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
                x.value
                  ? (w(),
                    B(
                      be,
                      {
                        key: 0,
                        visible: x.value,
                        onClose: n[4] || (n[4] = (m) => (x.value = !1)),
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : U("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  mt = ve(pt, [["__scopeId", "data-v-9b17e097"]]),
  gt =
    "data:image/png;base64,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",
  ft = { class: "app-container" },
  vt = { class: "filter-bar" },
  wt = { class: "filter-row" },
  ht = {
    style: { color: "var(--el-text-color-secondary)", "font-size": "13px" },
  },
  bt = { style: { float: "left" } },
  xt = {
    style: { color: "var(--el-text-color-secondary)", "font-size": "13px" },
  },
  _t = { class: "action-row" },
  It = { class: "table-content" },
  Ct = { class: "w-[44px] h-[44px] overflow-hidden rounded-[4px] m-auto" },
  yt = ["src"],
  Et = ["onClick"],
  St = { key: 0, class: "text-[13px] text-[#e29547]" },
  Tt = { key: 0 },
  At = { class: "flex justify-end mt-[24px] !h-[34px] setPagination" },
  Pt = ce({
    name: "select-online",
    __name: "index",
    setup(oe) {
      var ne;
      const {
          hasPermission: C,
          checkSubAccountPermission: H,
          PermissionCodes: g,
        } = Be(),
        F = p({
          1: "创建项目",
          2: "提交底片",
          3: "完成选片",
          4: "提交精修",
          5: "确认精修",
        }),
        y = ue(),
        h = de(),
        T = p(!1),
        A = p(!1),
        x = ae({ sortType: "0", status: "all" }),
        _ = p(!0),
        W = p(),
        D = p([]),
        l = p(0),
        Z = p("default"),
        q = p(!1),
        N = p(0),
        d = ae({
          pageIndex: 1,
          pageSize: 15,
          param: {
            userId: ((ne = h.userInfo) == null ? void 0 : ne.id) || "",
            status: "",
            sortType: "0",
            nameOrShowId: "",
          },
        }),
        K = (e) => (e ? e + "?imageView2/2/w/150/q/85" : gt),
        O = (e) => {
          const t = ie.find((c) => c.value === e);
          return t ? t.label : "";
        },
        o = (e) => {
          ((d.pageSize = e), (_.value = !0), f());
        },
        n = (e) => {
          ((d.pageIndex = e), (_.value = !0), f());
        },
        b = p([]),
        P = ge(() => D.value.reduce((t, c) => t + c.number, 0));
      re(
        () => y.selectLisInput,
        (e) => {
          ((d.param.nameOrShowId = e), f());
        },
        { deep: !0 },
      );
      const f = async () => {
          try {
            const { data: e } = await Ze(d);
            (e.total > 15 && X(),
              setTimeout(() => {
                ((b.value = e.items), (l.value = e.total), (_.value = !1));
              }, 300));
          } catch (e) {
            ((_.value = !1),
              V(
                {
                  code: "SELECT_LIST_FAIL",
                  message:
                    (e == null ? void 0 : e.message) || "选片列表查询失败",
                },
                "select_photo",
                "getList",
                {
                  level: "error",
                  extra: {
                    pageIndex: d.pageIndex,
                    pageSize: d.pageSize,
                    status: x.status,
                  },
                },
              ));
          }
        },
        E = (e) => {
          (e === "all" ? (d.param.status = "") : (d.param.status = e),
            (_.value = !0),
            f());
        },
        Q = (e) => {
          ((d.param.sortType = e), (_.value = !0), f());
        },
        Y = async () => {
          if (C(g.SELECT_PHOTO_F) || C(g.SELECT_PHOTO_J)) return H();
          if ([j.UNOPEN, j.DATELINE].includes(h.vipInfo) && b.value.length >= 1)
            return await qe(
              "选片交付功能为VIP功能，您当前仅支持创建一个用于体验",
              "会员特权",
            );
          T.value = !0;
        },
        $ = async (e, t) => {
          try {
            const c = { id: t.id, status: e.value };
            (await Ke(c), (t.status = e.value), R({ message: "状态修改成功" }));
          } catch (c) {
            (R({ message: "状态修改失败" }),
              V(
                {
                  code: "SELECT_STATUS_CHANGE_FAIL",
                  message:
                    (c == null ? void 0 : c.message) || "选片状态修改失败",
                },
                "select_photo",
                "changeStatus",
                { level: "error", extra: { projectId: t.id, status: e.value } },
              ));
          }
        },
        m = Re(async () => {
          (f(),
            le(),
            y.getPresetList(),
            await new Promise((e) => setTimeout(e, 1950)));
        }, 1950),
        xe = async (e) => {
          if (
            C(g.SELECT_PHOTO_XBF) ||
            C(g.SELECT_PHOTO_F) ||
            C(g.SELECT_PHOTO_J)
          )
            return H();
          await Ye.confirm({
            title: "删除项目",
            message:
              "删除后无法恢复，图片会被清空，客户将无法继续访问，是否确认？",
            cancelButtonText: "取消",
            confirmButtonText: "确认",
          });
          try {
            (await $e({ id: e.id }),
              R({ message: "删除成功" }),
              f(),
              setTimeout(() => {
                h.getStrong();
              }, 5e3));
          } catch (t) {
            V(
              {
                code: "SELECT_DEL_PRO_FAIL",
                message: (t == null ? void 0 : t.message) || "选片删除项目失败",
              },
              "select_photo",
              "delPro",
              { level: "error", extra: { projectId: e.id } },
            );
          }
        },
        X = async () => {
          let e = 0;
          (await Fe(),
            [j.UNOPEN, j.DATELINE].includes(h.vipInfo) && (e = 38),
            (N.value = window.innerHeight - 56 - 48 - 32 - 48 - 34 - e));
        },
        se = async (e) => {
          y.setProjectInfo({ id: e.id });
          let t = "";
          switch (e.status) {
            case 1:
            case 2:
              t = "全部底片";
              break;
            case 3:
              t = "选片结果";
              break;
            case 4:
            case 5:
              t = "精修照片";
              break;
          }
          fe.push({ path: "/selectInfo", query: { menuName: t, id: e.id } });
        },
        _e = () => {
          if (C(g.SELECT_PHOTO_F) || C(g.SELECT_PHOTO_J)) return H();
          A.value = !0;
        },
        le = async () => {
          try {
            const { data: e } = await Xe();
            D.value = ie.map((t) => {
              const c = e.find((L) => t.value === L.status);
              return { ...t, number: c ? c.total : 0 };
            });
          } catch (e) {
            V(
              {
                code: "SELECT_STATUS_TOTAL_FAIL",
                message:
                  (e == null ? void 0 : e.message) || "选片状态总数查询失败",
              },
              "select_photo",
              "getStatusTotals",
              { level: "error" },
            );
          }
        },
        Ie = (e) => {
          var k, I, J;
          X();
          const t = (k = e.detail) == null ? void 0 : k[0];
          if (!t || !t.id) return;
          const c = b.value.findIndex((ee) => ee.id === t.id);
          if (c === -1) return;
          const L = b.value[c].coverUrl,
            M =
              ((J = (I = t.selectPhotoDetails) == null ? void 0 : I[0]) == null
                ? void 0
                : J.picUrl) || L;
          ((b.value[c] = {
            ...b.value[c],
            name: t.name,
            status: t.status,
            selectedTotal: t.selectedTotal,
            optionalTotal: t.optionalTotal,
            addPhotoAmount: t.addPhotoAmount,
            addPhotoAmountTotal: t.addPhotoAmountTotal,
            updateTime: t.updateTime,
            coverUrl: M,
          }),
            Oe(b),
            h.getStrong());
        };
      return (
        re(
          () => h.userInfo,
          (e) => {
            e != null && e.id && ((d.param.userId = e.id), f(), le());
          },
          { immediate: !0 },
        ),
        He(() => {
          (X(),
            y.getPresetList(),
            Ne.$on("updateTable", Ie),
            window.ipcRenderer.on(
              "window-state-changed",
              (e, { isMaximized: t }) => {
                (X(), console.log(N.value));
              },
            ));
        }),
        (e, t) => {
          const c = he,
            L = we,
            M = Me,
            k = me,
            I = st,
            J = at,
            ee = ot,
            Ce = lt,
            ye = et,
            Ee = Ue;
          return (
            w(),
            z("div", ft, [
              u("div", vt, [
                u("div", wt, [
                  s(
                    L,
                    {
                      class: "search-select",
                      modelValue: i(x).status,
                      "onUpdate:modelValue":
                        t[0] || (t[0] = (a) => (i(x).status = a)),
                      onChange: E,
                    },
                    {
                      default: r(() => [
                        s(
                          c,
                          { label: "全部", value: "all" },
                          {
                            default: r(() => [
                              t[6] ||
                                (t[6] = u(
                                  "span",
                                  { style: { float: "left" } },
                                  "全部",
                                  -1,
                                )),
                              u("span", ht, " （" + v(i(P)) + "） ", 1),
                            ]),
                            _: 1,
                          },
                        ),
                        (w(!0),
                        z(
                          te,
                          null,
                          pe(
                            i(D),
                            (a) => (
                              w(),
                              B(
                                c,
                                {
                                  key: a.value,
                                  label: a.label,
                                  value: a.value,
                                },
                                {
                                  default: r(() => [
                                    u("span", bt, v(a.label), 1),
                                    u(
                                      "span",
                                      xt,
                                      " （" + v(a.number) + "） ",
                                      1,
                                    ),
                                  ]),
                                  _: 2,
                                },
                                1032,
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
                  s(
                    L,
                    {
                      class: "search-select",
                      modelValue: i(x).sortType,
                      "onUpdate:modelValue":
                        t[1] || (t[1] = (a) => (i(x).sortType = a)),
                      onChange: Q,
                    },
                    {
                      default: r(() => [
                        s(c, { label: "最近操作", value: "0" }),
                        s(c, { label: "创建时间", value: "1" }),
                      ]),
                      _: 1,
                    },
                    8,
                    ["modelValue"],
                  ),
                ]),
                u("div", _t, [
                  s(
                    it,
                    {
                      text: "刷新",
                      "button-color": "#303030",
                      "button-class": "!w-[72px]",
                      "on-refresh": i(m),
                    },
                    null,
                    8,
                    ["on-refresh"],
                  ),
                  s(
                    k,
                    {
                      class:
                        "create-btn !bg-[#303030] !border-[#303030] !text-[#fff] !rounded-[4px]",
                      onClick: _e,
                    },
                    {
                      default: r(() => [
                        s(
                          M,
                          { class: "el-icon--right" },
                          { default: r(() => [s(i(Je))]), _: 1 },
                        ),
                        t[7] || (t[7] = S("项目预设 ", -1)),
                      ]),
                      _: 1,
                    },
                  ),
                  s(
                    k,
                    { class: "create-btn", type: "primary", onClick: Y },
                    {
                      default: r(() => [
                        s(
                          M,
                          { class: "el-icon--right" },
                          { default: r(() => [s(i(Ge))]), _: 1 },
                        ),
                        t[8] || (t[8] = S("新建项目 ", -1)),
                      ]),
                      _: 1,
                    },
                  ),
                ]),
              ]),
              u("div", It, [
                Qe(
                  (w(),
                  B(
                    ee,
                    {
                      data: i(b),
                      border: !1,
                      size: "large",
                      "max-height": i(N),
                      "empty-text": "暂无数据",
                      "element-loading-background": "rgba(0, 0, 0, 0.5)",
                    },
                    {
                      default: r(() => [
                        s(
                          I,
                          {
                            prop: "name",
                            label: "封面",
                            align: "center",
                            width: "100",
                          },
                          {
                            default: r((a) => [
                              u("div", Ct, [
                                u(
                                  "img",
                                  {
                                    class: "w-full h-full object-cover",
                                    src: K(a.row.coverUrl),
                                    alt: "",
                                  },
                                  null,
                                  8,
                                  yt,
                                ),
                              ]),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          {
                            prop: "updateTime",
                            label: "时间",
                            align: "center",
                          },
                          {
                            default: r((a) => [
                              u("div", null, v(i(F)[a.row.status]), 1),
                              u(
                                "div",
                                null,
                                v(
                                  a.row.updateTime
                                    ? a.row.updateTime.slice(0, -3)
                                    : "",
                                ),
                                1,
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          { prop: "name", label: "项目名称", align: "center" },
                          {
                            default: r((a) => [
                              u(
                                "div",
                                {
                                  class: "cursor-pointer",
                                  onClick: (G) => se(a.row),
                                },
                                v(a.row.name),
                                9,
                                Et,
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          { prop: "status", label: "状态", align: "center" },
                          {
                            default: r((a) => [
                              s(
                                rt,
                                {
                                  statusList: i(D),
                                  status: a.row.status,
                                  onHandleStatus: (G) => $(G, a.row),
                                },
                                {
                                  trigger: r(() => [
                                    s(
                                      J,
                                      {
                                        effect: "light",
                                        "disable-transitions": "",
                                        style: je(i(Ve)(a.row.status)),
                                        class: "cursor-pointer",
                                      },
                                      {
                                        default: r(() => [
                                          S(v(O(a.row.status)), 1),
                                        ]),
                                        _: 2,
                                      },
                                      1032,
                                      ["style"],
                                    ),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ["statusList", "status", "onHandleStatus"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          { label: "已选/可选", align: "center" },
                          {
                            default: r((a) => [
                              u(
                                "div",
                                null,
                                v(a.row.selectedTotal) +
                                  "/" +
                                  v(a.row.optionalTotal || "不限"),
                                1,
                              ),
                              a.row.selectedTotal > a.row.optionalTotal
                                ? (w(),
                                  z(
                                    "div",
                                    St,
                                    "超出" +
                                      v(
                                        a.row.selectedTotal -
                                          a.row.optionalTotal,
                                      ) +
                                      "张",
                                    1,
                                  ))
                                : U("", !0),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          { label: "加片费用", align: "center" },
                          {
                            default: r((a) => [
                              u(
                                "div",
                                null,
                                "单张：¥" + v(a.row.addPhotoAmount || 0),
                                1,
                              ),
                              a.row.addPhotoAmountTotal
                                ? (w(),
                                  z(
                                    "div",
                                    Tt,
                                    "合计：¥" + v(a.row.addPhotoAmountTotal),
                                    1,
                                  ))
                                : U("", !0),
                            ]),
                            _: 1,
                          },
                        ),
                        s(
                          I,
                          {
                            fixed: "right",
                            label: "操作",
                            align: "center",
                            width: "120",
                          },
                          {
                            default: r((a) => [
                              s(
                                k,
                                {
                                  size: "small",
                                  class:
                                    "!bg-[#28282A] !border-[#28282A] !text-white",
                                  onClick: (G) => se(a.row),
                                },
                                {
                                  default: r(() => [
                                    ...(t[9] || (t[9] = [S("详情", -1)])),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["onClick"],
                              ),
                              s(
                                k,
                                {
                                  icon: i(We),
                                  class:
                                    "w-[24px] !bg-[#28282A] !border-[#28282A] !text-[#F56467]",
                                  size: "small",
                                  onClick: (G) => xe(a.row),
                                },
                                null,
                                8,
                                ["icon", "onClick"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    ["data", "max-height"],
                  )),
                  [[Ee, i(_)]],
                ),
                u("div", At, [
                  s(
                    ye,
                    { locale: i(tt) },
                    {
                      default: r(() => [
                        s(
                          Ce,
                          {
                            ref_key: "paginationRef",
                            ref: W,
                            "current-page": i(d).pageIndex,
                            "onUpdate:currentPage":
                              t[2] || (t[2] = (a) => (i(d).pageIndex = a)),
                            "page-size": i(d).pageSize,
                            "onUpdate:pageSize":
                              t[3] || (t[3] = (a) => (i(d).pageSize = a)),
                            "page-sizes": [15, 25, 35, 50],
                            size: i(Z),
                            disabled: i(q),
                            background: "",
                            layout: "total, sizes, prev, pager, next",
                            total: i(l),
                            onSizeChange: o,
                            onCurrentChange: n,
                          },
                          null,
                          8,
                          [
                            "current-page",
                            "page-size",
                            "size",
                            "disabled",
                            "total",
                          ],
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    ["locale"],
                  ),
                ]),
                i(T)
                  ? (w(),
                    B(
                      mt,
                      {
                        key: 0,
                        visible: i(T),
                        onClose: t[4] || (t[4] = (a) => (T.value = !1)),
                        onRefresh: f,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : U("", !0),
                i(A)
                  ? (w(),
                    B(
                      be,
                      {
                        key: 1,
                        visible: i(A),
                        onClose: t[5] || (t[5] = (a) => (A.value = !1)),
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : U("", !0),
              ]),
            ])
          );
        }
      );
    },
  }),
  $t = ve(Pt, [["__scopeId", "data-v-455ab900"]]);
export { $t as default };
