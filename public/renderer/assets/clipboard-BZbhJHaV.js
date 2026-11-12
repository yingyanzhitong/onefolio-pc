import {
  d as S,
  c as E,
  _ as M,
  b as u,
  r as w,
  o as p,
  f as c,
  e as m,
  X as q,
  ag as K,
  m as T,
  t as I,
  P as D,
  eu as O,
  ev as U,
  T as g,
  af as G,
  l as V,
  H as B,
  n as L,
  bK as H,
  k as y,
  F as A,
  j as $,
  E as X,
  h as J,
  x as Q,
  A as W,
  y as N,
  ah as P,
  a as Y,
  ew as Z,
  K as ee,
  c6 as se,
} from "./index-H5P69xwE.js";
import { _ as te } from "./type-del-D_3bGgqr.js";
import { _ as ae } from "./type-edit-CA_FYodf.js";
const ne = {
    class: "flex h-full w-full items-center pl-6 text-base text-white",
  },
  oe = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  le = { class: "mt-9 flex justify-end" },
  re = S({
    __name: "editChannel",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(s, { expose: i, emit: e }) {
      const o = w(!1),
        l = D(() => (d.value.id !== void 0 ? "修改渠道" : "添加渠道")),
        r = e,
        f = w(),
        x = B({
          name: [
            { required: !0, message: "请输入渠道名称", trigger: "change" },
          ],
        }),
        d = w({ name: "" }),
        k = async (C) => {
          C &&
            (await C.validate(async (t, b) => {
              if (t) {
                o.value = !0;
                try {
                  let n = "";
                  (d.value.id !== void 0
                    ? ((n = "修改成功"), await O(d.value))
                    : ((n = "新增成功"), await U(d.value)),
                    g({
                      message: n,
                      onClose: () => {
                        (r("close"), r("refresh"), (o.value = !1));
                      },
                    }));
                } catch (n) {
                  ((o.value = !1), g({ message: n.data.msg }));
                }
              }
            }));
        };
      return (
        i({ form: d }),
        (C, t) => {
          const b = K,
            n = q,
            a = G,
            h = V;
          return (
            p(),
            E(
              M,
              {
                visible: s.visible,
                "class-name": "w-[400px]",
                onClose: t[3] || (t[3] = (_) => r("close")),
                "z-index": 3100,
              },
              {
                title: u(() => [
                  c("div", ne, [c("span", null, I(l.value), 1)]),
                ]),
                default: u(() => [
                  c("div", oe, [
                    m(
                      a,
                      {
                        model: d.value,
                        ref_key: "formRef",
                        ref: f,
                        "label-width": "100px",
                        rules: x,
                        "label-position": "top",
                        "hide-required-asterisk": "",
                      },
                      {
                        default: u(() => [
                          m(
                            n,
                            {
                              label: "渠道名称",
                              class: "reset-el-style",
                              prop: "name",
                            },
                            {
                              default: u(() => [
                                m(
                                  b,
                                  {
                                    placeholder: "请输入渠道来源",
                                    modelValue: d.value.name,
                                    "onUpdate:modelValue":
                                      t[0] ||
                                      (t[0] = (_) => (d.value.name = _)),
                                    maxlength: "12",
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
                    c("div", le, [
                      m(
                        h,
                        {
                          class: "cancel-btn",
                          onClick: t[1] || (t[1] = (_) => r("close")),
                        },
                        {
                          default: u(() => [
                            ...(t[4] || (t[4] = [T("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      m(
                        h,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: t[2] || (t[2] = (_) => k(f.value)),
                          loading: o.value,
                        },
                        {
                          default: u(() => [
                            ...(t[5] || (t[5] = [T("确定", -1)])),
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
  ie = L(re, [["__scopeId", "data-v-c83f10a0"]]),
  ce = { class: "category-options" },
  ue = { class: "category-list" },
  de = { key: 0, class: "category-item center" },
  me = { class: "category-actions" },
  pe = { key: 0, class: "load-more-tip" },
  fe = { class: "add-category-btn" },
  he = S({
    __name: "channel",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(s, { emit: i }) {
      const e = H(),
        o = i,
        l = w(),
        r = B({ editChannelDialog: !1, confirmDialog: !1 }),
        f = D(() => e.channelList),
        x = D(() => e.channelList.length < e.channelTotal),
        d = ({ scrollTop: n, clientHeight: a, scrollHeight: h }) => {
          h - n - a < 20 && e.loadMoreChannels();
        },
        k = () => {
          ((r.editChannelDialog = !0),
            P(() => {
              l.value && (l.value.form = { name: "" });
            }));
        },
        C = (n) => {
          ((r.editChannelDialog = !0),
            P(() => {
              l.value.form = { id: n.id, name: n.name };
            }));
        },
        t = async (n) => {
          await Y.confirm({
            title: "删除渠道",
            message: "是否删除该渠道？",
            zIndex: 3100,
          });
          try {
            (await Z({ id: n.id }),
              g({ message: "删除成功" }),
              b(),
              o("refresh"));
          } catch (a) {
            g({ message: a.data.msg });
          }
        },
        b = async () => {
          await e.setChannelList();
        };
      return (n, a) => {
        const h = W,
          _ = J,
          R = V,
          j = X;
        return (
          p(),
          y(
            A,
            null,
            [
              m(
                M,
                {
                  visible: s.visible,
                  "class-name": "w-[572px]",
                  onClose: a[0] || (a[0] = (v) => o("close")),
                  "z-index": 3e3,
                },
                {
                  title: u(() => [
                    ...(a[2] ||
                      (a[2] = [
                        c(
                          "div",
                          {
                            class:
                              "flex h-full w-full items-center pl-6 text-base text-white",
                          },
                          " 渠道管理 ",
                          -1,
                        ),
                      ])),
                  ]),
                  default: u(() => [
                    m(
                      j,
                      { class: "bg-[#17181A] rounded-b-[8px] p-6" },
                      {
                        default: u(() => [
                          c("div", ce, [
                            c("div", ue, [
                              a[3] ||
                                (a[3] = c(
                                  "div",
                                  { class: "category-title" },
                                  " 点击编辑渠道 ",
                                  -1,
                                )),
                              f.value.length === 0
                                ? (p(), y("div", de, "暂无数据"))
                                : $("", !0),
                              m(
                                _,
                                { class: "category-scrollbar", onScroll: d },
                                {
                                  default: u(() => [
                                    (p(!0),
                                    y(
                                      A,
                                      null,
                                      Q(
                                        f.value,
                                        (v, F) => (
                                          p(),
                                          y(
                                            "div",
                                            { key: F, class: "category-item" },
                                            [
                                              c("span", null, I(v.name), 1),
                                              c("div", me, [
                                                m(
                                                  h,
                                                  {
                                                    class: "item-icon",
                                                    onClick: (z) => C(v),
                                                    src: N(ae),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["onClick", "src"],
                                                ),
                                                v.isDefault !== 0
                                                  ? (p(),
                                                    E(
                                                      h,
                                                      {
                                                        key: 0,
                                                        class: "item-icon",
                                                        onClick: (z) => t(v),
                                                        src: N(te),
                                                        fit: "fill",
                                                      },
                                                      null,
                                                      8,
                                                      ["onClick", "src"],
                                                    ))
                                                  : $("", !0),
                                              ]),
                                            ],
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                    x.value
                                      ? (p(),
                                        y(
                                          "div",
                                          pe,
                                          I(
                                            N(e).channelLoading
                                              ? "加载中..."
                                              : "已加载全部",
                                          ),
                                          1,
                                        ))
                                      : $("", !0),
                                  ]),
                                  _: 1,
                                },
                              ),
                            ]),
                            c("div", fe, [
                              m(
                                R,
                                { type: "primary", onClick: k },
                                {
                                  default: u(() => [
                                    ...(a[4] || (a[4] = [T("添加渠道", -1)])),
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
              r.editChannelDialog
                ? (p(),
                  E(
                    ie,
                    {
                      key: 0,
                      ref_key: "editChannelRef",
                      ref: l,
                      visible: r.editChannelDialog,
                      onClose:
                        a[1] || (a[1] = (v) => (r.editChannelDialog = !1)),
                      onRefresh: b,
                    },
                    null,
                    8,
                    ["visible"],
                  ))
                : $("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  $e = L(he, [["__scopeId", "data-v-56d9bc04"]]),
  we = async (s, i = "已复制", e = "复制失败") => {
    try {
      if (!navigator.clipboard)
        throw new Error("当前浏览器不支持 Clipboard API");
      return (await navigator.clipboard.writeText(s), g({ message: i }), !0);
    } catch (o) {
      return (console.error("复制到剪贴板失败:", o), g({ message: e }), !1);
    }
  },
  { hasPermission: _e, PermissionCodes: ve } = ee(),
  ge = (s) => {
    const i = !_e(ve.CUSTOMER_MANAGE_NOT_C),
      e = [];
    if (s.userCustomerInfos && s.userCustomerInfos.length > 0) {
      const o = s.userCustomerInfos.length > 1;
      s.userCustomerInfos.forEach((l, r) => {
        const f = o ? `联系人${r + 1}：${l.name}` : `联系人：${l.name}`;
        (e.push(f),
          i && l.phone && e.push(`电话: ${l.phone}`),
          i && l.wechatNumber && e.push(`微信: ${l.wechatNumber}`),
          r < s.userCustomerInfos.length - 1 && e.push(""));
      });
    } else
      s.customerName &&
        (e.push("联系人:"),
        e.push(`姓名: ${s.customerName}`),
        i && s.phone && e.push(`电话: ${s.phone}`),
        i && s.wechatNumber && e.push(`微信: ${s.wechatNumber}`));
    return (
      e.push(`档期状态 ${window.__ONEFOLIO_SCHEDULE__.scheduleStatus(s).label}`),
      e.push(`时段 ${window.__ONEFOLIO_SCHEDULE__.scheduleTime(s)}`),
      s.company && e.push(`公司 ${s.company}`),
      (s.contacts || []).forEach((contact) => e.push([contact.role, contact.name, i && contact.phone].filter(Boolean).join(" "))),
      e.length > 0 && e.push(""),
      e.push(`服务时间: ${se(s.startTime) || "无"}`),
      e.push(`服务套餐: ${s.servicePackageName || "无"}`),
      e.push(`服务价格: ￥${s.amount || "0.00"}`),
      e.push(`已付金额: ￥${(s.isSettle ? s.amount : s.paidAmount) || "0.00"}`),
      e.push(`未付金额: ￥${(s.isSettle ? 0 : s.unpaidAmount) || "0.00"}`),
      s.typeName && e.push(`档期类型: ${s.typeName}`),
      e.push(`服务地点: ${s.servicePlace || "无"}`),
      e.push(`备注: ${s.remark || "无"}`),
      e.join(`
`)
    );
  },
  xe = async (
    s,
    i = `

`,
  ) => {
    try {
      if (!navigator.clipboard)
        throw new Error("当前浏览器不支持 Clipboard API");
      const e = s.map((o) => ge(o)).join(i);
      return (await navigator.clipboard.writeText(e), !0);
    } catch (e) {
      return (console.error("复制到剪切板失败:", e), !1);
    }
  };
export { $e as C, we as a, xe as c };
