import {
  d as te,
  p as se,
  c as g,
  _ as Pe,
  b as c,
  o as l,
  f as r,
  t as x,
  e as d,
  k as v,
  x as ae,
  h as De,
  F as oe,
  l as ne,
  m as I,
  j as y,
  al as le,
  P as O,
  bP as Te,
  T as h,
  a as K,
  ch as ie,
  ci as Ne,
  n as re,
  K as $e,
  u as Ee,
  H as J,
  aL as ze,
  M as Be,
  aN as W,
  q as Oe,
  y as E,
  s as Re,
  Z as Ve,
  r as m,
  ah as q,
  V as X,
  cj as Le,
  aa as je,
  ck as Ae,
  bK as ee,
  bQ as Fe,
} from "./index-H5P69xwE.js";
import { E as He, z as Me } from "./zh-cn-ueG00ECS.js";
import { E as Ue, a as qe } from "./el-select-Dbs4rbt-.js";
import { E as Ke, a as Qe, b as Ge } from "./el-table-column-FuWDKbsR.js";
/* empty css                    */ import { a as Ye } from "./clipboard-BZbhJHaV.js";
import { _ as Ze } from "./del-DowMvQZh.js";
import { b as Je, S as We } from "./scheduleDetail-CIy_t1f-.js";
import { R as Xe } from "./refreshButton-CVCCYqAN.js";
import "./index-BcpYX-RA.js";
import "./index-Dh0xwAF8.js";
import "./el-radio-B8vcGEdN.js";
import "./type-del-D_3bGgqr.js";
import "./type-edit-CA_FYodf.js";
import "./index-Coii66PB.js";
import "./index-CN5TXro0.js";
import "./type-more-Dldxx4ZK.js";
import "./checkCapacity-Dfpk5eFm.js";
import "./upload-CJtf3NzT.js";
import "./vue-draggable-plus-BfExMZG1.js";
/* empty css                       */ import "./pic-del-Cy9CBxfk.js";
import "./delete-from-cos-B40PtnLp.js";
const et = {
    class:
      "flex h-full w-full items-center gap-[8px] pl-6 pr-6 text-base text-white",
  },
  tt = { class: "bg-[#17181A] pt-[24px] pb-[24px] pl-10 pr-10" },
  st = { class: "flex items-start justify-between mb-[24px]" },
  at = { class: "text-white opacity-85 text-[20px] font-medium mb-[8px]" },
  ot = { class: "text-white opacity-85 text-[18px]" },
  nt = { class: "flex items-center gap-[8px]" },
  lt = { class: "h-[300px]" },
  it = { class: "w-[80px] flex-shrink-0" },
  rt = { class: "pr-2" },
  ct = { key: 1, class: "truncate" },
  ut = { key: 0, class: "flex justify-center mt-[32px]" },
  dt = { key: 1, class: "flex justify-between mt-[32px] gap-[16px]" },
  mt = te({
    __name: "bookingDetail",
    props: { visible: { type: Boolean }, booking: {} },
    emits: [
      "close",
      "confirm",
      "refuse",
      "delete-success",
      "refuse-success",
      "create-schedule",
      "view-schedule",
    ],
    setup(P, { emit: R }) {
      const a = P,
        b = R;
      se(() => {
        console.log(a.booking);
      });
      const w = O(() => {
          var t;
          const o = {
            0: { label: "待确认", bgColor: "#FF963A", textColor: "#111111" },
            1: { label: "已确认", bgColor: "#555555", textColor: "#111111" },
            2: { label: "已拒绝", bgColor: "#555555", textColor: "#111111" },
            3: { label: "已取消", bgColor: "#555555", textColor: "#111111" },
          };
          return ((t = a.booking) == null ? void 0 : t.status) !== void 0
            ? o[a.booking.status]
            : null;
        }),
        z = O(() => {
          var o;
          return ((o = a.booking) == null ? void 0 : o.status) ?? -1;
        }),
        V = O(() => {
          var o;
          return !!((o = a.booking) != null && o.scheduleId);
        }),
        D = (o) => {
          if (!o || o === "待定") return "待定";
          const t = new Date(o),
            _ = [
              "星期日",
              "星期一",
              "星期二",
              "星期三",
              "星期四",
              "星期五",
              "星期六",
            ],
            C = t.getFullYear(),
            T = String(t.getMonth() + 1).padStart(2, "0"),
            i = String(t.getDate()).padStart(2, "0"),
            N = _[t.getDay()],
            A = String(t.getHours()).padStart(2, "0"),
            F = String(t.getMinutes()).padStart(2, "0");
          return `${C}年${T}月${i}（${N}）${A}:${F}`;
        },
        k = O(() => {
          const o = a.booking || {};
          return [
            { label: "服务时间：", value: D(o.serviceTime) },
            { label: "预约服务：", value: o.serviceName || "无" },
            { label: "下单时间：", value: o.createTime || "无" },
            { label: "预约备注：", value: o.remarks || "无" },
          ];
        }),
        L = async () => {
          var o;
          if (!((o = a.booking) != null && o.id)) {
            h({ message: "预约记录ID不存在" });
            return;
          }
          try {
            (await K.confirm({
              title: "提示",
              message: "拒绝前建议联系客户说明情况，是否确认拒绝？",
              confirmButtonText: "确认拒绝",
            }),
              await ie({ id: a.booking.id, status: 2 }),
              h({ message: "已拒绝" }),
              b("close"),
              b("refuse-success"));
          } catch (t) {
            if (t === !1) return;
            h({ message: (t == null ? void 0 : t.message) || "操作失败" });
          }
        },
        j = () => {
          b("confirm", a.booking);
        },
        B = () => {
          b("create-schedule", a.booking);
        },
        f = () => {
          b("view-schedule", a.booking);
        },
        S = async () => {
          var o;
          if (!((o = a.booking) != null && o.id)) {
            h({ message: "预约记录id不存在" });
            return;
          }
          try {
            await K.confirm({
              title: "删除档期",
              message: "是否确认删除该预约单？",
              confirmButtonText: "确认删除",
            });
            const t = {
              id: a.booking.id,
              arrivalTime: a.booking.arrivalTime || "",
              createBy: a.booking.createBy || 0,
              createTime: a.booking.createTime || "",
              isDeleted: a.booking.isDeleted ?? 0,
              nameOrPhone: a.booking.nameOrPhone || "",
              remarks: a.booking.remarks || "",
              scheduleId: a.booking.scheduleId || 0,
              servicePackageId: a.booking.servicePackageId || 0,
              servicePackageName: a.booking.servicePackageName || "",
              showId: a.booking.showId || "",
              status: a.booking.status ?? 0,
              updateBy: a.booking.updateBy || 0,
              updateTime: a.booking.updateTime || "",
              userId: a.booking.userId || 0,
              visitorId: a.booking.visitorId || 0,
              visitorName: a.booking.visitorName || "",
              visitorPhone: a.booking.visitorPhone || "",
            };
            (await Ne(t),
              h({ message: "删除成功" }),
              b("close"),
              b("delete-success"));
          } catch (t) {
            if (t === !1) return;
            h({ message: (t == null ? void 0 : t.message) || "删除失败" });
          }
        };
      return (o, t) => {
        const _ = ne,
          C = Te,
          T = De;
        return (
          l(),
          g(
            Pe,
            {
              visible: P.visible,
              "class-name": "w-[490px]",
              onClose: t[0] || (t[0] = (i) => b("close")),
              zIndex: 2001,
            },
            {
              title: c(() => [
                r("div", et, [
                  t[1] || (t[1] = r("span", null, "预约详情", -1)),
                  w.value
                    ? (l(),
                      v(
                        "span",
                        {
                          key: 0,
                          class:
                            "h-[20px] px-[8px] flex items-center justify-center rounded-full text-[11px]",
                          style: le({
                            backgroundColor: w.value.bgColor,
                            color: w.value.textColor,
                          }),
                        },
                        x(w.value.label),
                        5,
                      ))
                    : y("", !0),
                ]),
              ]),
              default: c(() => [
                r("div", tt, [
                  r("div", st, [
                    r("div", null, [
                      r("div", at, x(P.booking.visitorName || "-"), 1),
                      r("div", ot, x(P.booking.visitorPhone || "-"), 1),
                    ]),
                    r("div", nt, [
                      d(
                        _,
                        { class: "delete-btn !text-white", onClick: S },
                        {
                          default: c(() => [
                            ...(t[2] ||
                              (t[2] = [
                                r(
                                  "img",
                                  { src: Ze, class: "btn-icon", alt: "" },
                                  null,
                                  -1,
                                ),
                              ])),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                  ]),
                  d(C, { class: "!border-[#323232] !mt-0 !mb-[20px]" }),
                  r("div", lt, [
                    (l(!0),
                    v(
                      oe,
                      null,
                      ae(
                        k.value,
                        (i, N) => (
                          l(),
                          v(
                            "div",
                            {
                              class:
                                "flex justify-between text-white opacity-85 text-[14px] mb-[16px]",
                              key: i.label,
                            },
                            [
                              r("div", it, x(i.label), 1),
                              N === 3
                                ? (l(),
                                  g(
                                    T,
                                    {
                                      key: 0,
                                      class: "h-[150px] !bg-[#17181A]",
                                    },
                                    {
                                      default: c(() => [
                                        r("div", rt, x(i.value), 1),
                                      ]),
                                      _: 2,
                                    },
                                    1024,
                                  ))
                                : (l(), v("div", ct, x(i.value), 1)),
                            ],
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                  z.value === 1
                    ? (l(),
                      v("div", ut, [
                        V.value
                          ? (l(),
                            g(
                              _,
                              {
                                key: 1,
                                class: "view-schedule-btn !text-white",
                                onClick: f,
                              },
                              {
                                default: c(() => [
                                  ...(t[4] || (t[4] = [I(" 查看档期 ", -1)])),
                                ]),
                                _: 1,
                              },
                            ))
                          : (l(),
                            g(
                              _,
                              {
                                key: 0,
                                class: "create-schedule-btn !text-white",
                                onClick: B,
                              },
                              {
                                default: c(() => [
                                  ...(t[3] || (t[3] = [I(" 创建档期 ", -1)])),
                                ]),
                                _: 1,
                              },
                            )),
                      ]))
                    : y("", !0),
                  z.value === 0
                    ? (l(),
                      v("div", dt, [
                        d(
                          _,
                          { class: "refuse-btn !text-white", onClick: L },
                          {
                            default: c(() => [
                              ...(t[5] || (t[5] = [I("拒绝", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        d(
                          _,
                          { class: "confirm-btn !text-white", onClick: j },
                          {
                            default: c(() => [
                              ...(t[6] || (t[6] = [I("确认订单", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                      ]))
                    : y("", !0),
                ]),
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
  pt = re(mt, [["__scopeId", "data-v-670ec44a"]]),
  gt = { class: "filter-bar" },
  vt = { class: "filter-row" },
  ft = { class: "table-content" },
  bt = { key: 0 },
  ht = { key: 1, class: "flex items-center justify-center gap-[4px]" },
  kt = { key: 0 },
  _t = { key: 1 },
  xt = { class: "flex items-center justify-center gap-[8px]" },
  yt = { class: "flex justify-end mt-[24px] !h-[34px] setPagination" },
  wt = te({
    name: "schedule-order",
    __name: "order",
    props: { scrollH: {} },
    setup(P) {
      var Z;
      const { hasPermission: R, PermissionCodes: a } = $e(),
        b = P,
        w = Ee(),
        z = m([
          { label: "待确认", value: 0 },
          { label: "已确认", value: 1 },
          { label: "已拒绝", value: 2 },
          { label: "已取消", value: 3 },
        ]),
        V = { 0: "待确认", 1: "已确认", 2: "已拒绝", 3: "已取消" },
        D = J({ status: 0 }),
        k = m(!1),
        L = m("default"),
        j = m(!1),
        B = m(0),
        f = m(!1),
        S = m(!1),
        o = m(!1),
        t = m({}),
        _ = m(),
        C = m(),
        T = m(0),
        i = J({
          pageIndex: 1,
          pageSize: 15,
          param: {
            nameOrPhone: "",
            status: D.status,
            userId: ((Z = w.userInfo) == null ? void 0 : Z.id) || "",
          },
          sort: "",
          sortField: "",
        }),
        N = m([]),
        A = (e) => V[e] || e,
        F = (e) => {
          ((i.pageSize = e), (k.value = !0), p());
        },
        ce = (e) => {
          ((i.pageIndex = e), (k.value = !0), p());
        },
        ue = (e) => {
          ((i.param.status = e), (i.pageIndex = 1), (k.value = !0), p());
        },
        de = ze(async () => {
          (p(), await new Promise((e) => setTimeout(e, 1500)));
        }, 1500),
        p = async () => {
          var e;
          try {
            k.value = !0;
            const { data: s } = await Le(i);
            ((N.value = (s.items || []).map((u) => ({
              id: u.id,
              customerName: u.visitorName || "",
              phone: u.visitorPhone || "",
              serviceTime: u.arrivalTime || "待定",
              serviceName: u.servicePackageName || "-",
              canCreateSchedule: u.status === 1,
              ...u,
            }))),
              (T.value = s.total || 0));
          } catch (s) {
            (console.error("获取访客记录列表失败", s),
              h({
                message:
                  ((e = s.data) == null ? void 0 : e.msg) ||
                  "获取预约订单列表失败",
              }));
          } finally {
            k.value = !1;
          }
        },
        me = (e) => {
          ((t.value = e), (f.value = !0));
        },
        pe = (e) => {
          ((f.value = !1), Q(e));
        },
        ge = () => {
          ((f.value = !1), p());
        },
        ve = () => {
          ((f.value = !1), p());
        },
        fe = (e) => {
          ((f.value = !1), H(e));
        },
        be = async (e) => {
          if (!(e != null && e.scheduleId)) {
            h({ message: "档期ID不存在" });
            return;
          }
          try {
            const { data: s } = await Fe({ id: e.scheduleId });
            (ee().setSchedule(s), (f.value = !1), (o.value = !0));
          } catch (s) {
            (console.error("获取档期详情失败:", s),
              h({ message: "获取档期详情失败" }));
          }
        },
        he = () => {
          ((o.value = !1),
            (S.value = !0),
            q(() => {
              var e;
              (e = C.value) == null || e.modifyForm();
            }));
        },
        Q = async (e) => {
          var s;
          try {
            (await ie({ id: e.id, status: 1 }),
              await K.confirm({
                title: "提示",
                message: "已确认，是否创建档期计划？",
                confirmButtonText: "创建档期",
              }),
              H(e));
          } catch (u) {
            if (u === !1) return;
            (console.error("确认预约失败", u),
              h({
                message:
                  ((s = u == null ? void 0 : u.data) == null
                    ? void 0
                    : s.msg) || "确认预约失败",
              }));
          } finally {
            p();
          }
        },
        H = async (e) => {
          var s;
          (ee().setSchedule({
            customerName: e.visitorName || "",
            phone: e.visitorPhone || "",
            servicePackageId: e.servicePackageId,
            servicePackageName: e.servicePackageName,
            startTime: e.arrivalTime || "",
            remark: e.remarks || "",
            wechatNumber: e.wechatNumber || "",
            onlineBookingId: e.id,
          }),
            (S.value = !0),
            await q(),
            await ((s = C.value) == null ? void 0 : s.modifyForm()));
        },
        ke = () => {
          S.value = !1;
        },
        G = async () => {
          let e = 0;
          (await q(),
            [X.UNOPEN, X.DATELINE].includes(w.vipInfo) && (e = 38),
            (B.value = window.innerHeight - 56 - 48 - 32 - 48 - 34 - e));
        },
        Y = (e) => {
          var u;
          const s = ((u = e.detail) == null ? void 0 : u[0]) || "";
          ((i.param.nameOrPhone = s), (i.pageIndex = 1), (k.value = !0), p());
        },
        _e = () => {
          (G(), p());
        };
      return (
        Be(() => {
          ((D.status = i.param.status = 0), p());
        }),
        se(() => {
          (_e(),
            W.$on("scheduleOrderSearch", Y),
            window.ipcRenderer &&
              window.ipcRenderer.on("window-state-changed", () => {
                G();
              }));
        }),
        Oe(() => {
          W.$off("scheduleOrderSearch", Y);
        }),
        (e, s) => {
          const u = qe,
            xe = Ue,
            $ = Qe,
            ye = je,
            M = ne,
            we = Ke,
            Se = Ge,
            Ce = He,
            Ie = Ve;
          return (
            l(),
            v(
              "div",
              {
                class: "p-[24px] overflow-y-auto custom-scrollbar",
                style: le({ height: b.scrollH }),
              },
              [
                r("div", gt, [
                  r("div", vt, [
                    d(
                      xe,
                      {
                        class: "search-select",
                        modelValue: D.status,
                        "onUpdate:modelValue":
                          s[0] || (s[0] = (n) => (D.status = n)),
                        onChange: ue,
                      },
                      {
                        default: c(() => [
                          (l(!0),
                          v(
                            oe,
                            null,
                            ae(
                              z.value,
                              (n) => (
                                l(),
                                g(
                                  u,
                                  {
                                    key: n.value,
                                    label: n.label,
                                    value: n.value,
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
                    d(
                      Xe,
                      {
                        text: "刷新",
                        "button-color": "#303030",
                        "button-class": "!w-[72px]",
                        "on-refresh": E(de),
                      },
                      null,
                      8,
                      ["on-refresh"],
                    ),
                  ]),
                ]),
                r("div", ft, [
                  Re(
                    (l(),
                    g(
                      we,
                      {
                        data: N.value,
                        border: !1,
                        size: "large",
                        "max-height": B.value,
                        "empty-text": "暂无数据",
                        "element-loading-background": "rgba(0, 0, 0, 0.5)",
                      },
                      {
                        default: c(() => [
                          d($, {
                            prop: "customerName",
                            label: "客户名称",
                            align: "center",
                            "min-width": "120",
                          }),
                          d(
                            $,
                            {
                              prop: "phone",
                              label: "手机号",
                              align: "center",
                              "min-width": "140",
                            },
                            {
                              default: c((n) => [
                                E(R)(E(a).CUSTOMER_MANAGE_NOT_C)
                                  ? (l(), v("span", bt, "--"))
                                  : (l(),
                                    v("div", ht, [
                                      r("span", null, x(n.row.phone), 1),
                                      n.row.phone
                                        ? (l(),
                                          g(
                                            ye,
                                            {
                                              key: 0,
                                              class:
                                                "cursor-pointer text-[#999]",
                                              onClick: (U) =>
                                                E(Ye)(n.row.phone),
                                            },
                                            {
                                              default: c(() => [d(E(Ae))]),
                                              _: 1,
                                            },
                                            8,
                                            ["onClick"],
                                          ))
                                        : y("", !0),
                                    ])),
                              ]),
                              _: 1,
                            },
                          ),
                          d(
                            $,
                            {
                              prop: "serviceTime",
                              label: "服务时间",
                              align: "center",
                              "min-width": "140",
                            },
                            {
                              default: c((n) => [
                                n.row.serviceTime === "待定"
                                  ? (l(), v("span", kt, "待定"))
                                  : (l(),
                                    v("span", _t, x(n.row.serviceTime), 1)),
                              ]),
                              _: 1,
                            },
                          ),
                          d($, {
                            prop: "serviceName",
                            label: "预约服务",
                            align: "center",
                            "min-width": "120",
                          }),
                          d(
                            $,
                            {
                              prop: "status",
                              label: "当前状态",
                              align: "center",
                              "min-width": "100",
                            },
                            {
                              default: c((n) => [
                                r("span", null, x(A(n.row.status)), 1),
                              ]),
                              _: 1,
                            },
                          ),
                          d(
                            $,
                            {
                              fixed: "right",
                              label: "操作",
                              align: "center",
                              "min-width": "200",
                            },
                            {
                              default: c((n) => [
                                r("div", xt, [
                                  d(
                                    M,
                                    {
                                      size: "small",
                                      class:
                                        "!bg-[#28282A] !border-[#28282A] !text-white",
                                      onClick: (U) => me(n.row),
                                    },
                                    {
                                      default: c(() => [
                                        ...(s[5] || (s[5] = [I(" 详情 ", -1)])),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["onClick"],
                                  ),
                                  n.row.status === 0
                                    ? (l(),
                                      g(
                                        M,
                                        {
                                          key: 0,
                                          size: "small",
                                          type: "primary",
                                          onClick: (U) => Q(n.row),
                                        },
                                        {
                                          default: c(() => [
                                            ...(s[6] ||
                                              (s[6] = [I(" 确认 ", -1)])),
                                          ]),
                                          _: 1,
                                        },
                                        8,
                                        ["onClick"],
                                      ))
                                    : y("", !0),
                                  n.row.status === 1 && !n.row.scheduleId
                                    ? (l(),
                                      g(
                                        M,
                                        {
                                          key: 1,
                                          size: "small",
                                          type: "primary",
                                          onClick: (U) => H(n.row),
                                        },
                                        {
                                          default: c(() => [
                                            ...(s[7] ||
                                              (s[7] = [I(" 创建档期 ", -1)])),
                                          ]),
                                          _: 1,
                                        },
                                        8,
                                        ["onClick"],
                                      ))
                                    : y("", !0),
                                ]),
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
                    [[Ie, k.value]],
                  ),
                  r("div", yt, [
                    d(
                      Ce,
                      { locale: E(Me) },
                      {
                        default: c(() => [
                          d(
                            Se,
                            {
                              ref_key: "paginationRef",
                              ref: _,
                              "current-page": i.pageIndex,
                              "onUpdate:currentPage":
                                s[1] || (s[1] = (n) => (i.pageIndex = n)),
                              "page-size": i.pageSize,
                              "onUpdate:pageSize":
                                s[2] || (s[2] = (n) => (i.pageSize = n)),
                              "page-sizes": [15, 25, 35, 50],
                              size: L.value,
                              disabled: j.value,
                              background: "",
                              layout: "total, sizes, prev, pager, next",
                              total: T.value,
                              onSizeChange: F,
                              onCurrentChange: ce,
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
                ]),
                f.value
                  ? (l(),
                    g(
                      pt,
                      {
                        key: 0,
                        visible: f.value,
                        booking: t.value,
                        onClose: s[3] || (s[3] = (n) => (f.value = !1)),
                        onConfirm: pe,
                        onDeleteSuccess: ge,
                        onRefuseSuccess: ve,
                        onCreateSchedule: fe,
                        onViewSchedule: be,
                      },
                      null,
                      8,
                      ["visible", "booking"],
                    ))
                  : y("", !0),
                S.value
                  ? (l(),
                    g(
                      Je,
                      {
                        key: 1,
                        visible: S.value,
                        ref_key: "editScheduleRef",
                        ref: C,
                        onClose: ke,
                        onRefresh: p,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : y("", !0),
                o.value
                  ? (l(),
                    g(
                      We,
                      {
                        key: 2,
                        visible: o.value,
                        onClose: s[4] || (s[4] = (n) => (o.value = !1)),
                        onRefresh: p,
                        onOpenEdit: he,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : y("", !0),
              ],
              4,
            )
          );
        }
      );
    },
  }),
  Qt = re(wt, [["__scopeId", "data-v-b2f6ab28"]]);
export { Qt as default };
