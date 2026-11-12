var bl = Object.defineProperty;
var Fl = (e, r, t) =>
  r in e
    ? bl(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (e[r] = t);
var tn = (e, r, t) => Fl(e, typeof r != "symbol" ? r + "" : r, t);
import {
  bq as pi,
  br as Hn,
  bs as vi,
  bt as Ya,
  bu as Er,
  bv as mi,
  bw as gi,
  bx as or,
  by as la,
  P as qe,
  d as Yt,
  bz as Wn,
  o as ne,
  k as ue,
  f as K,
  F as wt,
  x as Vt,
  t as Te,
  y as ee,
  j as be,
  z as vt,
  bA as Un,
  bB as wa,
  r as ge,
  bC as Cl,
  bD as T0,
  e as Q,
  b as le,
  m as Fe,
  l as Kt,
  bE as _i,
  bF as A0,
  bG as Dl,
  bH as kl,
  c as et,
  bI as Ol,
  bJ as Il,
  u as Fr,
  bK as pr,
  w as Zt,
  p as $a,
  aN as un,
  q as za,
  _ as cr,
  bL as Vn,
  bM as Ti,
  bN as Ai,
  al as Hr,
  bO as Gn,
  A as _n,
  bP as fa,
  bQ as Yn,
  ag as oa,
  h as Xa,
  n as vr,
  K as Ei,
  T as Me,
  bR as Rl,
  X as Ka,
  H as ur,
  af as ja,
  E as wi,
  a as Ba,
  ah as Ar,
  bS as Ma,
  bT as Si,
  bU as yi,
  bV as Nl,
  bW as Pl,
  bX as Ll,
  aa as bi,
  aT as Ua,
  V as $n,
  Q as Fi,
  bY as Sa,
  bZ as ya,
  b_ as Bl,
  aL as Ml,
  M as Ul,
  aD as Hl,
  b$ as Wl,
  c0 as Vl,
  c1 as E0,
  s as Gl,
  Y as Yl,
  c2 as $l,
  c3 as zl,
  ac as Xl,
  aV as Kl,
  a8 as jl,
  a9 as Ql,
  c4 as Jl,
  a5 as w0,
  c5 as S0,
  c6 as Zl,
  c7 as ql,
} from "./index-H5P69xwE.js";
import { E as ca, z as Qa } from "./zh-cn-ueG00ECS.js";
import {
  r as Wr,
  l as ef,
  D as tf,
  W as ba,
  E as Ci,
  a as Di,
  b as rf,
  S as nf,
} from "./scheduleDetail-CIy_t1f-.js";
import { E as y0 } from "./el-select-Dbs4rbt-.js";
/* empty css                 */ import { _ as ki } from "./index.vue_vue_type_script_setup_true_lang-CxAEA_qR.js";
import { E as Oi } from "./el-slider-Fsc0OHc9.js";
import { E as Ja } from "./el-switch-CzX65GcR.js";
import { _ as Ii } from "./edit-CcSTqXIJ.js";
import { c as af } from "./clipboard-BZbhJHaV.js";
import { R as sf } from "./refreshButton-CVCCYqAN.js";
import "./index-Coii66PB.js";
import "./el-radio-B8vcGEdN.js";
import "./index-BcpYX-RA.js";
import "./index-CN5TXro0.js";
import "./type-more-Dldxx4ZK.js";
import "./checkCapacity-Dfpk5eFm.js";
import "./upload-CJtf3NzT.js";
import "./type-del-D_3bGgqr.js";
import "./type-edit-CA_FYodf.js";
import "./vue-draggable-plus-BfExMZG1.js";
/* empty css                       */ import "./index-Dh0xwAF8.js";
/* empty css                    */ import "./pic-del-Cy9CBxfk.js";
import "./delete-from-cos-B40PtnLp.js";
import "./close-icon-BVPTKDeP.js";
import "./tip-9gc3PT0m.js";
import "./q-CCwFio4T.js";
const lf = (e) => mi(e) && e.length === 2 && e.every((r) => Hn(r)),
  ff = Ya({
    modelValue: { type: Date },
    range: { type: Er(Array), validator: lf },
    controllerType: {
      type: String,
      values: ["button", "select"],
      default: "button",
    },
    formatter: { type: Er(Function) },
  }),
  of = { [vi]: (e) => Hn(e), [pi]: (e) => Hn(e) },
  cf = (e, r) => {
    const t = e.subtract(1, "month").endOf("month").date();
    return Wr(r).map((n, a) => t - (r - a - 1));
  },
  uf = (e) => Wr(e.daysInMonth()).map((r, t) => t + 1),
  hf = (e) =>
    Wr(e.length / 7).map((r) => {
      const t = r * 7;
      return e.slice(t, t + 7);
    }),
  df = Ya({
    selectedDay: { type: Er(Object) },
    range: { type: Er(Array) },
    date: { type: Er(Object), required: !0 },
    hideHeader: { type: Boolean },
  }),
  xf = { pick: (e) => gi(e) },
  pf = (e, r) => {
    or.extend(ef);
    const t = or.localeData().firstDayOfWeek(),
      { t: n, lang: a } = la(),
      i = or().locale(a.value),
      s = qe(() => !!e.range && !!e.range.length),
      l = qe(() => {
        let h = [];
        if (s.value) {
          const [d, m] = e.range,
            u = Wr(m.date() - d.date() + 1).map((y) => ({
              text: d.date() + y,
              type: "current",
            }));
          let v = u.length % 7;
          v = v === 0 ? 0 : 7 - v;
          const T = Wr(v).map((y, b) => ({ text: b + 1, type: "next" }));
          h = u.concat(T);
        } else {
          const d = e.date.startOf("month").day(),
            m = cf(e.date, (d - t + 7) % 7).map((T) => ({
              text: T,
              type: "prev",
            })),
            u = uf(e.date).map((T) => ({ text: T, type: "current" }));
          h = [...m, ...u];
          const v = Wr(7 - (h.length % 7 || 7)).map((T, y) => ({
            text: y + 1,
            type: "next",
          }));
          h = h.concat(v);
        }
        return hf(h);
      }),
      o = qe(() => {
        const h = t;
        return h === 0
          ? ba.map((d) => n(`el.datepicker.weeks.${d}`))
          : ba
              .slice(h)
              .concat(ba.slice(0, h))
              .map((d) => n(`el.datepicker.weeks.${d}`));
      }),
      f = (h, d) => {
        switch (d) {
          case "prev":
            return e.date.startOf("month").subtract(1, "month").date(h);
          case "next":
            return e.date.startOf("month").add(1, "month").date(h);
          case "current":
            return e.date.date(h);
        }
      };
    return {
      now: i,
      isInRange: s,
      rows: l,
      weekDays: o,
      getFormattedDate: f,
      handlePickDay: ({ text: h, type: d }) => {
        r("pick", f(h, d));
      },
      getSlotData: ({ text: h, type: d }) => {
        const m = f(h, d);
        return {
          isSelected: m.isSame(e.selectedDay),
          type: `${d}-month`,
          day: m.format(tf),
          date: m.toDate(),
        };
      },
    };
  },
  vf = { key: 0 },
  mf = ["onClick"];
var gf = Yt({
    name: "DateTable",
    __name: "date-table",
    props: df,
    emits: xf,
    setup(e, { expose: r, emit: t }) {
      const n = e,
        {
          isInRange: a,
          now: i,
          rows: s,
          weekDays: l,
          getFormattedDate: o,
          handlePickDay: f,
          getSlotData: c,
        } = pf(n, t),
        x = Wn("calendar-table"),
        h = Wn("calendar-day"),
        d = ({ text: m, type: u }) => {
          const v = [u];
          if (u === "current") {
            const T = o(m, u);
            (T.isSame(n.selectedDay, "day") && v.push(h.is("selected")),
              T.isSame(i, "day") && v.push(h.is("today")));
          }
          return v;
        };
      return (
        r({ getFormattedDate: o }),
        (m, u) => (
          ne(),
          ue(
            "table",
            {
              class: vt([ee(x).b(), ee(x).is("range", ee(a))]),
              cellspacing: "0",
              cellpadding: "0",
            },
            [
              e.hideHeader
                ? be("v-if", !0)
                : (ne(),
                  ue("thead", vf, [
                    K("tr", null, [
                      (ne(!0),
                      ue(
                        wt,
                        null,
                        Vt(
                          ee(l),
                          (v) => (
                            ne(),
                            ue("th", { key: v, scope: "col" }, Te(v), 1)
                          ),
                        ),
                        128,
                      )),
                    ]),
                  ])),
              K("tbody", null, [
                (ne(!0),
                ue(
                  wt,
                  null,
                  Vt(
                    ee(s),
                    (v, T) => (
                      ne(),
                      ue(
                        "tr",
                        {
                          key: T,
                          class: vt({
                            [ee(x).e("row")]: !0,
                            [ee(x).em("row", "hide-border")]:
                              T === 0 && e.hideHeader,
                          }),
                        },
                        [
                          (ne(!0),
                          ue(
                            wt,
                            null,
                            Vt(
                              v,
                              (y, b) => (
                                ne(),
                                ue(
                                  "td",
                                  {
                                    key: b,
                                    class: vt(d(y)),
                                    onClick: (D) => ee(f)(y),
                                  },
                                  [
                                    K(
                                      "div",
                                      { class: vt(ee(h).b()) },
                                      [
                                        Un(
                                          m.$slots,
                                          "date-cell",
                                          { data: ee(c)(y) },
                                          () => [
                                            K("span", null, Te(y.text), 1),
                                          ],
                                        ),
                                      ],
                                      2,
                                    ),
                                  ],
                                  10,
                                  mf,
                                )
                              ),
                            ),
                            128,
                          )),
                        ],
                        2,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
            ],
            2,
          )
        )
      );
    },
  }),
  b0 = gf;
const _f = (e, r) => {
    const t = e.endOf("month"),
      n = r.startOf("month"),
      a = t.isSame(n, "week") ? n.add(1, "week") : n;
    return [
      [e, t],
      [a.startOf("week"), r],
    ];
  },
  Tf = (e, r) => {
    const t = e.endOf("month"),
      n = e.add(1, "month").startOf("month"),
      a = t.isSame(n, "week") ? n.add(1, "week") : n,
      i = a.endOf("month"),
      s = r.startOf("month"),
      l = i.isSame(s, "week") ? s.add(1, "week") : s;
    return [
      [e, t],
      [a.startOf("week"), i],
      [l.startOf("week"), r],
    ];
  },
  Af = (e, r, t) => {
    const { lang: n } = la(),
      a = ge(),
      i = or().locale(n.value),
      s = qe({
        get() {
          return e.modelValue ? o.value : a.value;
        },
        set(T) {
          if (!T) return;
          a.value = T;
          const y = T.toDate();
          (r(pi, y), r(vi, y));
        },
      }),
      l = qe(() => {
        if (
          !e.range ||
          !mi(e.range) ||
          e.range.length !== 2 ||
          e.range.some((b) => !Hn(b))
        )
          return [];
        const [T, y] = e.range.map((b) => or(b).locale(n.value));
        return T.isAfter(y)
          ? (wa(t, "end time should be greater than start time"), [])
          : T.isSame(y, "month") || T.add(1, "month").isSame(y, "month")
            ? d(T, y)
            : (wa(
                t,
                "start time and end time interval must not exceed two months",
              ),
              []);
      }),
      o = qe(() =>
        e.modelValue
          ? or(e.modelValue).locale(n.value)
          : s.value || (l.value.length ? l.value[0][0] : i),
      ),
      f = qe(() => o.value.subtract(1, "month").date(1)),
      c = qe(() => o.value.add(1, "month").date(1)),
      x = qe(() => o.value.subtract(1, "year").date(1)),
      h = qe(() => o.value.add(1, "year").date(1)),
      d = (T, y) => {
        const b = T.startOf("week"),
          D = y.endOf("week"),
          L = b.get("month"),
          U = D.get("month");
        return L === U
          ? [[b, D]]
          : (L + 1) % 12 === U
            ? _f(b, D)
            : L + 2 === U || (L + 1) % 11 === U
              ? Tf(b, D)
              : (wa(
                  t,
                  "start time and end time interval must not exceed two months",
                ),
                []);
      },
      m = (T) => {
        s.value = T;
      },
      u = (T) => {
        const y = {
          "prev-month": f.value,
          "next-month": c.value,
          "prev-year": x.value,
          "next-year": h.value,
          today: i,
        }[T];
        y.isSame(o.value, "day") || m(y);
      };
    return {
      calculateValidatedDateRange: d,
      date: o,
      realSelectedDay: s,
      pickDay: m,
      selectDate: u,
      validatedRange: l,
      handleDateChange: (T) => {
        T === "today" ? u("today") : m(T);
      },
    };
  },
  Ef = Ya({
    date: { type: Er(Object), required: !0 },
    formatter: { type: Er(Function) },
  }),
  wf = { "date-change": (e) => gi(e) || Cl(e) };
var Sf = Yt({
    name: "SelectController",
    __name: "select-controller",
    props: Ef,
    emits: wf,
    setup(e, { emit: r }) {
      const t = e,
        n = r,
        a = Wn("calendar-select"),
        { t: i, lang: s } = la(),
        l = Array.from({ length: 12 }, (m, u) => {
          const v = u + 1;
          return {
            value: v,
            label: T0(t.formatter) ? t.formatter(v, "month") : v,
          };
        }),
        o = qe(() => t.date.year()),
        f = qe(() => t.date.month() + 1),
        c = qe(() => {
          const m = [];
          for (let u = -10; u < 10; u++) {
            const v = o.value + u;
            if (v > 0) {
              const T = T0(t.formatter) ? t.formatter(v, "year") : v;
              m.push({ value: v, label: T });
            }
          }
          return m;
        }),
        x = (m) => {
          n("date-change", or(new Date(m, f.value - 1, 1)).locale(s.value));
        },
        h = (m) => {
          n("date-change", or(new Date(o.value, m - 1, 1)).locale(s.value));
        },
        d = () => {
          n("date-change", "today");
        };
      return (m, u) => (
        ne(),
        ue(
          wt,
          null,
          [
            Q(
              ee(y0),
              {
                "model-value": o.value,
                size: "small",
                class: vt(ee(a).e("year")),
                "validate-event": !1,
                options: c.value,
                onChange: x,
              },
              null,
              8,
              ["model-value", "class", "options"],
            ),
            Q(
              ee(y0),
              {
                "model-value": f.value,
                size: "small",
                class: vt(ee(a).e("month")),
                "validate-event": !1,
                options: ee(l),
                onChange: h,
              },
              null,
              8,
              ["model-value", "class", "options"],
            ),
            Q(
              ee(Kt),
              { size: "small", onClick: d },
              {
                default: le(() => [Fe(Te(ee(i)("el.datepicker.today")), 1)]),
                _: 1,
              },
            ),
          ],
          64,
        )
      );
    },
  }),
  yf = Sf;
const F0 = "ElCalendar";
var bf = Yt({
    name: F0,
    __name: "calendar",
    props: ff,
    emits: of,
    setup(e, { expose: r, emit: t }) {
      const n = Wn("calendar"),
        {
          calculateValidatedDateRange: a,
          date: i,
          pickDay: s,
          realSelectedDay: l,
          selectDate: o,
          validatedRange: f,
          handleDateChange: c,
        } = Af(e, t, F0),
        { t: x } = la(),
        h = qe(() => {
          const d = `el.datepicker.month${i.value.format("M")}`;
          return `${i.value.year()} ${x("el.datepicker.year")} ${x(d)}`;
        });
      return (
        r({
          selectedDay: l,
          pickDay: s,
          selectDate: o,
          calculateValidatedDateRange: a,
        }),
        (d, m) => (
          ne(),
          ue(
            "div",
            { class: vt(ee(n).b()) },
            [
              K(
                "div",
                { class: vt(ee(n).e("header")) },
                [
                  Un(d.$slots, "header", { date: h.value }, () => [
                    K("div", { class: vt(ee(n).e("title")) }, Te(h.value), 3),
                    ee(f).length === 0 && e.controllerType === "button"
                      ? (ne(),
                        ue(
                          "div",
                          { key: 0, class: vt(ee(n).e("button-group")) },
                          [
                            Q(ee(_i), null, {
                              default: le(() => [
                                Q(
                                  ee(Kt),
                                  {
                                    size: "small",
                                    onClick:
                                      m[0] ||
                                      (m[0] = (u) => ee(o)("prev-month")),
                                  },
                                  {
                                    default: le(() => [
                                      Fe(
                                        Te(ee(x)("el.datepicker.prevMonth")),
                                        1,
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                Q(
                                  ee(Kt),
                                  {
                                    size: "small",
                                    onClick:
                                      m[1] || (m[1] = (u) => ee(o)("today")),
                                  },
                                  {
                                    default: le(() => [
                                      Fe(Te(ee(x)("el.datepicker.today")), 1),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                Q(
                                  ee(Kt),
                                  {
                                    size: "small",
                                    onClick:
                                      m[2] ||
                                      (m[2] = (u) => ee(o)("next-month")),
                                  },
                                  {
                                    default: le(() => [
                                      Fe(
                                        Te(ee(x)("el.datepicker.nextMonth")),
                                        1,
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ),
                              ]),
                              _: 1,
                            }),
                          ],
                          2,
                        ))
                      : ee(f).length === 0 && e.controllerType === "select"
                        ? (ne(),
                          ue(
                            "div",
                            { key: 1, class: vt(ee(n).e("select-controller")) },
                            [
                              Q(
                                yf,
                                {
                                  date: ee(i),
                                  formatter: e.formatter,
                                  onDateChange: ee(c),
                                },
                                null,
                                8,
                                ["date", "formatter", "onDateChange"],
                              ),
                            ],
                            2,
                          ))
                        : be("v-if", !0),
                  ]),
                ],
                2,
              ),
              ee(f).length === 0
                ? (ne(),
                  ue(
                    "div",
                    { key: 0, class: vt(ee(n).e("body")) },
                    [
                      Q(
                        b0,
                        { date: ee(i), "selected-day": ee(l), onPick: ee(s) },
                        A0({ _: 2 }, [
                          d.$slots["date-cell"]
                            ? {
                                name: "date-cell",
                                fn: le((u) => [
                                  Un(d.$slots, "date-cell", Dl(kl(u))),
                                ]),
                                key: "0",
                              }
                            : void 0,
                        ]),
                        1032,
                        ["date", "selected-day", "onPick"],
                      ),
                    ],
                    2,
                  ))
                : (ne(),
                  ue(
                    "div",
                    { key: 1, class: vt(ee(n).e("body")) },
                    [
                      (ne(!0),
                      ue(
                        wt,
                        null,
                        Vt(
                          ee(f),
                          (u, v) => (
                            ne(),
                            et(
                              b0,
                              {
                                key: v,
                                date: u[0],
                                "selected-day": ee(l),
                                range: u,
                                "hide-header": v !== 0,
                                onPick: ee(s),
                              },
                              A0({ _: 2 }, [
                                d.$slots["date-cell"]
                                  ? {
                                      name: "date-cell",
                                      fn: le((T) => [
                                        Un(
                                          d.$slots,
                                          "date-cell",
                                          Ol({ ref_for: !0 }, T),
                                        ),
                                      ]),
                                      key: "0",
                                    }
                                  : void 0,
                              ]),
                              1032,
                              [
                                "date",
                                "selected-day",
                                "range",
                                "hide-header",
                                "onPick",
                              ],
                            )
                          ),
                        ),
                        128,
                      )),
                    ],
                    2,
                  )),
            ],
            2,
          )
        )
      );
    },
  }),
  Ff = bf;
const Cf = Il(Ff);
/*! Element Plus v2.14.3 */ var Df = {
  name: "zh-cn",
  el: {
    breadcrumb: { label: "面包屑" },
    colorpicker: {
      confirm: "确定",
      clear: "清空",
      defaultLabel: "颜色选择器",
      description: "当前颜色 {color}，按 Enter 键选择新颜色",
      alphaLabel: "选择透明度的值",
      alphaDescription: "透明度 {alpha}, 当前颜色 {color}",
      hueLabel: "选择色相值",
      hueDescription: "色相 {hue}, 当前颜色 {color}",
      svLabel: "选择饱和度与明度的值",
      svDescription: "饱和度 {saturation}, 明度 {brightness}, 当前颜色 {color}",
      predefineDescription: "选择 {value} 作为颜色",
    },
    datepicker: {
      now: "此刻",
      today: "今天",
      cancel: "取消",
      clear: "清空",
      confirm: "确定",
      dateTablePrompt: "使用方向键与 Enter 键可选择日期",
      monthTablePrompt: "使用方向键与 Enter 键可选择月份",
      yearTablePrompt: "使用方向键与 Enter 键可选择年份",
      selectedDate: "已选日期",
      selectDate: "选择日期",
      selectTime: "选择时间",
      startDate: "开始日期",
      startTime: "开始时间",
      endDate: "结束日期",
      endTime: "结束时间",
      prevYear: "前一年",
      nextYear: "后一年",
      prevMonth: "上个月",
      nextMonth: "下个月",
      year: "年",
      month1: "1 月",
      month2: "2 月",
      month3: "3 月",
      month4: "4 月",
      month5: "5 月",
      month6: "6 月",
      month7: "7 月",
      month8: "8 月",
      month9: "9 月",
      month10: "10 月",
      month11: "11 月",
      month12: "12 月",
      weeks: {
        sun: "日",
        mon: "一",
        tue: "二",
        wed: "三",
        thu: "四",
        fri: "五",
        sat: "六",
      },
      weeksFull: {
        sun: "星期日",
        mon: "星期一",
        tue: "星期二",
        wed: "星期三",
        thu: "星期四",
        fri: "星期五",
        sat: "星期六",
      },
      months: {
        jan: "一月",
        feb: "二月",
        mar: "三月",
        apr: "四月",
        may: "五月",
        jun: "六月",
        jul: "七月",
        aug: "八月",
        sep: "九月",
        oct: "十月",
        nov: "十一月",
        dec: "十二月",
      },
    },
    inputNumber: { decrease: "减少数值", increase: "增加数值" },
    select: {
      loading: "加载中",
      noMatch: "无匹配数据",
      noData: "无数据",
      placeholder: "请选择",
    },
    mention: { loading: "加载中" },
    dropdown: { toggleDropdown: "切换下拉选项" },
    cascader: {
      noMatch: "无匹配数据",
      loading: "加载中",
      placeholder: "请选择",
      noData: "暂无数据",
    },
    pagination: {
      goto: "前往",
      pagesize: "条/页",
      total: "共 {total} 条",
      pageClassifier: "页",
      page: "页",
      prev: "上一页",
      next: "下一页",
      currentPage: "第 {pager} 页",
      prevPages: "向前 {pager} 页",
      nextPages: "向后 {pager} 页",
      deprecationWarning:
        "你使用了一些已被废弃的用法，请参考 el-pagination 的官方文档",
    },
    dialog: { close: "关闭此对话框" },
    drawer: { close: "关闭此对话框" },
    messagebox: {
      title: "提示",
      confirm: "确定",
      cancel: "取消",
      error: "输入的数据不合法!",
      close: "关闭此对话框",
    },
    upload: {
      deleteTip: "按 Delete 键可删除",
      delete: "删除",
      preview: "查看图片",
      continue: "继续上传",
    },
    slider: {
      defaultLabel: "滑块介于 {min} 至 {max}",
      defaultRangeStartLabel: "选择起始值",
      defaultRangeEndLabel: "选择结束值",
    },
    table: {
      emptyText: "暂无数据",
      confirmFilter: "筛选",
      resetFilter: "重置",
      clearFilter: "全部",
      sumText: "合计",
      selectAllLabel: "选择所有行",
      selectRowLabel: "选择当前行",
      expandRowLabel: "展开当前行",
      collapseRowLabel: "收起当前行",
      sortLabel: "按 {column} 排序",
      filterLabel: "按 {column} 过滤",
    },
    tag: { close: "关闭此标签" },
    tour: {
      next: "下一步",
      previous: "上一步",
      finish: "结束导览",
      close: "关闭此对话框",
    },
    tree: { emptyText: "暂无数据" },
    transfer: {
      noMatch: "无匹配数据",
      noData: "无数据",
      titles: ["列表 1", "列表 2"],
      filterPlaceholder: "请输入搜索内容",
      noCheckedFormat: "共 {total} 项",
      hasCheckedFormat: "已选 {checked}/{total} 项",
    },
    image: { error: "加载失败" },
    pageHeader: { title: "返回" },
    popconfirm: { confirmButtonText: "确定", cancelButtonText: "取消" },
    carousel: {
      leftArrow: "上一张幻灯片",
      rightArrow: "下一张幻灯片",
      indicator: "幻灯片切换至索引 {index}",
    },
    inputOTP: {
      groupLabel: "一次性密码输入框",
      defaultLabel: "请输入第 {index} 位 OTP 字符",
    },
  },
};
const Fa = {
    lunarInfo: [
      19416, 19168, 42352, 21717, 53856, 55632, 91476, 22176, 39632, 21970,
      19168, 42422, 42192, 53840, 119381, 46400, 54944, 44450, 38320, 84343,
      18800, 42160, 46261, 27216, 27968, 109396, 11104, 38256, 21234, 18800,
      25958, 54432, 59984, 92821, 23248, 11104, 100067, 37600, 116951, 51536,
      54432, 120998, 46416, 22176, 107956, 9680, 37584, 53938, 43344, 46423,
      27808, 46416, 86869, 19872, 42416, 83315, 21168, 43432, 59728, 27296,
      44710, 43856, 19296, 43748, 42352, 21088, 62051, 55632, 23383, 22176,
      38608, 19925, 19152, 42192, 54484, 53840, 54616, 46400, 46752, 103846,
      38320, 18864, 43380, 42160, 45690, 27216, 27968, 44870, 43872, 38256,
      19189, 18800, 25776, 29859, 59984, 27480, 23232, 43872, 38613, 37600,
      51552, 55636, 54432, 55888, 30034, 22176, 43959, 9680, 37584, 51893,
      43344, 46240, 47780, 44368, 21977, 19360, 42416, 86390, 21168, 43312,
      31060, 27296, 44368, 23378, 19296, 42726, 42208, 53856, 60005, 54576,
      23200, 30371, 38608, 19195, 19152, 42192, 118966, 53840, 54560, 56645,
      46496, 22224, 21938, 18864, 42359, 42160, 43600, 111189, 27936, 44448,
      84835, 37744, 18936, 18800, 25776, 92326, 59984, 27424, 108228, 43744,
      37600, 53987, 51552, 54615, 54432, 55888, 23893, 22176, 42704, 21972,
      21200, 43448, 43344, 46240, 46758, 44368, 21920, 43940, 42416, 21168,
      45683, 26928, 29495, 27296, 44368, 84821, 19296, 42352, 21732, 53600,
      59752, 54560, 55968, 92838, 22224, 19168, 43476, 41680, 53584, 62034,
      54560,
    ],
    solarMonth: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    Gan: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    Zhi: [
      "子",
      "丑",
      "寅",
      "卯",
      "辰",
      "巳",
      "午",
      "未",
      "申",
      "酉",
      "戌",
      "亥",
    ],
    Animals: [
      "鼠",
      "牛",
      "虎",
      "兔",
      "龙",
      "蛇",
      "马",
      "羊",
      "猴",
      "鸡",
      "狗",
      "猪",
    ],
    festival: {
      "1-1": { title: "元旦节" },
      "2-14": { title: "情人节" },
      "5-1": { title: "劳动节" },
      "5-4": { title: "青年节" },
      "6-1": { title: "儿童节" },
      "9-10": { title: "教师节" },
      "10-1": { title: "国庆节" },
      "12-25": { title: "圣诞节" },
      "3-8": { title: "妇女节" },
      "3-12": { title: "植树节" },
      "4-1": { title: "愚人节" },
      "5-12": { title: "护士节" },
      "7-1": { title: "建党节" },
      "8-1": { title: "建军节" },
      "12-24": { title: "平安夜" },
    },
    lFestival: {
      "12-30": { title: "除夕" },
      "1-1": { title: "春节" },
      "1-15": { title: "元宵节" },
      "2-2": { title: "龙抬头" },
      "5-5": { title: "端午节" },
      "7-7": { title: "七夕节" },
      "7-15": { title: "中元节" },
      "8-15": { title: "中秋节" },
      "9-9": { title: "重阳节" },
      "10-1": { title: "寒衣节" },
      "10-15": { title: "下元节" },
      "12-8": { title: "腊八节" },
      "12-23": { title: "北方小年" },
      "12-24": { title: "南方小年" },
    },
    getFestival() {
      return this.festival;
    },
    getLunarFestival() {
      return this.lFestival;
    },
    setFestival(e = {}) {
      this.festival = e;
    },
    setLunarFestival(e = {}) {
      this.lFestival = e;
    },
    solarTerm: [
      "小寒",
      "大寒",
      "立春",
      "雨水",
      "惊蛰",
      "春分",
      "清明",
      "谷雨",
      "立夏",
      "小满",
      "芒种",
      "夏至",
      "小暑",
      "大暑",
      "立秋",
      "处暑",
      "白露",
      "秋分",
      "寒露",
      "霜降",
      "立冬",
      "小雪",
      "大雪",
      "冬至",
    ],
    sTermInfo: [
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "9778397bd19801ec9210c965cc920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd09801d98082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd197c36c9210c9274c91aa",
      "97b6b97bd19801ec95f8c965cc920e",
      "97bd09801d98082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec95f8c965cc920e",
      "97bcf97c3598082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd07f595b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "9778397bd19801ec9210c9274c920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd07f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd07f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bd07f1487f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c9274c920e",
      "97bcf7f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c91aa",
      "97b6b97bd197c36c9210c9274c920e",
      "97bcf7f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c920e",
      "97b6b7f0e47f531b0723b0b6fb0722",
      "7f0e37f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36b0b70c9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0787b0721",
      "7f0e27f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c91aa",
      "97b6b7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "977837f0e37f149b0723b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f5307f595b0b0bc920fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "977837f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0723b06bd",
      "7f07e7f0e37f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0723b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0723b06bd",
      "7f07e7f0e37f14998083b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14898082b0723b02d5",
      "7f07e7f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e36665b66aa89801e9808297c35",
      "665f67f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e36665b66a449801e9808297c35",
      "665f67f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e36665b66a449801e9808297c35",
      "665f67f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e26665b66a449801e9808297c35",
      "665f67f0e37f1489801eb072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
    ],
    nStr1: ["日", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"],
    nStr2: ["初", "十", "廿", "卅"],
    nStr3: [
      "正",
      "二",
      "三",
      "四",
      "五",
      "六",
      "七",
      "八",
      "九",
      "十",
      "冬",
      "腊",
    ],
    lYearDays: function (e) {
      let r,
        t = 348;
      for (r = 32768; r > 8; r >>= 1) t += this.lunarInfo[e - 1900] & r ? 1 : 0;
      return t + this.leapDays(e);
    },
    leapMonth: function (e) {
      return this.lunarInfo[e - 1900] & 15;
    },
    leapDays: function (e) {
      return this.leapMonth(e)
        ? this.lunarInfo[e - 1900] & 65536
          ? 30
          : 29
        : 0;
    },
    monthDays: function (e, r) {
      return r > 12 || r < 1
        ? -1
        : this.lunarInfo[e - 1900] & (65536 >> r)
          ? 30
          : 29;
    },
    solarDays: function (e, r) {
      if (r > 12 || r < 1) return -1;
      const t = r - 1;
      return t === 1
        ? (e % 4 === 0 && e % 100 !== 0) || e % 400 === 0
          ? 29
          : 28
        : this.solarMonth[t];
    },
    toGanZhiYear: function (e) {
      let r = (e - 3) % 10,
        t = (e - 3) % 12;
      return (
        r === 0 && (r = 10),
        t === 0 && (t = 12),
        this.Gan[r - 1] + this.Zhi[t - 1]
      );
    },
    toAstro: function (e, r) {
      const t = "魔羯水瓶双鱼白羊金牛双子巨蟹狮子处女天秤天蝎射手魔羯",
        n = [20, 19, 21, 21, 21, 22, 23, 23, 23, 23, 22, 22];
      return t.substr(e * 2 - (r < n[e - 1] ? 2 : 0), 2) + "座";
    },
    toGanZhi: function (e) {
      return this.Gan[e % 10] + this.Zhi[e % 12];
    },
    getTerm: function (e, r) {
      if (e < 1900 || e > 2100 || r < 1 || r > 24) return -1;
      const t = this.sTermInfo[e - 1900],
        n = [
          parseInt("0x" + t.substr(0, 5)).toString(),
          parseInt("0x" + t.substr(5, 5)).toString(),
          parseInt("0x" + t.substr(10, 5)).toString(),
          parseInt("0x" + t.substr(15, 5)).toString(),
          parseInt("0x" + t.substr(20, 5)).toString(),
          parseInt("0x" + t.substr(25, 5)).toString(),
        ],
        a = [
          n[0].substr(0, 1),
          n[0].substr(1, 2),
          n[0].substr(3, 1),
          n[0].substr(4, 2),
          n[1].substr(0, 1),
          n[1].substr(1, 2),
          n[1].substr(3, 1),
          n[1].substr(4, 2),
          n[2].substr(0, 1),
          n[2].substr(1, 2),
          n[2].substr(3, 1),
          n[2].substr(4, 2),
          n[3].substr(0, 1),
          n[3].substr(1, 2),
          n[3].substr(3, 1),
          n[3].substr(4, 2),
          n[4].substr(0, 1),
          n[4].substr(1, 2),
          n[4].substr(3, 1),
          n[4].substr(4, 2),
          n[5].substr(0, 1),
          n[5].substr(1, 2),
          n[5].substr(3, 1),
          n[5].substr(4, 2),
        ];
      return parseInt(a[r - 1]);
    },
    toChinaMonth: function (e) {
      if (e > 12 || e < 1) return -1;
      let r = this.nStr3[e - 1];
      return ((r += "月"), r);
    },
    toChinaDay: function (e) {
      let r;
      switch (e) {
        case 10:
          r = "初十";
          break;
        case 20:
          r = "二十";
          break;
        case 30:
          r = "三十";
          break;
        default:
          ((r = this.nStr2[Math.floor(e / 10)]), (r += this.nStr1[e % 10]));
      }
      return r;
    },
    getAnimal: function (e) {
      return this.Animals[(e - 4) % 12];
    },
    solar2lunar: function (e, r, t) {
      let n = parseInt(e),
        a = parseInt(r),
        i = parseInt(t);
      if (n < 1900 || n > 2100 || (n === 1900 && a === 1 && i < 31)) return -1;
      let s;
      n ? (s = new Date(n, parseInt(a.toString()) - 1, i)) : (s = new Date());
      let l,
        o = 0,
        f = 0;
      ((n = s.getFullYear()), (a = s.getMonth() + 1), (i = s.getDate()));
      let c =
        (Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()) -
          Date.UTC(1900, 0, 31)) /
        864e5;
      for (l = 1900; l < 2101 && c > 0; l++)
        ((f = this.lYearDays(l)), (c -= f));
      c < 0 && ((c += f), l--);
      let x = new Date(),
        h = !1;
      x.getFullYear() === n &&
        x.getMonth() + 1 === a &&
        x.getDate() === i &&
        (h = !0);
      let d = s.getDay(),
        m = this.nStr1[d];
      d === 0 && (d = 7);
      const u = l;
      o = this.leapMonth(l);
      let v = !1;
      for (l = 1; l < 13 && c > 0; l++)
        (o > 0 && l === o + 1 && v === !1
          ? (--l, (v = !0), (f = this.leapDays(u)))
          : (f = this.monthDays(u, l)),
          v === !0 && l === o + 1 && (v = !1),
          (c -= f));
      (c === 0 && o > 0 && l === o + 1 && (v ? (v = !1) : ((v = !0), --l)),
        c < 0 && ((c += f), --l));
      const T = l,
        y = c + 1,
        b = a - 1,
        D = this.toGanZhiYear(u),
        L = this.getTerm(n, a * 2 - 1),
        U = this.getTerm(n, a * 2);
      let w = this.toGanZhi((n - 1900) * 12 + a + 11);
      i >= L && (w = this.toGanZhi((n - 1900) * 12 + a + 12));
      let F = !1,
        k = null;
      (L === i && ((F = !0), (k = this.solarTerm[a * 2 - 2])),
        U === i && ((F = !0), (k = this.solarTerm[a * 2 - 1])));
      const W = Date.UTC(n, b, 1, 0, 0, 0, 0) / 864e5 + 25567 + 10,
        G = this.toGanZhi(W + i - 1),
        Y = this.toAstro(a, i),
        ae = n + "-" + a + "-" + i,
        Ae = u + "-" + T + "-" + y,
        pe = this.festival,
        ye = this.lFestival,
        Ee = a + "-" + i,
        Ve = T + "-" + y;
      return {
        date: ae,
        lunarDate: Ae,
        festival: pe[Ee] ? pe[Ee].title : null,
        lunarFestival: ye[Ve] ? ye[Ve].title : null,
        lYear: u,
        lMonth: T,
        lDay: y,
        Animal: this.getAnimal(u),
        IMonthCn: v ? "闰" : "",
        IDayCn: this.toChinaDay(y),
        cYear: n,
        cMonth: a,
        cDay: i,
        gzYear: D,
        gzMonth: w,
        gzDay: G,
        isToday: h,
        isLeap: v,
        nWeek: d,
        ncWeek: "星期" + m,
        isTerm: F,
        Term: k,
        astro: Y,
      };
    },
    lunar2solar: function (e, r, t, n) {
      ((e = parseInt(e)), (r = parseInt(r)), (t = parseInt(t)), (n = !!n));
      const a = this.leapMonth(e);
      if (
        (n && a !== r) ||
        (e === 2100 && r === 12 && t > 1) ||
        (e === 1900 && r === 1 && t < 31)
      )
        return -1;
      const i = this.monthDays(e, r);
      let s = i;
      if ((n && (s = this.leapDays(e)), e < 1900 || e > 2100 || t > s))
        return -1;
      let l = 0,
        o;
      for (o = 1900; o < e; o++) l += this.lYearDays(o);
      let f = 0,
        c = !1;
      for (o = 1; o < r; o++)
        ((f = this.leapMonth(e)),
          c || (f <= o && f > 0 && ((l += this.leapDays(e)), (c = !0))),
          (l += this.monthDays(e, o)));
      n && (l += i);
      const x = Date.UTC(1900, 1, 30, 0, 0, 0),
        h = new Date((l + t - 31) * 864e5 + x),
        d = h.getUTCFullYear(),
        m = h.getUTCMonth() + 1,
        u = h.getUTCDate();
      return this.solar2lunar(d, m, u);
    },
  },
  Za =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHTSURBVEiJ3ZY/S2NREMXPXVK8ImWEgI1FioW1sNPCIpB8Bfv9GospBD/A2ikoZLtthOyCoqDlFi4pUmixxZZbCElnoWDxs3jz5Ob5/txL0rgDjwn3njln3s2buSP97+ZCgUAiaVPSuqQVW55KupP02zn3tJSMgA5wDDxQbg+G6Swi1AD2gWcjHQMDoA+s29O3tbFhnoE9oBEr1gSuPKFuQEwXmFjMBdCMERxZ4LeYbIHEYgBGoUG7mVjJ/gYwrErEE92tE2sDj3aMhYTAZyNbq+BJ7HgfgXaV4KGRdSswtYKG6xruaxVoCoxriIIEDTsGpv7aB29zW1JL0s86ogg7l9QCtt4ISsqK9maJgr/MfywSXDV/v0TBWY5b/pcY3FfNvgNF/fOLcy5/Sq/c/hv+M1/+Gad2JulUUlmzTrzfrRz33Bv+Nb8p6bpMzTk3k7RTk1Rm2+b/FO6GlEWMFZVFHnBUV/gRYlnhH1SBstY2ib5i5nkS4La2tRl4YJkNFxAcGscgNOBHJko6WoTGJZ7YaUyGTeDSAich/ynzF/AlMRewETRIxwV/xNgDesAne3q2ttiIkRPuACfUD1EnBAxRsWPiltIxMesgM6Vj4s3SxsR3by9m2Eo97Fdj5wAAAABJRU5ErkJggg==",
  C0 =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAcCAYAAACQ0cTtAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJ3SURBVEiJzZa/a5NhEMfvkQwR3tEhQ4cMGTI4OGQQFKxbh2xOQkcHIYWuDhkCaWlBQYdAhQ4ODv4BDgoVOljI4JChhRZchA4RWugQQSGBj8NzT3N5fH9FF2953vee+37vnrt773lFSgrQB06BKV6m+t4vy+FKOkpEZJJjctM596uI50bJoJrm+bGIPNQ1yO2SPMUCdDV1V5H+SvW9ZQlrQAdoGt0qMGIuBxHmwOyNgFWz1wQ2gVrsqAIMI+A7FmUIrEW4tQiH4kYRrmJBfbJlCNwtyEorxamVXjBsMG/nAXAfeAVcAC8Wosp3WAG2FBd4Bso7BRoC7KlijG/xLLIqvqbvgUNdO0A1B5MoL8CeABOTrlRnmqbzjBSdA60cZyG9EwF2DfAYqEeAFRPdCFjHd+k680YYAysRrq58QXbDxlNTt+MItK/6T3H9tE4fdX8/2guBTIEn8ZHf6OZhpA9pTp0S+O/Jp2lR/0H1b4MubVx9M4BbIpKIiDjnTtKcOefORGQmIgmLH/B3Xa/7IHc2OucujeOs5klEJKT3MsVkluYsKOuR8ZGuGxkxBf2Rc25m9OGUi7dBQYO0TaE3Q5Noc3QMrh3h/mwQYCev9dWma2wmwFfTOJAy9fGtf2psdmy3fcmqizmhHbDoezsHkyiv71bgtb6MyRk9hqCmUddK2FaZD4RBPIhfAvd0HeNvg2UGcQ8/vgLPc+X9CTSC4RbZMiRj9hlHdyhzxZio/vby/BzZ5V+ephYb18eVf/4taChfYW3jQJ4p4UWkDz883aUIC5y1zAkeAQ90DZJb0yD/30+qc+6HiGyLSJjwIn7mnYnIdhlHIiK/AcodwaonaRUIAAAAAElFTkSuQmCC",
  kf =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB/SURBVEiJ7ZTLDYAgEER3jQVQAi1ZoaVgJ7RAB88L6mqiYqLxAO/EJ7szEAaRagAcEIHwlYBnw5fWdZ+4aQJ1CfR2cvP87J4HrvomVU27FSDwHnHpa6+oODwFrO7VnMBlEXdS5EVkzOPBNjmiqtNjS+2raAL/CTwipz3mzFTCDGrpkGuOg3XSAAAAAElFTkSuQmCC",
  Of =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADqSURBVDiNrZVhEcMgDIUDNwGVgAQk4GA4GBIqoZMwBbUyB8wBc7A5ePuTbjkOWlaaO4426fuS9GhKVDEAHsAMIAJ48UrsczVdCRRYuGVpEwxgygQBgAUw8DIAxizh1AIbGzoZq1AATgSb30+mCzKQWitbqTTlWdK/sEJBXhPRhf23vUAiuvJ+lnTTUaFlRjwR0cD+t3gALSCllOLLJ+9G762qZlrSZeYWE5xvl5qIHnxjOwrzvN+XIXDUsXG5o/9g02/C9H56Lg8eNxwq0MQiI8aXLczLMixro3XAhlVYATyzcPkFRPb5mu4DPp7rnsDeSMcAAAAASUVORK5CYII=",
  If =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAD1SURBVDiNrZTbkYMwDEWvqYASKIFOQgfrEighW1EmFVAC6YB0QAlnf+SNQuzhFf0wSNbhorGuVAggAjdg5BWT5TqgLvXmQBPrMQHdGuy6aIhA6+oN0AODO3fdAus3/EkPzFmozQQ70BYpn9DWiYgpWbuZrSorKAWYluqGvTAHTYJiJenH8vejQEm/9rx4enNCYZrlGAAkKYQQTihU4lRnILmoJD3sC5uvyzLcuJ6VpKe9HAZKSiv4SLv7ukfHFKZV7FLiKxf734GcSg6s3vymzhWTOcw7zGGX4wzW1Lh6m/HLPMw1dTsMNm6dTW3g2wI+Wq4I+gPcCvPpesyvvgAAAABJRU5ErkJggg==",
  Rf =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAfCAYAAADwbH0HAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALXSURBVEiJtZY/SNVRFMe/Nxze4CD0hjcIvuENDm9wS0hIyOENDUIORkMPamhocGtoERoaFApyCBoKCiwcGhQcEjQSDAwacokEiQaFiAoDhxd8Gn7n5vXn78/V9MDj8n7ne873/Ln3nusUKcCApFFJ5yUNSKqaakfShqQVSS+dc5uxPssIB4Fl4uWVBXlswi7gfuBwD3gGjAP9QNV+TaANzBkGoAPcBbqOStodZNkBZoBahF0NeBQEOxdNbpl60h/AyJGiTnxcAnbNx2ys0T0z2AWaRyUN/AwF5BNl4KaVFmC0ADcGLAL1En/tYH/0FgHnDPiixKFvxe3CTBLsa8M+zAPUgmwLSxwQT0YQDwb7peK/nwkwLUldkt475zbKHMaKc+6dpE1JPZKGs4jP2bpyUqSBLNk6mEXcsPXTKRB7n31ZxP6g/z4F4p+21rOIvVQyvuVJXzlE0n5SPoADxF/SygL5bmsbmAeqhej9AHcOaex+Hoog9dfqdHAnbwOtArw/y7fSiipwISLytF3LSAH2cjDV4H5ohIrR4E7tkIzC6HFmjp8DD3L0k+Z7Pa34GpTLy1ugO5a8IKh6kNR4WvmvDBwcZ9HkJA+DO8B1bBjYnln3vrKMvPKm/R9KkRceLyP1eC/LZgvJHd3IMpwwwGdPkiJfLMqc/efRx6BtocyTNT6BStDfqeB7SL5GzjwFbhjmG0lPh4HHGVVYBC4TblySwQ5Jv1s55Hvm8GJYAZIz/cEw615H0uN2UHIv21hbvYOnptgleJ6S9HAtZdwxklmSUj8JdIfeWOZj2qoC0EmXfDWIaiBlPGIZZ/XxQFAF+6HhQS6lqElaltSvZEpdcc4tZDioS2oqGaU9ks5K+iPpl6RV59xS2iaw28qLqpYq7RQncJl44syMA0C3pBlJ1+zTjv1fUNz0ypNeSasxEY4BWyU9PZZkZpwir0gak3RVyZup5z8y9vLmLycJp+WHgvfeAAAAAElFTkSuQmCC",
  Nf =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFWSURBVFiF7ZUxagJBGIXfBCEnCFjkAAa2yAG2sPQAFiksDOQAHkGwSOsBPIK95RbxDgo5QMoUVsHAlyL/kt2fldVx0RT7YGDYmf+9b2d2Z6RWkQLugXdr3WsAjPnTKNbnpiGezrUBotUCtAAtwP8EAHrAB7ABerHm5rMxr0qfQyvwKKkrqScpi4EAEkmZeXTN8+jiDrAsnPU7IHVzinfB2I2lVpNrCZx2XBvEwkH06wCAvgtfnBzuQOYFsz0wPAQADG1Ornl0sIOYOognDwCMXPi0kfACxISy3g70ASaNhhcgXtxbeu1xH+Qp5isgA2Y18/w+F8OHNbUzy1hVDebKjoAdUP7Sd8DgiLosLzgLwOanwKe1tL6iGiD6/wwhrIE763/H+sQfEGcG57r6bVi1AgnwKumr4axbSYl/GPIOsNHvzXUJbUMID1J5C54lbS8RblmtJEk/BssNWUm90UIAAAAASUVORK5CYII=",
  Pf =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAFMSURBVFiF7ZbhbYNADIW/qzoAI2QEOkGuEzSdoNmg2SBlgoyQZoNkgsAGHYER2MD9USORE3C+iihtxPuDhN6ZZ/v5MMz4DxCRXER2IpIZuJly8ykF7OUHKwN3rdy9JbYbCLIClkCbsQcWQAnUkZgL5dfKB2iAk3OujJwFLd+1sButgIh44KyKC30CvGlWn0AVyWEJrDX7Q6cq71rRV+fcMZb9x8B7b6ig78tWRDZ97x+D823Pwz4X1h4650oReeqJ0VbzYpJCAUNBm46hLPwvK/fBSrwWZgFRD+j1uw3NY0ADFOqf3wsAcmCT+PEWB2DUkFEBOlbPepmkoLZMg3UMzSOYirsyocl0yQISTRg1XbKABBOaTJcsgHs34Z8T0PvPngithy6mJPRApY7f6vjFFlArMl3JAE6jzJsupR0RHniZsBUNUA0uozNuiW+SJ2AgTV1/OwAAAABJRU5ErkJggg==",
  Lf = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  Bf = { class: "reset-el-style" },
  Mf = { class: "flex flex-wrap gap-[12px] pb-[12px]" },
  Uf = {
    key: 0,
    class: "absolute w-[100%] text-center top-[140px] text-[14px] text-white",
  },
  Hf = ["onClick"],
  Wf = { class: "flex justify-between text-white text-[12px]" },
  Vf = { class: "flex items-center" },
  Gf = { class: "text-[12px] text-white flex items-center mt-[10px]" },
  Yf = { class: "truncate" },
  $f = { key: 0, class: "shrink-0" },
  zf = { key: 1, class: "shrink-0" },
  Xf = { key: 2, class: "shrink-0" },
  Kf = { key: 3, class: "shrink-0" },
  jf = Yt({
    __name: "search",
    props: { visible: { type: Boolean } },
    emits: ["close", "openSchedule"],
    setup(e, { emit: r }) {
      const t = Fr(),
        n = pr(),
        a = r,
        i = ge(""),
        s = ge([]),
        l = async (f) => {
          const { data: c } = await Yn({ id: f.id });
          (n.setSchedule(c), a("openSchedule"));
        },
        o = async () => {
          const { data: f } = await Vn({
            nameOrPhone: i.value,
            userId: t.userInfo.id,
          });
          s.value = f.map((c) => {
            c.hourAndMinute = window.__ONEFOLIO_SCHEDULE__.scheduleTime(c);
            return c;
          });
        };
      return (
        Zt(
          () => n.scheduleSearch,
          (f) => {
            f && ((i.value = f), o(), n.updateSearchData(null));
          },
          { deep: !0, immediate: !0 },
        ),
        $a(() => {
          un.$on("refreshSearchAndWaitDialog", o);
        }),
        za(() => {
          un.$off("refreshSearchAndWaitDialog", o);
        }),
        (f, c) => {
          const x = oa,
            h = _n,
            d = fa,
            m = Xa;
          return (
            ne(),
            et(
              cr,
              {
                visible: e.visible,
                "class-name": "w-[560px] h-[520px]",
                onClose: c[1] || (c[1] = (u) => a("close")),
              },
              {
                title: le(() => [
                  ...(c[2] ||
                    (c[2] = [
                      K(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        " 搜索档期 ",
                        -1,
                      ),
                    ])),
                ]),
                default: le(() => [
                  K("div", Lf, [
                    K("div", Bf, [
                      Q(
                        x,
                        {
                          placeholder: "搜索联系人、公司、地点或备注",
                          modelValue: i.value,
                          "onUpdate:modelValue":
                            c[0] || (c[0] = (u) => (i.value = u)),
                          "prefix-icon": ee(Ai),
                          class: "!h-[38px]",
                          onBlur: o,
                          onKeydown: Ti(o, ["enter"]),
                        },
                        null,
                        8,
                        ["modelValue", "prefix-icon"],
                      ),
                    ]),
                    Q(
                      m,
                      { class: "!h-[366px] mt-[12px] !bg-[#17181A]" },
                      {
                        default: le(() => [
                          K("div", Mf, [
                            s.value.length === 0
                              ? (ne(), ue("div", Uf, " 暂无相关档期"))
                              : be("", !0),
                            (ne(!0),
                            ue(
                              wt,
                              null,
                              Vt(
                                s.value,
                                (u) => (
                                  ne(),
                                  ue(
                                    "div",
                                    {
                                      class:
                                        "relative p-[15px] bg-[#373739] left-bar cursor-pointer w-[250px] h-[68px]",
                                      style: Hr({
                                        "border-left-color": ee(Gn)(u),
                                      }),
                                      key: u.id,
                                      onClick: (v) => l(u),
                                    },
                                    [
                                      K("div", Wf, [
                                        K(
                                          "span",
                                          null,
                                          Te(
                                            u.phone
                                              ? window.__ONEFOLIO_SCHEDULE__.scheduleTitle(u) + " / " + u.phone
                                              : window.__ONEFOLIO_SCHEDULE__.scheduleTitle(u),
                                          ),
                                          1,
                                        ),
                                        K("span", Vf, [
                                          Q(
                                            h,
                                            {
                                              class: "w-[12px] mr-[2px]",
                                              src: ee(Za),
                                              fit: "fill",
                                            },
                                            null,
                                            8,
                                            ["src"],
                                          ),
                                          Fe(Te(u.hourAndMinute), 1),
                                        ]),
                                      ]),
                                      K("div", Gf, [
                                        K(
                                          "span",
                                          Yf,
                                          Te(u.servicePackageName || "无"),
                                          1,
                                        ),
                                        Q(d, {
                                          direction: "vertical",
                                          class: "!ml-[10px] !mr-[10px]",
                                        }),
                                        u.amount
                                          ? be("", !0)
                                          : (ne(), ue("span", $f, "￥ 0.00")),
                                        u.paidAmount && u.isSettle == 0
                                          ? (ne(),
                                            ue(
                                              "span",
                                              zf,
                                              "￥ " +
                                                Te(u.amount) +
                                                "（已付定金）",
                                              1,
                                            ))
                                          : be("", !0),
                                        u.isSettle == 1
                                          ? (ne(),
                                            ue(
                                              "span",
                                              Xf,
                                              "￥ " +
                                                Te(u.amount) +
                                                "（已付尾款）",
                                              1,
                                            ))
                                          : be("", !0),
                                        !u.paidAmount &&
                                        u.isSettle == 0 &&
                                        u.amount
                                          ? (ne(),
                                            ue(
                                              "span",
                                              Kf,
                                              "￥ " +
                                                Te(u.amount) +
                                                "（未付款）",
                                              1,
                                            ))
                                          : be("", !0),
                                      ]),
                                    ],
                                    12,
                                    Hf,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ]),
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
            )
          );
        }
      );
    },
  }),
  Qf = vr(jf, [["__scopeId", "data-v-d808b1bc"]]),
  Jf = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  Zf = { class: "reset-el-style" },
  qf = { class: "flex flex-wrap gap-[12px] pb-[12px]" },
  eo = {
    key: 0,
    class: "absolute w-[100%] text-center top-[140px] text-[14px] text-white",
  },
  to = ["onClick"],
  ro = { class: "flex justify-between text-white text-[12px]" },
  no = { class: "flex items-center" },
  ao = { class: "text-[12px] text-white flex items-center mt-[10px]" },
  io = { class: "truncate" },
  so = { key: 0, class: "shrink-0" },
  lo = { key: 1, class: "shrink-0" },
  fo = { key: 2, class: "shrink-0" },
  oo = { key: 3, class: "shrink-0" },
  co = Yt({
    __name: "wait",
    props: { visible: { type: Boolean } },
    emits: ["close", "openSchedule"],
    setup(e, { emit: r }) {
      const t = Fr(),
        n = pr(),
        { hasPermission: a, PermissionCodes: i } = Ei(),
        s = r,
        l = ge(""),
        o = ge([]),
        f = async (x) => {
          var h;
          try {
            const { data: d } = await Yn({ id: x.id });
            (n.setSchedule(d), s("openSchedule"));
          } catch (d) {
            (console.error("获取档期详情失败:", d),
              Me({
                message:
                  ((h = d.data) == null ? void 0 : h.msg) || "获取档期详情失败",
              }));
          }
        },
        c = async () => {
          var x;
          try {
            const { data: h } = await Vn({
              isPending: 1,
              nameOrPhone: l.value,
              userId: t.userInfo.id,
            });
            o.value = h.map((row) => ({...row, hourAndMinute: window.__ONEFOLIO_SCHEDULE__.scheduleTime(row)}));
          } catch (h) {
            (console.error("查询待定档期失败:", h),
              Me({
                message:
                  ((x = h.data) == null ? void 0 : x.msg) || "查询待定档期失败",
              }));
          }
        };
      return (
        $a(() => {
          (c(), un.$on("refreshSearchAndWaitDialog", c));
        }),
        za(() => {
          un.$off("refreshSearchAndWaitDialog", c);
        }),
        (x, h) => {
          const d = oa,
            m = _n,
            u = fa,
            v = Xa;
          return (
            ne(),
            et(
              cr,
              {
                visible: e.visible,
                "class-name": "w-[560px] h-[520px]",
                onClose: h[1] || (h[1] = (T) => s("close")),
              },
              {
                title: le(() => [
                  ...(h[2] ||
                    (h[2] = [
                      K(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        " 待定档期 ",
                        -1,
                      ),
                    ])),
                ]),
                default: le(() => [
                  K("div", Jf, [
                    K("div", Zf, [
                      Q(
                        d,
                        {
                          placeholder: "搜索联系人、公司、地点或备注",
                          modelValue: l.value,
                          "onUpdate:modelValue":
                            h[0] || (h[0] = (T) => (l.value = T)),
                          "prefix-icon": ee(Ai),
                          class: "!h-[38px]",
                          onBlur: c,
                          onKeydown: Ti(c, ["enter"]),
                        },
                        null,
                        8,
                        ["modelValue", "prefix-icon"],
                      ),
                    ]),
                    Q(
                      v,
                      { class: "!h-[366px] mt-[12px] !bg-[#17181A]" },
                      {
                        default: le(() => [
                          K("div", qf, [
                            o.value.length === 0
                              ? (ne(), ue("div", eo, " 暂无相关档期"))
                              : be("", !0),
                            (ne(!0),
                            ue(
                              wt,
                              null,
                              Vt(
                                o.value,
                                (T) => (
                                  ne(),
                                  ue(
                                    "div",
                                    {
                                      class:
                                        "relative p-[15px] bg-[#373739] left-bar cursor-pointer w-[250px]",
                                      style: Hr({
                                        "border-left-color": ee(Gn)(T),
                                      }),
                                      key: T.id,
                                      onClick: (y) => f(T),
                                    },
                                    [
                                      K("div", ro, [
                                        K(
                                          "span",
                                          null,
                                          Te(
                                            !ee(a)(
                                              ee(i).CUSTOMER_MANAGE_NOT_C,
                                            ) && T.phone
                                              ? window.__ONEFOLIO_SCHEDULE__.scheduleTitle(T) + " / " + T.phone
                                              : window.__ONEFOLIO_SCHEDULE__.scheduleTitle(T),
                                          ),
                                          1,
                                        ),
                                        K("span", no, [
                                          Q(
                                            m,
                                            {
                                              class: "w-[12px] mr-[2px]",
                                              src: ee(Za),
                                              fit: "fill",
                                            },
                                            null,
                                            8,
                                            ["src"],
                                          ),
                                          Fe(Te(T.hourAndMinute), 1),
                                        ]),
                                      ]),
                                      K("div", ao, [
                                        K(
                                          "span",
                                          io,
                                          Te(T.servicePackageName || "无"),
                                          1,
                                        ),
                                        Q(u, {
                                          direction: "vertical",
                                          class: "!ml-[10px] !mr-[10px]",
                                        }),
                                        T.amount
                                          ? be("", !0)
                                          : (ne(), ue("span", so, "￥ 0.00")),
                                        T.paidAmount && T.isSettle == 0
                                          ? (ne(),
                                            ue(
                                              "span",
                                              lo,
                                              "￥ " +
                                                Te(T.amount) +
                                                "（已付定金）",
                                              1,
                                            ))
                                          : be("", !0),
                                        T.isSettle == 1
                                          ? (ne(),
                                            ue(
                                              "span",
                                              fo,
                                              "￥ " +
                                                Te(T.amount) +
                                                "（已付尾款）",
                                              1,
                                            ))
                                          : be("", !0),
                                        !T.paidAmount &&
                                        T.isSettle == 0 &&
                                        T.amount
                                          ? (ne(),
                                            ue(
                                              "span",
                                              oo,
                                              "￥ " +
                                                Te(T.amount) +
                                                "（未付款）",
                                              1,
                                            ))
                                          : be("", !0),
                                      ]),
                                    ],
                                    12,
                                    to,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ]),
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
            )
          );
        }
      );
    },
  }),
  uo = vr(co, [["__scopeId", "data-v-f743973e"]]),
  ho =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEASURBVEiJzZTRcQIxDETXDAVcCUcHlAAlpANKSAl0QgkpIekAOnA6ODp4+ZHBcxlsiRwz2R/P2JJW0kqWOgAOwCcwccdkd4eefyvwCGT6OAPjX4Jnq2Kcvb/PbPwkVn7JbmjYDWYDkL3Bd1WfHwZ/UG1fE+BkxkdXRvdBAPjwGJds3D0FtqWl87eVN0gHVzt/tXQpgjasRM/Me5GBrSQlI8iSYsvSx3dKaVPGDGBaKnL1rQy1BteGT+3c3Y1a9HUws7KtG69PiOAZnV4+ps8QuLQqiLZoH7SPEaSUvqIE/1KDMMFtKZxL1ITFGOaXS350BWdVLdpLCgvYwEXSmyT9AJ8xud2PnKE1AAAAAElFTkSuQmCC",
  xo =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAYCAYAAAD+vg1LAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADnSURBVEiJzZTRDcIwDERtxAAdIWzACGUCRqAjwChMFDYoG5QNygaPnxSqSKkdVCTup0lzvlysS0QWAHRABEY+GNO/bqm2JBiAARsRCN+IDsl1yNbPGccWTy4AeqBZ4DWJAxAt0XbWx6Jo4XTtfG2bcU/pe1XVpyWsqg/gIiJHESkbmR1tb4la2GTzaVfTba3weqjIrBcRCJqi0jo81OAus53MeFlI2QbgLewtdHAAyHO8VDCk4c7D18mtqqrlpIb3s7jVCrsvjrvHInKoceDusRd/1+N64bVu3jT+1Vtxm163yHrogfAC3e6/af6CwkQAAAAASUVORK5CYII=",
  Ri =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAENSURBVEiJ7ZbhTcMwEEbfoQyQDeoRygbZAJiAjlA26AZlA0YoTIAYgQkSJqAbfPyIXYyxSwJFQsJPiuRc7u7LOY7uoJIgqZPUS3qV5ObGn31DcwE4oAVWc4ObsJC08cnwyfaFGBetLyQtCn4xz2Z2+8Hit+m3eAw6log6YAtcAmvgYcLb51gCO+AeuDGzITxoYi8zGySFrdzHjnOIDtOnHJMPjaSNpD5j7yVtp+aZc0qvAZf5FRzjJzi54EmoglWwClbBvyU4MDbltDEP/ppE87XLgSugNbNU8JxxQogpTgHHKuziGzPL9seCvUv9ArkKnxiHo5WkYuARWt4rfpkUIWnnx8CfcCcp3ep/wBuUt/hSMrKQJAAAAABJRU5ErkJggg==",
  Ni =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJbSURBVFiFxZcxixNRFIXPDBYpprDcIsUWKSwWNkX62Ls/YEvLgIKC/oMIm3+wxWY7u91SsbBQqxQKEWwELYUsWKywCxFSfBZzx1wnM5M3kwQvDEPe3HvOefe9vHtfpEADEkkPJN2X1JPUlrRnn68k/ZD0SdJ7Sa+jKLoNxV5H3AHOgDnhNreYzibELeAEWBQQ3AAfgXf2TG0sbwvDaDWZ9TQHNgNeAN2KuK75zHKx0+BsAAc5gGtgUGcWlr2BxfoJHITM3JNPgHYocQFe2zC8iOJMmGqf9svaa1eMmxiWX45VXNssfuaV5Ca4b8863ySXiZO8Q4flbr8OSTuw7wD3A/zbbk8s/lkK0v9sZoN1YE0EWMxjF3OWDSYsD5lZ6Lo3FNBiucnnQBJLOpKUkZ5HUfQ7BKyJGfa5/WxJOool9Z3P5a7ISzj6sdLCIkm3URR93jW7cWSFqhsrrWqS9HXX5M6+27sda1lSt1M+w+yXF7ANu9M0MFbaTEhSsoGAN0Bvvdtfu2vvK5HWdYCbuqzAc3eCLoBngXFZ7zARcOoOlNJaXwHWA745jLfAXoV/1/meCjh2A8O6Agw0AV46nJ+U1H5g6PyOGx/FJeAPLb1fSJvY/PeVozj7MHaqgopRhYgOJU0H8NTxjPNBtcpxA2Hl5dgcRk7dpCiFG5DnG5JRkVO+JbvYhggjv3C4xS2ZOf+/ptQFFbXlj0pVF2O0gCestuX3QgHKLiZD4LAi7tB8ml9McrMYUX41mxJ2NRvVyV5ZNsbUv5yOQ2Yd1RCSKO0f+6q+nn+Q9Cr0ev4HMzixi/dazVYAAAAASUVORK5CYII=",
  po = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  vo = { class: "relative top-[2px] left-[4px] text-[#808080] text-[12px]" },
  mo = { class: "text-[#FF6868]" },
  go = { class: "mt-9 flex justify-end" },
  _o = Yt({
    __name: "editDayliSession",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(e, { expose: r, emit: t }) {
      const n = ur(Qa),
        a = Fr(),
        i = pr(),
        s = ge(!1),
        l = ge(null),
        o = t,
        f = ge(),
        c = ge({
          startTime: "",
          maxQuantity: "",
          scheduleSettingId: null,
          endTime: "",
          createBy: a.userInfo.id,
        }),
        x = ur({
          startTime: [
            { required: !0, message: "请选择场次时间点", trigger: "change" },
          ],
          maxQuantity: [
            { required: !0, message: "请输入本场饱和量", trigger: "change" },
            {
              validator: (D, L, U) => {
                /^\d+$/.test(L)
                  ? L > 100
                    ? U(new Error("本场饱和量不能超过100"))
                    : U()
                  : U(new Error("本场饱和量必须为正数字"));
              },
              trigger: "change",
            },
          ],
        }),
        h = (D, L) => {
          const U = [];
          for (let w = D; w <= L; w++) U.push(w);
          return U;
        },
        d = ge(),
        m = ge(),
        u = (D) => {
          ((d.value = () => h(0, Number(D[0]) - 1)),
            (m.value = (L) => {
              if (!c.value.startTime) return [];
              const U = Number(D[0]),
                w = Number(D[1]);
              return L === U ? h(0, w - 1) : [];
            }));
        };
      Zt(
        () => i.info,
        (D) => {
          if (
            ((c.value.scheduleSettingId = D.id),
            D.cusSessions && D.cusSessions.length > 0)
          ) {
            const U = D.cusSessions[D.cusSessions.length - 1].startTime;
            if (U) {
              const w = U.split(":");
              ((c.value.startTime = w[0] + ":" + w[1]), u(w));
            } else ((c.value.startTime = "09:00"), u(["09", "00"]));
          } else ((c.value.startTime = "09:00"), u(["09", "00"]));
        },
        { deep: !0, immediate: !0 },
      );
      const v = (D) => {
          (D.key === "." || D.key === "e" || D.key === "+" || D.key === "-") &&
            D.preventDefault();
        },
        T = (D) => {
          const U = (typeof D == "number" ? D.toString() : D).replace(
            /[^\d]/g,
            "",
          );
          (U !== "" && Number(U) > 100
            ? (l.value = 100)
            : U === ""
              ? (l.value = null)
              : (l.value = Number(U)),
            l.value !== null &&
              l.value > c.value.maxQuantity &&
              (l.value = c.value.maxQuantity));
        },
        y = async (D) => {
          D &&
            (await D.validate(async (L, U) => {
              L && (o("close"), o("refresh", l.value));
            }));
        };
      return (
        r({
          form: c,
          getBookingSession: async (D, L) => {
            const w = (
              await Rl({ dateStr: D, userId: a.userInfo.id })
            ).data.find((F) => F.dateStr == L);
            (console.log(w),
              w
                ? (l.value = c.value.maxQuantity - w.dateTotal)
                : (l.value = c.value.maxQuantity));
          },
        }),
        (D, L) => {
          const U = Ci,
            w = ca,
            F = Ka,
            k = oa,
            W = ja,
            G = Kt;
          return (
            ne(),
            et(
              cr,
              {
                visible: e.visible,
                "class-name": "w-[365px]",
                onClose: L[4] || (L[4] = (Y) => o("close")),
              },
              {
                title: le(() => [
                  ...(L[5] ||
                    (L[5] = [
                      K(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        [
                          Fe(" 当日场次设置"),
                          K(
                            "span",
                            {
                              class:
                                "relative top-[2px] left-[4px] text-[#808080] text-[12px]",
                            },
                            "(场次饱和单已满时，该场会自动关闭)",
                          ),
                        ],
                        -1,
                      ),
                    ])),
                ]),
                default: le(() => [
                  K("div", po, [
                    Q(
                      W,
                      {
                        model: c.value,
                        ref_key: "formRef",
                        ref: f,
                        "label-width": "100px",
                        "label-position": "top",
                        rules: x,
                        "hide-required-asterisk": "",
                      },
                      {
                        default: le(() => [
                          Q(
                            F,
                            {
                              label: "场次时间点",
                              class: "reset-el-style hidden-icon",
                              prop: "startTime",
                            },
                            {
                              default: le(() => [
                                Q(
                                  w,
                                  { locale: n },
                                  {
                                    default: le(() => [
                                      Q(
                                        U,
                                        {
                                          modelValue: c.value.startTime,
                                          "onUpdate:modelValue":
                                            L[0] ||
                                            (L[0] = (Y) =>
                                              (c.value.startTime = Y)),
                                          format: "HH:mm",
                                          placeholder: "选择场次时间点",
                                          class: "!w-[100%]",
                                          "value-format": "HH:mm",
                                        },
                                        null,
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["locale"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          Q(
                            F,
                            { class: "reset-el-style", prop: "maxQuantity" },
                            {
                              label: le(() => [
                                L[7] ||
                                  (L[7] = K("span", null, "本场饱和量", -1)),
                                K("span", vo, [
                                  Fe(
                                    " (已预约" +
                                      Te(c.value.existTotal || 0) +
                                      "场，剩余 ",
                                    1,
                                  ),
                                  K("span", mo, Te(c.value.maxQuantity), 1),
                                  L[6] || (L[6] = Fe(" 场) ", -1)),
                                ]),
                              ]),
                              default: le(() => [
                                Q(
                                  k,
                                  {
                                    placeholder: "输入本场饱和量",
                                    type: "number",
                                    modelValue: l.value,
                                    "onUpdate:modelValue":
                                      L[1] || (L[1] = (Y) => (l.value = Y)),
                                    onInput: T,
                                    onKeydown: v,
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
                    K("div", go, [
                      Q(
                        G,
                        {
                          class: "cancel-btn",
                          onClick: L[2] || (L[2] = (Y) => o("close")),
                        },
                        {
                          default: le(() => [
                            ...(L[8] || (L[8] = [Fe("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      Q(
                        G,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: L[3] || (L[3] = (Y) => y(f.value)),
                          loading: s.value,
                        },
                        {
                          default: le(() => [
                            ...(L[9] || (L[9] = [Fe("确定", -1)])),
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
  To = vr(_o, [["__scopeId", "data-v-ff64358d"]]),
  Ao = { class: "text-4 text-white mb-6" },
  Eo = { class: "text-[30px]" },
  wo = { class: "ml-2 text-[14px] text-[#808080]" },
  So = { class: "flex items-center mb-6" },
  yo = { class: "text-[14px] mb-[4px] text-white" },
  bo = { key: 0, class: "text-[14px] mt-[24px] mb-[4px] text-white" },
  Fo = { key: 1, class: "max-h-[144px] overflow-y-auto custom-scrollbar" },
  Co = { class: "text-[12px] flex items-center text-white" },
  Do = { class: "text-[12px] text-white ml-[60px]" },
  ko = { class: "flex gap-[22px] category-actions justify-end ml-[auto]" },
  Oo = { class: "flex justify-center p-4 bg-[#17181A]" },
  Io = Yt({
    __name: "dayliScheduleSetting",
    props: { visible: { type: Boolean } },
    emits: ["close", "openEdit", "refresh"],
    setup(e, { expose: r, emit: t }) {
      const n = t,
        a = pr();
      Fr();
      const i = ge(!1),
        s = ge(!1),
        l = ge({}),
        o = ge(!1),
        f = ge(!1),
        c = ge(),
        x = ge(""),
        h = ge({}),
        d = ge(""),
        m = ge(""),
        u = (U) => {
          var w, F, k, W, G, Y, ae;
          ((x.value = U.dateStr),
            (d.value = U.date),
            (m.value = U.weekName),
            (l.value = U.dayliInfo || {}),
            (l.value.dailySingleQuantity =
              ((w = l.value) == null ? void 0 : w.dailySingleQuantity) != null
                ? (F = l.value) == null
                  ? void 0
                  : F.dailySingleQuantity
                : a.info.dailySingleQuantity),
            (l.value.todaySettingCusSessions = (
              (k = l.value) != null &&
              k.todaySettingCusSessions &&
              ((G =
                (W = l.value) == null ? void 0 : W.todaySettingCusSessions) ==
              null
                ? void 0
                : G.length) > 0
                ? (Y = l.value) == null
                  ? void 0
                  : Y.todaySettingCusSessions
                : ((ae = a == null ? void 0 : a.info) == null
                    ? void 0
                    : ae.cusSessions) || []
            ).sort((Ae, pe) => Ae.startTime.localeCompare(pe.startTime))),
            console.log("当日档期", l.value));
        },
        v = ge([
          { name: "周日", value: 7, checked: !0 },
          { name: "周一", value: 1, checked: !0 },
          { name: "周二", value: 2, checked: !0 },
          { name: "周三", value: 3, checked: !0 },
          { name: "周四", value: 4, checked: !0 },
          { name: "周五", value: 5, checked: !0 },
          { name: "周六", value: 6, checked: !0 },
        ]);
      Zt(
        () => a.info,
        (U) => {
          f.value = !!U.onlineBooking;
          const w = U.openSchedule || "";
          if (w) {
            const F = w.split(";");
            v.value = v.value.map(
              (k) => (
                F.indexOf(String(k.value)) > -1
                  ? (k.checked = !0)
                  : (k.checked = !1),
                k
              ),
            );
          }
        },
        { deep: !0, immediate: !0 },
      );
      const T = (U) => {
          h.value.maxQuantity = Number(U);
        },
        y = async (U) => {
          let w = `当日 ${U.startTime} 剩余 <span style="color: #FF6868;">${U.maxQuantity}</span>场，锁场后该时间段将不可预约，是否确认锁场？`,
            F = `当日 ${U.startTime} 剩余 <span style="color: #FF6868;">${U.maxQuantity}</span>场，取消锁场后该时间段将开放预约，是否确认取消？`,
            k = {
              title: U.fieldLock ? "取消锁场" : "锁场",
              message: U.fieldLock ? F : w,
              dangerouslyUseHTMLString: !0,
            };
          try {
            (await Ba.confirm(k), (U.fieldLock = U.fieldLock ? 0 : 1));
          } catch {
            console.log("用户取消了操作");
          }
        },
        b = async (U) => {
          var w, F;
          ((h.value = U),
            await Ba.confirm({
              title: "提示",
              message: "是否确认删除当日该时间点，删除不影响其它日期。",
            }));
          try {
            const k =
              (w = l.value.todaySettingCusSessions) == null
                ? void 0
                : w.findIndex((W) => W.startTime === U.startTime);
            k !== void 0 &&
              k > -1 &&
              ((F = l.value.todaySettingCusSessions) == null || F.splice(k, 1));
          } catch {
            Me({ message: "删除失败" });
          }
        },
        D = async (U) => {
          ((i.value = !0),
            (h.value = U),
            Ar(() => {
              (c.value.getBookingSession(x.value, U.startTime),
                (c.value.form = U));
            }));
        },
        L = async () => {
          var U;
          o.value = !0;
          try {
            if ((U = l.value) != null && U.id) {
              const w = await yi(l.value);
            } else {
              ((l.value.todaySettingCusSessions = (
                a.info.cusSessions || []
              ).map(
                (F) => (
                  F.fieldLock == null && (F.fieldLock = 0),
                  F.updateTime || (F.updateTime = Ma(new Date())),
                  delete F.id,
                  delete F.updateBy,
                  delete F.updateTime,
                  F
                ),
              )),
                x.value && (l.value.dateStr = x.value),
                console.log("params", l.value));
              const w = await Si(l.value);
            }
            Me({
              message: "保存成功",
              onClose: () => {
                (n("close"), n("refresh"), (o.value = !1));
              },
            });
          } catch {
            ((o.value = !1), Me({ message: "保存失败" }));
          }
        };
      return (
        r({ setConfig: u }),
        (U, w) => {
          const F = Ja,
            k = Oi,
            W = _n,
            G = wi,
            Y = Kt,
            ae = ki;
          return (
            ne(),
            ue(
              wt,
              null,
              [
                Q(
                  cr,
                  {
                    visible: e.visible,
                    "class-name": "w-[600px]",
                    onClose: w[3] || (w[3] = (Ae) => n("close")),
                  },
                  {
                    title: le(() => [
                      ...(w[6] ||
                        (w[6] = [
                          K(
                            "div",
                            {
                              class:
                                "flex h-full w-full items-center pl-6 text-base text-white",
                            },
                            " 当日档期设置 ",
                            -1,
                          ),
                        ])),
                    ]),
                    default: le(() => [
                      Q(
                        G,
                        { class: "bg-[#17181A] rounded-b-[8px] p-6 pb-[90px]" },
                        {
                          default: le(() => {
                            var Ae, pe;
                            return [
                              K("div", Ao, [
                                K("span", Eo, Te(d.value), 1),
                                K("span", wo, Te(m.value), 1),
                              ]),
                              K("div", So, [
                                w[7] ||
                                  (w[7] = K(
                                    "div",
                                    { class: "text-[16px] text-white" },
                                    "开放当日档期",
                                    -1,
                                  )),
                                Q(
                                  F,
                                  {
                                    modelValue: l.value.isOpen,
                                    "onUpdate:modelValue":
                                      w[0] ||
                                      (w[0] = (ye) => (l.value.isOpen = ye)),
                                    "active-value": 0,
                                    "inactive-value": 1,
                                    "inline-prompt": "",
                                    "active-text": "开",
                                    "inactive-text": "关",
                                    style: {
                                      "--el-switch-on-color": "#0067FF",
                                      "--el-switch-off-color": "#808080",
                                    },
                                    size: "large",
                                    class: "ml-[32px]",
                                  },
                                  null,
                                  8,
                                  ["modelValue"],
                                ),
                              ]),
                              w[8] ||
                                (w[8] = K(
                                  "div",
                                  { class: "text-4 text-white mb-4" },
                                  "饱和单量",
                                  -1,
                                )),
                              K(
                                "div",
                                yo,
                                "当日接单量：" +
                                  Te(
                                    l.value.dailySingleQuantity === 100
                                      ? "不限"
                                      : l.value.dailySingleQuantity,
                                  ),
                                1,
                              ),
                              Q(
                                k,
                                {
                                  modelValue: l.value.dailySingleQuantity,
                                  "onUpdate:modelValue":
                                    w[1] ||
                                    (w[1] = (ye) =>
                                      (l.value.dailySingleQuantity = ye)),
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                              (Ae = l.value.todaySettingCusSessions) != null &&
                              Ae.length
                                ? (ne(), ue("div", bo, "当日可预约场次： "))
                                : be("", !0),
                              (pe = l.value.todaySettingCusSessions) != null &&
                              pe.length
                                ? (ne(),
                                  ue("div", Fo, [
                                    (ne(!0),
                                    ue(
                                      wt,
                                      null,
                                      Vt(
                                        l.value.todaySettingCusSessions,
                                        (ye, Ee) => (
                                          ne(),
                                          ue(
                                            "div",
                                            {
                                              key: Ee,
                                              class: vt([
                                                "flex items-center mt-[10px] h-[38px] rounded-[4px] text-white pl-[15px] pr-[15px]",
                                                ye.fieldLock
                                                  ? "bg-[#222222]"
                                                  : "bg-[#303030]",
                                              ]),
                                            },
                                            [
                                              K("div", Co, [
                                                Q(
                                                  W,
                                                  {
                                                    class: "w-[12px] mr-[15px]",
                                                    src: ee(Ni),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["src"],
                                                ),
                                                Fe(" " + Te(ye.startTime), 1),
                                              ]),
                                              K(
                                                "div",
                                                Do,
                                                " 剩余场次：" +
                                                  Te(ye.maxQuantity),
                                                1,
                                              ),
                                              K("div", ko, [
                                                Q(
                                                  W,
                                                  {
                                                    class:
                                                      "h-[12px] cursor-pointer",
                                                    onClick: (Ve) => y(ye),
                                                    src: ye.fieldLock
                                                      ? ee(ho)
                                                      : ee(xo),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["onClick", "src"],
                                                ),
                                                Q(
                                                  W,
                                                  {
                                                    class:
                                                      "h-[12px] cursor-pointer",
                                                    onClick: (Ve) => D(ye),
                                                    src: ee(Ii),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["onClick", "src"],
                                                ),
                                                Q(
                                                  W,
                                                  {
                                                    class:
                                                      "relative w-[14px] h-[15px] top-[-2px] cursor-pointer",
                                                    onClick: (Ve) => b(ye),
                                                    src: ee(Ri),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["onClick", "src"],
                                                ),
                                              ]),
                                            ],
                                            2,
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]))
                                : be("", !0),
                            ];
                          }),
                          _: 1,
                        },
                      ),
                      w[11] ||
                        (w[11] = K(
                          "div",
                          {
                            class:
                              "text-[12px] text-[#808080] text-center bg-[#17181A]",
                          },
                          " *修改当日设置不影响全局设置 ",
                          -1,
                        )),
                      K("div", Oo, [
                        Q(
                          Y,
                          {
                            class:
                              "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px] text-[13px]",
                            onClick: w[2] || (w[2] = (Ae) => n("close")),
                          },
                          {
                            default: le(() => [
                              ...(w[9] || (w[9] = [Fe("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        Q(
                          Y,
                          {
                            class:
                              "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[64px] text-[13px]",
                            onClick: L,
                            loading: o.value,
                          },
                          {
                            default: le(() => [
                              ...(w[10] || (w[10] = [Fe("保存", -1)])),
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
                ),
                i.value
                  ? (ne(),
                    et(
                      To,
                      {
                        key: 0,
                        ref_key: "editDayliSessionRef",
                        ref: c,
                        visible: i.value,
                        onClose: w[4] || (w[4] = (Ae) => (i.value = !1)),
                        onRefresh: T,
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : be("", !0),
                s.value
                  ? (ne(),
                    et(
                      cr,
                      { key: 1, visible: s.value },
                      {
                        default: le(() => [
                          Q(ae, {
                            onClose: w[5] || (w[5] = (Ae) => (s.value = !1)),
                          }),
                        ]),
                        _: 1,
                      },
                      8,
                      ["visible"],
                    ))
                  : be("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  Ro = vr(Io, [["__scopeId", "data-v-b0cd8252"]]);
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */ var zn = {};
zn.version = "0.18.5";
var Pi = 1252,
  No = [
    874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257,
    1258, 1e4,
  ],
  Li = function (e) {
    No.indexOf(e) != -1 && (Pi = e);
  };
function Po() {
  Li(1252);
}
var hn = function (e) {
  Li(e);
};
function Lo() {
  (hn(1200), Po());
}
var On = function (r) {
    return String.fromCharCode(r);
  },
  D0 = function (r) {
    return String.fromCharCode(r);
  },
  Xn,
  lr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function dn(e) {
  for (
    var r = "", t = 0, n = 0, a = 0, i = 0, s = 0, l = 0, o = 0, f = 0;
    f < e.length;
  )
    ((t = e.charCodeAt(f++)),
      (i = t >> 2),
      (n = e.charCodeAt(f++)),
      (s = ((t & 3) << 4) | (n >> 4)),
      (a = e.charCodeAt(f++)),
      (l = ((n & 15) << 2) | (a >> 6)),
      (o = a & 63),
      isNaN(n) ? (l = o = 64) : isNaN(a) && (o = 64),
      (r += lr.charAt(i) + lr.charAt(s) + lr.charAt(l) + lr.charAt(o)));
  return r;
}
function rr(e) {
  var r = "",
    t = 0,
    n = 0,
    a = 0,
    i = 0,
    s = 0,
    l = 0,
    o = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var f = 0; f < e.length;)
    ((i = lr.indexOf(e.charAt(f++))),
      (s = lr.indexOf(e.charAt(f++))),
      (t = (i << 2) | (s >> 4)),
      (r += String.fromCharCode(t)),
      (l = lr.indexOf(e.charAt(f++))),
      (n = ((s & 15) << 4) | (l >> 2)),
      l !== 64 && (r += String.fromCharCode(n)),
      (o = lr.indexOf(e.charAt(f++))),
      (a = ((l & 3) << 6) | o),
      o !== 64 && (r += String.fromCharCode(a)));
  return r;
}
var Ie = (function () {
    return (
      typeof Buffer < "u" &&
      typeof process < "u" &&
      typeof process.versions < "u" &&
      !!process.versions.node
    );
  })(),
  ar = (function () {
    if (typeof Buffer < "u") {
      var e = !Buffer.from;
      if (!e)
        try {
          Buffer.from("foo", "utf8");
        } catch {
          e = !0;
        }
      return e
        ? function (r, t) {
            return t ? new Buffer(r, t) : new Buffer(r);
          }
        : Buffer.from.bind(Buffer);
    }
    return function () {};
  })();
function Sr(e) {
  return Ie
    ? Buffer.alloc
      ? Buffer.alloc(e)
      : new Buffer(e)
    : typeof Uint8Array < "u"
      ? new Uint8Array(e)
      : new Array(e);
}
function k0(e) {
  return Ie
    ? Buffer.allocUnsafe
      ? Buffer.allocUnsafe(e)
      : new Buffer(e)
    : typeof Uint8Array < "u"
      ? new Uint8Array(e)
      : new Array(e);
}
var Ht = function (r) {
  return Ie
    ? ar(r, "binary")
    : r.split("").map(function (t) {
        return t.charCodeAt(0) & 255;
      });
};
function ua(e) {
  if (typeof ArrayBuffer > "u") return Ht(e);
  for (
    var r = new ArrayBuffer(e.length), t = new Uint8Array(r), n = 0;
    n != e.length;
    ++n
  )
    t[n] = e.charCodeAt(n) & 255;
  return r;
}
function Tn(e) {
  if (Array.isArray(e))
    return e
      .map(function (n) {
        return String.fromCharCode(n);
      })
      .join("");
  for (var r = [], t = 0; t < e.length; ++t) r[t] = String.fromCharCode(e[t]);
  return r.join("");
}
function Bo(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
var ft = Ie
  ? function (e) {
      return Buffer.concat(
        e.map(function (r) {
          return Buffer.isBuffer(r) ? r : ar(r);
        }),
      );
    }
  : function (e) {
      if (typeof Uint8Array < "u") {
        var r = 0,
          t = 0;
        for (r = 0; r < e.length; ++r) t += e[r].length;
        var n = new Uint8Array(t),
          a = 0;
        for (r = 0, t = 0; r < e.length; t += a, ++r)
          if (((a = e[r].length), e[r] instanceof Uint8Array)) n.set(e[r], t);
          else {
            if (typeof e[r] == "string") throw "wtf";
            n.set(new Uint8Array(e[r]), t);
          }
        return n;
      }
      return [].concat.apply(
        [],
        e.map(function (i) {
          return Array.isArray(i) ? i : [].slice.call(i);
        }),
      );
    };
function Mo(e) {
  for (
    var r = [], t = 0, n = e.length + 250, a = Sr(e.length + 255), i = 0;
    i < e.length;
    ++i
  ) {
    var s = e.charCodeAt(i);
    if (s < 128) a[t++] = s;
    else if (s < 2048)
      ((a[t++] = 192 | ((s >> 6) & 31)), (a[t++] = 128 | (s & 63)));
    else if (s >= 55296 && s < 57344) {
      s = (s & 1023) + 64;
      var l = e.charCodeAt(++i) & 1023;
      ((a[t++] = 240 | ((s >> 8) & 7)),
        (a[t++] = 128 | ((s >> 2) & 63)),
        (a[t++] = 128 | ((l >> 6) & 15) | ((s & 3) << 4)),
        (a[t++] = 128 | (l & 63)));
    } else
      ((a[t++] = 224 | ((s >> 12) & 15)),
        (a[t++] = 128 | ((s >> 6) & 63)),
        (a[t++] = 128 | (s & 63)));
    t > n && (r.push(a.slice(0, t)), (t = 0), (a = Sr(65535)), (n = 65530));
  }
  return (r.push(a.slice(0, t)), ft(r));
}
var an = /\u0000/g,
  In = /[\u0001-\u0006]/g;
function Vr(e) {
  for (var r = "", t = e.length - 1; t >= 0;) r += e.charAt(t--);
  return r;
}
function Wt(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ze("0", r - t.length) + t;
}
function qa(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ze(" ", r - t.length) + t;
}
function Kn(e, r) {
  var t = "" + e;
  return t.length >= r ? t : t + ze(" ", r - t.length);
}
function Uo(e, r) {
  var t = "" + Math.round(e);
  return t.length >= r ? t : ze("0", r - t.length) + t;
}
function Ho(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ze("0", r - t.length) + t;
}
var O0 = Math.pow(2, 32);
function Pr(e, r) {
  if (e > O0 || e < -O0) return Uo(e, r);
  var t = Math.round(e);
  return Ho(t, r);
}
function jn(e, r) {
  return (
    (r = r || 0),
    e.length >= 7 + r &&
      (e.charCodeAt(r) | 32) === 103 &&
      (e.charCodeAt(r + 1) | 32) === 101 &&
      (e.charCodeAt(r + 2) | 32) === 110 &&
      (e.charCodeAt(r + 3) | 32) === 101 &&
      (e.charCodeAt(r + 4) | 32) === 114 &&
      (e.charCodeAt(r + 5) | 32) === 97 &&
      (e.charCodeAt(r + 6) | 32) === 108
  );
}
var I0 = [
    ["Sun", "Sunday"],
    ["Mon", "Monday"],
    ["Tue", "Tuesday"],
    ["Wed", "Wednesday"],
    ["Thu", "Thursday"],
    ["Fri", "Friday"],
    ["Sat", "Saturday"],
  ],
  Ca = [
    ["J", "Jan", "January"],
    ["F", "Feb", "February"],
    ["M", "Mar", "March"],
    ["A", "Apr", "April"],
    ["M", "May", "May"],
    ["J", "Jun", "June"],
    ["J", "Jul", "July"],
    ["A", "Aug", "August"],
    ["S", "Sep", "September"],
    ["O", "Oct", "October"],
    ["N", "Nov", "November"],
    ["D", "Dec", "December"],
  ];
function Wo(e) {
  return (
    e || (e = {}),
    (e[0] = "General"),
    (e[1] = "0"),
    (e[2] = "0.00"),
    (e[3] = "#,##0"),
    (e[4] = "#,##0.00"),
    (e[9] = "0%"),
    (e[10] = "0.00%"),
    (e[11] = "0.00E+00"),
    (e[12] = "# ?/?"),
    (e[13] = "# ??/??"),
    (e[14] = "m/d/yy"),
    (e[15] = "d-mmm-yy"),
    (e[16] = "d-mmm"),
    (e[17] = "mmm-yy"),
    (e[18] = "h:mm AM/PM"),
    (e[19] = "h:mm:ss AM/PM"),
    (e[20] = "h:mm"),
    (e[21] = "h:mm:ss"),
    (e[22] = "m/d/yy h:mm"),
    (e[37] = "#,##0 ;(#,##0)"),
    (e[38] = "#,##0 ;[Red](#,##0)"),
    (e[39] = "#,##0.00;(#,##0.00)"),
    (e[40] = "#,##0.00;[Red](#,##0.00)"),
    (e[45] = "mm:ss"),
    (e[46] = "[h]:mm:ss"),
    (e[47] = "mmss.0"),
    (e[48] = "##0.0E+0"),
    (e[49] = "@"),
    (e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "'),
    e
  );
}
var Xe = {
    0: "General",
    1: "0",
    2: "0.00",
    3: "#,##0",
    4: "#,##0.00",
    9: "0%",
    10: "0.00%",
    11: "0.00E+00",
    12: "# ?/?",
    13: "# ??/??",
    14: "m/d/yy",
    15: "d-mmm-yy",
    16: "d-mmm",
    17: "mmm-yy",
    18: "h:mm AM/PM",
    19: "h:mm:ss AM/PM",
    20: "h:mm",
    21: "h:mm:ss",
    22: "m/d/yy h:mm",
    37: "#,##0 ;(#,##0)",
    38: "#,##0 ;[Red](#,##0)",
    39: "#,##0.00;(#,##0.00)",
    40: "#,##0.00;[Red](#,##0.00)",
    45: "mm:ss",
    46: "[h]:mm:ss",
    47: "mmss.0",
    48: "##0.0E+0",
    49: "@",
    56: '"上午/下午 "hh"時"mm"分"ss"秒 "',
  },
  R0 = {
    5: 37,
    6: 38,
    7: 39,
    8: 40,
    23: 0,
    24: 0,
    25: 0,
    26: 0,
    27: 14,
    28: 14,
    29: 14,
    30: 14,
    31: 14,
    50: 14,
    51: 14,
    52: 14,
    53: 14,
    54: 14,
    55: 14,
    56: 14,
    57: 14,
    58: 14,
    59: 1,
    60: 2,
    61: 3,
    62: 4,
    67: 9,
    68: 10,
    69: 12,
    70: 13,
    71: 14,
    72: 14,
    73: 15,
    74: 16,
    75: 17,
    76: 20,
    77: 21,
    78: 22,
    79: 45,
    80: 46,
    81: 47,
    82: 0,
  },
  Vo = {
    5: '"$"#,##0_);\\("$"#,##0\\)',
    63: '"$"#,##0_);\\("$"#,##0\\)',
    6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
    7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
    8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    41: '_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',
    42: '_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',
    43: '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',
    44: '_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)',
  };
function Qn(e, r, t) {
  for (
    var n = e < 0 ? -1 : 1,
      a = e * n,
      i = 0,
      s = 1,
      l = 0,
      o = 1,
      f = 0,
      c = 0,
      x = Math.floor(a);
    f < r &&
    ((x = Math.floor(a)), (l = x * s + i), (c = x * f + o), !(a - x < 5e-8));
  )
    ((a = 1 / (a - x)), (i = s), (s = l), (o = f), (f = c));
  if ((c > r && (f > r ? ((c = o), (l = i)) : ((c = f), (l = s))), !t))
    return [0, n * l, c];
  var h = Math.floor((n * l) / c);
  return [h, n * l - h * c, c];
}
function Rn(e, r, t) {
  if (e > 2958465 || e < 0) return null;
  var n = e | 0,
    a = Math.floor(86400 * (e - n)),
    i = 0,
    s = [],
    l = {
      D: n,
      T: a,
      u: 86400 * (e - n) - a,
      y: 0,
      m: 0,
      d: 0,
      H: 0,
      M: 0,
      S: 0,
      q: 0,
    };
  if (
    (Math.abs(l.u) < 1e-6 && (l.u = 0),
    r && r.date1904 && (n += 1462),
    l.u > 0.9999 && ((l.u = 0), ++a == 86400 && ((l.T = a = 0), ++n, ++l.D)),
    n === 60)
  )
    ((s = t ? [1317, 10, 29] : [1900, 2, 29]), (i = 3));
  else if (n === 0) ((s = t ? [1317, 8, 29] : [1900, 1, 0]), (i = 6));
  else {
    n > 60 && --n;
    var o = new Date(1900, 0, 1);
    (o.setDate(o.getDate() + n - 1),
      (s = [o.getFullYear(), o.getMonth() + 1, o.getDate()]),
      (i = o.getDay()),
      n < 60 && (i = (i + 6) % 7),
      t && (i = jo(o, s)));
  }
  return (
    (l.y = s[0]),
    (l.m = s[1]),
    (l.d = s[2]),
    (l.S = a % 60),
    (a = Math.floor(a / 60)),
    (l.M = a % 60),
    (a = Math.floor(a / 60)),
    (l.H = a),
    (l.q = i),
    l
  );
}
var Bi = new Date(1899, 11, 31, 0, 0, 0),
  Go = Bi.getTime(),
  Yo = new Date(1900, 2, 1, 0, 0, 0);
function Mi(e, r) {
  var t = e.getTime();
  return (
    r ? (t -= 1461 * 24 * 60 * 60 * 1e3) : e >= Yo && (t += 24 * 60 * 60 * 1e3),
    (t - (Go + (e.getTimezoneOffset() - Bi.getTimezoneOffset()) * 6e4)) /
      (24 * 60 * 60 * 1e3)
  );
}
function e0(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function $o(e) {
  return e.indexOf("E") == -1
    ? e
    : e
        .replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E")
        .replace(/(E[+-])(\d)$/, "$10$2");
}
function zo(e) {
  var r = e < 0 ? 12 : 11,
    t = e0(e.toFixed(12));
  return t.length <= r || ((t = e.toPrecision(10)), t.length <= r)
    ? t
    : e.toExponential(5);
}
function Xo(e) {
  var r = e0(e.toFixed(11));
  return r.length > (e < 0 ? 12 : 11) || r === "0" || r === "-0"
    ? e.toPrecision(6)
    : r;
}
function Ko(e) {
  var r = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E),
    t;
  return (
    r >= -4 && r <= -1
      ? (t = e.toPrecision(10 + r))
      : Math.abs(r) <= 9
        ? (t = zo(e))
        : r === 10
          ? (t = e.toFixed(10).substr(0, 12))
          : (t = Xo(e)),
    e0($o(t.toUpperCase()))
  );
}
function Ha(e, r) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      return e ? "TRUE" : "FALSE";
    case "number":
      return (e | 0) === e ? e.toString(10) : Ko(e);
    case "undefined":
      return "";
    case "object":
      if (e == null) return "";
      if (e instanceof Date) return hr(14, Mi(e, r && r.date1904), r);
  }
  throw new Error("unsupported value in General format: " + e);
}
function jo(e, r) {
  r[0] -= 581;
  var t = e.getDay();
  return (e < 60 && (t = (t + 6) % 7), t);
}
function Qo(e, r, t, n) {
  var a = "",
    i = 0,
    s = 0,
    l = t.y,
    o,
    f = 0;
  switch (e) {
    case 98:
      l = t.y + 543;
    case 121:
      switch (r.length) {
        case 1:
        case 2:
          ((o = l % 100), (f = 2));
          break;
        default:
          ((o = l % 1e4), (f = 4));
          break;
      }
      break;
    case 109:
      switch (r.length) {
        case 1:
        case 2:
          ((o = t.m), (f = r.length));
          break;
        case 3:
          return Ca[t.m - 1][1];
        case 5:
          return Ca[t.m - 1][0];
        default:
          return Ca[t.m - 1][2];
      }
      break;
    case 100:
      switch (r.length) {
        case 1:
        case 2:
          ((o = t.d), (f = r.length));
          break;
        case 3:
          return I0[t.q][0];
        default:
          return I0[t.q][1];
      }
      break;
    case 104:
      switch (r.length) {
        case 1:
        case 2:
          ((o = 1 + ((t.H + 11) % 12)), (f = r.length));
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 72:
      switch (r.length) {
        case 1:
        case 2:
          ((o = t.H), (f = r.length));
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 77:
      switch (r.length) {
        case 1:
        case 2:
          ((o = t.M), (f = r.length));
          break;
        default:
          throw "bad minute format: " + r;
      }
      break;
    case 115:
      if (r != "s" && r != "ss" && r != ".0" && r != ".00" && r != ".000")
        throw "bad second format: " + r;
      return t.u === 0 && (r == "s" || r == "ss")
        ? Wt(t.S, r.length)
        : (n >= 2 ? (s = n === 3 ? 1e3 : 100) : (s = n === 1 ? 10 : 1),
          (i = Math.round(s * (t.S + t.u))),
          i >= 60 * s && (i = 0),
          r === "s"
            ? i === 0
              ? "0"
              : "" + i / s
            : ((a = Wt(i, 2 + n)),
              r === "ss" ? a.substr(0, 2) : "." + a.substr(2, r.length - 1)));
    case 90:
      switch (r) {
        case "[h]":
        case "[hh]":
          o = t.D * 24 + t.H;
          break;
        case "[m]":
        case "[mm]":
          o = (t.D * 24 + t.H) * 60 + t.M;
          break;
        case "[s]":
        case "[ss]":
          o = ((t.D * 24 + t.H) * 60 + t.M) * 60 + Math.round(t.S + t.u);
          break;
        default:
          throw "bad abstime format: " + r;
      }
      f = r.length === 3 ? 1 : 2;
      break;
    case 101:
      ((o = l), (f = 1));
      break;
  }
  var c = f > 0 ? Wt(o, f) : "";
  return c;
}
function fr(e) {
  var r = 3;
  if (e.length <= r) return e;
  for (var t = e.length % r, n = e.substr(0, t); t != e.length; t += r)
    n += (n.length > 0 ? "," : "") + e.substr(t, r);
  return n;
}
var Ui = /%/g;
function Jo(e, r, t) {
  var n = r.replace(Ui, ""),
    a = r.length - n.length;
  return qt(e, n, t * Math.pow(10, 2 * a)) + ze("%", a);
}
function Zo(e, r, t) {
  for (var n = r.length - 1; r.charCodeAt(n - 1) === 44;) --n;
  return qt(e, r.substr(0, n), t / Math.pow(10, 3 * (r.length - n)));
}
function Hi(e, r) {
  var t,
    n = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + Hi(e, -r);
    var a = e.indexOf(".");
    a === -1 && (a = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % a;
    if (
      (i < 0 && (i += a),
      (t = (r / Math.pow(10, i)).toPrecision(n + 1 + ((a + i) % a))),
      t.indexOf("e") === -1)
    ) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      for (
        t.indexOf(".") === -1
          ? (t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i))
          : (t += "E+" + (s - i));
        t.substr(0, 2) === "0.";
      )
        ((t = t.charAt(0) + t.substr(2, a) + "." + t.substr(2 + a)),
          (t = t.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.")));
      t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (l, o, f, c) {
      return o + f + c.substr(0, (a + i) % a) + "." + c.substr(i) + "E";
    });
  } else t = r.toExponential(n);
  return (
    e.match(/E\+00$/) &&
      t.match(/e[+-]\d$/) &&
      (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)),
    e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")),
    t.replace("e", "E")
  );
}
var Wi = /# (\?+)( ?)\/( ?)(\d+)/;
function qo(e, r, t) {
  var n = parseInt(e[4], 10),
    a = Math.round(r * n),
    i = Math.floor(a / n),
    s = a - i * n,
    l = n;
  return (
    t +
    (i === 0 ? "" : "" + i) +
    " " +
    (s === 0
      ? ze(" ", e[1].length + 1 + e[4].length)
      : qa(s, e[1].length) + e[2] + "/" + e[3] + Wt(l, e[4].length))
  );
}
function ec(e, r, t) {
  return t + (r === 0 ? "" : "" + r) + ze(" ", e[1].length + 2 + e[4].length);
}
var Vi = /^#*0*\.([0#]+)/,
  Gi = /\).*[0#]/,
  Yi = /\(###\) ###\\?-####/;
function _t(e) {
  for (var r = "", t, n = 0; n != e.length; ++n)
    switch ((t = e.charCodeAt(n))) {
      case 35:
        break;
      case 63:
        r += " ";
        break;
      case 48:
        r += "0";
        break;
      default:
        r += String.fromCharCode(t);
    }
  return r;
}
function N0(e, r) {
  var t = Math.pow(10, r);
  return "" + Math.round(e * t) / t;
}
function P0(e, r) {
  var t = e - Math.floor(e),
    n = Math.pow(10, r);
  return r < ("" + Math.round(t * n)).length ? 0 : Math.round(t * n);
}
function tc(e, r) {
  return r < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, r))).length
    ? 1
    : 0;
}
function rc(e) {
  return e < 2147483647 && e > -2147483648
    ? "" + (e >= 0 ? e | 0 : (e - 1) | 0)
    : "" + Math.floor(e);
}
function It(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Gi)) {
    var n = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? It("n", n, t) : "(" + It("n", n, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return Zo(e, r, t);
  if (r.indexOf("%") !== -1) return Jo(e, r, t);
  if (r.indexOf("E") !== -1) return Hi(r, t);
  if (r.charCodeAt(0) === 36)
    return "$" + It(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var a,
    i,
    s,
    l,
    o = Math.abs(t),
    f = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return f + Pr(o, r.length);
  if (r.match(/^[#?]+$/))
    return (
      (a = Pr(t, 0)),
      a === "0" && (a = ""),
      a.length > r.length ? a : _t(r.substr(0, r.length - a.length)) + a
    );
  if ((i = r.match(Wi))) return qo(i, o, f);
  if (r.match(/^#+0+$/)) return f + Pr(o, r.length - r.indexOf("0"));
  if ((i = r.match(Vi)))
    return (
      (a = N0(t, i[1].length)
        .replace(/^([^\.]+)$/, "$1." + _t(i[1]))
        .replace(/\.$/, "." + _t(i[1]))
        .replace(/\.(\d*)$/, function (m, u) {
          return "." + u + ze("0", _t(i[1]).length - u.length);
        })),
      r.indexOf("0.") !== -1 ? a : a.replace(/^0\./, ".")
    );
  if (((r = r.replace(/^#+([0.])/, "$1")), (i = r.match(/^(0*)\.(#*)$/))))
    return (
      f +
      N0(o, i[2].length)
        .replace(/\.(\d*[1-9])0*$/, ".$1")
        .replace(/^(-?\d*)$/, "$1.")
        .replace(/^0\./, i[1].length ? "0." : ".")
    );
  if ((i = r.match(/^#{1,3},##0(\.?)$/))) return f + fr(Pr(o, 0));
  if ((i = r.match(/^#,##0\.([#0]*0)$/)))
    return t < 0
      ? "-" + It(e, r, -t)
      : fr("" + (Math.floor(t) + tc(t, i[1].length))) +
          "." +
          Wt(P0(t, i[1].length), i[1].length);
  if ((i = r.match(/^#,#*,#0/))) return It(e, r.replace(/^#,#*,/, ""), t);
  if ((i = r.match(/^([0#]+)(\\?-([0#]+))+$/)))
    return (
      (a = Vr(It(e, r.replace(/[\\-]/g, ""), t))),
      (s = 0),
      Vr(
        Vr(r.replace(/\\/g, "")).replace(/[0#]/g, function (m) {
          return s < a.length ? a.charAt(s++) : m === "0" ? "0" : "";
        }),
      )
    );
  if (r.match(Yi))
    return (
      (a = It(e, "##########", t)),
      "(" + a.substr(0, 3) + ") " + a.substr(3, 3) + "-" + a.substr(6)
    );
  var c = "";
  if ((i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)))
    return (
      (s = Math.min(i[4].length, 7)),
      (l = Qn(o, Math.pow(10, s) - 1, !1)),
      (a = "" + f),
      (c = qt("n", i[1], l[1])),
      c.charAt(c.length - 1) == " " && (c = c.substr(0, c.length - 1) + "0"),
      (a += c + i[2] + "/" + i[3]),
      (c = Kn(l[2], s)),
      c.length < i[4].length &&
        (c = _t(i[4].substr(i[4].length - c.length)) + c),
      (a += c),
      a
    );
  if ((i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)))
    return (
      (s = Math.min(Math.max(i[1].length, i[4].length), 7)),
      (l = Qn(o, Math.pow(10, s) - 1, !0)),
      f +
        (l[0] || (l[1] ? "" : "0")) +
        " " +
        (l[1]
          ? qa(l[1], s) + i[2] + "/" + i[3] + Kn(l[2], s)
          : ze(" ", 2 * s + 1 + i[2].length + i[3].length))
    );
  if ((i = r.match(/^[#0?]+$/)))
    return (
      (a = Pr(t, 0)),
      r.length <= a.length ? a : _t(r.substr(0, r.length - a.length)) + a
    );
  if ((i = r.match(/^([#0?]+)\.([#0]+)$/))) {
    ((a = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1")),
      (s = a.indexOf(".")));
    var x = r.indexOf(".") - s,
      h = r.length - a.length - x;
    return _t(r.substr(0, x) + a + r.substr(r.length - h));
  }
  if ((i = r.match(/^00,000\.([#0]*0)$/)))
    return (
      (s = P0(t, i[1].length)),
      t < 0
        ? "-" + It(e, r, -t)
        : fr(rc(t))
            .replace(/^\d,\d{3}$/, "0$&")
            .replace(/^\d*$/, function (m) {
              return "00," + (m.length < 3 ? Wt(0, 3 - m.length) : "") + m;
            }) +
          "." +
          Wt(s, i[1].length)
    );
  switch (r) {
    case "###,##0.00":
      return It(e, "#,##0.00", t);
    case "###,###":
    case "##,###":
    case "#,###":
      var d = fr(Pr(o, 0));
      return d !== "0" ? f + d : "";
    case "###,###.00":
      return It(e, "###,##0.00", t).replace(/^0\./, ".");
    case "#,###.00":
      return It(e, "#,##0.00", t).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + r + "|");
}
function nc(e, r, t) {
  for (var n = r.length - 1; r.charCodeAt(n - 1) === 44;) --n;
  return qt(e, r.substr(0, n), t / Math.pow(10, 3 * (r.length - n)));
}
function ac(e, r, t) {
  var n = r.replace(Ui, ""),
    a = r.length - n.length;
  return qt(e, n, t * Math.pow(10, 2 * a)) + ze("%", a);
}
function $i(e, r) {
  var t,
    n = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + $i(e, -r);
    var a = e.indexOf(".");
    a === -1 && (a = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % a;
    if (
      (i < 0 && (i += a),
      (t = (r / Math.pow(10, i)).toPrecision(n + 1 + ((a + i) % a))),
      !t.match(/[Ee]/))
    ) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      (t.indexOf(".") === -1
        ? (t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i))
        : (t += "E+" + (s - i)),
        (t = t.replace(/\+-/, "-")));
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (l, o, f, c) {
      return o + f + c.substr(0, (a + i) % a) + "." + c.substr(i) + "E";
    });
  } else t = r.toExponential(n);
  return (
    e.match(/E\+00$/) &&
      t.match(/e[+-]\d$/) &&
      (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)),
    e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")),
    t.replace("e", "E")
  );
}
function zt(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Gi)) {
    var n = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? zt("n", n, t) : "(" + zt("n", n, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return nc(e, r, t);
  if (r.indexOf("%") !== -1) return ac(e, r, t);
  if (r.indexOf("E") !== -1) return $i(r, t);
  if (r.charCodeAt(0) === 36)
    return "$" + zt(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var a,
    i,
    s,
    l,
    o = Math.abs(t),
    f = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return f + Wt(o, r.length);
  if (r.match(/^[#?]+$/))
    return (
      (a = "" + t),
      t === 0 && (a = ""),
      a.length > r.length ? a : _t(r.substr(0, r.length - a.length)) + a
    );
  if ((i = r.match(Wi))) return ec(i, o, f);
  if (r.match(/^#+0+$/)) return f + Wt(o, r.length - r.indexOf("0"));
  if ((i = r.match(Vi)))
    return (
      (a = ("" + t)
        .replace(/^([^\.]+)$/, "$1." + _t(i[1]))
        .replace(/\.$/, "." + _t(i[1]))),
      (a = a.replace(/\.(\d*)$/, function (m, u) {
        return "." + u + ze("0", _t(i[1]).length - u.length);
      })),
      r.indexOf("0.") !== -1 ? a : a.replace(/^0\./, ".")
    );
  if (((r = r.replace(/^#+([0.])/, "$1")), (i = r.match(/^(0*)\.(#*)$/))))
    return (
      f +
      ("" + o)
        .replace(/\.(\d*[1-9])0*$/, ".$1")
        .replace(/^(-?\d*)$/, "$1.")
        .replace(/^0\./, i[1].length ? "0." : ".")
    );
  if ((i = r.match(/^#{1,3},##0(\.?)$/))) return f + fr("" + o);
  if ((i = r.match(/^#,##0\.([#0]*0)$/)))
    return t < 0 ? "-" + zt(e, r, -t) : fr("" + t) + "." + ze("0", i[1].length);
  if ((i = r.match(/^#,#*,#0/))) return zt(e, r.replace(/^#,#*,/, ""), t);
  if ((i = r.match(/^([0#]+)(\\?-([0#]+))+$/)))
    return (
      (a = Vr(zt(e, r.replace(/[\\-]/g, ""), t))),
      (s = 0),
      Vr(
        Vr(r.replace(/\\/g, "")).replace(/[0#]/g, function (m) {
          return s < a.length ? a.charAt(s++) : m === "0" ? "0" : "";
        }),
      )
    );
  if (r.match(Yi))
    return (
      (a = zt(e, "##########", t)),
      "(" + a.substr(0, 3) + ") " + a.substr(3, 3) + "-" + a.substr(6)
    );
  var c = "";
  if ((i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)))
    return (
      (s = Math.min(i[4].length, 7)),
      (l = Qn(o, Math.pow(10, s) - 1, !1)),
      (a = "" + f),
      (c = qt("n", i[1], l[1])),
      c.charAt(c.length - 1) == " " && (c = c.substr(0, c.length - 1) + "0"),
      (a += c + i[2] + "/" + i[3]),
      (c = Kn(l[2], s)),
      c.length < i[4].length &&
        (c = _t(i[4].substr(i[4].length - c.length)) + c),
      (a += c),
      a
    );
  if ((i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)))
    return (
      (s = Math.min(Math.max(i[1].length, i[4].length), 7)),
      (l = Qn(o, Math.pow(10, s) - 1, !0)),
      f +
        (l[0] || (l[1] ? "" : "0")) +
        " " +
        (l[1]
          ? qa(l[1], s) + i[2] + "/" + i[3] + Kn(l[2], s)
          : ze(" ", 2 * s + 1 + i[2].length + i[3].length))
    );
  if ((i = r.match(/^[#0?]+$/)))
    return (
      (a = "" + t),
      r.length <= a.length ? a : _t(r.substr(0, r.length - a.length)) + a
    );
  if ((i = r.match(/^([#0]+)\.([#0]+)$/))) {
    ((a = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1")),
      (s = a.indexOf(".")));
    var x = r.indexOf(".") - s,
      h = r.length - a.length - x;
    return _t(r.substr(0, x) + a + r.substr(r.length - h));
  }
  if ((i = r.match(/^00,000\.([#0]*0)$/)))
    return t < 0
      ? "-" + zt(e, r, -t)
      : fr("" + t)
          .replace(/^\d,\d{3}$/, "0$&")
          .replace(/^\d*$/, function (m) {
            return "00," + (m.length < 3 ? Wt(0, 3 - m.length) : "") + m;
          }) +
          "." +
          Wt(0, i[1].length);
  switch (r) {
    case "###,###":
    case "##,###":
    case "#,###":
      var d = fr("" + o);
      return d !== "0" ? f + d : "";
    default:
      if (r.match(/\.[0#?]*$/))
        return (
          zt(e, r.slice(0, r.lastIndexOf(".")), t) +
          _t(r.slice(r.lastIndexOf(".")))
        );
  }
  throw new Error("unsupported format |" + r + "|");
}
function qt(e, r, t) {
  return (t | 0) === t ? zt(e, r, t) : It(e, r, t);
}
function ic(e) {
  for (var r = [], t = !1, n = 0, a = 0; n < e.length; ++n)
    switch (e.charCodeAt(n)) {
      case 34:
        t = !t;
        break;
      case 95:
      case 42:
      case 92:
        ++n;
        break;
      case 59:
        ((r[r.length] = e.substr(a, n - a)), (a = n + 1));
    }
  if (((r[r.length] = e.substr(a)), t === !0))
    throw new Error("Format |" + e + "| unterminated string ");
  return r;
}
var zi = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function Xi(e) {
  for (var r = 0, t = "", n = ""; r < e.length;)
    switch ((t = e.charAt(r))) {
      case "G":
        (jn(e, r) && (r += 6), r++);
        break;
      case '"':
        for (; e.charCodeAt(++r) !== 34 && r < e.length;);
        ++r;
        break;
      case "\\":
        r += 2;
        break;
      case "_":
        r += 2;
        break;
      case "@":
        ++r;
        break;
      case "B":
      case "b":
        if (e.charAt(r + 1) === "1" || e.charAt(r + 1) === "2") return !0;
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        return !0;
      case "A":
      case "a":
      case "上":
        if (
          e.substr(r, 3).toUpperCase() === "A/P" ||
          e.substr(r, 5).toUpperCase() === "AM/PM" ||
          e.substr(r, 5).toUpperCase() === "上午/下午"
        )
          return !0;
        ++r;
        break;
      case "[":
        for (n = t; e.charAt(r++) !== "]" && r < e.length;) n += e.charAt(r);
        if (n.match(zi)) return !0;
        break;
      case ".":
      case "0":
      case "#":
        for (
          ;
          r < e.length &&
          ("0#?.,E+-%".indexOf((t = e.charAt(++r))) > -1 ||
            (t == "\\" &&
              e.charAt(r + 1) == "-" &&
              "0#".indexOf(e.charAt(r + 2)) > -1));
        );
        break;
      case "?":
        for (; e.charAt(++r) === t;);
        break;
      case "*":
        (++r, (e.charAt(r) == " " || e.charAt(r) == "*") && ++r);
        break;
      case "(":
      case ")":
        ++r;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (; r < e.length && "0123456789".indexOf(e.charAt(++r)) > -1;);
        break;
      case " ":
        ++r;
        break;
      default:
        ++r;
        break;
    }
  return !1;
}
function sc(e, r, t, n) {
  for (
    var a = [], i = "", s = 0, l = "", o = "t", f, c, x, h = "H";
    s < e.length;
  )
    switch ((l = e.charAt(s))) {
      case "G":
        if (!jn(e, s))
          throw new Error("unrecognized character " + l + " in " + e);
        ((a[a.length] = { t: "G", v: "General" }), (s += 7));
        break;
      case '"':
        for (i = ""; (x = e.charCodeAt(++s)) !== 34 && s < e.length;)
          i += String.fromCharCode(x);
        ((a[a.length] = { t: "t", v: i }), ++s);
        break;
      case "\\":
        var d = e.charAt(++s),
          m = d === "(" || d === ")" ? d : "t";
        ((a[a.length] = { t: m, v: d }), ++s);
        break;
      case "_":
        ((a[a.length] = { t: "t", v: " " }), (s += 2));
        break;
      case "@":
        ((a[a.length] = { t: "T", v: r }), ++s);
        break;
      case "B":
      case "b":
        if (e.charAt(s + 1) === "1" || e.charAt(s + 1) === "2") {
          if (f == null && ((f = Rn(r, t, e.charAt(s + 1) === "2")), f == null))
            return "";
          ((a[a.length] = { t: "X", v: e.substr(s, 2) }), (o = l), (s += 2));
          break;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
        l = l.toLowerCase();
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        if (r < 0 || (f == null && ((f = Rn(r, t)), f == null))) return "";
        for (i = l; ++s < e.length && e.charAt(s).toLowerCase() === l;) i += l;
        (l === "m" && o.toLowerCase() === "h" && (l = "M"),
          l === "h" && (l = h),
          (a[a.length] = { t: l, v: i }),
          (o = l));
        break;
      case "A":
      case "a":
      case "上":
        var u = { t: l, v: l };
        if (
          (f == null && (f = Rn(r, t)),
          e.substr(s, 3).toUpperCase() === "A/P"
            ? (f != null && (u.v = f.H >= 12 ? "P" : "A"),
              (u.t = "T"),
              (h = "h"),
              (s += 3))
            : e.substr(s, 5).toUpperCase() === "AM/PM"
              ? (f != null && (u.v = f.H >= 12 ? "PM" : "AM"),
                (u.t = "T"),
                (s += 5),
                (h = "h"))
              : e.substr(s, 5).toUpperCase() === "上午/下午"
                ? (f != null && (u.v = f.H >= 12 ? "下午" : "上午"),
                  (u.t = "T"),
                  (s += 5),
                  (h = "h"))
                : ((u.t = "t"), ++s),
          f == null && u.t === "T")
        )
          return "";
        ((a[a.length] = u), (o = l));
        break;
      case "[":
        for (i = l; e.charAt(s++) !== "]" && s < e.length;) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(zi)) {
          if (f == null && ((f = Rn(r, t)), f == null)) return "";
          ((a[a.length] = { t: "Z", v: i.toLowerCase() }), (o = i.charAt(1)));
        } else
          i.indexOf("$") > -1 &&
            ((i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$"),
            Xi(e) || (a[a.length] = { t: "t", v: i }));
        break;
      case ".":
        if (f != null) {
          for (i = l; ++s < e.length && (l = e.charAt(s)) === "0";) i += l;
          a[a.length] = { t: "s", v: i };
          break;
        }
      case "0":
      case "#":
        for (
          i = l;
          ++s < e.length && "0#?.,E+-%".indexOf((l = e.charAt(s))) > -1;
        )
          i += l;
        a[a.length] = { t: "n", v: i };
        break;
      case "?":
        for (i = l; e.charAt(++s) === l;) i += l;
        ((a[a.length] = { t: l, v: i }), (o = l));
        break;
      case "*":
        (++s, (e.charAt(s) == " " || e.charAt(s) == "*") && ++s);
        break;
      case "(":
      case ")":
        ((a[a.length] = { t: n === 1 ? "t" : l, v: l }), ++s);
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (i = l; s < e.length && "0123456789".indexOf(e.charAt(++s)) > -1;)
          i += e.charAt(s);
        a[a.length] = { t: "D", v: i };
        break;
      case " ":
        ((a[a.length] = { t: l, v: l }), ++s);
        break;
      case "$":
        ((a[a.length] = { t: "t", v: "$" }), ++s);
        break;
      default:
        if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(l) === -1)
          throw new Error("unrecognized character " + l + " in " + e);
        ((a[a.length] = { t: "t", v: l }), ++s);
        break;
    }
  var v = 0,
    T = 0,
    y;
  for (s = a.length - 1, o = "t"; s >= 0; --s)
    switch (a[s].t) {
      case "h":
      case "H":
        ((a[s].t = h), (o = "h"), v < 1 && (v = 1));
        break;
      case "s":
        ((y = a[s].v.match(/\.0+$/)) && (T = Math.max(T, y[0].length - 1)),
          v < 3 && (v = 3));
      case "d":
      case "y":
      case "M":
      case "e":
        o = a[s].t;
        break;
      case "m":
        o === "s" && ((a[s].t = "M"), v < 2 && (v = 2));
        break;
      case "X":
        break;
      case "Z":
        (v < 1 && a[s].v.match(/[Hh]/) && (v = 1),
          v < 2 && a[s].v.match(/[Mm]/) && (v = 2),
          v < 3 && a[s].v.match(/[Ss]/) && (v = 3));
    }
  switch (v) {
    case 0:
      break;
    case 1:
      (f.u >= 0.5 && ((f.u = 0), ++f.S),
        f.S >= 60 && ((f.S = 0), ++f.M),
        f.M >= 60 && ((f.M = 0), ++f.H));
      break;
    case 2:
      (f.u >= 0.5 && ((f.u = 0), ++f.S), f.S >= 60 && ((f.S = 0), ++f.M));
      break;
  }
  var b = "",
    D;
  for (s = 0; s < a.length; ++s)
    switch (a[s].t) {
      case "t":
      case "T":
      case " ":
      case "D":
        break;
      case "X":
        ((a[s].v = ""), (a[s].t = ";"));
        break;
      case "d":
      case "m":
      case "y":
      case "h":
      case "H":
      case "M":
      case "s":
      case "e":
      case "b":
      case "Z":
        ((a[s].v = Qo(a[s].t.charCodeAt(0), a[s].v, f, T)), (a[s].t = "t"));
        break;
      case "n":
      case "?":
        for (
          D = s + 1;
          a[D] != null &&
          ((l = a[D].t) === "?" ||
            l === "D" ||
            ((l === " " || l === "t") &&
              a[D + 1] != null &&
              (a[D + 1].t === "?" ||
                (a[D + 1].t === "t" && a[D + 1].v === "/"))) ||
            (a[s].t === "(" && (l === " " || l === "n" || l === ")")) ||
            (l === "t" &&
              (a[D].v === "/" ||
                (a[D].v === " " && a[D + 1] != null && a[D + 1].t == "?"))));
        )
          ((a[s].v += a[D].v), (a[D] = { v: "", t: ";" }), ++D);
        ((b += a[s].v), (s = D - 1));
        break;
      case "G":
        ((a[s].t = "t"), (a[s].v = Ha(r, t)));
        break;
    }
  var L = "",
    U,
    w;
  if (b.length > 0) {
    (b.charCodeAt(0) == 40
      ? ((U = r < 0 && b.charCodeAt(0) === 45 ? -r : r), (w = qt("n", b, U)))
      : ((U = r < 0 && n > 1 ? -r : r),
        (w = qt("n", b, U)),
        U < 0 &&
          a[0] &&
          a[0].t == "t" &&
          ((w = w.substr(1)), (a[0].v = "-" + a[0].v))),
      (D = w.length - 1));
    var F = a.length;
    for (s = 0; s < a.length; ++s)
      if (a[s] != null && a[s].t != "t" && a[s].v.indexOf(".") > -1) {
        F = s;
        break;
      }
    var k = a.length;
    if (F === a.length && w.indexOf("E") === -1) {
      for (s = a.length - 1; s >= 0; --s)
        a[s] == null ||
          "n?".indexOf(a[s].t) === -1 ||
          (D >= a[s].v.length - 1
            ? ((D -= a[s].v.length), (a[s].v = w.substr(D + 1, a[s].v.length)))
            : D < 0
              ? (a[s].v = "")
              : ((a[s].v = w.substr(0, D + 1)), (D = -1)),
          (a[s].t = "t"),
          (k = s));
      D >= 0 && k < a.length && (a[k].v = w.substr(0, D + 1) + a[k].v);
    } else if (F !== a.length && w.indexOf("E") === -1) {
      for (D = w.indexOf(".") - 1, s = F; s >= 0; --s)
        if (!(a[s] == null || "n?".indexOf(a[s].t) === -1)) {
          for (
            c =
              a[s].v.indexOf(".") > -1 && s === F
                ? a[s].v.indexOf(".") - 1
                : a[s].v.length - 1,
              L = a[s].v.substr(c + 1);
            c >= 0;
            --c
          )
            D >= 0 &&
              (a[s].v.charAt(c) === "0" || a[s].v.charAt(c) === "#") &&
              (L = w.charAt(D--) + L);
          ((a[s].v = L), (a[s].t = "t"), (k = s));
        }
      for (
        D >= 0 && k < a.length && (a[k].v = w.substr(0, D + 1) + a[k].v),
          D = w.indexOf(".") + 1,
          s = F;
        s < a.length;
        ++s
      )
        if (!(a[s] == null || ("n?(".indexOf(a[s].t) === -1 && s !== F))) {
          for (
            c =
              a[s].v.indexOf(".") > -1 && s === F ? a[s].v.indexOf(".") + 1 : 0,
              L = a[s].v.substr(0, c);
            c < a[s].v.length;
            ++c
          )
            D < w.length && (L += w.charAt(D++));
          ((a[s].v = L), (a[s].t = "t"), (k = s));
        }
    }
  }
  for (s = 0; s < a.length; ++s)
    a[s] != null &&
      "n?".indexOf(a[s].t) > -1 &&
      ((U = n > 1 && r < 0 && s > 0 && a[s - 1].v === "-" ? -r : r),
      (a[s].v = qt(a[s].t, a[s].v, U)),
      (a[s].t = "t"));
  var W = "";
  for (s = 0; s !== a.length; ++s) a[s] != null && (W += a[s].v);
  return W;
}
var L0 = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function B0(e, r) {
  if (r == null) return !1;
  var t = parseFloat(r[2]);
  switch (r[1]) {
    case "=":
      if (e == t) return !0;
      break;
    case ">":
      if (e > t) return !0;
      break;
    case "<":
      if (e < t) return !0;
      break;
    case "<>":
      if (e != t) return !0;
      break;
    case ">=":
      if (e >= t) return !0;
      break;
    case "<=":
      if (e <= t) return !0;
      break;
  }
  return !1;
}
function lc(e, r) {
  var t = ic(e),
    n = t.length,
    a = t[n - 1].indexOf("@");
  if ((n < 4 && a > -1 && --n, t.length > 4))
    throw new Error("cannot find right format for |" + t.join("|") + "|");
  if (typeof r != "number")
    return [4, t.length === 4 || a > -1 ? t[t.length - 1] : "@"];
  switch (t.length) {
    case 1:
      t =
        a > -1
          ? ["General", "General", "General", t[0]]
          : [t[0], t[0], t[0], "@"];
      break;
    case 2:
      t = a > -1 ? [t[0], t[0], t[0], t[1]] : [t[0], t[1], t[0], "@"];
      break;
    case 3:
      t = a > -1 ? [t[0], t[1], t[0], t[2]] : [t[0], t[1], t[2], "@"];
      break;
  }
  var i = r > 0 ? t[0] : r < 0 ? t[1] : t[2];
  if (t[0].indexOf("[") === -1 && t[1].indexOf("[") === -1) return [n, i];
  if (t[0].match(/\[[=<>]/) != null || t[1].match(/\[[=<>]/) != null) {
    var s = t[0].match(L0),
      l = t[1].match(L0);
    return B0(r, s)
      ? [n, t[0]]
      : B0(r, l)
        ? [n, t[1]]
        : [n, t[s != null && l != null ? 2 : 1]];
  }
  return [n, i];
}
function hr(e, r, t) {
  t == null && (t = {});
  var n = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && t.dateNF ? (n = t.dateNF) : (n = e);
      break;
    case "number":
      (e == 14 && t.dateNF
        ? (n = t.dateNF)
        : (n = (t.table != null ? t.table : Xe)[e]),
        n == null && (n = (t.table && t.table[R0[e]]) || Xe[R0[e]]),
        n == null && (n = Vo[e] || "General"));
      break;
  }
  if (jn(n, 0)) return Ha(r, t);
  r instanceof Date && (r = Mi(r, t.date1904));
  var a = lc(n, r);
  if (jn(a[1])) return Ha(r, t);
  if (r === !0) r = "TRUE";
  else if (r === !1) r = "FALSE";
  else if (r === "" || r == null) return "";
  return sc(a[1], r, t, a[0]);
}
function Ki(e, r) {
  if (typeof r != "number") {
    r = +r || -1;
    for (var t = 0; t < 392; ++t) {
      if (Xe[t] == null) {
        r < 0 && (r = t);
        continue;
      }
      if (Xe[t] == e) {
        r = t;
        break;
      }
    }
    r < 0 && (r = 391);
  }
  return ((Xe[r] = e), r);
}
function ha(e) {
  for (var r = 0; r != 392; ++r) e[r] !== void 0 && Ki(e[r], r);
}
function da() {
  Xe = Wo();
}
var ji = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function fc(e) {
  var r = typeof e == "number" ? Xe[e] : e;
  return ((r = r.replace(ji, "(\\d+)")), new RegExp("^" + r + "$"));
}
function oc(e, r, t) {
  var n = -1,
    a = -1,
    i = -1,
    s = -1,
    l = -1,
    o = -1;
  ((r.match(ji) || []).forEach(function (x, h) {
    var d = parseInt(t[h + 1], 10);
    switch (x.toLowerCase().charAt(0)) {
      case "y":
        n = d;
        break;
      case "d":
        i = d;
        break;
      case "h":
        s = d;
        break;
      case "s":
        o = d;
        break;
      case "m":
        s >= 0 ? (l = d) : (a = d);
        break;
    }
  }),
    o >= 0 && l == -1 && a >= 0 && ((l = a), (a = -1)));
  var f =
    ("" + (n >= 0 ? n : new Date().getFullYear())).slice(-4) +
    "-" +
    ("00" + (a >= 1 ? a : 1)).slice(-2) +
    "-" +
    ("00" + (i >= 1 ? i : 1)).slice(-2);
  (f.length == 7 && (f = "0" + f), f.length == 8 && (f = "20" + f));
  var c =
    ("00" + (s >= 0 ? s : 0)).slice(-2) +
    ":" +
    ("00" + (l >= 0 ? l : 0)).slice(-2) +
    ":" +
    ("00" + (o >= 0 ? o : 0)).slice(-2);
  return s == -1 && l == -1 && o == -1
    ? f
    : n == -1 && a == -1 && i == -1
      ? c
      : f + "T" + c;
}
var cc = (function () {
    var e = {};
    e.version = "1.2.0";
    function r() {
      for (var w = 0, F = new Array(256), k = 0; k != 256; ++k)
        ((w = k),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (w = w & 1 ? -306674912 ^ (w >>> 1) : w >>> 1),
          (F[k] = w));
      return typeof Int32Array < "u" ? new Int32Array(F) : F;
    }
    var t = r();
    function n(w) {
      var F = 0,
        k = 0,
        W = 0,
        G = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
      for (W = 0; W != 256; ++W) G[W] = w[W];
      for (W = 0; W != 256; ++W)
        for (k = w[W], F = 256 + W; F < 4096; F += 256)
          k = G[F] = (k >>> 8) ^ w[k & 255];
      var Y = [];
      for (W = 1; W != 16; ++W)
        Y[W - 1] =
          typeof Int32Array < "u"
            ? G.subarray(W * 256, W * 256 + 256)
            : G.slice(W * 256, W * 256 + 256);
      return Y;
    }
    var a = n(t),
      i = a[0],
      s = a[1],
      l = a[2],
      o = a[3],
      f = a[4],
      c = a[5],
      x = a[6],
      h = a[7],
      d = a[8],
      m = a[9],
      u = a[10],
      v = a[11],
      T = a[12],
      y = a[13],
      b = a[14];
    function D(w, F) {
      for (var k = F ^ -1, W = 0, G = w.length; W < G;)
        k = (k >>> 8) ^ t[(k ^ w.charCodeAt(W++)) & 255];
      return ~k;
    }
    function L(w, F) {
      for (var k = F ^ -1, W = w.length - 15, G = 0; G < W;)
        k =
          b[w[G++] ^ (k & 255)] ^
          y[w[G++] ^ ((k >> 8) & 255)] ^
          T[w[G++] ^ ((k >> 16) & 255)] ^
          v[w[G++] ^ (k >>> 24)] ^
          u[w[G++]] ^
          m[w[G++]] ^
          d[w[G++]] ^
          h[w[G++]] ^
          x[w[G++]] ^
          c[w[G++]] ^
          f[w[G++]] ^
          o[w[G++]] ^
          l[w[G++]] ^
          s[w[G++]] ^
          i[w[G++]] ^
          t[w[G++]];
      for (W += 15; G < W;) k = (k >>> 8) ^ t[(k ^ w[G++]) & 255];
      return ~k;
    }
    function U(w, F) {
      for (var k = F ^ -1, W = 0, G = w.length, Y = 0, ae = 0; W < G;)
        ((Y = w.charCodeAt(W++)),
          Y < 128
            ? (k = (k >>> 8) ^ t[(k ^ Y) & 255])
            : Y < 2048
              ? ((k = (k >>> 8) ^ t[(k ^ (192 | ((Y >> 6) & 31))) & 255]),
                (k = (k >>> 8) ^ t[(k ^ (128 | (Y & 63))) & 255]))
              : Y >= 55296 && Y < 57344
                ? ((Y = (Y & 1023) + 64),
                  (ae = w.charCodeAt(W++) & 1023),
                  (k = (k >>> 8) ^ t[(k ^ (240 | ((Y >> 8) & 7))) & 255]),
                  (k = (k >>> 8) ^ t[(k ^ (128 | ((Y >> 2) & 63))) & 255]),
                  (k =
                    (k >>> 8) ^
                    t[(k ^ (128 | ((ae >> 6) & 15) | ((Y & 3) << 4))) & 255]),
                  (k = (k >>> 8) ^ t[(k ^ (128 | (ae & 63))) & 255]))
                : ((k = (k >>> 8) ^ t[(k ^ (224 | ((Y >> 12) & 15))) & 255]),
                  (k = (k >>> 8) ^ t[(k ^ (128 | ((Y >> 6) & 63))) & 255]),
                  (k = (k >>> 8) ^ t[(k ^ (128 | (Y & 63))) & 255])));
      return ~k;
    }
    return ((e.table = t), (e.bstr = D), (e.buf = L), (e.str = U), e);
  })(),
  Ue = (function () {
    var r = {};
    r.version = "1.2.1";
    function t(p, A) {
      for (
        var g = p.split("/"),
          _ = A.split("/"),
          E = 0,
          S = 0,
          N = Math.min(g.length, _.length);
        E < N;
        ++E
      ) {
        if ((S = g[E].length - _[E].length)) return S;
        if (g[E] != _[E]) return g[E] < _[E] ? -1 : 1;
      }
      return g.length - _.length;
    }
    function n(p) {
      if (p.charAt(p.length - 1) == "/")
        return p.slice(0, -1).indexOf("/") === -1 ? p : n(p.slice(0, -1));
      var A = p.lastIndexOf("/");
      return A === -1 ? p : p.slice(0, A + 1);
    }
    function a(p) {
      if (p.charAt(p.length - 1) == "/") return a(p.slice(0, -1));
      var A = p.lastIndexOf("/");
      return A === -1 ? p : p.slice(A + 1);
    }
    function i(p, A) {
      typeof A == "string" && (A = new Date(A));
      var g = A.getHours();
      ((g = (g << 6) | A.getMinutes()),
        (g = (g << 5) | (A.getSeconds() >>> 1)),
        p.write_shift(2, g));
      var _ = A.getFullYear() - 1980;
      ((_ = (_ << 4) | (A.getMonth() + 1)),
        (_ = (_ << 5) | A.getDate()),
        p.write_shift(2, _));
    }
    function s(p) {
      var A = p.read_shift(2) & 65535,
        g = p.read_shift(2) & 65535,
        _ = new Date(),
        E = g & 31;
      g >>>= 5;
      var S = g & 15;
      ((g >>>= 4),
        _.setMilliseconds(0),
        _.setFullYear(g + 1980),
        _.setMonth(S - 1),
        _.setDate(E));
      var N = A & 31;
      A >>>= 5;
      var V = A & 63;
      return (
        (A >>>= 6),
        _.setHours(A),
        _.setMinutes(V),
        _.setSeconds(N << 1),
        _
      );
    }
    function l(p) {
      Ct(p, 0);
      for (var A = {}, g = 0; p.l <= p.length - 4;) {
        var _ = p.read_shift(2),
          E = p.read_shift(2),
          S = p.l + E,
          N = {};
        switch (_) {
          case 21589:
            ((g = p.read_shift(1)),
              g & 1 && (N.mtime = p.read_shift(4)),
              E > 5 &&
                (g & 2 && (N.atime = p.read_shift(4)),
                g & 4 && (N.ctime = p.read_shift(4))),
              N.mtime && (N.mt = new Date(N.mtime * 1e3)));
            break;
        }
        ((p.l = S), (A[_] = N));
      }
      return A;
    }
    var o;
    function f() {
      return o || (o = {});
    }
    function c(p, A) {
      if (p[0] == 80 && p[1] == 75) return _e(p, A);
      if ((p[0] | 32) == 109 && (p[1] | 32) == 105) return Tl(p, A);
      if (p.length < 512)
        throw new Error("CFB file size " + p.length + " < 512");
      var g = 3,
        _ = 512,
        E = 0,
        S = 0,
        N = 0,
        V = 0,
        R = 0,
        P = [],
        B = p.slice(0, 512);
      Ct(B, 0);
      var Z = x(B);
      switch (((g = Z[0]), g)) {
        case 3:
          _ = 512;
          break;
        case 4:
          _ = 4096;
          break;
        case 0:
          if (Z[1] == 0) return _e(p, A);
        default:
          throw new Error("Major Version: Expected 3 or 4 saw " + g);
      }
      _ !== 512 && ((B = p.slice(0, _)), Ct(B, 28));
      var ie = p.slice(0, _);
      h(B, g);
      var oe = B.read_shift(4, "i");
      if (g === 3 && oe !== 0)
        throw new Error("# Directory Sectors: Expected 0 saw " + oe);
      ((B.l += 4),
        (N = B.read_shift(4, "i")),
        (B.l += 4),
        B.chk("00100000", "Mini Stream Cutoff Size: "),
        (V = B.read_shift(4, "i")),
        (E = B.read_shift(4, "i")),
        (R = B.read_shift(4, "i")),
        (S = B.read_shift(4, "i")));
      for (
        var q = -1, fe = 0;
        fe < 109 && ((q = B.read_shift(4, "i")), !(q < 0));
        ++fe
      )
        P[fe] = q;
      var we = d(p, _);
      v(R, S, we, _, P);
      var Ye = y(we, N, P, _);
      ((Ye[N].name = "!Directory"),
        E > 0 && V !== ae && (Ye[V].name = "!MiniFAT"),
        (Ye[P[0]].name = "!FAT"),
        (Ye.fat_addrs = P),
        (Ye.ssz = _));
      var $e = {},
        pt = [],
        Zr = [],
        qr = [];
      (b(N, Ye, we, pt, E, $e, Zr, V), m(Zr, qr, pt), pt.shift());
      var en = { FileIndex: Zr, FullPaths: qr };
      return (A && A.raw && (en.raw = { header: ie, sectors: we }), en);
    }
    function x(p) {
      if (p[p.l] == 80 && p[p.l + 1] == 75) return [0, 0];
      (p.chk(Ae, "Header Signature: "), (p.l += 16));
      var A = p.read_shift(2, "u");
      return [p.read_shift(2, "u"), A];
    }
    function h(p, A) {
      var g = 9;
      switch (((p.l += 2), (g = p.read_shift(2)))) {
        case 9:
          if (A != 3) throw new Error("Sector Shift: Expected 9 saw " + g);
          break;
        case 12:
          if (A != 4) throw new Error("Sector Shift: Expected 12 saw " + g);
          break;
        default:
          throw new Error("Sector Shift: Expected 9 or 12 saw " + g);
      }
      (p.chk("0600", "Mini Sector Shift: "),
        p.chk("000000000000", "Reserved: "));
    }
    function d(p, A) {
      for (var g = Math.ceil(p.length / A) - 1, _ = [], E = 1; E < g; ++E)
        _[E - 1] = p.slice(E * A, (E + 1) * A);
      return ((_[g - 1] = p.slice(g * A)), _);
    }
    function m(p, A, g) {
      for (
        var _ = 0, E = 0, S = 0, N = 0, V = 0, R = g.length, P = [], B = [];
        _ < R;
        ++_
      )
        ((P[_] = B[_] = _), (A[_] = g[_]));
      for (; V < B.length; ++V)
        ((_ = B[V]),
          (E = p[_].L),
          (S = p[_].R),
          (N = p[_].C),
          P[_] === _ &&
            (E !== -1 && P[E] !== E && (P[_] = P[E]),
            S !== -1 && P[S] !== S && (P[_] = P[S])),
          N !== -1 && (P[N] = _),
          E !== -1 &&
            _ != P[_] &&
            ((P[E] = P[_]), B.lastIndexOf(E) < V && B.push(E)),
          S !== -1 &&
            _ != P[_] &&
            ((P[S] = P[_]), B.lastIndexOf(S) < V && B.push(S)));
      for (_ = 1; _ < R; ++_)
        P[_] === _ &&
          (S !== -1 && P[S] !== S
            ? (P[_] = P[S])
            : E !== -1 && P[E] !== E && (P[_] = P[E]));
      for (_ = 1; _ < R; ++_)
        if (p[_].type !== 0) {
          if (((V = _), V != P[V]))
            do ((V = P[V]), (A[_] = A[V] + "/" + A[_]));
            while (V !== 0 && P[V] !== -1 && V != P[V]);
          P[_] = -1;
        }
      for (A[0] += "/", _ = 1; _ < R; ++_) p[_].type !== 2 && (A[_] += "/");
    }
    function u(p, A, g) {
      for (var _ = p.start, E = p.size, S = [], N = _; g && E > 0 && N >= 0;)
        (S.push(A.slice(N * Y, N * Y + Y)), (E -= Y), (N = Tr(g, N * 4)));
      return S.length === 0 ? H(0) : ft(S).slice(0, p.size);
    }
    function v(p, A, g, _, E) {
      var S = ae;
      if (p === ae) {
        if (A !== 0) throw new Error("DIFAT chain shorter than expected");
      } else if (p !== -1) {
        var N = g[p],
          V = (_ >>> 2) - 1;
        if (!N) return;
        for (var R = 0; R < V && (S = Tr(N, R * 4)) !== ae; ++R) E.push(S);
        v(Tr(N, _ - 4), A - 1, g, _, E);
      }
    }
    function T(p, A, g, _, E) {
      var S = [],
        N = [];
      E || (E = []);
      var V = _ - 1,
        R = 0,
        P = 0;
      for (R = A; R >= 0;) {
        ((E[R] = !0), (S[S.length] = R), N.push(p[R]));
        var B = g[Math.floor((R * 4) / _)];
        if (((P = (R * 4) & V), _ < 4 + P))
          throw new Error("FAT boundary crossed: " + R + " 4 " + _);
        if (!p[B]) break;
        R = Tr(p[B], P);
      }
      return { nodes: S, data: $0([N]) };
    }
    function y(p, A, g, _) {
      var E = p.length,
        S = [],
        N = [],
        V = [],
        R = [],
        P = _ - 1,
        B = 0,
        Z = 0,
        ie = 0,
        oe = 0;
      for (B = 0; B < E; ++B)
        if (((V = []), (ie = B + A), ie >= E && (ie -= E), !N[ie])) {
          R = [];
          var q = [];
          for (Z = ie; Z >= 0;) {
            ((q[Z] = !0), (N[Z] = !0), (V[V.length] = Z), R.push(p[Z]));
            var fe = g[Math.floor((Z * 4) / _)];
            if (((oe = (Z * 4) & P), _ < 4 + oe))
              throw new Error("FAT boundary crossed: " + Z + " 4 " + _);
            if (!p[fe] || ((Z = Tr(p[fe], oe)), q[Z])) break;
          }
          S[ie] = { nodes: V, data: $0([R]) };
        }
      return S;
    }
    function b(p, A, g, _, E, S, N, V) {
      for (
        var R = 0, P = _.length ? 2 : 0, B = A[p].data, Z = 0, ie = 0, oe;
        Z < B.length;
        Z += 128
      ) {
        var q = B.slice(Z, Z + 128);
        (Ct(q, 64),
          (ie = q.read_shift(2)),
          (oe = i0(q, 0, ie - P)),
          _.push(oe));
        var fe = {
            name: oe,
            type: q.read_shift(1),
            color: q.read_shift(1),
            L: q.read_shift(4, "i"),
            R: q.read_shift(4, "i"),
            C: q.read_shift(4, "i"),
            clsid: q.read_shift(16),
            state: q.read_shift(4, "i"),
            start: 0,
            size: 0,
          },
          we =
            q.read_shift(2) +
            q.read_shift(2) +
            q.read_shift(2) +
            q.read_shift(2);
        we !== 0 && (fe.ct = D(q, q.l - 8));
        var Ye =
          q.read_shift(2) + q.read_shift(2) + q.read_shift(2) + q.read_shift(2);
        (Ye !== 0 && (fe.mt = D(q, q.l - 8)),
          (fe.start = q.read_shift(4, "i")),
          (fe.size = q.read_shift(4, "i")),
          fe.size < 0 &&
            fe.start < 0 &&
            ((fe.size = fe.type = 0), (fe.start = ae), (fe.name = "")),
          fe.type === 5
            ? ((R = fe.start), E > 0 && R !== ae && (A[R].name = "!StreamData"))
            : fe.size >= 4096
              ? ((fe.storage = "fat"),
                A[fe.start] === void 0 &&
                  (A[fe.start] = T(g, fe.start, A.fat_addrs, A.ssz)),
                (A[fe.start].name = fe.name),
                (fe.content = A[fe.start].data.slice(0, fe.size)))
              : ((fe.storage = "minifat"),
                fe.size < 0
                  ? (fe.size = 0)
                  : R !== ae &&
                    fe.start !== ae &&
                    A[R] &&
                    (fe.content = u(fe, A[R].data, (A[V] || {}).data))),
          fe.content && Ct(fe.content, 0),
          (S[oe] = fe),
          N.push(fe));
      }
    }
    function D(p, A) {
      return new Date(
        ((kt(p, A + 4) / 1e7) * Math.pow(2, 32) +
          kt(p, A) / 1e7 -
          11644473600) *
          1e3,
      );
    }
    function L(p, A) {
      return (f(), c(o.readFileSync(p), A));
    }
    function U(p, A) {
      var g = A && A.type;
      switch (
        (g || (Ie && Buffer.isBuffer(p) && (g = "buffer")), g || "base64")
      ) {
        case "file":
          return L(p, A);
        case "base64":
          return c(Ht(rr(p)), A);
        case "binary":
          return c(Ht(p), A);
      }
      return c(p, A);
    }
    function w(p, A) {
      var g = A || {},
        _ = g.root || "Root Entry";
      if (
        (p.FullPaths || (p.FullPaths = []),
        p.FileIndex || (p.FileIndex = []),
        p.FullPaths.length !== p.FileIndex.length)
      )
        throw new Error("inconsistent CFB structure");
      (p.FullPaths.length === 0 &&
        ((p.FullPaths[0] = _ + "/"), (p.FileIndex[0] = { name: _, type: 5 })),
        g.CLSID && (p.FileIndex[0].clsid = g.CLSID),
        F(p));
    }
    function F(p) {
      var A = "Sh33tJ5";
      if (!Ue.find(p, "/" + A)) {
        var g = H(4);
        ((g[0] = 55),
          (g[1] = g[3] = 50),
          (g[2] = 54),
          p.FileIndex.push({
            name: A,
            type: 2,
            content: g,
            size: 4,
            L: 69,
            R: 69,
            C: 69,
          }),
          p.FullPaths.push(p.FullPaths[0] + A),
          k(p));
      }
    }
    function k(p, A) {
      w(p);
      for (var g = !1, _ = !1, E = p.FullPaths.length - 1; E >= 0; --E) {
        var S = p.FileIndex[E];
        switch (S.type) {
          case 0:
            _ ? (g = !0) : (p.FileIndex.pop(), p.FullPaths.pop());
            break;
          case 1:
          case 2:
          case 5:
            ((_ = !0),
              isNaN(S.R * S.L * S.C) && (g = !0),
              S.R > -1 && S.L > -1 && S.R == S.L && (g = !0));
            break;
          default:
            g = !0;
            break;
        }
      }
      if (!(!g && !A)) {
        var N = new Date(1987, 1, 19),
          V = 0,
          R = Object.create ? Object.create(null) : {},
          P = [];
        for (E = 0; E < p.FullPaths.length; ++E)
          ((R[p.FullPaths[E]] = !0),
            p.FileIndex[E].type !== 0 &&
              P.push([p.FullPaths[E], p.FileIndex[E]]));
        for (E = 0; E < P.length; ++E) {
          var B = n(P[E][0]);
          ((_ = R[B]),
            _ ||
              (P.push([
                B,
                {
                  name: a(B).replace("/", ""),
                  type: 1,
                  clsid: ye,
                  ct: N,
                  mt: N,
                  content: null,
                },
              ]),
              (R[B] = !0)));
        }
        for (
          P.sort(function (oe, q) {
            return t(oe[0], q[0]);
          }),
            p.FullPaths = [],
            p.FileIndex = [],
            E = 0;
          E < P.length;
          ++E
        )
          ((p.FullPaths[E] = P[E][0]), (p.FileIndex[E] = P[E][1]));
        for (E = 0; E < P.length; ++E) {
          var Z = p.FileIndex[E],
            ie = p.FullPaths[E];
          if (
            ((Z.name = a(ie).replace("/", "")),
            (Z.L = Z.R = Z.C = -(Z.color = 1)),
            (Z.size = Z.content ? Z.content.length : 0),
            (Z.start = 0),
            (Z.clsid = Z.clsid || ye),
            E === 0)
          )
            ((Z.C = P.length > 1 ? 1 : -1), (Z.size = 0), (Z.type = 5));
          else if (ie.slice(-1) == "/") {
            for (V = E + 1; V < P.length && n(p.FullPaths[V]) != ie; ++V);
            for (
              Z.C = V >= P.length ? -1 : V, V = E + 1;
              V < P.length && n(p.FullPaths[V]) != n(ie);
              ++V
            );
            ((Z.R = V >= P.length ? -1 : V), (Z.type = 1));
          } else
            (n(p.FullPaths[E + 1] || "") == n(ie) && (Z.R = E + 1),
              (Z.type = 2));
        }
      }
    }
    function W(p, A) {
      var g = A || {};
      if (g.fileType == "mad") return Al(p, g);
      switch ((k(p), g.fileType)) {
        case "zip":
          return Jr(p, g);
      }
      var _ = (function (oe) {
          for (var q = 0, fe = 0, we = 0; we < oe.FileIndex.length; ++we) {
            var Ye = oe.FileIndex[we];
            if (Ye.content) {
              var $e = Ye.content.length;
              $e > 0 &&
                ($e < 4096 ? (q += ($e + 63) >> 6) : (fe += ($e + 511) >> 9));
            }
          }
          for (
            var pt = (oe.FullPaths.length + 3) >> 2,
              Zr = (q + 7) >> 3,
              qr = (q + 127) >> 7,
              en = Zr + fe + pt + qr,
              _r = (en + 127) >> 7,
              Ea = _r <= 109 ? 0 : Math.ceil((_r - 109) / 127);
            (en + _r + Ea + 127) >> 7 > _r;
          )
            Ea = ++_r <= 109 ? 0 : Math.ceil((_r - 109) / 127);
          var Jt = [1, Ea, _r, qr, pt, fe, q, 0];
          return (
            (oe.FileIndex[0].size = q << 6),
            (Jt[7] =
              (oe.FileIndex[0].start =
                Jt[0] + Jt[1] + Jt[2] + Jt[3] + Jt[4] + Jt[5]) +
              ((Jt[6] + 7) >> 3)),
            Jt
          );
        })(p),
        E = H(_[7] << 9),
        S = 0,
        N = 0;
      {
        for (S = 0; S < 8; ++S) E.write_shift(1, pe[S]);
        for (S = 0; S < 8; ++S) E.write_shift(2, 0);
        for (
          E.write_shift(2, 62),
            E.write_shift(2, 3),
            E.write_shift(2, 65534),
            E.write_shift(2, 9),
            E.write_shift(2, 6),
            S = 0;
          S < 3;
          ++S
        )
          E.write_shift(2, 0);
        for (
          E.write_shift(4, 0),
            E.write_shift(4, _[2]),
            E.write_shift(4, _[0] + _[1] + _[2] + _[3] - 1),
            E.write_shift(4, 0),
            E.write_shift(4, 4096),
            E.write_shift(4, _[3] ? _[0] + _[1] + _[2] - 1 : ae),
            E.write_shift(4, _[3]),
            E.write_shift(-4, _[1] ? _[0] - 1 : ae),
            E.write_shift(4, _[1]),
            S = 0;
          S < 109;
          ++S
        )
          E.write_shift(-4, S < _[2] ? _[1] + S : -1);
      }
      if (_[1])
        for (N = 0; N < _[1]; ++N) {
          for (; S < 236 + N * 127; ++S)
            E.write_shift(-4, S < _[2] ? _[1] + S : -1);
          E.write_shift(-4, N === _[1] - 1 ? ae : N + 1);
        }
      var V = function (oe) {
        for (N += oe; S < N - 1; ++S) E.write_shift(-4, S + 1);
        oe && (++S, E.write_shift(-4, ae));
      };
      for (N = S = 0, N += _[1]; S < N; ++S) E.write_shift(-4, Ee.DIFSECT);
      for (N += _[2]; S < N; ++S) E.write_shift(-4, Ee.FATSECT);
      (V(_[3]), V(_[4]));
      for (var R = 0, P = 0, B = p.FileIndex[0]; R < p.FileIndex.length; ++R)
        ((B = p.FileIndex[R]),
          B.content &&
            ((P = B.content.length),
            !(P < 4096) && ((B.start = N), V((P + 511) >> 9))));
      for (V((_[6] + 7) >> 3); E.l & 511;) E.write_shift(-4, Ee.ENDOFCHAIN);
      for (N = S = 0, R = 0; R < p.FileIndex.length; ++R)
        ((B = p.FileIndex[R]),
          B.content &&
            ((P = B.content.length),
            !(!P || P >= 4096) && ((B.start = N), V((P + 63) >> 6))));
      for (; E.l & 511;) E.write_shift(-4, Ee.ENDOFCHAIN);
      for (S = 0; S < _[4] << 2; ++S) {
        var Z = p.FullPaths[S];
        if (!Z || Z.length === 0) {
          for (R = 0; R < 17; ++R) E.write_shift(4, 0);
          for (R = 0; R < 3; ++R) E.write_shift(4, -1);
          for (R = 0; R < 12; ++R) E.write_shift(4, 0);
          continue;
        }
        ((B = p.FileIndex[S]),
          S === 0 && (B.start = B.size ? B.start - 1 : ae));
        var ie = (S === 0 && g.root) || B.name;
        if (
          ((P = 2 * (ie.length + 1)),
          E.write_shift(64, ie, "utf16le"),
          E.write_shift(2, P),
          E.write_shift(1, B.type),
          E.write_shift(1, B.color),
          E.write_shift(-4, B.L),
          E.write_shift(-4, B.R),
          E.write_shift(-4, B.C),
          B.clsid)
        )
          E.write_shift(16, B.clsid, "hex");
        else for (R = 0; R < 4; ++R) E.write_shift(4, 0);
        (E.write_shift(4, B.state || 0),
          E.write_shift(4, 0),
          E.write_shift(4, 0),
          E.write_shift(4, 0),
          E.write_shift(4, 0),
          E.write_shift(4, B.start),
          E.write_shift(4, B.size),
          E.write_shift(4, 0));
      }
      for (S = 1; S < p.FileIndex.length; ++S)
        if (((B = p.FileIndex[S]), B.size >= 4096))
          if (((E.l = (B.start + 1) << 9), Ie && Buffer.isBuffer(B.content)))
            (B.content.copy(E, E.l, 0, B.size), (E.l += (B.size + 511) & -512));
          else {
            for (R = 0; R < B.size; ++R) E.write_shift(1, B.content[R]);
            for (; R & 511; ++R) E.write_shift(1, 0);
          }
      for (S = 1; S < p.FileIndex.length; ++S)
        if (((B = p.FileIndex[S]), B.size > 0 && B.size < 4096))
          if (Ie && Buffer.isBuffer(B.content))
            (B.content.copy(E, E.l, 0, B.size), (E.l += (B.size + 63) & -64));
          else {
            for (R = 0; R < B.size; ++R) E.write_shift(1, B.content[R]);
            for (; R & 63; ++R) E.write_shift(1, 0);
          }
      if (Ie) E.l = E.length;
      else for (; E.l < E.length;) E.write_shift(1, 0);
      return E;
    }
    function G(p, A) {
      var g = p.FullPaths.map(function (R) {
          return R.toUpperCase();
        }),
        _ = g.map(function (R) {
          var P = R.split("/");
          return P[P.length - (R.slice(-1) == "/" ? 2 : 1)];
        }),
        E = !1;
      A.charCodeAt(0) === 47
        ? ((E = !0), (A = g[0].slice(0, -1) + A))
        : (E = A.indexOf("/") !== -1);
      var S = A.toUpperCase(),
        N = E === !0 ? g.indexOf(S) : _.indexOf(S);
      if (N !== -1) return p.FileIndex[N];
      var V = !S.match(In);
      for (
        S = S.replace(an, ""), V && (S = S.replace(In, "!")), N = 0;
        N < g.length;
        ++N
      )
        if (
          (V ? g[N].replace(In, "!") : g[N]).replace(an, "") == S ||
          (V ? _[N].replace(In, "!") : _[N]).replace(an, "") == S
        )
          return p.FileIndex[N];
      return null;
    }
    var Y = 64,
      ae = -2,
      Ae = "d0cf11e0a1b11ae1",
      pe = [208, 207, 17, 224, 161, 177, 26, 225],
      ye = "00000000000000000000000000000000",
      Ee = {
        MAXREGSECT: -6,
        DIFSECT: -4,
        FATSECT: -3,
        ENDOFCHAIN: ae,
        FREESECT: -1,
        HEADER_SIGNATURE: Ae,
        HEADER_MINOR_VERSION: "3e00",
        MAXREGSID: -6,
        NOSTREAM: -1,
        HEADER_CLSID: ye,
        EntryTypes: [
          "unknown",
          "storage",
          "stream",
          "lockbytes",
          "property",
          "root",
        ],
      };
    function Ve(p, A, g) {
      f();
      var _ = W(p, g);
      o.writeFileSync(A, _);
    }
    function Ge(p) {
      for (var A = new Array(p.length), g = 0; g < p.length; ++g)
        A[g] = String.fromCharCode(p[g]);
      return A.join("");
    }
    function Et(p, A) {
      var g = W(p, A);
      switch ((A && A.type) || "buffer") {
        case "file":
          return (f(), o.writeFileSync(A.filename, g), g);
        case "binary":
          return typeof g == "string" ? g : Ge(g);
        case "base64":
          return dn(typeof g == "string" ? g : Ge(g));
        case "buffer":
          if (Ie) return Buffer.isBuffer(g) ? g : ar(g);
        case "array":
          return typeof g == "string" ? Ht(g) : g;
      }
      return g;
    }
    var at;
    function C(p) {
      try {
        var A = p.InflateRaw,
          g = new A();
        if (
          (g._processChunk(new Uint8Array([3, 0]), g._finishFlushFlag),
          g.bytesRead)
        )
          at = p;
        else throw new Error("zlib does not expose bytesRead");
      } catch (_) {
        console.error("cannot use native zlib: " + (_.message || _));
      }
    }
    function M(p, A) {
      if (!at) return Cn(p, A);
      var g = at.InflateRaw,
        _ = new g(),
        E = _._processChunk(p.slice(p.l), _._finishFlushFlag);
      return ((p.l += _.bytesRead), E);
    }
    function I(p) {
      return at ? at.deflateRawSync(p) : xt(p);
    }
    var O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
      X = [
        3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
        67, 83, 99, 115, 131, 163, 195, 227, 258,
      ],
      de = [
        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
        513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
      ];
    function ve(p) {
      var A =
        (((p << 1) | (p << 11)) & 139536) | (((p << 5) | (p << 15)) & 558144);
      return ((A >> 16) | (A >> 8) | A) & 255;
    }
    for (
      var he = typeof Uint8Array < "u",
        se = he ? new Uint8Array(256) : [],
        Re = 0;
      Re < 256;
      ++Re
    )
      se[Re] = ve(Re);
    function Ce(p, A) {
      var g = se[p & 255];
      return A <= 8
        ? g >>> (8 - A)
        : ((g = (g << 8) | se[(p >> 8) & 255]),
          A <= 16
            ? g >>> (16 - A)
            : ((g = (g << 8) | se[(p >> 16) & 255]), g >>> (24 - A)));
    }
    function it(p, A) {
      var g = A & 7,
        _ = A >>> 3;
      return ((p[_] | (g <= 6 ? 0 : p[_ + 1] << 8)) >>> g) & 3;
    }
    function ke(p, A) {
      var g = A & 7,
        _ = A >>> 3;
      return ((p[_] | (g <= 5 ? 0 : p[_ + 1] << 8)) >>> g) & 7;
    }
    function Pt(p, A) {
      var g = A & 7,
        _ = A >>> 3;
      return ((p[_] | (g <= 4 ? 0 : p[_ + 1] << 8)) >>> g) & 15;
    }
    function We(p, A) {
      var g = A & 7,
        _ = A >>> 3;
      return ((p[_] | (g <= 3 ? 0 : p[_ + 1] << 8)) >>> g) & 31;
    }
    function ce(p, A) {
      var g = A & 7,
        _ = A >>> 3;
      return ((p[_] | (g <= 1 ? 0 : p[_ + 1] << 8)) >>> g) & 127;
    }
    function ht(p, A, g) {
      var _ = A & 7,
        E = A >>> 3,
        S = (1 << g) - 1,
        N = p[E] >>> _;
      return (
        g < 8 - _ ||
          ((N |= p[E + 1] << (8 - _)), g < 16 - _) ||
          ((N |= p[E + 2] << (16 - _)), g < 24 - _) ||
          (N |= p[E + 3] << (24 - _)),
        N & S
      );
    }
    function Lt(p, A, g) {
      var _ = A & 7,
        E = A >>> 3;
      return (
        _ <= 5
          ? (p[E] |= (g & 7) << _)
          : ((p[E] |= (g << _) & 255), (p[E + 1] = (g & 7) >> (8 - _))),
        A + 3
      );
    }
    function Qt(p, A, g) {
      var _ = A & 7,
        E = A >>> 3;
      return ((g = (g & 1) << _), (p[E] |= g), A + 1);
    }
    function $t(p, A, g) {
      var _ = A & 7,
        E = A >>> 3;
      return ((g <<= _), (p[E] |= g & 255), (g >>>= 8), (p[E + 1] = g), A + 8);
    }
    function Rr(p, A, g) {
      var _ = A & 7,
        E = A >>> 3;
      return (
        (g <<= _),
        (p[E] |= g & 255),
        (g >>>= 8),
        (p[E + 1] = g & 255),
        (p[E + 2] = g >>> 8),
        A + 16
      );
    }
    function gr(p, A) {
      var g = p.length,
        _ = 2 * g > A ? 2 * g : A + 5,
        E = 0;
      if (g >= A) return p;
      if (Ie) {
        var S = k0(_);
        if (p.copy) p.copy(S);
        else for (; E < p.length; ++E) S[E] = p[E];
        return S;
      } else if (he) {
        var N = new Uint8Array(_);
        if (N.set) N.set(p);
        else for (; E < g; ++E) N[E] = p[E];
        return N;
      }
      return ((p.length = _), p);
    }
    function dt(p) {
      for (var A = new Array(p), g = 0; g < p; ++g) A[g] = 0;
      return A;
    }
    function J(p, A, g) {
      var _ = 1,
        E = 0,
        S = 0,
        N = 0,
        V = 0,
        R = p.length,
        P = he ? new Uint16Array(32) : dt(32);
      for (S = 0; S < 32; ++S) P[S] = 0;
      for (S = R; S < g; ++S) p[S] = 0;
      R = p.length;
      var B = he ? new Uint16Array(R) : dt(R);
      for (S = 0; S < R; ++S) (P[(E = p[S])]++, _ < E && (_ = E), (B[S] = 0));
      for (P[0] = 0, S = 1; S <= _; ++S) P[S + 16] = V = (V + P[S - 1]) << 1;
      for (S = 0; S < R; ++S) ((V = p[S]), V != 0 && (B[S] = P[V + 16]++));
      var Z = 0;
      for (S = 0; S < R; ++S)
        if (((Z = p[S]), Z != 0))
          for (
            V = Ce(B[S], _) >> (_ - Z), N = (1 << (_ + 4 - Z)) - 1;
            N >= 0;
            --N
          )
            A[V | (N << Z)] = (Z & 15) | (S << 4);
      return _;
    }
    var z = he ? new Uint16Array(512) : dt(512),
      xe = he ? new Uint16Array(32) : dt(32);
    if (!he) {
      for (var me = 0; me < 512; ++me) z[me] = 0;
      for (me = 0; me < 32; ++me) xe[me] = 0;
    }
    (function () {
      for (var p = [], A = 0; A < 32; A++) p.push(5);
      J(p, xe, 32);
      var g = [];
      for (A = 0; A <= 143; A++) g.push(8);
      for (; A <= 255; A++) g.push(9);
      for (; A <= 279; A++) g.push(7);
      for (; A <= 287; A++) g.push(8);
      J(g, z, 288);
    })();
    var De = (function () {
      for (
        var A = he ? new Uint8Array(32768) : [], g = 0, _ = 0;
        g < de.length - 1;
        ++g
      )
        for (; _ < de[g + 1]; ++_) A[_] = g;
      for (; _ < 32768; ++_) A[_] = 29;
      var E = he ? new Uint8Array(259) : [];
      for (g = 0, _ = 0; g < X.length - 1; ++g)
        for (; _ < X[g + 1]; ++_) E[_] = g;
      function S(V, R) {
        for (var P = 0; P < V.length;) {
          var B = Math.min(65535, V.length - P),
            Z = P + B == V.length;
          for (
            R.write_shift(1, +Z),
              R.write_shift(2, B),
              R.write_shift(2, ~B & 65535);
            B-- > 0;
          )
            R[R.l++] = V[P++];
        }
        return R.l;
      }
      function N(V, R) {
        for (
          var P = 0, B = 0, Z = he ? new Uint16Array(32768) : [];
          B < V.length;
        ) {
          var ie = Math.min(65535, V.length - B);
          if (ie < 10) {
            for (
              P = Lt(R, P, +(B + ie == V.length)),
                P & 7 && (P += 8 - (P & 7)),
                R.l = (P / 8) | 0,
                R.write_shift(2, ie),
                R.write_shift(2, ~ie & 65535);
              ie-- > 0;
            )
              R[R.l++] = V[B++];
            P = R.l * 8;
            continue;
          }
          P = Lt(R, P, +(B + ie == V.length) + 2);
          for (var oe = 0; ie-- > 0;) {
            var q = V[B];
            oe = ((oe << 5) ^ q) & 32767;
            var fe = -1,
              we = 0;
            if (
              (fe = Z[oe]) &&
              ((fe |= B & -32768), fe > B && (fe -= 32768), fe < B)
            )
              for (; V[fe + we] == V[B + we] && we < 250;) ++we;
            if (we > 2) {
              ((q = E[we]),
                q <= 22
                  ? (P = $t(R, P, se[q + 1] >> 1) - 1)
                  : ($t(R, P, 3),
                    (P += 5),
                    $t(R, P, se[q - 23] >> 5),
                    (P += 3)));
              var Ye = q < 8 ? 0 : (q - 4) >> 2;
              (Ye > 0 && (Rr(R, P, we - X[q]), (P += Ye)),
                (q = A[B - fe]),
                (P = $t(R, P, se[q] >> 3)),
                (P -= 3));
              var $e = q < 4 ? 0 : (q - 2) >> 1;
              $e > 0 && (Rr(R, P, B - fe - de[q]), (P += $e));
              for (var pt = 0; pt < we; ++pt)
                ((Z[oe] = B & 32767), (oe = ((oe << 5) ^ V[B]) & 32767), ++B);
              ie -= we - 1;
            } else
              (q <= 143 ? (q = q + 48) : (P = Qt(R, P, 1)),
                (P = $t(R, P, se[q])),
                (Z[oe] = B & 32767),
                ++B);
          }
          P = $t(R, P, 0) - 1;
        }
        return ((R.l = ((P + 7) / 8) | 0), R.l);
      }
      return function (R, P) {
        return R.length < 8 ? S(R, P) : N(R, P);
      };
    })();
    function xt(p) {
      var A = H(50 + Math.floor(p.length * 1.1)),
        g = De(p, A);
      return A.slice(0, g);
    }
    var Ke = he ? new Uint16Array(32768) : dt(32768),
      ir = he ? new Uint16Array(32768) : dt(32768),
      bn = he ? new Uint16Array(128) : dt(128),
      Nr = 1,
      Fn = 1;
    function _a(p, A) {
      var g = We(p, A) + 257;
      A += 5;
      var _ = We(p, A) + 1;
      A += 5;
      var E = Pt(p, A) + 4;
      A += 4;
      for (
        var S = 0,
          N = he ? new Uint8Array(19) : dt(19),
          V = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          R = 1,
          P = he ? new Uint8Array(8) : dt(8),
          B = he ? new Uint8Array(8) : dt(8),
          Z = N.length,
          ie = 0;
        ie < E;
        ++ie
      )
        ((N[O[ie]] = S = ke(p, A)), R < S && (R = S), P[S]++, (A += 3));
      var oe = 0;
      for (P[0] = 0, ie = 1; ie <= R; ++ie) B[ie] = oe = (oe + P[ie - 1]) << 1;
      for (ie = 0; ie < Z; ++ie) (oe = N[ie]) != 0 && (V[ie] = B[oe]++);
      var q = 0;
      for (ie = 0; ie < Z; ++ie)
        if (((q = N[ie]), q != 0)) {
          oe = se[V[ie]] >> (8 - q);
          for (var fe = (1 << (7 - q)) - 1; fe >= 0; --fe)
            bn[oe | (fe << q)] = (q & 7) | (ie << 3);
        }
      var we = [];
      for (R = 1; we.length < g + _;)
        switch (((oe = bn[ce(p, A)]), (A += oe & 7), (oe >>>= 3))) {
          case 16:
            for (S = 3 + it(p, A), A += 2, oe = we[we.length - 1]; S-- > 0;)
              we.push(oe);
            break;
          case 17:
            for (S = 3 + ke(p, A), A += 3; S-- > 0;) we.push(0);
            break;
          case 18:
            for (S = 11 + ce(p, A), A += 7; S-- > 0;) we.push(0);
            break;
          default:
            (we.push(oe), R < oe && (R = oe));
            break;
        }
      var Ye = we.slice(0, g),
        $e = we.slice(g);
      for (ie = g; ie < 286; ++ie) Ye[ie] = 0;
      for (ie = _; ie < 30; ++ie) $e[ie] = 0;
      return ((Nr = J(Ye, Ke, 286)), (Fn = J($e, ir, 30)), A);
    }
    function Ta(p, A) {
      if (p[0] == 3 && !(p[1] & 3)) return [Sr(A), 2];
      for (
        var g = 0,
          _ = 0,
          E = k0(A || 1 << 18),
          S = 0,
          N = E.length >>> 0,
          V = 0,
          R = 0;
        !(_ & 1);
      ) {
        if (((_ = ke(p, g)), (g += 3), _ >>> 1))
          _ >> 1 == 1
            ? ((V = 9), (R = 5))
            : ((g = _a(p, g)), (V = Nr), (R = Fn));
        else {
          g & 7 && (g += 8 - (g & 7));
          var P = p[g >>> 3] | (p[(g >>> 3) + 1] << 8);
          if (((g += 32), P > 0))
            for (
              !A && N < S + P && ((E = gr(E, S + P)), (N = E.length));
              P-- > 0;
            )
              ((E[S++] = p[g >>> 3]), (g += 8));
          continue;
        }
        for (;;) {
          !A && N < S + 32767 && ((E = gr(E, S + 32767)), (N = E.length));
          var B = ht(p, g, V),
            Z = _ >>> 1 == 1 ? z[B] : Ke[B];
          if (((g += Z & 15), (Z >>>= 4), !((Z >>> 8) & 255))) E[S++] = Z;
          else {
            if (Z == 256) break;
            Z -= 257;
            var ie = Z < 8 ? 0 : (Z - 4) >> 2;
            ie > 5 && (ie = 0);
            var oe = S + X[Z];
            (ie > 0 && ((oe += ht(p, g, ie)), (g += ie)),
              (B = ht(p, g, R)),
              (Z = _ >>> 1 == 1 ? xe[B] : ir[B]),
              (g += Z & 15),
              (Z >>>= 4));
            var q = Z < 4 ? 0 : (Z - 2) >> 1,
              fe = de[Z];
            for (
              q > 0 && ((fe += ht(p, g, q)), (g += q)),
                !A && N < oe && ((E = gr(E, oe + 100)), (N = E.length));
              S < oe;
            )
              ((E[S] = E[S - fe]), ++S);
          }
        }
      }
      return A ? [E, (g + 7) >>> 3] : [E.slice(0, S), (g + 7) >>> 3];
    }
    function Cn(p, A) {
      var g = p.slice(p.l || 0),
        _ = Ta(g, A);
      return ((p.l += _[1]), _[0]);
    }
    function Dn(p, A) {
      if (p) typeof console < "u" && console.error(A);
      else throw new Error(A);
    }
    function _e(p, A) {
      var g = p;
      Ct(g, 0);
      var _ = [],
        E = [],
        S = { FileIndex: _, FullPaths: E };
      w(S, { root: A.root });
      for (
        var N = g.length - 4;
        (g[N] != 80 || g[N + 1] != 75 || g[N + 2] != 5 || g[N + 3] != 6) &&
        N >= 0;
      )
        --N;
      ((g.l = N + 4), (g.l += 4));
      var V = g.read_shift(2);
      g.l += 6;
      var R = g.read_shift(4);
      for (g.l = R, N = 0; N < V; ++N) {
        g.l += 20;
        var P = g.read_shift(4),
          B = g.read_shift(4),
          Z = g.read_shift(2),
          ie = g.read_shift(2),
          oe = g.read_shift(2);
        g.l += 8;
        var q = g.read_shift(4),
          fe = l(g.slice(g.l + Z, g.l + Z + ie));
        g.l += Z + ie + oe;
        var we = g.l;
        ((g.l = q + 4), Bt(g, P, B, S, fe), (g.l = we));
      }
      return S;
    }
    function Bt(p, A, g, _, E) {
      p.l += 2;
      var S = p.read_shift(2),
        N = p.read_shift(2),
        V = s(p);
      if (S & 8257) throw new Error("Unsupported ZIP encryption");
      for (
        var R = p.read_shift(4),
          P = p.read_shift(4),
          B = p.read_shift(4),
          Z = p.read_shift(2),
          ie = p.read_shift(2),
          oe = "",
          q = 0;
        q < Z;
        ++q
      )
        oe += String.fromCharCode(p[p.l++]);
      if (ie) {
        var fe = l(p.slice(p.l, p.l + ie));
        ((fe[21589] || {}).mt && (V = fe[21589].mt),
          ((E || {})[21589] || {}).mt && (V = E[21589].mt));
      }
      p.l += ie;
      var we = p.slice(p.l, p.l + P);
      switch (N) {
        case 8:
          we = M(p, B);
          break;
        case 0:
          break;
        default:
          throw new Error("Unsupported ZIP Compression method " + N);
      }
      var Ye = !1;
      (S & 8 &&
        ((R = p.read_shift(4)),
        R == 134695760 && ((R = p.read_shift(4)), (Ye = !0)),
        (P = p.read_shift(4)),
        (B = p.read_shift(4))),
        P != A && Dn(Ye, "Bad compressed size: " + A + " != " + P),
        B != g && Dn(Ye, "Bad uncompressed size: " + g + " != " + B),
        Aa(_, oe, we, { unsafe: !0, mt: V }));
    }
    function Jr(p, A) {
      var g = A || {},
        _ = [],
        E = [],
        S = H(1),
        N = g.compression ? 8 : 0,
        V = 0,
        R = 0,
        P = 0,
        B = 0,
        Z = 0,
        ie = p.FullPaths[0],
        oe = ie,
        q = p.FileIndex[0],
        fe = [],
        we = 0;
      for (R = 1; R < p.FullPaths.length; ++R)
        if (
          ((oe = p.FullPaths[R].slice(ie.length)),
          (q = p.FileIndex[R]),
          !(!q.size || !q.content || oe == "Sh33tJ5"))
        ) {
          var Ye = B,
            $e = H(oe.length);
          for (P = 0; P < oe.length; ++P)
            $e.write_shift(1, oe.charCodeAt(P) & 127);
          (($e = $e.slice(0, $e.l)), (fe[Z] = cc.buf(q.content, 0)));
          var pt = q.content;
          (N == 8 && (pt = I(pt)),
            (S = H(30)),
            S.write_shift(4, 67324752),
            S.write_shift(2, 20),
            S.write_shift(2, V),
            S.write_shift(2, N),
            q.mt ? i(S, q.mt) : S.write_shift(4, 0),
            S.write_shift(-4, fe[Z]),
            S.write_shift(4, pt.length),
            S.write_shift(4, q.content.length),
            S.write_shift(2, $e.length),
            S.write_shift(2, 0),
            (B += S.length),
            _.push(S),
            (B += $e.length),
            _.push($e),
            (B += pt.length),
            _.push(pt),
            (S = H(46)),
            S.write_shift(4, 33639248),
            S.write_shift(2, 0),
            S.write_shift(2, 20),
            S.write_shift(2, V),
            S.write_shift(2, N),
            S.write_shift(4, 0),
            S.write_shift(-4, fe[Z]),
            S.write_shift(4, pt.length),
            S.write_shift(4, q.content.length),
            S.write_shift(2, $e.length),
            S.write_shift(2, 0),
            S.write_shift(2, 0),
            S.write_shift(2, 0),
            S.write_shift(2, 0),
            S.write_shift(4, 0),
            S.write_shift(4, Ye),
            (we += S.l),
            E.push(S),
            (we += $e.length),
            E.push($e),
            ++Z);
        }
      return (
        (S = H(22)),
        S.write_shift(4, 101010256),
        S.write_shift(2, 0),
        S.write_shift(2, 0),
        S.write_shift(2, Z),
        S.write_shift(2, Z),
        S.write_shift(4, we),
        S.write_shift(4, B),
        S.write_shift(2, 0),
        ft([ft(_), ft(E), S])
      );
    }
    var kn = {
      htm: "text/html",
      xml: "text/xml",
      gif: "image/gif",
      jpg: "image/jpeg",
      png: "image/png",
      mso: "application/x-mso",
      thmx: "application/vnd.ms-officetheme",
      sh33tj5: "application/octet-stream",
    };
    function pl(p, A) {
      if (p.ctype) return p.ctype;
      var g = p.name || "",
        _ = g.match(/\.([^\.]+)$/);
      return (_ && kn[_[1]]) ||
        (A && ((_ = (g = A).match(/[\.\\]([^\.\\])+$/)), _ && kn[_[1]]))
        ? kn[_[1]]
        : "application/octet-stream";
    }
    function vl(p) {
      for (var A = dn(p), g = [], _ = 0; _ < A.length; _ += 76)
        g.push(A.slice(_, _ + 76));
      return (
        g.join(`\r
`) +
        `\r
`
      );
    }
    function ml(p) {
      var A = p.replace(
        /[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g,
        function (P) {
          var B = P.charCodeAt(0).toString(16).toUpperCase();
          return "=" + (B.length == 1 ? "0" + B : B);
        },
      );
      ((A = A.replace(/ $/gm, "=20").replace(/\t$/gm, "=09")),
        A.charAt(0) ==
          `
` && (A = "=0D" + A.slice(1)),
        (A = A.replace(/\r(?!\n)/gm, "=0D")
          .replace(
            /\n\n/gm,
            `
=0A`,
          )
          .replace(/([^\r\n])\n/gm, "$1=0A")));
      for (
        var g = [],
          _ = A.split(`\r
`),
          E = 0;
        E < _.length;
        ++E
      ) {
        var S = _[E];
        if (S.length == 0) {
          g.push("");
          continue;
        }
        for (var N = 0; N < S.length;) {
          var V = 76,
            R = S.slice(N, N + V);
          (R.charAt(V - 1) == "="
            ? V--
            : R.charAt(V - 2) == "="
              ? (V -= 2)
              : R.charAt(V - 3) == "=" && (V -= 3),
            (R = S.slice(N, N + V)),
            (N += V),
            N < S.length && (R += "="),
            g.push(R));
        }
      }
      return g.join(`\r
`);
    }
    function gl(p) {
      for (var A = [], g = 0; g < p.length; ++g) {
        for (var _ = p[g]; g <= p.length && _.charAt(_.length - 1) == "=";)
          _ = _.slice(0, _.length - 1) + p[++g];
        A.push(_);
      }
      for (var E = 0; E < A.length; ++E)
        A[E] = A[E].replace(/[=][0-9A-Fa-f]{2}/g, function (S) {
          return String.fromCharCode(parseInt(S.slice(1), 16));
        });
      return Ht(
        A.join(`\r
`),
      );
    }
    function _l(p, A, g) {
      for (var _ = "", E = "", S = "", N, V = 0; V < 10; ++V) {
        var R = A[V];
        if (!R || R.match(/^\s*$/)) break;
        var P = R.match(/^(.*?):\s*([^\s].*)$/);
        if (P)
          switch (P[1].toLowerCase()) {
            case "content-location":
              _ = P[2].trim();
              break;
            case "content-type":
              S = P[2].trim();
              break;
            case "content-transfer-encoding":
              E = P[2].trim();
              break;
          }
      }
      switch ((++V, E.toLowerCase())) {
        case "base64":
          N = Ht(rr(A.slice(V).join("")));
          break;
        case "quoted-printable":
          N = gl(A.slice(V));
          break;
        default:
          throw new Error("Unsupported Content-Transfer-Encoding " + E);
      }
      var B = Aa(p, _.slice(g.length), N, { unsafe: !0 });
      S && (B.ctype = S);
    }
    function Tl(p, A) {
      if (Ge(p.slice(0, 13)).toLowerCase() != "mime-version:")
        throw new Error("Unsupported MAD header");
      var g = (A && A.root) || "",
        _ = (Ie && Buffer.isBuffer(p) ? p.toString("binary") : Ge(p)).split(`\r
`),
        E = 0,
        S = "";
      for (E = 0; E < _.length; ++E)
        if (
          ((S = _[E]),
          !!/^Content-Location:/i.test(S) &&
            ((S = S.slice(S.indexOf("file"))),
            g || (g = S.slice(0, S.lastIndexOf("/") + 1)),
            S.slice(0, g.length) != g))
        )
          for (
            ;
            g.length > 0 &&
            ((g = g.slice(0, g.length - 1)),
            (g = g.slice(0, g.lastIndexOf("/") + 1)),
            S.slice(0, g.length) != g);
          );
      var N = (_[1] || "").match(/boundary="(.*?)"/);
      if (!N) throw new Error("MAD cannot find boundary");
      var V = "--" + (N[1] || ""),
        R = [],
        P = [],
        B = { FileIndex: R, FullPaths: P };
      w(B);
      var Z,
        ie = 0;
      for (E = 0; E < _.length; ++E) {
        var oe = _[E];
        (oe !== V && oe !== V + "--") ||
          (ie++ && _l(B, _.slice(Z, E), g), (Z = E));
      }
      return B;
    }
    function Al(p, A) {
      var g = A || {},
        _ = g.boundary || "SheetJS";
      _ = "------=" + _;
      for (
        var E = [
            "MIME-Version: 1.0",
            'Content-Type: multipart/related; boundary="' + _.slice(2) + '"',
            "",
            "",
            "",
          ],
          S = p.FullPaths[0],
          N = S,
          V = p.FileIndex[0],
          R = 1;
        R < p.FullPaths.length;
        ++R
      )
        if (
          ((N = p.FullPaths[R].slice(S.length)),
          (V = p.FileIndex[R]),
          !(!V.size || !V.content || N == "Sh33tJ5"))
        ) {
          N = N.replace(
            /[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g,
            function (we) {
              return "_x" + we.charCodeAt(0).toString(16) + "_";
            },
          ).replace(/[\u0080-\uFFFF]/g, function (we) {
            return "_u" + we.charCodeAt(0).toString(16) + "_";
          });
          for (
            var P = V.content,
              B = Ie && Buffer.isBuffer(P) ? P.toString("binary") : Ge(P),
              Z = 0,
              ie = Math.min(1024, B.length),
              oe = 0,
              q = 0;
            q <= ie;
            ++q
          )
            (oe = B.charCodeAt(q)) >= 32 && oe < 128 && ++Z;
          var fe = Z >= (ie * 4) / 5;
          (E.push(_),
            E.push(
              "Content-Location: " + (g.root || "file:///C:/SheetJS/") + N,
            ),
            E.push(
              "Content-Transfer-Encoding: " +
                (fe ? "quoted-printable" : "base64"),
            ),
            E.push("Content-Type: " + pl(V, N)),
            E.push(""),
            E.push(fe ? ml(B) : vl(B)));
        }
      return (
        E.push(
          _ +
            `--\r
`,
        ),
        E.join(`\r
`)
      );
    }
    function El(p) {
      var A = {};
      return (w(A, p), A);
    }
    function Aa(p, A, g, _) {
      var E = _ && _.unsafe;
      E || w(p);
      var S = !E && Ue.find(p, A);
      if (!S) {
        var N = p.FullPaths[0];
        (A.slice(0, N.length) == N
          ? (N = A)
          : (N.slice(-1) != "/" && (N += "/"),
            (N = (N + A).replace("//", "/"))),
          (S = { name: a(A), type: 2 }),
          p.FileIndex.push(S),
          p.FullPaths.push(N),
          E || Ue.utils.cfb_gc(p));
      }
      return (
        (S.content = g),
        (S.size = g ? g.length : 0),
        _ &&
          (_.CLSID && (S.clsid = _.CLSID),
          _.mt && (S.mt = _.mt),
          _.ct && (S.ct = _.ct)),
        S
      );
    }
    function wl(p, A) {
      w(p);
      var g = Ue.find(p, A);
      if (g) {
        for (var _ = 0; _ < p.FileIndex.length; ++_)
          if (p.FileIndex[_] == g)
            return (p.FileIndex.splice(_, 1), p.FullPaths.splice(_, 1), !0);
      }
      return !1;
    }
    function Sl(p, A, g) {
      w(p);
      var _ = Ue.find(p, A);
      if (_) {
        for (var E = 0; E < p.FileIndex.length; ++E)
          if (p.FileIndex[E] == _)
            return ((p.FileIndex[E].name = a(g)), (p.FullPaths[E] = g), !0);
      }
      return !1;
    }
    function yl(p) {
      k(p, !0);
    }
    return (
      (r.find = G),
      (r.read = U),
      (r.parse = c),
      (r.write = Et),
      (r.writeFile = Ve),
      (r.utils = {
        cfb_new: El,
        cfb_add: Aa,
        cfb_del: wl,
        cfb_mov: Sl,
        cfb_gc: yl,
        ReadShift: ln,
        CheckField: ds,
        prep_blob: Ct,
        bconcat: ft,
        use_zlib: C,
        _deflateRaw: xt,
        _inflateRaw: Cn,
        consts: Ee,
      }),
      r
    );
  })();
function uc(e) {
  return typeof e == "string" ? ua(e) : Array.isArray(e) ? Bo(e) : e;
}
function An(e, r, t) {
  if (typeof Deno < "u") {
    if (t && typeof r == "string")
      switch (t) {
        case "utf8":
          r = new TextEncoder(t).encode(r);
          break;
        case "binary":
          r = ua(r);
          break;
        default:
          throw new Error("Unsupported encoding " + t);
      }
    return Deno.writeFileSync(e, r);
  }
  var n = t == "utf8" ? pn(r) : r;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(n, e);
  if (typeof Blob < "u") {
    var a = new Blob([uc(n)], { type: "application/octet-stream" });
    if (typeof navigator < "u" && navigator.msSaveBlob)
      return navigator.msSaveBlob(a, e);
    if (typeof saveAs < "u") return saveAs(a, e);
    if (
      typeof URL < "u" &&
      typeof document < "u" &&
      document.createElement &&
      URL.createObjectURL
    ) {
      var i = URL.createObjectURL(a);
      if (
        typeof chrome == "object" &&
        typeof (chrome.downloads || {}).download == "function"
      )
        return (
          URL.revokeObjectURL &&
            typeof setTimeout < "u" &&
            setTimeout(function () {
              URL.revokeObjectURL(i);
            }, 6e4),
          chrome.downloads.download({ url: i, filename: e, saveAs: !0 })
        );
      var s = document.createElement("a");
      if (s.download != null)
        return (
          (s.download = e),
          (s.href = i),
          document.body.appendChild(s),
          s.click(),
          document.body.removeChild(s),
          URL.revokeObjectURL &&
            typeof setTimeout < "u" &&
            setTimeout(function () {
              URL.revokeObjectURL(i);
            }, 6e4),
          i
        );
    }
  }
  if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u")
    try {
      var l = File(e);
      return (
        l.open("w"),
        (l.encoding = "binary"),
        Array.isArray(r) && (r = Tn(r)),
        l.write(r),
        l.close(),
        r
      );
    } catch (o) {
      if (!o.message || !o.message.match(/onstruct/)) throw o;
    }
  throw new Error("cannot save file " + e);
}
function ut(e) {
  for (var r = Object.keys(e), t = [], n = 0; n < r.length; ++n)
    Object.prototype.hasOwnProperty.call(e, r[n]) && t.push(r[n]);
  return t;
}
function M0(e, r) {
  for (var t = [], n = ut(e), a = 0; a !== n.length; ++a)
    t[e[n[a]][r]] == null && (t[e[n[a]][r]] = n[a]);
  return t;
}
function t0(e) {
  for (var r = [], t = ut(e), n = 0; n !== t.length; ++n) r[e[t[n]]] = t[n];
  return r;
}
function xa(e) {
  for (var r = [], t = ut(e), n = 0; n !== t.length; ++n)
    r[e[t[n]]] = parseInt(t[n], 10);
  return r;
}
function hc(e) {
  for (var r = [], t = ut(e), n = 0; n !== t.length; ++n)
    (r[e[t[n]]] == null && (r[e[t[n]]] = []), r[e[t[n]]].push(t[n]));
  return r;
}
var Jn = new Date(1899, 11, 30, 0, 0, 0);
function yt(e, r) {
  var t = e.getTime(),
    n = Jn.getTime() + (e.getTimezoneOffset() - Jn.getTimezoneOffset()) * 6e4;
  return (t - n) / (24 * 60 * 60 * 1e3);
}
var Qi = new Date(),
  dc = Jn.getTime() + (Qi.getTimezoneOffset() - Jn.getTimezoneOffset()) * 6e4,
  U0 = Qi.getTimezoneOffset();
function Ji(e) {
  var r = new Date();
  return (
    r.setTime(e * 24 * 60 * 60 * 1e3 + dc),
    r.getTimezoneOffset() !== U0 &&
      r.setTime(r.getTime() + (r.getTimezoneOffset() - U0) * 6e4),
    r
  );
}
var H0 = new Date("2017-02-19T19:06:09.000Z"),
  Zi = isNaN(H0.getFullYear()) ? new Date("2/19/17") : H0,
  xc = Zi.getFullYear() == 2017;
function At(e, r) {
  var t = new Date(e);
  if (xc)
    return (
      r > 0
        ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3)
        : r < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3),
      t
    );
  if (e instanceof Date) return e;
  if (Zi.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
    var n = t.getFullYear();
    return (e.indexOf("" + n) > -1 || t.setFullYear(t.getFullYear() + 100), t);
  }
  var a = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"],
    i = new Date(+a[0], +a[1] - 1, +a[2], +a[3] || 0, +a[4] || 0, +a[5] || 0);
  return (
    e.indexOf("Z") > -1 &&
      (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)),
    i
  );
}
function pa(e, r) {
  if (Ie && Buffer.isBuffer(e)) return e.toString("binary");
  if (typeof TextDecoder < "u")
    try {
      var t = {
        "€": "",
        "‚": "",
        ƒ: "",
        "„": "",
        "…": "",
        "†": "",
        "‡": "",
        ˆ: "",
        "‰": "",
        Š: "",
        "‹": "",
        Œ: "",
        Ž: "",
        "‘": "",
        "’": "",
        "“": "",
        "”": "",
        "•": "",
        "–": "",
        "—": "",
        "˜": "",
        "™": "",
        š: "",
        "›": "",
        œ: "",
        ž: "",
        Ÿ: "",
      };
      return (
        Array.isArray(e) && (e = new Uint8Array(e)),
        new TextDecoder("latin1")
          .decode(e)
          .replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function (i) {
            return t[i] || i;
          })
      );
    } catch {}
  for (var n = [], a = 0; a != e.length; ++a) n.push(String.fromCharCode(e[a]));
  return n.join("");
}
function bt(e) {
  if (typeof JSON < "u" && !Array.isArray(e))
    return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var r = {};
  for (var t in e)
    Object.prototype.hasOwnProperty.call(e, t) && (r[t] = bt(e[t]));
  return r;
}
function ze(e, r) {
  for (var t = ""; t.length < r;) t += e;
  return t;
}
function er(e) {
  var r = Number(e);
  if (!isNaN(r)) return isFinite(r) ? r : NaN;
  if (!/\d/.test(e)) return r;
  var t = 1,
    n = e
      .replace(/([\d]),([\d])/g, "$1$2")
      .replace(/[$]/g, "")
      .replace(/[%]/g, function () {
        return ((t *= 100), "");
      });
  return !isNaN((r = Number(n))) ||
    ((n = n.replace(/[(](.*)[)]/, function (a, i) {
      return ((t = -t), i);
    })),
    !isNaN((r = Number(n))))
    ? r / t
    : r;
}
var pc = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];
function xn(e) {
  var r = new Date(e),
    t = new Date(NaN),
    n = r.getYear(),
    a = r.getMonth(),
    i = r.getDate();
  if (isNaN(i)) return t;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (
      ((s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, "")),
      s.length > 3 && pc.indexOf(s) == -1)
    )
      return t;
  } else if (s.match(/[a-z]/)) return t;
  return n < 0 || n > 8099
    ? t
    : (a > 0 || i > 1) && n != 101
      ? r
      : e.match(/[^-0-9:,\/\\]/)
        ? t
        : r;
}
function Se(e, r, t) {
  if (e.FullPaths) {
    if (typeof t == "string") {
      var n;
      return (Ie ? (n = ar(t)) : (n = Mo(t)), Ue.utils.cfb_add(e, r, n));
    }
    Ue.utils.cfb_add(e, r, t);
  } else e.file(r, t);
}
function r0() {
  return Ue.utils.cfb_new();
}
var Je = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`,
  vc = { "&quot;": '"', "&apos;": "'", "&gt;": ">", "&lt;": "<", "&amp;": "&" },
  n0 = t0(vc),
  a0 = /[&<>'"]/g,
  mc = /[\u0000-\u0008\u000b-\u001f]/g;
function Le(e) {
  var r = e + "";
  return r
    .replace(a0, function (t) {
      return n0[t];
    })
    .replace(mc, function (t) {
      return "_x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + "_";
    });
}
function W0(e) {
  return Le(e).replace(/ /g, "_x0020_");
}
var qi = /[\u0000-\u001f]/g;
function gc(e) {
  var r = e + "";
  return r
    .replace(a0, function (t) {
      return n0[t];
    })
    .replace(/\n/g, "<br/>")
    .replace(qi, function (t) {
      return "&#x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + ";";
    });
}
function _c(e) {
  var r = e + "";
  return r
    .replace(a0, function (t) {
      return n0[t];
    })
    .replace(qi, function (t) {
      return "&#x" + t.charCodeAt(0).toString(16).toUpperCase() + ";";
    });
}
function Tc(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function Ac(e) {
  switch (e) {
    case 1:
    case !0:
    case "1":
    case "true":
    case "TRUE":
      return !0;
    default:
      return !1;
  }
}
function Da(e) {
  for (var r = "", t = 0, n = 0, a = 0, i = 0, s = 0, l = 0; t < e.length;) {
    if (((n = e.charCodeAt(t++)), n < 128)) {
      r += String.fromCharCode(n);
      continue;
    }
    if (((a = e.charCodeAt(t++)), n > 191 && n < 224)) {
      ((s = (n & 31) << 6), (s |= a & 63), (r += String.fromCharCode(s)));
      continue;
    }
    if (((i = e.charCodeAt(t++)), n < 240)) {
      r += String.fromCharCode(((n & 15) << 12) | ((a & 63) << 6) | (i & 63));
      continue;
    }
    ((s = e.charCodeAt(t++)),
      (l =
        (((n & 7) << 18) | ((a & 63) << 12) | ((i & 63) << 6) | (s & 63)) -
        65536),
      (r += String.fromCharCode(55296 + ((l >>> 10) & 1023))),
      (r += String.fromCharCode(56320 + (l & 1023))));
  }
  return r;
}
function V0(e) {
  var r = Sr(2 * e.length),
    t,
    n,
    a = 1,
    i = 0,
    s = 0,
    l;
  for (n = 0; n < e.length; n += a)
    ((a = 1),
      (l = e.charCodeAt(n)) < 128
        ? (t = l)
        : l < 224
          ? ((t = (l & 31) * 64 + (e.charCodeAt(n + 1) & 63)), (a = 2))
          : l < 240
            ? ((t =
                (l & 15) * 4096 +
                (e.charCodeAt(n + 1) & 63) * 64 +
                (e.charCodeAt(n + 2) & 63)),
              (a = 3))
            : ((a = 4),
              (t =
                (l & 7) * 262144 +
                (e.charCodeAt(n + 1) & 63) * 4096 +
                (e.charCodeAt(n + 2) & 63) * 64 +
                (e.charCodeAt(n + 3) & 63)),
              (t -= 65536),
              (s = 55296 + ((t >>> 10) & 1023)),
              (t = 56320 + (t & 1023))),
      s !== 0 && ((r[i++] = s & 255), (r[i++] = s >>> 8), (s = 0)),
      (r[i++] = t % 256),
      (r[i++] = t >>> 8));
  return r.slice(0, i).toString("ucs2");
}
function G0(e) {
  return ar(e, "binary").toString("utf8");
}
var Nn = "foo bar bazâð£",
  sn = (Ie && ((G0(Nn) == Da(Nn) && G0) || (V0(Nn) == Da(Nn) && V0))) || Da,
  pn = Ie
    ? function (e) {
        return ar(e, "utf8").toString("binary");
      }
    : function (e) {
        for (var r = [], t = 0, n = 0, a = 0; t < e.length;)
          switch (((n = e.charCodeAt(t++)), !0)) {
            case n < 128:
              r.push(String.fromCharCode(n));
              break;
            case n < 2048:
              (r.push(String.fromCharCode(192 + (n >> 6))),
                r.push(String.fromCharCode(128 + (n & 63))));
              break;
            case n >= 55296 && n < 57344:
              ((n -= 55296),
                (a = e.charCodeAt(t++) - 56320 + (n << 10)),
                r.push(String.fromCharCode(240 + ((a >> 18) & 7))),
                r.push(String.fromCharCode(144 + ((a >> 12) & 63))),
                r.push(String.fromCharCode(128 + ((a >> 6) & 63))),
                r.push(String.fromCharCode(128 + (a & 63))));
              break;
            default:
              (r.push(String.fromCharCode(224 + (n >> 12))),
                r.push(String.fromCharCode(128 + ((n >> 6) & 63))),
                r.push(String.fromCharCode(128 + (n & 63))));
          }
        return r.join("");
      },
  Ec = (function () {
    var e = [
      ["nbsp", " "],
      ["middot", "·"],
      ["quot", '"'],
      ["apos", "'"],
      ["gt", ">"],
      ["lt", "<"],
      ["amp", "&"],
    ].map(function (r) {
      return [new RegExp("&" + r[0] + ";", "ig"), r[1]];
    });
    return function (t) {
      for (
        var n = t
            .replace(/^[\t\n\r ]+/, "")
            .replace(/[\t\n\r ]+$/, "")
            .replace(/>\s+/g, ">")
            .replace(/\s+</g, "<")
            .replace(/[\t\n\r ]+/g, " ")
            .replace(
              /<\s*[bB][rR]\s*\/?>/g,
              `
`,
            )
            .replace(/<[^>]*>/g, ""),
          a = 0;
        a < e.length;
        ++a
      )
        n = n.replace(e[a][0], e[a][1]);
      return n;
    };
  })(),
  es = /(^\s|\s$|\n)/;
function ot(e, r) {
  return (
    "<" +
    e +
    (r.match(es) ? ' xml:space="preserve"' : "") +
    ">" +
    r +
    "</" +
    e +
    ">"
  );
}
function vn(e) {
  return ut(e)
    .map(function (r) {
      return " " + r + '="' + e[r] + '"';
    })
    .join("");
}
function te(e, r, t) {
  return (
    "<" +
    e +
    (t != null ? vn(t) : "") +
    (r != null
      ? (r.match(es) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e
      : "/") +
    ">"
  );
}
function Wa(e, r) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (t) {
    if (r) throw t;
  }
  return "";
}
function wc(e, r) {
  switch (typeof e) {
    case "string":
      var t = te("vt:lpwstr", Le(e));
      return ((t = t.replace(/&quot;/g, "_x0022_")), t);
    case "number":
      return te((e | 0) == e ? "vt:i4" : "vt:r8", Le(String(e)));
    case "boolean":
      return te("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return te("vt:filetime", Wa(e));
  throw new Error("Unable to serialize " + e);
}
var tt = {
    CORE_PROPS:
      "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
    CUST_PROPS:
      "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
    EXT_PROPS:
      "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
    CT: "http://schemas.openxmlformats.org/package/2006/content-types",
    RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
    TCMNT:
      "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
    dc: "http://purl.org/dc/elements/1.1/",
    dcterms: "http://purl.org/dc/terms/",
    dcmitype: "http://purl.org/dc/dcmitype/",
    r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
    xsi: "http://www.w3.org/2001/XMLSchema-instance",
    xsd: "http://www.w3.org/2001/XMLSchema",
  },
  Xr = [
    "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    "http://purl.oclc.org/ooxml/spreadsheetml/main",
    "http://schemas.microsoft.com/office/excel/2006/main",
    "http://schemas.microsoft.com/office/excel/2006/2",
  ],
  Dt = {
    o: "urn:schemas-microsoft-com:office:office",
    x: "urn:schemas-microsoft-com:office:excel",
    ss: "urn:schemas-microsoft-com:office:spreadsheet",
    dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
    mv: "http://macVmlSchemaUri",
    v: "urn:schemas-microsoft-com:vml",
    html: "http://www.w3.org/TR/REC-html40",
  };
function Sc(e, r) {
  for (
    var t = 1 - 2 * (e[r + 7] >>> 7),
      n = ((e[r + 7] & 127) << 4) + ((e[r + 6] >>> 4) & 15),
      a = e[r + 6] & 15,
      i = 5;
    i >= 0;
    --i
  )
    a = a * 256 + e[r + i];
  return n == 2047
    ? a == 0
      ? t * (1 / 0)
      : NaN
    : (n == 0 ? (n = -1022) : ((n -= 1023), (a += Math.pow(2, 52))),
      t * Math.pow(2, n - 52) * a);
}
function yc(e, r, t) {
  var n = (r < 0 || 1 / r == -1 / 0 ? 1 : 0) << 7,
    a = 0,
    i = 0,
    s = n ? -r : r;
  isFinite(s)
    ? s == 0
      ? (a = i = 0)
      : ((a = Math.floor(Math.log(s) / Math.LN2)),
        (i = s * Math.pow(2, 52 - a)),
        a <= -1023 && (!isFinite(i) || i < Math.pow(2, 52))
          ? (a = -1022)
          : ((i -= Math.pow(2, 52)), (a += 1023)))
    : ((a = 2047), (i = isNaN(r) ? 26985 : 0));
  for (var l = 0; l <= 5; ++l, i /= 256) e[t + l] = i & 255;
  ((e[t + 6] = ((a & 15) << 4) | (i & 15)), (e[t + 7] = (a >> 4) | n));
}
var Y0 = function (e) {
    for (var r = [], t = 10240, n = 0; n < e[0].length; ++n)
      if (e[0][n])
        for (var a = 0, i = e[0][n].length; a < i; a += t)
          r.push.apply(r, e[0][n].slice(a, a + t));
    return r;
  },
  $0 = Ie
    ? function (e) {
        return e[0].length > 0 && Buffer.isBuffer(e[0][0])
          ? Buffer.concat(
              e[0].map(function (r) {
                return Buffer.isBuffer(r) ? r : ar(r);
              }),
            )
          : Y0(e);
      }
    : Y0,
  z0 = function (e, r, t) {
    for (var n = [], a = r; a < t; a += 2)
      n.push(String.fromCharCode(nn(e, a)));
    return n.join("").replace(an, "");
  },
  i0 = Ie
    ? function (e, r, t) {
        return Buffer.isBuffer(e)
          ? e.toString("utf16le", r, t).replace(an, "")
          : z0(e, r, t);
      }
    : z0,
  X0 = function (e, r, t) {
    for (var n = [], a = r; a < r + t; ++a)
      n.push(("0" + e[a].toString(16)).slice(-2));
    return n.join("");
  },
  ts = Ie
    ? function (e, r, t) {
        return Buffer.isBuffer(e) ? e.toString("hex", r, r + t) : X0(e, r, t);
      }
    : X0,
  K0 = function (e, r, t) {
    for (var n = [], a = r; a < t; a++) n.push(String.fromCharCode(Mr(e, a)));
    return n.join("");
  },
  En = Ie
    ? function (r, t, n) {
        return Buffer.isBuffer(r) ? r.toString("utf8", t, n) : K0(r, t, n);
      }
    : K0,
  rs = function (e, r) {
    var t = kt(e, r);
    return t > 0 ? En(e, r + 4, r + 4 + t - 1) : "";
  },
  ns = rs,
  as = function (e, r) {
    var t = kt(e, r);
    return t > 0 ? En(e, r + 4, r + 4 + t - 1) : "";
  },
  is = as,
  ss = function (e, r) {
    var t = 2 * kt(e, r);
    return t > 0 ? En(e, r + 4, r + 4 + t - 1) : "";
  },
  ls = ss,
  fs = function (r, t) {
    var n = kt(r, t);
    return n > 0 ? i0(r, t + 4, t + 4 + n) : "";
  },
  os = fs,
  cs = function (e, r) {
    var t = kt(e, r);
    return t > 0 ? En(e, r + 4, r + 4 + t) : "";
  },
  us = cs,
  hs = function (e, r) {
    return Sc(e, r);
  },
  Zn = hs,
  s0 = function (r) {
    return (
      Array.isArray(r) || (typeof Uint8Array < "u" && r instanceof Uint8Array)
    );
  };
Ie &&
  ((ns = function (r, t) {
    if (!Buffer.isBuffer(r)) return rs(r, t);
    var n = r.readUInt32LE(t);
    return n > 0 ? r.toString("utf8", t + 4, t + 4 + n - 1) : "";
  }),
  (is = function (r, t) {
    if (!Buffer.isBuffer(r)) return as(r, t);
    var n = r.readUInt32LE(t);
    return n > 0 ? r.toString("utf8", t + 4, t + 4 + n - 1) : "";
  }),
  (ls = function (r, t) {
    if (!Buffer.isBuffer(r)) return ss(r, t);
    var n = 2 * r.readUInt32LE(t);
    return r.toString("utf16le", t + 4, t + 4 + n - 1);
  }),
  (os = function (r, t) {
    if (!Buffer.isBuffer(r)) return fs(r, t);
    var n = r.readUInt32LE(t);
    return r.toString("utf16le", t + 4, t + 4 + n);
  }),
  (us = function (r, t) {
    if (!Buffer.isBuffer(r)) return cs(r, t);
    var n = r.readUInt32LE(t);
    return r.toString("utf8", t + 4, t + 4 + n);
  }),
  (Zn = function (r, t) {
    return Buffer.isBuffer(r) ? r.readDoubleLE(t) : hs(r, t);
  }),
  (s0 = function (r) {
    return (
      Buffer.isBuffer(r) ||
      Array.isArray(r) ||
      (typeof Uint8Array < "u" && r instanceof Uint8Array)
    );
  }));
var Mr = function (e, r) {
    return e[r];
  },
  nn = function (e, r) {
    return e[r + 1] * 256 + e[r];
  },
  bc = function (e, r) {
    var t = e[r + 1] * 256 + e[r];
    return t < 32768 ? t : (65535 - t + 1) * -1;
  },
  kt = function (e, r) {
    return e[r + 3] * (1 << 24) + (e[r + 2] << 16) + (e[r + 1] << 8) + e[r];
  },
  Tr = function (e, r) {
    return (e[r + 3] << 24) | (e[r + 2] << 16) | (e[r + 1] << 8) | e[r];
  },
  Fc = function (e, r) {
    return (e[r] << 24) | (e[r + 1] << 16) | (e[r + 2] << 8) | e[r + 3];
  };
function ln(e, r) {
  var t = "",
    n,
    a,
    i = [],
    s,
    l,
    o,
    f;
  switch (r) {
    case "dbcs":
      if (((f = this.l), Ie && Buffer.isBuffer(this)))
        t = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else
        for (o = 0; o < e; ++o)
          ((t += String.fromCharCode(nn(this, f))), (f += 2));
      e *= 2;
      break;
    case "utf8":
      t = En(this, this.l, this.l + e);
      break;
    case "utf16le":
      ((e *= 2), (t = i0(this, this.l, this.l + e)));
      break;
    case "wstr":
      return ln.call(this, e, "dbcs");
    case "lpstr-ansi":
      ((t = ns(this, this.l)), (e = 4 + kt(this, this.l)));
      break;
    case "lpstr-cp":
      ((t = is(this, this.l)), (e = 4 + kt(this, this.l)));
      break;
    case "lpwstr":
      ((t = ls(this, this.l)), (e = 4 + 2 * kt(this, this.l)));
      break;
    case "lpp4":
      ((e = 4 + kt(this, this.l)), (t = os(this, this.l)), e & 2 && (e += 2));
      break;
    case "8lpp4":
      ((e = 4 + kt(this, this.l)),
        (t = us(this, this.l)),
        e & 3 && (e += 4 - (e & 3)));
      break;
    case "cstr":
      for (e = 0, t = ""; (s = Mr(this, this.l + e++)) !== 0;) i.push(On(s));
      t = i.join("");
      break;
    case "_wstr":
      for (e = 0, t = ""; (s = nn(this, this.l + e)) !== 0;)
        (i.push(On(s)), (e += 2));
      ((e += 2), (t = i.join("")));
      break;
    case "dbcs-cont":
      for (t = "", f = this.l, o = 0; o < e; ++o) {
        if (this.lens && this.lens.indexOf(f) !== -1)
          return (
            (s = Mr(this, f)),
            (this.l = f + 1),
            (l = ln.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont")),
            i.join("") + l
          );
        (i.push(On(nn(this, f))), (f += 2));
      }
      ((t = i.join("")), (e *= 2));
      break;
    case "cpstr":
    case "sbcs-cont":
      for (t = "", f = this.l, o = 0; o != e; ++o) {
        if (this.lens && this.lens.indexOf(f) !== -1)
          return (
            (s = Mr(this, f)),
            (this.l = f + 1),
            (l = ln.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont")),
            i.join("") + l
          );
        (i.push(On(Mr(this, f))), (f += 1));
      }
      t = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return ((n = Mr(this, this.l)), this.l++, n);
        case 2:
          return ((n = (r === "i" ? bc : nn)(this, this.l)), (this.l += 2), n);
        case 4:
        case -4:
          return r === "i" || !(this[this.l + 3] & 128)
            ? ((n = (e > 0 ? Tr : Fc)(this, this.l)), (this.l += 4), n)
            : ((a = kt(this, this.l)), (this.l += 4), a);
        case 8:
        case -8:
          if (r === "f")
            return (
              e == 8
                ? (a = Zn(this, this.l))
                : (a = Zn(
                    [
                      this[this.l + 7],
                      this[this.l + 6],
                      this[this.l + 5],
                      this[this.l + 4],
                      this[this.l + 3],
                      this[this.l + 2],
                      this[this.l + 1],
                      this[this.l + 0],
                    ],
                    0,
                  )),
              (this.l += 8),
              a
            );
          e = 8;
        case 16:
          t = ts(this, this.l, e);
          break;
      }
  }
  return ((this.l += e), t);
}
var Cc = function (e, r, t) {
    ((e[t] = r & 255),
      (e[t + 1] = (r >>> 8) & 255),
      (e[t + 2] = (r >>> 16) & 255),
      (e[t + 3] = (r >>> 24) & 255));
  },
  Dc = function (e, r, t) {
    ((e[t] = r & 255),
      (e[t + 1] = (r >> 8) & 255),
      (e[t + 2] = (r >> 16) & 255),
      (e[t + 3] = (r >> 24) & 255));
  },
  kc = function (e, r, t) {
    ((e[t] = r & 255), (e[t + 1] = (r >>> 8) & 255));
  };
function Oc(e, r, t) {
  var n = 0,
    a = 0;
  if (t === "dbcs") {
    for (a = 0; a != r.length; ++a) kc(this, r.charCodeAt(a), this.l + 2 * a);
    n = 2 * r.length;
  } else if (t === "sbcs") {
    for (r = r.replace(/[^\x00-\x7F]/g, "_"), a = 0; a != r.length; ++a)
      this[this.l + a] = r.charCodeAt(a) & 255;
    n = r.length;
  } else if (t === "hex") {
    for (; a < e; ++a)
      this[this.l++] = parseInt(r.slice(2 * a, 2 * a + 2), 16) || 0;
    return this;
  } else if (t === "utf16le") {
    var i = Math.min(this.l + e, this.length);
    for (a = 0; a < Math.min(r.length, e); ++a) {
      var s = r.charCodeAt(a);
      ((this[this.l++] = s & 255), (this[this.l++] = s >> 8));
    }
    for (; this.l < i;) this[this.l++] = 0;
    return this;
  } else
    switch (e) {
      case 1:
        ((n = 1), (this[this.l] = r & 255));
        break;
      case 2:
        ((n = 2),
          (this[this.l] = r & 255),
          (r >>>= 8),
          (this[this.l + 1] = r & 255));
        break;
      case 3:
        ((n = 3),
          (this[this.l] = r & 255),
          (r >>>= 8),
          (this[this.l + 1] = r & 255),
          (r >>>= 8),
          (this[this.l + 2] = r & 255));
        break;
      case 4:
        ((n = 4), Cc(this, r, this.l));
        break;
      case 8:
        if (((n = 8), t === "f")) {
          yc(this, r, this.l);
          break;
        }
      case 16:
        break;
      case -4:
        ((n = 4), Dc(this, r, this.l));
        break;
    }
  return ((this.l += n), this);
}
function ds(e, r) {
  var t = ts(this, this.l, e.length >> 1);
  if (t !== e) throw new Error(r + "Expected " + e + " saw " + t);
  this.l += e.length >> 1;
}
function Ct(e, r) {
  ((e.l = r), (e.read_shift = ln), (e.chk = ds), (e.write_shift = Oc));
}
function jt(e, r) {
  e.l += r;
}
function H(e) {
  var r = Sr(e);
  return (Ct(r, 0), r);
}
function St() {
  var e = [],
    r = Ie ? 256 : 2048,
    t = function (f) {
      var c = H(f);
      return (Ct(c, 0), c);
    },
    n = t(r),
    a = function () {
      n &&
        (n.length > n.l && ((n = n.slice(0, n.l)), (n.l = n.length)),
        n.length > 0 && e.push(n),
        (n = null));
    },
    i = function (f) {
      return n && f < n.length - n.l ? n : (a(), (n = t(Math.max(f + 1, r))));
    },
    s = function () {
      return (a(), ft(e));
    },
    l = function (f) {
      (a(), (n = f), n.l == null && (n.l = n.length), i(r));
    };
  return { next: i, push: l, end: s, _bufs: e };
}
function j(e, r, t, n) {
  var a = +r,
    i;
  if (!isNaN(a)) {
    (n || (n = S2[a].p || (t || []).length || 0),
      (i = 1 + (a >= 128 ? 1 : 0) + 1),
      n >= 128 && ++i,
      n >= 16384 && ++i,
      n >= 2097152 && ++i);
    var s = e.next(i);
    a <= 127
      ? s.write_shift(1, a)
      : (s.write_shift(1, (a & 127) + 128), s.write_shift(1, a >> 7));
    for (var l = 0; l != 4; ++l)
      if (n >= 128) (s.write_shift(1, (n & 127) + 128), (n >>= 7));
      else {
        s.write_shift(1, n);
        break;
      }
    n > 0 && s0(t) && e.push(t);
  }
}
function fn(e, r, t) {
  var n = bt(e);
  if (
    (r.s
      ? (n.cRel && (n.c += r.s.c), n.rRel && (n.r += r.s.r))
      : (n.cRel && (n.c += r.c), n.rRel && (n.r += r.r)),
    !t || t.biff < 12)
  ) {
    for (; n.c >= 256;) n.c -= 256;
    for (; n.r >= 65536;) n.r -= 65536;
  }
  return n;
}
function j0(e, r, t) {
  var n = bt(e);
  return ((n.s = fn(n.s, r.s, t)), (n.e = fn(n.e, r.s, t)), n);
}
function on(e, r) {
  if (e.cRel && e.c < 0) for (e = bt(e); e.c < 0;) e.c += r > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = bt(e); e.r < 0;) e.r += r > 8 ? 1048576 : r > 5 ? 65536 : 16384;
  var t = Be(e);
  return (
    !e.cRel && e.cRel != null && (t = Nc(t)),
    !e.rRel && e.rRel != null && (t = Ic(t)),
    t
  );
}
function ka(e, r) {
  return e.s.r == 0 &&
    !e.s.rRel &&
    e.e.r == (r.biff >= 12 ? 1048575 : r.biff >= 8 ? 65536 : 16384) &&
    !e.e.rRel
    ? (e.s.cRel ? "" : "$") +
        mt(e.s.c) +
        ":" +
        (e.e.cRel ? "" : "$") +
        mt(e.e.c)
    : e.s.c == 0 &&
        !e.s.cRel &&
        e.e.c == (r.biff >= 12 ? 16383 : 255) &&
        !e.e.cRel
      ? (e.s.rRel ? "" : "$") +
        ct(e.s.r) +
        ":" +
        (e.e.rRel ? "" : "$") +
        ct(e.e.r)
      : on(e.s, r.biff) + ":" + on(e.e, r.biff);
}
function l0(e) {
  return parseInt(Rc(e), 10) - 1;
}
function ct(e) {
  return "" + (e + 1);
}
function Ic(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Rc(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function f0(e) {
  for (var r = Pc(e), t = 0, n = 0; n !== r.length; ++n)
    t = 26 * t + r.charCodeAt(n) - 64;
  return t - 1;
}
function mt(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var r = "";
  for (++e; e; e = Math.floor((e - 1) / 26))
    r = String.fromCharCode(((e - 1) % 26) + 65) + r;
  return r;
}
function Nc(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function Pc(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Lc(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function rt(e) {
  for (var r = 0, t = 0, n = 0; n < e.length; ++n) {
    var a = e.charCodeAt(n);
    a >= 48 && a <= 57
      ? (r = 10 * r + (a - 48))
      : a >= 65 && a <= 90 && (t = 26 * t + (a - 64));
  }
  return { c: t - 1, r: r - 1 };
}
function Be(e) {
  for (var r = e.c + 1, t = ""; r; r = ((r - 1) / 26) | 0)
    t = String.fromCharCode(((r - 1) % 26) + 65) + t;
  return t + (e.r + 1);
}
function Ot(e) {
  var r = e.indexOf(":");
  return r == -1
    ? { s: rt(e), e: rt(e) }
    : { s: rt(e.slice(0, r)), e: rt(e.slice(r + 1)) };
}
function Qe(e, r) {
  return typeof r > "u" || typeof r == "number"
    ? Qe(e.s, e.e)
    : (typeof e != "string" && (e = Be(e)),
      typeof r != "string" && (r = Be(r)),
      e == r ? e : e + ":" + r);
}
function He(e) {
  var r = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } },
    t = 0,
    n = 0,
    a = 0,
    i = e.length;
  for (t = 0; n < i && !((a = e.charCodeAt(n) - 64) < 1 || a > 26); ++n)
    t = 26 * t + a;
  for (
    r.s.c = --t, t = 0;
    n < i && !((a = e.charCodeAt(n) - 48) < 0 || a > 9);
    ++n
  )
    t = 10 * t + a;
  if (((r.s.r = --t), n === i || a != 10))
    return ((r.e.c = r.s.c), (r.e.r = r.s.r), r);
  for (++n, t = 0; n != i && !((a = e.charCodeAt(n) - 64) < 1 || a > 26); ++n)
    t = 26 * t + a;
  for (
    r.e.c = --t, t = 0;
    n != i && !((a = e.charCodeAt(n) - 48) < 0 || a > 9);
    ++n
  )
    t = 10 * t + a;
  return ((r.e.r = --t), r);
}
function Q0(e, r) {
  var t = e.t == "d" && r instanceof Date;
  if (e.z != null)
    try {
      return (e.w = hr(e.z, t ? yt(r) : r));
    } catch {}
  try {
    return (e.w = hr((e.XF || {}).numFmtId || (t ? 14 : 0), t ? yt(r) : r));
  } catch {
    return "" + r;
  }
}
function nr(e, r, t) {
  return e == null || e.t == null || e.t == "z"
    ? ""
    : e.w !== void 0
      ? e.w
      : (e.t == "d" && !e.z && t && t.dateNF && (e.z = t.dateNF),
        e.t == "e" ? wn[e.v] || e.v : r == null ? Q0(e, e.v) : Q0(e, r));
}
function Cr(e, r) {
  var t = r && r.sheet ? r.sheet : "Sheet1",
    n = {};
  return ((n[t] = e), { SheetNames: [t], Sheets: n });
}
function xs(e, r, t) {
  var n = t || {},
    a = e ? Array.isArray(e) : n.dense,
    i = e || (a ? [] : {}),
    s = 0,
    l = 0;
  if (i && n.origin != null) {
    if (typeof n.origin == "number") s = n.origin;
    else {
      var o = typeof n.origin == "string" ? rt(n.origin) : n.origin;
      ((s = o.r), (l = o.c));
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var f = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var c = He(i["!ref"]);
    ((f.s.c = c.s.c),
      (f.s.r = c.s.r),
      (f.e.c = Math.max(f.e.c, c.e.c)),
      (f.e.r = Math.max(f.e.r, c.e.r)),
      s == -1 && (f.e.r = s = c.e.r + 1));
  }
  for (var x = 0; x != r.length; ++x)
    if (r[x]) {
      if (!Array.isArray(r[x]))
        throw new Error("aoa_to_sheet expects an array of arrays");
      for (var h = 0; h != r[x].length; ++h)
        if (!(typeof r[x][h] > "u")) {
          var d = { v: r[x][h] },
            m = s + x,
            u = l + h;
          if (
            (f.s.r > m && (f.s.r = m),
            f.s.c > u && (f.s.c = u),
            f.e.r < m && (f.e.r = m),
            f.e.c < u && (f.e.c = u),
            r[x][h] &&
              typeof r[x][h] == "object" &&
              !Array.isArray(r[x][h]) &&
              !(r[x][h] instanceof Date))
          )
            d = r[x][h];
          else if (
            (Array.isArray(d.v) && ((d.f = r[x][h][1]), (d.v = d.v[0])),
            d.v === null)
          )
            if (d.f) d.t = "n";
            else if (n.nullError) ((d.t = "e"), (d.v = 0));
            else if (n.sheetStubs) d.t = "z";
            else continue;
          else
            typeof d.v == "number"
              ? (d.t = "n")
              : typeof d.v == "boolean"
                ? (d.t = "b")
                : d.v instanceof Date
                  ? ((d.z = n.dateNF || Xe[14]),
                    n.cellDates
                      ? ((d.t = "d"), (d.w = hr(d.z, yt(d.v))))
                      : ((d.t = "n"), (d.v = yt(d.v)), (d.w = hr(d.z, d.v))))
                  : (d.t = "s");
          if (a)
            (i[m] || (i[m] = []),
              i[m][u] && i[m][u].z && (d.z = i[m][u].z),
              (i[m][u] = d));
          else {
            var v = Be({ c: u, r: m });
            (i[v] && i[v].z && (d.z = i[v].z), (i[v] = d));
          }
        }
    }
  return (f.s.c < 1e7 && (i["!ref"] = Qe(f)), i);
}
function Kr(e, r) {
  return xs(null, e, r);
}
function Bc(e) {
  return e.read_shift(4, "i");
}
function Gt(e, r) {
  return (r || (r = H(4)), r.write_shift(4, e), r);
}
function gt(e) {
  var r = e.read_shift(4);
  return r === 0 ? "" : e.read_shift(r, "dbcs");
}
function nt(e, r) {
  var t = !1;
  return (
    r == null && ((t = !0), (r = H(4 + 2 * e.length))),
    r.write_shift(4, e.length),
    e.length > 0 && r.write_shift(0, e, "dbcs"),
    t ? r.slice(0, r.l) : r
  );
}
function Mc(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function Uc(e, r) {
  return (r || (r = H(4)), r.write_shift(2, 0), r.write_shift(2, 0), r);
}
function o0(e, r) {
  var t = e.l,
    n = e.read_shift(1),
    a = gt(e),
    i = [],
    s = { t: a, h: a };
  if (n & 1) {
    for (var l = e.read_shift(4), o = 0; o != l; ++o) i.push(Mc(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return ((e.l = t + r), s);
}
function Hc(e, r) {
  var t = !1;
  return (
    r == null && ((t = !0), (r = H(15 + 4 * e.t.length))),
    r.write_shift(1, 0),
    nt(e.t, r),
    t ? r.slice(0, r.l) : r
  );
}
var Wc = o0;
function Vc(e, r) {
  var t = !1;
  return (
    r == null && ((t = !0), (r = H(23 + 4 * e.t.length))),
    r.write_shift(1, 1),
    nt(e.t, r),
    r.write_shift(4, 1),
    Uc({}, r),
    t ? r.slice(0, r.l) : r
  );
}
function Nt(e) {
  var r = e.read_shift(4),
    t = e.read_shift(2);
  return ((t += e.read_shift(1) << 16), e.l++, { c: r, iStyleRef: t });
}
function Dr(e, r) {
  return (
    r == null && (r = H(8)),
    r.write_shift(-4, e.c),
    r.write_shift(3, e.iStyleRef || e.s),
    r.write_shift(1, 0),
    r
  );
}
function kr(e) {
  var r = e.read_shift(2);
  return ((r += e.read_shift(1) << 16), e.l++, { c: -1, iStyleRef: r });
}
function Or(e, r) {
  return (
    r == null && (r = H(4)),
    r.write_shift(3, e.iStyleRef || e.s),
    r.write_shift(1, 0),
    r
  );
}
var Gc = gt,
  ps = nt;
function c0(e) {
  var r = e.read_shift(4);
  return r === 0 || r === 4294967295 ? "" : e.read_shift(r, "dbcs");
}
function qn(e, r) {
  var t = !1;
  return (
    r == null && ((t = !0), (r = H(127))),
    r.write_shift(4, e.length > 0 ? e.length : 4294967295),
    e.length > 0 && r.write_shift(0, e, "dbcs"),
    t ? r.slice(0, r.l) : r
  );
}
var Yc = gt,
  Va = c0,
  u0 = qn;
function vs(e) {
  var r = e.slice(e.l, e.l + 4),
    t = r[0] & 1,
    n = r[0] & 2;
  e.l += 4;
  var a =
    n === 0 ? Zn([0, 0, 0, 0, r[0] & 252, r[1], r[2], r[3]], 0) : Tr(r, 0) >> 2;
  return t ? a / 100 : a;
}
function ms(e, r) {
  r == null && (r = H(4));
  var t = 0,
    n = 0,
    a = e * 100;
  if (
    (e == (e | 0) && e >= -536870912 && e < 1 << 29
      ? (n = 1)
      : a == (a | 0) && a >= -536870912 && a < 1 << 29 && ((n = 1), (t = 1)),
    n)
  )
    r.write_shift(-4, ((t ? a : e) << 2) + (t + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function gs(e) {
  var r = { s: {}, e: {} };
  return (
    (r.s.r = e.read_shift(4)),
    (r.e.r = e.read_shift(4)),
    (r.s.c = e.read_shift(4)),
    (r.e.c = e.read_shift(4)),
    r
  );
}
function $c(e, r) {
  return (
    r || (r = H(16)),
    r.write_shift(4, e.s.r),
    r.write_shift(4, e.e.r),
    r.write_shift(4, e.s.c),
    r.write_shift(4, e.e.c),
    r
  );
}
var Ir = gs,
  jr = $c;
function Qr(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function yr(e, r) {
  return (r || H(8)).write_shift(8, e, "f");
}
function zc(e) {
  var r = {},
    t = e.read_shift(1),
    n = t >>> 1,
    a = e.read_shift(1),
    i = e.read_shift(2, "i"),
    s = e.read_shift(1),
    l = e.read_shift(1),
    o = e.read_shift(1);
  switch ((e.l++, n)) {
    case 0:
      r.auto = 1;
      break;
    case 1:
      r.index = a;
      var f = tu[a];
      f && (r.rgb = li(f));
      break;
    case 2:
      r.rgb = li([s, l, o]);
      break;
    case 3:
      r.theme = a;
      break;
  }
  return (i != 0 && (r.tint = i > 0 ? i / 32767 : i / 32768), r);
}
function ea(e, r) {
  if ((r || (r = H(8)), !e || e.auto))
    return (r.write_shift(4, 0), r.write_shift(4, 0), r);
  e.index != null
    ? (r.write_shift(1, 2), r.write_shift(1, e.index))
    : e.theme != null
      ? (r.write_shift(1, 6), r.write_shift(1, e.theme))
      : (r.write_shift(1, 5), r.write_shift(1, 0));
  var t = e.tint || 0;
  if (
    (t > 0 ? (t *= 32767) : t < 0 && (t *= 32768),
    r.write_shift(2, t),
    !e.rgb || e.theme != null)
  )
    (r.write_shift(2, 0), r.write_shift(1, 0), r.write_shift(1, 0));
  else {
    var n = e.rgb || "FFFFFF";
    (typeof n == "number" && (n = ("000000" + n.toString(16)).slice(-6)),
      r.write_shift(1, parseInt(n.slice(0, 2), 16)),
      r.write_shift(1, parseInt(n.slice(2, 4), 16)),
      r.write_shift(1, parseInt(n.slice(4, 6), 16)),
      r.write_shift(1, 255));
  }
  return r;
}
function Xc(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = {
    fBold: r & 1,
    fItalic: r & 2,
    fUnderline: r & 4,
    fStrikeout: r & 8,
    fOutline: r & 16,
    fShadow: r & 32,
    fCondense: r & 64,
    fExtend: r & 128,
  };
  return t;
}
function Kc(e, r) {
  r || (r = H(2));
  var t =
    (e.italic ? 2 : 0) |
    (e.strike ? 8 : 0) |
    (e.outline ? 16 : 0) |
    (e.shadow ? 32 : 0) |
    (e.condense ? 64 : 0) |
    (e.extend ? 128 : 0);
  return (r.write_shift(1, t), r.write_shift(1, 0), r);
}
var _s = 2,
  Ft = 3,
  Pn = 11,
  ta = 19,
  Ln = 64,
  jc = 65,
  Qc = 71,
  Jc = 4108,
  Zc = 4126,
  lt = 80,
  J0 = {
    1: { n: "CodePage", t: _s },
    2: { n: "Category", t: lt },
    3: { n: "PresentationFormat", t: lt },
    4: { n: "ByteCount", t: Ft },
    5: { n: "LineCount", t: Ft },
    6: { n: "ParagraphCount", t: Ft },
    7: { n: "SlideCount", t: Ft },
    8: { n: "NoteCount", t: Ft },
    9: { n: "HiddenCount", t: Ft },
    10: { n: "MultimediaClipCount", t: Ft },
    11: { n: "ScaleCrop", t: Pn },
    12: { n: "HeadingPairs", t: Jc },
    13: { n: "TitlesOfParts", t: Zc },
    14: { n: "Manager", t: lt },
    15: { n: "Company", t: lt },
    16: { n: "LinksUpToDate", t: Pn },
    17: { n: "CharacterCount", t: Ft },
    19: { n: "SharedDoc", t: Pn },
    22: { n: "HyperlinksChanged", t: Pn },
    23: { n: "AppVersion", t: Ft, p: "version" },
    24: { n: "DigSig", t: jc },
    26: { n: "ContentType", t: lt },
    27: { n: "ContentStatus", t: lt },
    28: { n: "Language", t: lt },
    29: { n: "Version", t: lt },
    255: {},
    2147483648: { n: "Locale", t: ta },
    2147483651: { n: "Behavior", t: ta },
    1919054434: {},
  },
  Z0 = {
    1: { n: "CodePage", t: _s },
    2: { n: "Title", t: lt },
    3: { n: "Subject", t: lt },
    4: { n: "Author", t: lt },
    5: { n: "Keywords", t: lt },
    6: { n: "Comments", t: lt },
    7: { n: "Template", t: lt },
    8: { n: "LastAuthor", t: lt },
    9: { n: "RevNumber", t: lt },
    10: { n: "EditTime", t: Ln },
    11: { n: "LastPrinted", t: Ln },
    12: { n: "CreatedDate", t: Ln },
    13: { n: "ModifiedDate", t: Ln },
    14: { n: "PageCount", t: Ft },
    15: { n: "WordCount", t: Ft },
    16: { n: "CharCount", t: Ft },
    17: { n: "Thumbnail", t: Qc },
    18: { n: "Application", t: lt },
    19: { n: "DocSecurity", t: Ft },
    255: {},
    2147483648: { n: "Locale", t: ta },
    2147483651: { n: "Behavior", t: ta },
    1919054434: {},
  };
function qc(e) {
  return e.map(function (r) {
    return [(r >> 16) & 255, (r >> 8) & 255, r & 255];
  });
}
var eu = qc([
    0, 16777215, 16711680, 65280, 255, 16776960, 16711935, 65535, 0, 16777215,
    16711680, 65280, 255, 16776960, 16711935, 65535, 8388608, 32768, 128,
    8421376, 8388736, 32896, 12632256, 8421504, 10066431, 10040166, 16777164,
    13434879, 6684774, 16744576, 26316, 13421823, 128, 16711935, 16776960,
    65535, 8388736, 8388608, 32896, 255, 52479, 13434879, 13434828, 16777113,
    10079487, 16751052, 13408767, 16764057, 3368703, 3394764, 10079232,
    16763904, 16750848, 16737792, 6710937, 9868950, 13158, 3381606, 13056,
    3355392, 10040064, 10040166, 3355545, 3355443, 16777215, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]),
  tu = bt(eu),
  wn = {
    0: "#NULL!",
    7: "#DIV/0!",
    15: "#VALUE!",
    23: "#REF!",
    29: "#NAME?",
    36: "#NUM!",
    42: "#N/A",
    43: "#GETTING_DATA",
    255: "#WTF?",
  },
  ru = {
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml":
      "workbooks",
    "application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
    "application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
    "application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml":
      "workbooks",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml":
      "sheets",
    "application/vnd.ms-excel.worksheet": "sheets",
    "application/vnd.ms-excel.binIndexWs": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml":
      "charts",
    "application/vnd.ms-excel.chartsheet": "charts",
    "application/vnd.ms-excel.macrosheet+xml": "macros",
    "application/vnd.ms-excel.macrosheet": "macros",
    "application/vnd.ms-excel.intlmacrosheet": "TODO",
    "application/vnd.ms-excel.binIndexMs": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml":
      "dialogs",
    "application/vnd.ms-excel.dialogsheet": "dialogs",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml":
      "strs",
    "application/vnd.ms-excel.sharedStrings": "strs",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml":
      "styles",
    "application/vnd.ms-excel.styles": "styles",
    "application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
    "application/vnd.openxmlformats-officedocument.custom-properties+xml":
      "custprops",
    "application/vnd.openxmlformats-officedocument.extended-properties+xml":
      "extprops",
    "application/vnd.openxmlformats-officedocument.customXmlProperties+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty":
      "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml":
      "comments",
    "application/vnd.ms-excel.comments": "comments",
    "application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
    "application/vnd.ms-excel.person+xml": "people",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml":
      "metadata",
    "application/vnd.ms-excel.sheetMetadata": "metadata",
    "application/vnd.ms-excel.pivotTable": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
    "application/vnd.ms-office.chartcolorstyle+xml": "TODO",
    "application/vnd.ms-office.chartstyle+xml": "TODO",
    "application/vnd.ms-office.chartex+xml": "TODO",
    "application/vnd.ms-excel.calcChain": "calcchains",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml":
      "calcchains",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings":
      "TODO",
    "application/vnd.ms-office.activeX": "TODO",
    "application/vnd.ms-office.activeX+xml": "TODO",
    "application/vnd.ms-excel.attachedToolbars": "TODO",
    "application/vnd.ms-excel.connections": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml":
      "TODO",
    "application/vnd.ms-excel.externalLink": "links",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml":
      "links",
    "application/vnd.ms-excel.pivotCacheDefinition": "TODO",
    "application/vnd.ms-excel.pivotCacheRecords": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml":
      "TODO",
    "application/vnd.ms-excel.queryTable": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml":
      "TODO",
    "application/vnd.ms-excel.userNames": "TODO",
    "application/vnd.ms-excel.revisionHeaders": "TODO",
    "application/vnd.ms-excel.revisionLog": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml":
      "TODO",
    "application/vnd.ms-excel.tableSingleCells": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml":
      "TODO",
    "application/vnd.ms-excel.slicer": "TODO",
    "application/vnd.ms-excel.slicerCache": "TODO",
    "application/vnd.ms-excel.slicer+xml": "TODO",
    "application/vnd.ms-excel.slicerCache+xml": "TODO",
    "application/vnd.ms-excel.wsSortMap": "TODO",
    "application/vnd.ms-excel.table": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.theme+xml": "themes",
    "application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
    "application/vnd.ms-excel.Timeline+xml": "TODO",
    "application/vnd.ms-excel.TimelineCache+xml": "TODO",
    "application/vnd.ms-office.vbaProject": "vba",
    "application/vnd.ms-office.vbaProjectSignature": "TODO",
    "application/vnd.ms-office.volatileDependencies": "TODO",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml":
      "TODO",
    "application/vnd.ms-excel.controlproperties+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.model+data": "TODO",
    "application/vnd.ms-excel.Survey+xml": "TODO",
    "application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
    "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml":
      "TODO",
    "application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
    "application/vnd.openxmlformats-package.relationships+xml": "rels",
    "application/vnd.openxmlformats-officedocument.oleObject": "TODO",
    "image/png": "TODO",
    sheet: "js",
  },
  Bn = {
    workbooks: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",
      xlsm: "application/vnd.ms-excel.sheet.macroEnabled.main+xml",
      xlsb: "application/vnd.ms-excel.sheet.binary.macroEnabled.main",
      xlam: "application/vnd.ms-excel.addin.macroEnabled.main+xml",
      xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml",
    },
    strs: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",
      xlsb: "application/vnd.ms-excel.sharedStrings",
    },
    comments: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
      xlsb: "application/vnd.ms-excel.comments",
    },
    sheets: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
      xlsb: "application/vnd.ms-excel.worksheet",
    },
    charts: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",
      xlsb: "application/vnd.ms-excel.chartsheet",
    },
    dialogs: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",
      xlsb: "application/vnd.ms-excel.dialogsheet",
    },
    macros: {
      xlsx: "application/vnd.ms-excel.macrosheet+xml",
      xlsb: "application/vnd.ms-excel.macrosheet",
    },
    metadata: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",
      xlsb: "application/vnd.ms-excel.sheetMetadata",
    },
    styles: {
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",
      xlsb: "application/vnd.ms-excel.styles",
    },
  };
function Ts() {
  return {
    workbooks: [],
    sheets: [],
    charts: [],
    dialogs: [],
    macros: [],
    rels: [],
    strs: [],
    comments: [],
    threadedcomments: [],
    links: [],
    coreprops: [],
    extprops: [],
    custprops: [],
    themes: [],
    styles: [],
    calcchains: [],
    vba: [],
    drawings: [],
    metadata: [],
    people: [],
    TODO: [],
    xmlns: "",
  };
}
function As(e, r) {
  var t = hc(ru),
    n = [],
    a;
  ((n[n.length] = Je),
    (n[n.length] = te("Types", null, {
      xmlns: tt.CT,
      "xmlns:xsd": tt.xsd,
      "xmlns:xsi": tt.xsi,
    })),
    (n = n.concat(
      [
        ["xml", "application/xml"],
        ["bin", "application/vnd.ms-excel.sheet.binary.macroEnabled.main"],
        ["vml", "application/vnd.openxmlformats-officedocument.vmlDrawing"],
        ["data", "application/vnd.openxmlformats-officedocument.model+data"],
        ["bmp", "image/bmp"],
        ["png", "image/png"],
        ["gif", "image/gif"],
        ["emf", "image/x-emf"],
        ["wmf", "image/x-wmf"],
        ["jpg", "image/jpeg"],
        ["jpeg", "image/jpeg"],
        ["tif", "image/tiff"],
        ["tiff", "image/tiff"],
        ["pdf", "application/pdf"],
        ["rels", "application/vnd.openxmlformats-package.relationships+xml"],
      ].map(function (o) {
        return te("Default", null, { Extension: o[0], ContentType: o[1] });
      }),
    )));
  var i = function (o) {
      e[o] &&
        e[o].length > 0 &&
        ((a = e[o][0]),
        (n[n.length] = te("Override", null, {
          PartName: (a[0] == "/" ? "" : "/") + a,
          ContentType: Bn[o][r.bookType] || Bn[o].xlsx,
        })));
    },
    s = function (o) {
      (e[o] || []).forEach(function (f) {
        n[n.length] = te("Override", null, {
          PartName: (f[0] == "/" ? "" : "/") + f,
          ContentType: Bn[o][r.bookType] || Bn[o].xlsx,
        });
      });
    },
    l = function (o) {
      (e[o] || []).forEach(function (f) {
        n[n.length] = te("Override", null, {
          PartName: (f[0] == "/" ? "" : "/") + f,
          ContentType: t[o][0],
        });
      });
    };
  return (
    i("workbooks"),
    s("sheets"),
    s("charts"),
    l("themes"),
    ["strs", "styles"].forEach(i),
    ["coreprops", "extprops", "custprops"].forEach(l),
    l("vba"),
    l("comments"),
    l("threadedcomments"),
    l("drawings"),
    s("metadata"),
    l("people"),
    n.length > 2 &&
      ((n[n.length] = "</Types>"), (n[1] = n[1].replace("/>", ">"))),
    n.join("")
  );
}
var Oe = {
  WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  HLINK:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
  VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
  XPATH:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
  XMISS:
    "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
  CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  CORE_PROPS:
    "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
  EXT_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
  CUST_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
  SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
  STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
  THEME:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
  WS: [
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
    "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet",
  ],
  DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
  XLMETA:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
  TCMNT:
    "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
  PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
  VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject",
};
function Es(e) {
  var r = e.lastIndexOf("/");
  return e.slice(0, r + 1) + "_rels/" + e.slice(r + 1) + ".rels";
}
function Gr(e) {
  var r = [Je, te("Relationships", null, { xmlns: tt.RELS })];
  return (
    ut(e["!id"]).forEach(function (t) {
      r[r.length] = te("Relationship", null, e["!id"][t]);
    }),
    r.length > 2 &&
      ((r[r.length] = "</Relationships>"), (r[1] = r[1].replace("/>", ">"))),
    r.join("")
  );
}
function Pe(e, r, t, n, a, i) {
  if (
    (a || (a = {}),
    e["!id"] || (e["!id"] = {}),
    e["!idx"] || (e["!idx"] = 1),
    r < 0)
  )
    for (r = e["!idx"]; e["!id"]["rId" + r]; ++r);
  if (
    ((e["!idx"] = r + 1),
    (a.Id = "rId" + r),
    (a.Type = n),
    (a.Target = t),
    [Oe.HLINK, Oe.XPATH, Oe.XMISS].indexOf(a.Type) > -1 &&
      (a.TargetMode = "External"),
    e["!id"][a.Id])
  )
    throw new Error("Cannot rewrite rId " + r);
  return (
    (e["!id"][a.Id] = a),
    (e[("/" + a.Target).replace("//", "/")] = a),
    r
  );
}
function nu(e) {
  var r = [Je];
  (r.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`),
    r.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`));
  for (var t = 0; t < e.length; ++t)
    r.push(
      '  <manifest:file-entry manifest:full-path="' +
        e[t][0] +
        '" manifest:media-type="' +
        e[t][1] +
        `"/>
`,
    );
  return (r.push("</manifest:manifest>"), r.join(""));
}
function q0(e, r, t) {
  return [
    '  <rdf:Description rdf:about="' +
      e +
      `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' +
      (t || "odf") +
      "#" +
      r +
      `"/>
`,
    `  </rdf:Description>
`,
  ].join("");
}
function au(e, r) {
  return [
    '  <rdf:Description rdf:about="' +
      e +
      `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' +
      r +
      `"/>
`,
    `  </rdf:Description>
`,
  ].join("");
}
function iu(e) {
  var r = [Je];
  r.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var t = 0; t != e.length; ++t)
    (r.push(q0(e[t][0], e[t][1])), r.push(au("", e[t][0])));
  return (r.push(q0("", "Document", "pkg")), r.push("</rdf:RDF>"), r.join(""));
}
function ws() {
  return (
    '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' +
    zn.version +
    "</meta:generator></office:meta></office:document-meta>"
  );
}
var wr = [
  ["cp:category", "Category"],
  ["cp:contentStatus", "ContentStatus"],
  ["cp:keywords", "Keywords"],
  ["cp:lastModifiedBy", "LastAuthor"],
  ["cp:lastPrinted", "LastPrinted"],
  ["cp:revision", "RevNumber"],
  ["cp:version", "Version"],
  ["dc:creator", "Author"],
  ["dc:description", "Comments"],
  ["dc:identifier", "Identifier"],
  ["dc:language", "Language"],
  ["dc:subject", "Subject"],
  ["dc:title", "Title"],
  ["dcterms:created", "CreatedDate", "date"],
  ["dcterms:modified", "ModifiedDate", "date"],
];
function Oa(e, r, t, n, a) {
  a[e] != null ||
    r == null ||
    r === "" ||
    ((a[e] = r), (r = Le(r)), (n[n.length] = t ? te(e, r, t) : ot(e, r)));
}
function Ss(e, r) {
  var t = r || {},
    n = [
      Je,
      te("cp:coreProperties", null, {
        "xmlns:cp": tt.CORE_PROPS,
        "xmlns:dc": tt.dc,
        "xmlns:dcterms": tt.dcterms,
        "xmlns:dcmitype": tt.dcmitype,
        "xmlns:xsi": tt.xsi,
      }),
    ],
    a = {};
  if (!e && !t.Props) return n.join("");
  e &&
    (e.CreatedDate != null &&
      Oa(
        "dcterms:created",
        typeof e.CreatedDate == "string"
          ? e.CreatedDate
          : Wa(e.CreatedDate, t.WTF),
        { "xsi:type": "dcterms:W3CDTF" },
        n,
        a,
      ),
    e.ModifiedDate != null &&
      Oa(
        "dcterms:modified",
        typeof e.ModifiedDate == "string"
          ? e.ModifiedDate
          : Wa(e.ModifiedDate, t.WTF),
        { "xsi:type": "dcterms:W3CDTF" },
        n,
        a,
      ));
  for (var i = 0; i != wr.length; ++i) {
    var s = wr[i],
      l = t.Props && t.Props[s[1]] != null ? t.Props[s[1]] : e ? e[s[1]] : null;
    (l === !0
      ? (l = "1")
      : l === !1
        ? (l = "0")
        : typeof l == "number" && (l = String(l)),
      l != null && Oa(s[0], l, null, n, a));
  }
  return (
    n.length > 2 &&
      ((n[n.length] = "</cp:coreProperties>"),
      (n[1] = n[1].replace("/>", ">"))),
    n.join("")
  );
}
var Yr = [
    ["Application", "Application", "string"],
    ["AppVersion", "AppVersion", "string"],
    ["Company", "Company", "string"],
    ["DocSecurity", "DocSecurity", "string"],
    ["Manager", "Manager", "string"],
    ["HyperlinksChanged", "HyperlinksChanged", "bool"],
    ["SharedDoc", "SharedDoc", "bool"],
    ["LinksUpToDate", "LinksUpToDate", "bool"],
    ["ScaleCrop", "ScaleCrop", "bool"],
    ["HeadingPairs", "HeadingPairs", "raw"],
    ["TitlesOfParts", "TitlesOfParts", "raw"],
  ],
  ys = [
    "Worksheets",
    "SheetNames",
    "NamedRanges",
    "DefinedNames",
    "Chartsheets",
    "ChartNames",
  ];
function bs(e) {
  var r = [],
    t = te;
  return (
    e || (e = {}),
    (e.Application = "SheetJS"),
    (r[r.length] = Je),
    (r[r.length] = te("Properties", null, {
      xmlns: tt.EXT_PROPS,
      "xmlns:vt": tt.vt,
    })),
    Yr.forEach(function (n) {
      if (e[n[1]] !== void 0) {
        var a;
        switch (n[2]) {
          case "string":
            a = Le(String(e[n[1]]));
            break;
          case "bool":
            a = e[n[1]] ? "true" : "false";
            break;
        }
        a !== void 0 && (r[r.length] = t(n[0], a));
      }
    }),
    (r[r.length] = t(
      "HeadingPairs",
      t(
        "vt:vector",
        t("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") +
          t("vt:variant", t("vt:i4", String(e.Worksheets))),
        { size: 2, baseType: "variant" },
      ),
    )),
    (r[r.length] = t(
      "TitlesOfParts",
      t(
        "vt:vector",
        e.SheetNames.map(function (n) {
          return "<vt:lpstr>" + Le(n) + "</vt:lpstr>";
        }).join(""),
        { size: e.Worksheets, baseType: "lpstr" },
      ),
    )),
    r.length > 2 &&
      ((r[r.length] = "</Properties>"), (r[1] = r[1].replace("/>", ">"))),
    r.join("")
  );
}
function Fs(e) {
  var r = [
    Je,
    te("Properties", null, { xmlns: tt.CUST_PROPS, "xmlns:vt": tt.vt }),
  ];
  if (!e) return r.join("");
  var t = 1;
  return (
    ut(e).forEach(function (a) {
      (++t,
        (r[r.length] = te("property", wc(e[a]), {
          fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
          pid: t,
          name: Le(a),
        })));
    }),
    r.length > 2 &&
      ((r[r.length] = "</Properties>"), (r[1] = r[1].replace("/>", ">"))),
    r.join("")
  );
}
var ei = {
  Title: "Title",
  Subject: "Subject",
  Author: "Author",
  Keywords: "Keywords",
  Comments: "Description",
  LastAuthor: "LastAuthor",
  RevNumber: "Revision",
  Application: "AppName",
  LastPrinted: "LastPrinted",
  CreatedDate: "Created",
  ModifiedDate: "LastSaved",
  Category: "Category",
  Manager: "Manager",
  Company: "Company",
  AppVersion: "Version",
  ContentStatus: "ContentStatus",
  Identifier: "Identifier",
  Language: "Language",
};
function su(e, r) {
  var t = [];
  return (
    ut(ei)
      .map(function (n) {
        for (var a = 0; a < wr.length; ++a) if (wr[a][1] == n) return wr[a];
        for (a = 0; a < Yr.length; ++a) if (Yr[a][1] == n) return Yr[a];
        throw n;
      })
      .forEach(function (n) {
        if (e[n[1]] != null) {
          var a =
            r && r.Props && r.Props[n[1]] != null ? r.Props[n[1]] : e[n[1]];
          switch (n[2]) {
            case "date":
              a = new Date(a).toISOString().replace(/\.\d*Z/, "Z");
              break;
          }
          (typeof a == "number"
            ? (a = String(a))
            : a === !0 || a === !1
              ? (a = a ? "1" : "0")
              : a instanceof Date &&
                (a = new Date(a).toISOString().replace(/\.\d*Z/, "")),
            t.push(ot(ei[n[1]] || n[1], a)));
        }
      }),
    te("DocumentProperties", t.join(""), { xmlns: Dt.o })
  );
}
function lu(e, r) {
  var t = ["Worksheets", "SheetNames"],
    n = "CustomDocumentProperties",
    a = [];
  return (
    e &&
      ut(e).forEach(function (i) {
        if (Object.prototype.hasOwnProperty.call(e, i)) {
          for (var s = 0; s < wr.length; ++s) if (i == wr[s][1]) return;
          for (s = 0; s < Yr.length; ++s) if (i == Yr[s][1]) return;
          for (s = 0; s < t.length; ++s) if (i == t[s]) return;
          var l = e[i],
            o = "string";
          (typeof l == "number"
            ? ((o = "float"), (l = String(l)))
            : l === !0 || l === !1
              ? ((o = "boolean"), (l = l ? "1" : "0"))
              : (l = String(l)),
            a.push(te(W0(i), l, { "dt:dt": o })));
        }
      }),
    r &&
      ut(r).forEach(function (i) {
        if (
          Object.prototype.hasOwnProperty.call(r, i) &&
          !(e && Object.prototype.hasOwnProperty.call(e, i))
        ) {
          var s = r[i],
            l = "string";
          (typeof s == "number"
            ? ((l = "float"), (s = String(s)))
            : s === !0 || s === !1
              ? ((l = "boolean"), (s = s ? "1" : "0"))
              : s instanceof Date
                ? ((l = "dateTime.tz"), (s = s.toISOString()))
                : (s = String(s)),
            a.push(te(W0(i), s, { "dt:dt": l })));
        }
      }),
    "<" + n + ' xmlns="' + Dt.o + '">' + a.join("") + "</" + n + ">"
  );
}
function fu(e) {
  var r = typeof e == "string" ? new Date(Date.parse(e)) : e,
    t = r.getTime() / 1e3 + 11644473600,
    n = t % Math.pow(2, 32),
    a = (t - n) / Math.pow(2, 32);
  ((n *= 1e7), (a *= 1e7));
  var i = (n / Math.pow(2, 32)) | 0;
  i > 0 && ((n = n % Math.pow(2, 32)), (a += i));
  var s = H(8);
  return (s.write_shift(4, n), s.write_shift(4, a), s);
}
function ti(e, r) {
  var t = H(4),
    n = H(4);
  switch ((t.write_shift(4, e == 80 ? 31 : e), e)) {
    case 3:
      n.write_shift(-4, r);
      break;
    case 5:
      ((n = H(8)), n.write_shift(8, r, "f"));
      break;
    case 11:
      n.write_shift(4, r ? 1 : 0);
      break;
    case 64:
      n = fu(r);
      break;
    case 31:
    case 80:
      for (
        n = H(4 + 2 * (r.length + 1) + (r.length % 2 ? 0 : 2)),
          n.write_shift(4, r.length + 1),
          n.write_shift(0, r, "dbcs");
        n.l != n.length;
      )
        n.write_shift(1, 0);
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + r);
  }
  return ft([t, n]);
}
var Cs = [
  "CodePage",
  "Thumbnail",
  "_PID_LINKBASE",
  "_PID_HLINKS",
  "SystemIdentifier",
  "FMTID",
];
function ou(e) {
  switch (typeof e) {
    case "boolean":
      return 11;
    case "number":
      return (e | 0) == e ? 3 : 5;
    case "string":
      return 31;
    case "object":
      if (e instanceof Date) return 64;
      break;
  }
  return -1;
}
function ri(e, r, t) {
  var n = H(8),
    a = [],
    i = [],
    s = 8,
    l = 0,
    o = H(8),
    f = H(8);
  if (
    (o.write_shift(4, 2),
    o.write_shift(4, 1200),
    f.write_shift(4, 1),
    i.push(o),
    a.push(f),
    (s += 8 + o.length),
    !r)
  ) {
    ((f = H(8)), f.write_shift(4, 0), a.unshift(f));
    var c = [H(4)];
    for (c[0].write_shift(4, e.length), l = 0; l < e.length; ++l) {
      var x = e[l][0];
      for (
        o = H(8 + 2 * (x.length + 1) + (x.length % 2 ? 0 : 2)),
          o.write_shift(4, l + 2),
          o.write_shift(4, x.length + 1),
          o.write_shift(0, x, "dbcs");
        o.l != o.length;
      )
        o.write_shift(1, 0);
      c.push(o);
    }
    ((o = ft(c)), i.unshift(o), (s += 8 + o.length));
  }
  for (l = 0; l < e.length; ++l)
    if (
      !(r && !r[e[l][0]]) &&
      !(Cs.indexOf(e[l][0]) > -1 || ys.indexOf(e[l][0]) > -1) &&
      e[l][1] != null
    ) {
      var h = e[l][1],
        d = 0;
      if (r) {
        d = +r[e[l][0]];
        var m = t[d];
        if (m.p == "version" && typeof h == "string") {
          var u = h.split(".");
          h = (+u[0] << 16) + (+u[1] || 0);
        }
        o = ti(m.t, h);
      } else {
        var v = ou(h);
        (v == -1 && ((v = 31), (h = String(h))), (o = ti(v, h)));
      }
      (i.push(o),
        (f = H(8)),
        f.write_shift(4, r ? d : 2 + l),
        a.push(f),
        (s += 8 + o.length));
    }
  var T = 8 * (i.length + 1);
  for (l = 0; l < i.length; ++l) (a[l].write_shift(4, T), (T += i[l].length));
  return (
    n.write_shift(4, s),
    n.write_shift(4, i.length),
    ft([n].concat(a).concat(i))
  );
}
function ni(e, r, t, n, a, i) {
  var s = H(a ? 68 : 48),
    l = [s];
  (s.write_shift(2, 65534),
    s.write_shift(2, 0),
    s.write_shift(4, 842412599),
    s.write_shift(16, Ue.utils.consts.HEADER_CLSID, "hex"),
    s.write_shift(4, a ? 2 : 1),
    s.write_shift(16, r, "hex"),
    s.write_shift(4, a ? 68 : 48));
  var o = ri(e, t, n);
  if ((l.push(o), a)) {
    var f = ri(a, null, null);
    (s.write_shift(16, i, "hex"), s.write_shift(4, 68 + o.length), l.push(f));
  }
  return ft(l);
}
function cu(e, r) {
  r || (r = H(e));
  for (var t = 0; t < e; ++t) r.write_shift(1, 0);
  return r;
}
function uu(e, r) {
  return e.read_shift(r) === 1;
}
function Tt(e, r) {
  return (r || (r = H(2)), r.write_shift(2, +!!e), r);
}
function Ds(e) {
  return e.read_shift(2, "u");
}
function Rt(e, r) {
  return (r || (r = H(2)), r.write_shift(2, e), r);
}
function ks(e, r, t) {
  return (
    t || (t = H(2)),
    t.write_shift(1, r == "e" ? +e : +!!e),
    t.write_shift(1, r == "e" ? 1 : 0),
    t
  );
}
function Os(e, r, t) {
  var n = e.read_shift(t && t.biff >= 12 ? 2 : 1),
    a = "sbcs-cont";
  if ((t && t.biff >= 8, !t || t.biff == 8)) {
    var i = e.read_shift(1);
    i && (a = "dbcs-cont");
  } else t.biff == 12 && (a = "wstr");
  t.biff >= 2 && t.biff <= 5 && (a = "cpstr");
  var s = n ? e.read_shift(n, a) : "";
  return s;
}
function hu(e) {
  var r = e.t || "",
    t = H(3);
  (t.write_shift(2, r.length), t.write_shift(1, 1));
  var n = H(2 * r.length);
  n.write_shift(2 * r.length, r, "utf16le");
  var a = [t, n];
  return ft(a);
}
function du(e, r, t) {
  var n;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return e.read_shift(r, "cpstr");
    if (t.biff >= 12) return e.read_shift(r, "dbcs-cont");
  }
  var a = e.read_shift(1);
  return (
    a === 0
      ? (n = e.read_shift(r, "sbcs-cont"))
      : (n = e.read_shift(r, "dbcs-cont")),
    n
  );
}
function xu(e, r, t) {
  var n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return n === 0 ? (e.l++, "") : du(e, n, t);
}
function pu(e, r, t) {
  if (t.biff > 5) return xu(e, r, t);
  var n = e.read_shift(1);
  return n === 0
    ? (e.l++, "")
    : e.read_shift(n, t.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function Is(e, r, t) {
  return (
    t || (t = H(3 + 2 * e.length)),
    t.write_shift(2, e.length),
    t.write_shift(1, 1),
    t.write_shift(31, e, "utf16le"),
    t
  );
}
function ai(e, r) {
  (r || (r = H(6 + e.length * 2)), r.write_shift(4, 1 + e.length));
  for (var t = 0; t < e.length; ++t) r.write_shift(2, e.charCodeAt(t));
  return (r.write_shift(2, 0), r);
}
function vu(e) {
  var r = H(512),
    t = 0,
    n = e.Target;
  n.slice(0, 7) == "file://" && (n = n.slice(7));
  var a = n.indexOf("#"),
    i = a > -1 ? 31 : 23;
  switch (n.charAt(0)) {
    case "#":
      i = 28;
      break;
    case ".":
      i &= -3;
      break;
  }
  (r.write_shift(4, 2), r.write_shift(4, i));
  var s = [8, 6815827, 6619237, 4849780, 83];
  for (t = 0; t < s.length; ++t) r.write_shift(4, s[t]);
  if (i == 28) ((n = n.slice(1)), ai(n, r));
  else if (i & 2) {
    for (
      s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), t = 0;
      t < s.length;
      ++t
    )
      r.write_shift(1, parseInt(s[t], 16));
    var l = a > -1 ? n.slice(0, a) : n;
    for (r.write_shift(4, 2 * (l.length + 1)), t = 0; t < l.length; ++t)
      r.write_shift(2, l.charCodeAt(t));
    (r.write_shift(2, 0), i & 8 && ai(a > -1 ? n.slice(a + 1) : "", r));
  } else {
    for (
      s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), t = 0;
      t < s.length;
      ++t
    )
      r.write_shift(1, parseInt(s[t], 16));
    for (
      var o = 0;
      n.slice(o * 3, o * 3 + 3) == "../" || n.slice(o * 3, o * 3 + 3) == "..\\";
    )
      ++o;
    for (
      r.write_shift(2, o), r.write_shift(4, n.length - 3 * o + 1), t = 0;
      t < n.length - 3 * o;
      ++t
    )
      r.write_shift(1, n.charCodeAt(t + 3 * o) & 255);
    for (
      r.write_shift(1, 0),
        r.write_shift(2, 65535),
        r.write_shift(2, 57005),
        t = 0;
      t < 6;
      ++t
    )
      r.write_shift(4, 0);
  }
  return r.slice(0, r.l);
}
function br(e, r, t, n) {
  return (
    n || (n = H(6)),
    n.write_shift(2, e),
    n.write_shift(2, r),
    n.write_shift(2, t || 0),
    n
  );
}
function mu(e, r, t) {
  var n = t.biff > 8 ? 4 : 2,
    a = e.read_shift(n),
    i = e.read_shift(n, "i"),
    s = e.read_shift(n, "i");
  return [a, i, s];
}
function gu(e) {
  var r = e.read_shift(2),
    t = e.read_shift(2),
    n = e.read_shift(2),
    a = e.read_shift(2);
  return { s: { c: n, r }, e: { c: a, r: t } };
}
function Rs(e, r) {
  return (
    r || (r = H(8)),
    r.write_shift(2, e.s.r),
    r.write_shift(2, e.e.r),
    r.write_shift(2, e.s.c),
    r.write_shift(2, e.e.c),
    r
  );
}
function h0(e, r, t) {
  var n = 1536,
    a = 16;
  switch (t.bookType) {
    case "biff8":
      break;
    case "biff5":
      ((n = 1280), (a = 8));
      break;
    case "biff4":
      ((n = 4), (a = 6));
      break;
    case "biff3":
      ((n = 3), (a = 6));
      break;
    case "biff2":
      ((n = 2), (a = 4));
      break;
    case "xla":
      break;
    default:
      throw new Error("unsupported BIFF version");
  }
  var i = H(a);
  return (
    i.write_shift(2, n),
    i.write_shift(2, r),
    a > 4 && i.write_shift(2, 29282),
    a > 6 && i.write_shift(2, 1997),
    a > 8 &&
      (i.write_shift(2, 49161),
      i.write_shift(2, 1),
      i.write_shift(2, 1798),
      i.write_shift(2, 0)),
    i
  );
}
function _u(e, r) {
  var t = !r || r.biff == 8,
    n = H(t ? 112 : 54);
  for (
    n.write_shift(r.biff == 8 ? 2 : 1, 7),
      t && n.write_shift(1, 0),
      n.write_shift(4, 859007059),
      n.write_shift(4, 5458548 | (t ? 0 : 536870912));
    n.l < n.length;
  )
    n.write_shift(1, t ? 0 : 32);
  return n;
}
function Tu(e, r) {
  var t = !r || r.biff >= 8 ? 2 : 1,
    n = H(8 + t * e.name.length);
  (n.write_shift(4, e.pos),
    n.write_shift(1, e.hs || 0),
    n.write_shift(1, e.dt),
    n.write_shift(1, e.name.length),
    r.biff >= 8 && n.write_shift(1, 1),
    n.write_shift(t * e.name.length, e.name, r.biff < 8 ? "sbcs" : "utf16le"));
  var a = n.slice(0, n.l);
  return ((a.l = n.l), a);
}
function Au(e, r) {
  var t = H(8);
  (t.write_shift(4, e.Count), t.write_shift(4, e.Unique));
  for (var n = [], a = 0; a < e.length; ++a) n[a] = hu(e[a]);
  var i = ft([t].concat(n));
  return (
    (i.parts = [t.length].concat(
      n.map(function (s) {
        return s.length;
      }),
    )),
    i
  );
}
function Eu() {
  var e = H(18);
  return (
    e.write_shift(2, 0),
    e.write_shift(2, 0),
    e.write_shift(2, 29280),
    e.write_shift(2, 17600),
    e.write_shift(2, 56),
    e.write_shift(2, 0),
    e.write_shift(2, 0),
    e.write_shift(2, 1),
    e.write_shift(2, 500),
    e
  );
}
function wu(e) {
  var r = H(18),
    t = 1718;
  return (
    e && e.RTL && (t |= 64),
    r.write_shift(2, t),
    r.write_shift(4, 0),
    r.write_shift(4, 64),
    r.write_shift(4, 0),
    r.write_shift(4, 0),
    r
  );
}
function Su(e, r) {
  var t = e.name || "Arial",
    n = r && r.biff == 5,
    a = n ? 15 + t.length : 16 + 2 * t.length,
    i = H(a);
  return (
    i.write_shift(2, e.sz * 20),
    i.write_shift(4, 0),
    i.write_shift(2, 400),
    i.write_shift(4, 0),
    i.write_shift(2, 0),
    i.write_shift(1, t.length),
    n || i.write_shift(1, 1),
    i.write_shift((n ? 1 : 2) * t.length, t, n ? "sbcs" : "utf16le"),
    i
  );
}
function yu(e, r, t, n) {
  var a = H(10);
  return (br(e, r, n, a), a.write_shift(4, t), a);
}
function bu(e, r, t, n, a) {
  var i = !a || a.biff == 8,
    s = H(8 + +i + (1 + i) * t.length);
  return (
    br(e, r, n, s),
    s.write_shift(2, t.length),
    i && s.write_shift(1, 1),
    s.write_shift((1 + i) * t.length, t, i ? "utf16le" : "sbcs"),
    s
  );
}
function Fu(e, r, t, n) {
  var a = t && t.biff == 5;
  (n || (n = H(a ? 3 + r.length : 5 + 2 * r.length)),
    n.write_shift(2, e),
    n.write_shift(a ? 1 : 2, r.length),
    a || n.write_shift(1, 1),
    n.write_shift((a ? 1 : 2) * r.length, r, a ? "sbcs" : "utf16le"));
  var i = n.length > n.l ? n.slice(0, n.l) : n;
  return (i.l == null && (i.l = i.length), i);
}
function Cu(e, r) {
  var t = r.biff == 8 || !r.biff ? 4 : 2,
    n = H(2 * t + 6);
  return (
    n.write_shift(t, e.s.r),
    n.write_shift(t, e.e.r + 1),
    n.write_shift(2, e.s.c),
    n.write_shift(2, e.e.c + 1),
    n.write_shift(2, 0),
    n
  );
}
function ii(e, r, t, n) {
  var a = t && t.biff == 5;
  (n || (n = H(a ? 16 : 20)),
    n.write_shift(2, 0),
    e.style
      ? (n.write_shift(2, e.numFmtId || 0), n.write_shift(2, 65524))
      : (n.write_shift(2, e.numFmtId || 0), n.write_shift(2, r << 4)));
  var i = 0;
  return (
    e.numFmtId > 0 && a && (i |= 1024),
    n.write_shift(4, i),
    n.write_shift(4, 0),
    a || n.write_shift(4, 0),
    n.write_shift(2, 0),
    n
  );
}
function Du(e) {
  var r = H(8);
  return (r.write_shift(4, 0), r.write_shift(2, 0), r.write_shift(2, 0), r);
}
function ku(e, r, t, n, a, i) {
  var s = H(8);
  return (br(e, r, n, s), ks(t, i, s), s);
}
function Ou(e, r, t, n) {
  var a = H(14);
  return (br(e, r, n, a), yr(t, a), a);
}
function Iu(e, r, t) {
  if (t.biff < 8) return Ru(e, r, t);
  for (
    var n = [], a = e.l + r, i = e.read_shift(t.biff > 8 ? 4 : 2);
    i-- !== 0;
  )
    n.push(mu(e, t.biff > 8 ? 12 : 6, t));
  if (e.l != a) throw new Error("Bad ExternSheet: " + e.l + " != " + a);
  return n;
}
function Ru(e, r, t) {
  e[e.l + 1] == 3 && e[e.l]++;
  var n = Os(e, r, t);
  return n.charCodeAt(0) == 3 ? n.slice(1) : n;
}
function Nu(e) {
  var r = H(2 + e.length * 8);
  r.write_shift(2, e.length);
  for (var t = 0; t < e.length; ++t) Rs(e[t], r);
  return r;
}
function Pu(e) {
  var r = H(24),
    t = rt(e[0]);
  (r.write_shift(2, t.r),
    r.write_shift(2, t.r),
    r.write_shift(2, t.c),
    r.write_shift(2, t.c));
  for (
    var n = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), a = 0;
    a < 16;
    ++a
  )
    r.write_shift(1, parseInt(n[a], 16));
  return ft([r, vu(e[1])]);
}
function Lu(e) {
  var r = e[1].Tooltip,
    t = H(10 + 2 * (r.length + 1));
  t.write_shift(2, 2048);
  var n = rt(e[0]);
  (t.write_shift(2, n.r),
    t.write_shift(2, n.r),
    t.write_shift(2, n.c),
    t.write_shift(2, n.c));
  for (var a = 0; a < r.length; ++a) t.write_shift(2, r.charCodeAt(a));
  return (t.write_shift(2, 0), t);
}
function Bu(e) {
  return (e || (e = H(4)), e.write_shift(2, 1), e.write_shift(2, 1), e);
}
function Mu(e, r, t) {
  if (!t.cellStyles) return jt(e, r);
  var n = t && t.biff >= 12 ? 4 : 2,
    a = e.read_shift(n),
    i = e.read_shift(n),
    s = e.read_shift(n),
    l = e.read_shift(n),
    o = e.read_shift(2);
  n == 2 && (e.l += 2);
  var f = { s: a, e: i, w: s, ixfe: l, flags: o };
  return ((t.biff >= 5 || !t.biff) && (f.level = (o >> 8) & 7), f);
}
function Uu(e, r) {
  var t = H(12);
  (t.write_shift(2, r),
    t.write_shift(2, r),
    t.write_shift(2, e.width * 256),
    t.write_shift(2, 0));
  var n = 0;
  return (
    e.hidden && (n |= 1),
    t.write_shift(1, n),
    (n = e.level || 0),
    t.write_shift(1, n),
    t.write_shift(2, 0),
    t
  );
}
function Hu(e) {
  for (var r = H(2 * e), t = 0; t < e; ++t) r.write_shift(2, t + 1);
  return r;
}
function Wu(e, r, t) {
  var n = H(15);
  return (yn(n, e, r), n.write_shift(8, t, "f"), n);
}
function Vu(e, r, t) {
  var n = H(9);
  return (yn(n, e, r), n.write_shift(2, t), n);
}
var Gu = (function () {
    var e = {
        1: 437,
        2: 850,
        3: 1252,
        4: 1e4,
        100: 852,
        101: 866,
        102: 865,
        103: 861,
        104: 895,
        105: 620,
        106: 737,
        107: 857,
        120: 950,
        121: 949,
        122: 936,
        123: 932,
        124: 874,
        125: 1255,
        126: 1256,
        150: 10007,
        151: 10029,
        152: 10006,
        200: 1250,
        201: 1251,
        202: 1254,
        203: 1253,
        0: 20127,
        8: 865,
        9: 437,
        10: 850,
        11: 437,
        13: 437,
        14: 850,
        15: 437,
        16: 850,
        17: 437,
        18: 850,
        19: 932,
        20: 850,
        21: 437,
        22: 850,
        23: 865,
        24: 437,
        25: 437,
        26: 850,
        27: 437,
        28: 863,
        29: 850,
        31: 852,
        34: 852,
        35: 852,
        36: 860,
        37: 850,
        38: 866,
        55: 850,
        64: 852,
        77: 936,
        78: 949,
        79: 950,
        80: 874,
        87: 1252,
        88: 1252,
        89: 1252,
        108: 863,
        134: 737,
        135: 852,
        136: 857,
        204: 1257,
        255: 16969,
      },
      r = t0({
        1: 437,
        2: 850,
        3: 1252,
        4: 1e4,
        100: 852,
        101: 866,
        102: 865,
        103: 861,
        104: 895,
        105: 620,
        106: 737,
        107: 857,
        120: 950,
        121: 949,
        122: 936,
        123: 932,
        124: 874,
        125: 1255,
        126: 1256,
        150: 10007,
        151: 10029,
        152: 10006,
        200: 1250,
        201: 1251,
        202: 1254,
        203: 1253,
        0: 20127,
      });
    function t(l, o) {
      var f = [],
        c = Sr(1);
      switch (o.type) {
        case "base64":
          c = Ht(rr(l));
          break;
        case "binary":
          c = Ht(l);
          break;
        case "buffer":
        case "array":
          c = l;
          break;
      }
      Ct(c, 0);
      var x = c.read_shift(1),
        h = !!(x & 136),
        d = !1,
        m = !1;
      switch (x) {
        case 2:
          break;
        case 3:
          break;
        case 48:
          ((d = !0), (h = !0));
          break;
        case 49:
          ((d = !0), (h = !0));
          break;
        case 131:
          break;
        case 139:
          break;
        case 140:
          m = !0;
          break;
        case 245:
          break;
        default:
          throw new Error("DBF Unsupported Version: " + x.toString(16));
      }
      var u = 0,
        v = 521;
      (x == 2 && (u = c.read_shift(2)),
        (c.l += 3),
        x != 2 && (u = c.read_shift(4)),
        u > 1048576 && (u = 1e6),
        x != 2 && (v = c.read_shift(2)));
      var T = c.read_shift(2),
        y = o.codepage || 1252;
      (x != 2 &&
        ((c.l += 16),
        c.read_shift(1),
        c[c.l] !== 0 && (y = e[c[c.l]]),
        (c.l += 1),
        (c.l += 2)),
        m && (c.l += 36));
      for (
        var b = [],
          D = {},
          L = Math.min(c.length, x == 2 ? 521 : v - 10 - (d ? 264 : 0)),
          U = m ? 32 : 11;
        c.l < L && c[c.l] != 13;
      )
        switch (
          ((D = {}),
          (D.name = Xn.utils
            .decode(y, c.slice(c.l, c.l + U))
            .replace(/[\u0000\r\n].*$/g, "")),
          (c.l += U),
          (D.type = String.fromCharCode(c.read_shift(1))),
          x != 2 && !m && (D.offset = c.read_shift(4)),
          (D.len = c.read_shift(1)),
          x == 2 && (D.offset = c.read_shift(2)),
          (D.dec = c.read_shift(1)),
          D.name.length && b.push(D),
          x != 2 && (c.l += m ? 13 : 14),
          D.type)
        ) {
          case "B":
            (!d || D.len != 8) &&
              o.WTF &&
              console.log("Skipping " + D.name + ":" + D.type);
            break;
          case "G":
          case "P":
            o.WTF && console.log("Skipping " + D.name + ":" + D.type);
            break;
          case "+":
          case "0":
          case "@":
          case "C":
          case "D":
          case "F":
          case "I":
          case "L":
          case "M":
          case "N":
          case "O":
          case "T":
          case "Y":
            break;
          default:
            throw new Error("Unknown Field Type: " + D.type);
        }
      if ((c[c.l] !== 13 && (c.l = v - 1), c.read_shift(1) !== 13))
        throw new Error("DBF Terminator not found " + c.l + " " + c[c.l]);
      c.l = v;
      var w = 0,
        F = 0;
      for (f[0] = [], F = 0; F != b.length; ++F) f[0][F] = b[F].name;
      for (; u-- > 0;) {
        if (c[c.l] === 42) {
          c.l += T;
          continue;
        }
        for (++c.l, f[++w] = [], F = 0, F = 0; F != b.length; ++F) {
          var k = c.slice(c.l, c.l + b[F].len);
          ((c.l += b[F].len), Ct(k, 0));
          var W = Xn.utils.decode(y, k);
          switch (b[F].type) {
            case "C":
              W.trim().length && (f[w][F] = W.replace(/\s+$/, ""));
              break;
            case "D":
              W.length === 8
                ? (f[w][F] = new Date(
                    +W.slice(0, 4),
                    +W.slice(4, 6) - 1,
                    +W.slice(6, 8),
                  ))
                : (f[w][F] = W);
              break;
            case "F":
              f[w][F] = parseFloat(W.trim());
              break;
            case "+":
            case "I":
              f[w][F] = m
                ? k.read_shift(-4, "i") ^ 2147483648
                : k.read_shift(4, "i");
              break;
            case "L":
              switch (W.trim().toUpperCase()) {
                case "Y":
                case "T":
                  f[w][F] = !0;
                  break;
                case "N":
                case "F":
                  f[w][F] = !1;
                  break;
                case "":
                case "?":
                  break;
                default:
                  throw new Error("DBF Unrecognized L:|" + W + "|");
              }
              break;
            case "M":
              if (!h)
                throw new Error(
                  "DBF Unexpected MEMO for type " + x.toString(16),
                );
              f[w][F] =
                "##MEMO##" + (m ? parseInt(W.trim(), 10) : k.read_shift(4));
              break;
            case "N":
              ((W = W.replace(/\u0000/g, "").trim()),
                W && W != "." && (f[w][F] = +W || 0));
              break;
            case "@":
              f[w][F] = new Date(k.read_shift(-8, "f") - 621356832e5);
              break;
            case "T":
              f[w][F] = new Date(
                (k.read_shift(4) - 2440588) * 864e5 + k.read_shift(4),
              );
              break;
            case "Y":
              f[w][F] =
                k.read_shift(4, "i") / 1e4 +
                (k.read_shift(4, "i") / 1e4) * Math.pow(2, 32);
              break;
            case "O":
              f[w][F] = -k.read_shift(-8, "f");
              break;
            case "B":
              if (d && b[F].len == 8) {
                f[w][F] = k.read_shift(8, "f");
                break;
              }
            case "G":
            case "P":
              k.l += b[F].len;
              break;
            case "0":
              if (b[F].name === "_NullFlags") break;
            default:
              throw new Error("DBF Unsupported data type " + b[F].type);
          }
        }
      }
      if (x != 2 && c.l < c.length && c[c.l++] != 26)
        throw new Error(
          "DBF EOF Marker missing " +
            (c.l - 1) +
            " of " +
            c.length +
            " " +
            c[c.l - 1].toString(16),
        );
      return (
        o && o.sheetRows && (f = f.slice(0, o.sheetRows)),
        (o.DBF = b),
        f
      );
    }
    function n(l, o) {
      var f = o || {};
      f.dateNF || (f.dateNF = "yyyymmdd");
      var c = Kr(t(l, f), f);
      return (
        (c["!cols"] = f.DBF.map(function (x) {
          return { wch: x.len, DBF: x };
        })),
        delete f.DBF,
        c
      );
    }
    function a(l, o) {
      try {
        return Cr(n(l, o), o);
      } catch (f) {
        if (o && o.WTF) throw f;
      }
      return { SheetNames: [], Sheets: {} };
    }
    var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
    function s(l, o) {
      var f = o || {};
      if ((+f.codepage >= 0 && hn(+f.codepage), f.type == "string"))
        throw new Error("Cannot write DBF to JS string");
      var c = St(),
        x = sa(l, { header: 1, raw: !0, cellDates: !0 }),
        h = x[0],
        d = x.slice(1),
        m = l["!cols"] || [],
        u = 0,
        v = 0,
        T = 0,
        y = 1;
      for (u = 0; u < h.length; ++u) {
        if (((m[u] || {}).DBF || {}).name) {
          ((h[u] = m[u].DBF.name), ++T);
          continue;
        }
        if (h[u] != null) {
          if (
            (++T,
            typeof h[u] == "number" && (h[u] = h[u].toString(10)),
            typeof h[u] != "string")
          )
            throw new Error(
              "DBF Invalid column name " + h[u] + " |" + typeof h[u] + "|",
            );
          if (h.indexOf(h[u]) !== u) {
            for (v = 0; v < 1024; ++v)
              if (h.indexOf(h[u] + "_" + v) == -1) {
                h[u] += "_" + v;
                break;
              }
          }
        }
      }
      var b = He(l["!ref"]),
        D = [],
        L = [],
        U = [];
      for (u = 0; u <= b.e.c - b.s.c; ++u) {
        var w = "",
          F = "",
          k = 0,
          W = [];
        for (v = 0; v < d.length; ++v) d[v][u] != null && W.push(d[v][u]);
        if (W.length == 0 || h[u] == null) {
          D[u] = "?";
          continue;
        }
        for (v = 0; v < W.length; ++v) {
          switch (typeof W[v]) {
            case "number":
              F = "B";
              break;
            case "string":
              F = "C";
              break;
            case "boolean":
              F = "L";
              break;
            case "object":
              F = W[v] instanceof Date ? "D" : "C";
              break;
            default:
              F = "C";
          }
          ((k = Math.max(k, String(W[v]).length)), (w = w && w != F ? "C" : F));
        }
        (k > 250 && (k = 250),
          (F = ((m[u] || {}).DBF || {}).type),
          F == "C" && m[u].DBF.len > k && (k = m[u].DBF.len),
          w == "B" &&
            F == "N" &&
            ((w = "N"), (U[u] = m[u].DBF.dec), (k = m[u].DBF.len)),
          (L[u] = w == "C" || F == "N" ? k : i[w] || 0),
          (y += L[u]),
          (D[u] = w));
      }
      var G = c.next(32);
      for (
        G.write_shift(4, 318902576),
          G.write_shift(4, d.length),
          G.write_shift(2, 296 + 32 * T),
          G.write_shift(2, y),
          u = 0;
        u < 4;
        ++u
      )
        G.write_shift(4, 0);
      for (
        G.write_shift(4, 0 | ((+r[Pi] || 3) << 8)), u = 0, v = 0;
        u < h.length;
        ++u
      )
        if (h[u] != null) {
          var Y = c.next(32),
            ae = (h[u].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
          (Y.write_shift(1, ae, "sbcs"),
            Y.write_shift(1, D[u] == "?" ? "C" : D[u], "sbcs"),
            Y.write_shift(4, v),
            Y.write_shift(1, L[u] || i[D[u]] || 0),
            Y.write_shift(1, U[u] || 0),
            Y.write_shift(1, 2),
            Y.write_shift(4, 0),
            Y.write_shift(1, 0),
            Y.write_shift(4, 0),
            Y.write_shift(4, 0),
            (v += L[u] || i[D[u]] || 0));
        }
      var Ae = c.next(264);
      for (Ae.write_shift(4, 13), u = 0; u < 65; ++u) Ae.write_shift(4, 0);
      for (u = 0; u < d.length; ++u) {
        var pe = c.next(y);
        for (pe.write_shift(1, 0), v = 0; v < h.length; ++v)
          if (h[v] != null)
            switch (D[v]) {
              case "L":
                pe.write_shift(1, d[u][v] == null ? 63 : d[u][v] ? 84 : 70);
                break;
              case "B":
                pe.write_shift(8, d[u][v] || 0, "f");
                break;
              case "N":
                var ye = "0";
                for (
                  typeof d[u][v] == "number" &&
                    (ye = d[u][v].toFixed(U[v] || 0)),
                    T = 0;
                  T < L[v] - ye.length;
                  ++T
                )
                  pe.write_shift(1, 32);
                pe.write_shift(1, ye, "sbcs");
                break;
              case "D":
                d[u][v]
                  ? (pe.write_shift(
                      4,
                      ("0000" + d[u][v].getFullYear()).slice(-4),
                      "sbcs",
                    ),
                    pe.write_shift(
                      2,
                      ("00" + (d[u][v].getMonth() + 1)).slice(-2),
                      "sbcs",
                    ),
                    pe.write_shift(
                      2,
                      ("00" + d[u][v].getDate()).slice(-2),
                      "sbcs",
                    ))
                  : pe.write_shift(8, "00000000", "sbcs");
                break;
              case "C":
                var Ee = String(d[u][v] != null ? d[u][v] : "").slice(0, L[v]);
                for (
                  pe.write_shift(1, Ee, "sbcs"), T = 0;
                  T < L[v] - Ee.length;
                  ++T
                )
                  pe.write_shift(1, 32);
                break;
            }
      }
      return (c.next(1).write_shift(1, 26), c.end());
    }
    return { to_workbook: a, to_sheet: n, from_sheet: s };
  })(),
  Yu = (function () {
    var e = {
        AA: "À",
        BA: "Á",
        CA: "Â",
        DA: 195,
        HA: "Ä",
        JA: 197,
        AE: "È",
        BE: "É",
        CE: "Ê",
        HE: "Ë",
        AI: "Ì",
        BI: "Í",
        CI: "Î",
        HI: "Ï",
        AO: "Ò",
        BO: "Ó",
        CO: "Ô",
        DO: 213,
        HO: "Ö",
        AU: "Ù",
        BU: "Ú",
        CU: "Û",
        HU: "Ü",
        Aa: "à",
        Ba: "á",
        Ca: "â",
        Da: 227,
        Ha: "ä",
        Ja: 229,
        Ae: "è",
        Be: "é",
        Ce: "ê",
        He: "ë",
        Ai: "ì",
        Bi: "í",
        Ci: "î",
        Hi: "ï",
        Ao: "ò",
        Bo: "ó",
        Co: "ô",
        Do: 245,
        Ho: "ö",
        Au: "ù",
        Bu: "ú",
        Cu: "û",
        Hu: "ü",
        KC: "Ç",
        Kc: "ç",
        q: "æ",
        z: "œ",
        a: "Æ",
        j: "Œ",
        DN: 209,
        Dn: 241,
        Hy: 255,
        S: 169,
        c: 170,
        R: 174,
        "B ": 180,
        0: 176,
        1: 177,
        2: 178,
        3: 179,
        5: 181,
        6: 182,
        7: 183,
        Q: 185,
        k: 186,
        b: 208,
        i: 216,
        l: 222,
        s: 240,
        y: 248,
        "!": 161,
        '"': 162,
        "#": 163,
        "(": 164,
        "%": 165,
        "'": 167,
        "H ": 168,
        "+": 171,
        ";": 187,
        "<": 188,
        "=": 189,
        ">": 190,
        "?": 191,
        "{": 223,
      },
      r = new RegExp(
        "\x1BN(" +
          ut(e)
            .join("|")
            .replace(/\|\|\|/, "|\\||")
            .replace(/([?()+])/g, "\\$1") +
          "|\\|)",
        "gm",
      ),
      t = function (h, d) {
        var m = e[d];
        return typeof m == "number" ? D0(m) : m;
      },
      n = function (h, d, m) {
        var u = ((d.charCodeAt(0) - 32) << 4) | (m.charCodeAt(0) - 48);
        return u == 59 ? h : D0(u);
      };
    e["|"] = 254;
    function a(h, d) {
      switch (d.type) {
        case "base64":
          return i(rr(h), d);
        case "binary":
          return i(h, d);
        case "buffer":
          return i(Ie && Buffer.isBuffer(h) ? h.toString("binary") : Tn(h), d);
        case "array":
          return i(pa(h), d);
      }
      throw new Error("Unrecognized type " + d.type);
    }
    function i(h, d) {
      var m = h.split(/[\n\r]+/),
        u = -1,
        v = -1,
        T = 0,
        y = 0,
        b = [],
        D = [],
        L = null,
        U = {},
        w = [],
        F = [],
        k = [],
        W = 0,
        G;
      for (+d.codepage >= 0 && hn(+d.codepage); T !== m.length; ++T) {
        W = 0;
        var Y = m[T].trim()
            .replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, n)
            .replace(r, t),
          ae = Y.replace(/;;/g, "\0")
            .split(";")
            .map(function (O) {
              return O.replace(/\u0000/g, ";");
            }),
          Ae = ae[0],
          pe;
        if (Y.length > 0)
          switch (Ae) {
            case "ID":
              break;
            case "E":
              break;
            case "B":
              break;
            case "O":
              break;
            case "W":
              break;
            case "P":
              ae[1].charAt(0) == "P" && D.push(Y.slice(3).replace(/;;/g, ";"));
              break;
            case "C":
              var ye = !1,
                Ee = !1,
                Ve = !1,
                Ge = !1,
                Et = -1,
                at = -1;
              for (y = 1; y < ae.length; ++y)
                switch (ae[y].charAt(0)) {
                  case "A":
                    break;
                  case "X":
                    ((v = parseInt(ae[y].slice(1)) - 1), (Ee = !0));
                    break;
                  case "Y":
                    for (
                      u = parseInt(ae[y].slice(1)) - 1,
                        Ee || (v = 0),
                        G = b.length;
                      G <= u;
                      ++G
                    )
                      b[G] = [];
                    break;
                  case "K":
                    ((pe = ae[y].slice(1)),
                      pe.charAt(0) === '"'
                        ? (pe = pe.slice(1, pe.length - 1))
                        : pe === "TRUE"
                          ? (pe = !0)
                          : pe === "FALSE"
                            ? (pe = !1)
                            : isNaN(er(pe))
                              ? isNaN(xn(pe).getDate()) || (pe = At(pe))
                              : ((pe = er(pe)),
                                L !== null && Xi(L) && (pe = Ji(pe))),
                      (ye = !0));
                    break;
                  case "E":
                    Ge = !0;
                    var C = V1(ae[y].slice(1), { r: u, c: v });
                    b[u][v] = [b[u][v], C];
                    break;
                  case "S":
                    ((Ve = !0), (b[u][v] = [b[u][v], "S5S"]));
                    break;
                  case "G":
                    break;
                  case "R":
                    Et = parseInt(ae[y].slice(1)) - 1;
                    break;
                  case "C":
                    at = parseInt(ae[y].slice(1)) - 1;
                    break;
                  default:
                    if (d && d.WTF) throw new Error("SYLK bad record " + Y);
                }
              if (
                (ye &&
                  (b[u][v] && b[u][v].length == 2
                    ? (b[u][v][0] = pe)
                    : (b[u][v] = pe),
                  (L = null)),
                Ve)
              ) {
                if (Ge)
                  throw new Error(
                    "SYLK shared formula cannot have own formula",
                  );
                var M = Et > -1 && b[Et][at];
                if (!M || !M[1])
                  throw new Error("SYLK shared formula cannot find base");
                b[u][v][1] = G1(M[1], { r: u - Et, c: v - at });
              }
              break;
            case "F":
              var I = 0;
              for (y = 1; y < ae.length; ++y)
                switch (ae[y].charAt(0)) {
                  case "X":
                    ((v = parseInt(ae[y].slice(1)) - 1), ++I);
                    break;
                  case "Y":
                    for (
                      u = parseInt(ae[y].slice(1)) - 1, G = b.length;
                      G <= u;
                      ++G
                    )
                      b[G] = [];
                    break;
                  case "M":
                    W = parseInt(ae[y].slice(1)) / 20;
                    break;
                  case "F":
                    break;
                  case "G":
                    break;
                  case "P":
                    L = D[parseInt(ae[y].slice(1))];
                    break;
                  case "S":
                    break;
                  case "D":
                    break;
                  case "N":
                    break;
                  case "W":
                    for (
                      k = ae[y].slice(1).split(" "), G = parseInt(k[0], 10);
                      G <= parseInt(k[1], 10);
                      ++G
                    )
                      ((W = parseInt(k[2], 10)),
                        (F[G - 1] = W === 0 ? { hidden: !0 } : { wch: W }),
                        d0(F[G - 1]));
                    break;
                  case "C":
                    ((v = parseInt(ae[y].slice(1)) - 1), F[v] || (F[v] = {}));
                    break;
                  case "R":
                    ((u = parseInt(ae[y].slice(1)) - 1),
                      w[u] || (w[u] = {}),
                      W > 0
                        ? ((w[u].hpt = W), (w[u].hpx = Ms(W)))
                        : W === 0 && (w[u].hidden = !0));
                    break;
                  default:
                    if (d && d.WTF) throw new Error("SYLK bad record " + Y);
                }
              I < 1 && (L = null);
              break;
            default:
              if (d && d.WTF) throw new Error("SYLK bad record " + Y);
          }
      }
      return (
        w.length > 0 && (U["!rows"] = w),
        F.length > 0 && (U["!cols"] = F),
        d && d.sheetRows && (b = b.slice(0, d.sheetRows)),
        [b, U]
      );
    }
    function s(h, d) {
      var m = a(h, d),
        u = m[0],
        v = m[1],
        T = Kr(u, d);
      return (
        ut(v).forEach(function (y) {
          T[y] = v[y];
        }),
        T
      );
    }
    function l(h, d) {
      return Cr(s(h, d), d);
    }
    function o(h, d, m, u) {
      var v = "C;Y" + (m + 1) + ";X" + (u + 1) + ";K";
      switch (h.t) {
        case "n":
          ((v += h.v || 0),
            h.f && !h.F && (v += ";E" + p0(h.f, { r: m, c: u })));
          break;
        case "b":
          v += h.v ? "TRUE" : "FALSE";
          break;
        case "e":
          v += h.w || h.v;
          break;
        case "d":
          v += '"' + (h.w || h.v) + '"';
          break;
        case "s":
          v += '"' + h.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
          break;
      }
      return v;
    }
    function f(h, d) {
      d.forEach(function (m, u) {
        var v = "F;W" + (u + 1) + " " + (u + 1) + " ";
        (m.hidden
          ? (v += "0")
          : (typeof m.width == "number" && !m.wpx && (m.wpx = ra(m.width)),
            typeof m.wpx == "number" && !m.wch && (m.wch = na(m.wpx)),
            typeof m.wch == "number" && (v += Math.round(m.wch))),
          v.charAt(v.length - 1) != " " && h.push(v));
      });
    }
    function c(h, d) {
      d.forEach(function (m, u) {
        var v = "F;";
        (m.hidden
          ? (v += "M0;")
          : m.hpt
            ? (v += "M" + 20 * m.hpt + ";")
            : m.hpx && (v += "M" + 20 * aa(m.hpx) + ";"),
          v.length > 2 && h.push(v + "R" + (u + 1)));
      });
    }
    function x(h, d) {
      var m = ["ID;PWXL;N;E"],
        u = [],
        v = He(h["!ref"]),
        T,
        y = Array.isArray(h),
        b = `\r
`;
      (m.push("P;PGeneral"),
        m.push("F;P0;DG0G8;M255"),
        h["!cols"] && f(m, h["!cols"]),
        h["!rows"] && c(m, h["!rows"]),
        m.push(
          "B;Y" +
            (v.e.r - v.s.r + 1) +
            ";X" +
            (v.e.c - v.s.c + 1) +
            ";D" +
            [v.s.c, v.s.r, v.e.c, v.e.r].join(" "),
        ));
      for (var D = v.s.r; D <= v.e.r; ++D)
        for (var L = v.s.c; L <= v.e.c; ++L) {
          var U = Be({ r: D, c: L });
          ((T = y ? (h[D] || [])[L] : h[U]),
            !(!T || (T.v == null && (!T.f || T.F))) && u.push(o(T, h, D, L)));
        }
      return m.join(b) + b + u.join(b) + b + "E" + b;
    }
    return { to_workbook: l, to_sheet: s, from_sheet: x };
  })(),
  $u = (function () {
    function e(i, s) {
      switch (s.type) {
        case "base64":
          return r(rr(i), s);
        case "binary":
          return r(i, s);
        case "buffer":
          return r(Ie && Buffer.isBuffer(i) ? i.toString("binary") : Tn(i), s);
        case "array":
          return r(pa(i), s);
      }
      throw new Error("Unrecognized type " + s.type);
    }
    function r(i, s) {
      for (
        var l = i.split(`
`),
          o = -1,
          f = -1,
          c = 0,
          x = [];
        c !== l.length;
        ++c
      ) {
        if (l[c].trim() === "BOT") {
          ((x[++o] = []), (f = 0));
          continue;
        }
        if (!(o < 0)) {
          var h = l[c].trim().split(","),
            d = h[0],
            m = h[1];
          ++c;
          for (
            var u = l[c] || "";
            (u.match(/["]/g) || []).length & 1 && c < l.length - 1;
          )
            u +=
              `
` + l[++c];
          switch (((u = u.trim()), +d)) {
            case -1:
              if (u === "BOT") {
                ((x[++o] = []), (f = 0));
                continue;
              } else if (u !== "EOD")
                throw new Error("Unrecognized DIF special command " + u);
              break;
            case 0:
              (u === "TRUE"
                ? (x[o][f] = !0)
                : u === "FALSE"
                  ? (x[o][f] = !1)
                  : isNaN(er(m))
                    ? isNaN(xn(m).getDate())
                      ? (x[o][f] = m)
                      : (x[o][f] = At(m))
                    : (x[o][f] = er(m)),
                ++f);
              break;
            case 1:
              ((u = u.slice(1, u.length - 1)),
                (u = u.replace(/""/g, '"')),
                u && u.match(/^=".*"$/) && (u = u.slice(2, -1)),
                (x[o][f++] = u !== "" ? u : null));
              break;
          }
          if (u === "EOD") break;
        }
      }
      return (s && s.sheetRows && (x = x.slice(0, s.sheetRows)), x);
    }
    function t(i, s) {
      return Kr(e(i, s), s);
    }
    function n(i, s) {
      return Cr(t(i, s), s);
    }
    var a = (function () {
      var i = function (o, f, c, x, h) {
          (o.push(f),
            o.push(c + "," + x),
            o.push('"' + h.replace(/"/g, '""') + '"'));
        },
        s = function (o, f, c, x) {
          (o.push(f + "," + c),
            o.push(f == 1 ? '"' + x.replace(/"/g, '""') + '"' : x));
        };
      return function (o) {
        var f = [],
          c = He(o["!ref"]),
          x,
          h = Array.isArray(o);
        (i(f, "TABLE", 0, 1, "sheetjs"),
          i(f, "VECTORS", 0, c.e.r - c.s.r + 1, ""),
          i(f, "TUPLES", 0, c.e.c - c.s.c + 1, ""),
          i(f, "DATA", 0, 0, ""));
        for (var d = c.s.r; d <= c.e.r; ++d) {
          s(f, -1, 0, "BOT");
          for (var m = c.s.c; m <= c.e.c; ++m) {
            var u = Be({ r: d, c: m });
            if (((x = h ? (o[d] || [])[m] : o[u]), !x)) {
              s(f, 1, 0, "");
              continue;
            }
            switch (x.t) {
              case "n":
                var v = x.w;
                (!v && x.v != null && (v = x.v),
                  v == null
                    ? x.f && !x.F
                      ? s(f, 1, 0, "=" + x.f)
                      : s(f, 1, 0, "")
                    : s(f, 0, v, "V"));
                break;
              case "b":
                s(f, 0, x.v ? 1 : 0, x.v ? "TRUE" : "FALSE");
                break;
              case "s":
                s(f, 1, 0, isNaN(x.v) ? x.v : '="' + x.v + '"');
                break;
              case "d":
                (x.w || (x.w = hr(x.z || Xe[14], yt(At(x.v)))),
                  s(f, 0, x.w, "V"));
                break;
              default:
                s(f, 1, 0, "");
            }
          }
        }
        s(f, -1, 0, "EOD");
        var T = `\r
`,
          y = f.join(T);
        return y;
      };
    })();
    return { to_workbook: n, to_sheet: t, from_sheet: a };
  })(),
  Ns = (function () {
    function e(x) {
      return x
        .replace(/\\b/g, "\\")
        .replace(/\\c/g, ":")
        .replace(
          /\\n/g,
          `
`,
        );
    }
    function r(x) {
      return x.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
    }
    function t(x, h) {
      for (
        var d = x.split(`
`),
          m = -1,
          u = -1,
          v = 0,
          T = [];
        v !== d.length;
        ++v
      ) {
        var y = d[v].trim().split(":");
        if (y[0] === "cell") {
          var b = rt(y[1]);
          if (T.length <= b.r)
            for (m = T.length; m <= b.r; ++m) T[m] || (T[m] = []);
          switch (((m = b.r), (u = b.c), y[2])) {
            case "t":
              T[m][u] = e(y[3]);
              break;
            case "v":
              T[m][u] = +y[3];
              break;
            case "vtf":
              var D = y[y.length - 1];
            case "vtc":
              switch (y[3]) {
                case "nl":
                  T[m][u] = !!+y[4];
                  break;
                default:
                  T[m][u] = +y[4];
                  break;
              }
              y[2] == "vtf" && (T[m][u] = [T[m][u], D]);
          }
        }
      }
      return (h && h.sheetRows && (T = T.slice(0, h.sheetRows)), T);
    }
    function n(x, h) {
      return Kr(t(x, h), h);
    }
    function a(x, h) {
      return Cr(n(x, h), h);
    }
    var i = [
        "socialcalc:version:1.5",
        "MIME-Version: 1.0",
        "Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave",
      ].join(`
`),
      s =
        [
          "--SocialCalcSpreadsheetControlSave",
          "Content-type: text/plain; charset=UTF-8",
        ].join(`
`) +
        `
`,
      l = ["# SocialCalc Spreadsheet Control Save", "part:sheet"].join(`
`),
      o = "--SocialCalcSpreadsheetControlSave--";
    function f(x) {
      if (!x || !x["!ref"]) return "";
      for (
        var h = [],
          d = [],
          m,
          u = "",
          v = Ot(x["!ref"]),
          T = Array.isArray(x),
          y = v.s.r;
        y <= v.e.r;
        ++y
      )
        for (var b = v.s.c; b <= v.e.c; ++b)
          if (
            ((u = Be({ r: y, c: b })),
            (m = T ? (x[y] || [])[b] : x[u]),
            !(!m || m.v == null || m.t === "z"))
          ) {
            switch (((d = ["cell", u, "t"]), m.t)) {
              case "s":
              case "str":
                d.push(r(m.v));
                break;
              case "n":
                m.f
                  ? ((d[2] = "vtf"),
                    (d[3] = "n"),
                    (d[4] = m.v),
                    (d[5] = r(m.f)))
                  : ((d[2] = "v"), (d[3] = m.v));
                break;
              case "b":
                ((d[2] = "vt" + (m.f ? "f" : "c")),
                  (d[3] = "nl"),
                  (d[4] = m.v ? "1" : "0"),
                  (d[5] = r(m.f || (m.v ? "TRUE" : "FALSE"))));
                break;
              case "d":
                var D = yt(At(m.v));
                ((d[2] = "vtc"),
                  (d[3] = "nd"),
                  (d[4] = "" + D),
                  (d[5] = m.w || hr(m.z || Xe[14], D)));
                break;
              case "e":
                continue;
            }
            h.push(d.join(":"));
          }
      return (
        h.push(
          "sheet:c:" +
            (v.e.c - v.s.c + 1) +
            ":r:" +
            (v.e.r - v.s.r + 1) +
            ":tvf:1",
        ),
        h.push("valueformat:1:text-wiki"),
        h.join(`
`)
      );
    }
    function c(x) {
      return [i, s, l, s, f(x), o].join(`
`);
    }
    return { to_workbook: a, to_sheet: n, from_sheet: c };
  })(),
  zu = (function () {
    function e(c, x, h, d, m) {
      m.raw
        ? (x[h][d] = c)
        : c === "" ||
          (c === "TRUE"
            ? (x[h][d] = !0)
            : c === "FALSE"
              ? (x[h][d] = !1)
              : isNaN(er(c))
                ? isNaN(xn(c).getDate())
                  ? (x[h][d] = c)
                  : (x[h][d] = At(c))
                : (x[h][d] = er(c)));
    }
    function r(c, x) {
      var h = x || {},
        d = [];
      if (!c || c.length === 0) return d;
      for (
        var m = c.split(/[\r\n]/), u = m.length - 1;
        u >= 0 && m[u].length === 0;
      )
        --u;
      for (var v = 10, T = 0, y = 0; y <= u; ++y)
        ((T = m[y].indexOf(" ")),
          T == -1 ? (T = m[y].length) : T++,
          (v = Math.max(v, T)));
      for (y = 0; y <= u; ++y) {
        d[y] = [];
        var b = 0;
        for (
          e(m[y].slice(0, v).trim(), d, y, b, h), b = 1;
          b <= (m[y].length - v) / 10 + 1;
          ++b
        )
          e(m[y].slice(v + (b - 1) * 10, v + b * 10).trim(), d, y, b, h);
      }
      return (h.sheetRows && (d = d.slice(0, h.sheetRows)), d);
    }
    var t = { 44: ",", 9: "	", 59: ";", 124: "|" },
      n = { 44: 3, 9: 2, 59: 1, 124: 0 };
    function a(c) {
      for (var x = {}, h = !1, d = 0, m = 0; d < c.length; ++d)
        (m = c.charCodeAt(d)) == 34
          ? (h = !h)
          : !h && m in t && (x[m] = (x[m] || 0) + 1);
      m = [];
      for (d in x)
        Object.prototype.hasOwnProperty.call(x, d) && m.push([x[d], d]);
      if (!m.length) {
        x = n;
        for (d in x)
          Object.prototype.hasOwnProperty.call(x, d) && m.push([x[d], d]);
      }
      return (
        m.sort(function (u, v) {
          return u[0] - v[0] || n[u[1]] - n[v[1]];
        }),
        t[m.pop()[1]] || 44
      );
    }
    function i(c, x) {
      var h = x || {},
        d = "",
        m = h.dense ? [] : {},
        u = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
      c.slice(0, 4) == "sep="
        ? c.charCodeAt(5) == 13 && c.charCodeAt(6) == 10
          ? ((d = c.charAt(4)), (c = c.slice(7)))
          : c.charCodeAt(5) == 13 || c.charCodeAt(5) == 10
            ? ((d = c.charAt(4)), (c = c.slice(6)))
            : (d = a(c.slice(0, 1024)))
        : h && h.FS
          ? (d = h.FS)
          : (d = a(c.slice(0, 1024)));
      var v = 0,
        T = 0,
        y = 0,
        b = 0,
        D = 0,
        L = d.charCodeAt(0),
        U = !1,
        w = 0,
        F = c.charCodeAt(0);
      c = c.replace(
        /\r\n/gm,
        `
`,
      );
      var k = h.dateNF != null ? fc(h.dateNF) : null;
      function W() {
        var G = c.slice(b, D),
          Y = {};
        if (
          (G.charAt(0) == '"' &&
            G.charAt(G.length - 1) == '"' &&
            (G = G.slice(1, -1).replace(/""/g, '"')),
          G.length === 0)
        )
          Y.t = "z";
        else if (h.raw) ((Y.t = "s"), (Y.v = G));
        else if (G.trim().length === 0) ((Y.t = "s"), (Y.v = G));
        else if (G.charCodeAt(0) == 61)
          G.charCodeAt(1) == 34 && G.charCodeAt(G.length - 1) == 34
            ? ((Y.t = "s"), (Y.v = G.slice(2, -1).replace(/""/g, '"')))
            : Y1(G)
              ? ((Y.t = "n"), (Y.f = G.slice(1)))
              : ((Y.t = "s"), (Y.v = G));
        else if (G == "TRUE") ((Y.t = "b"), (Y.v = !0));
        else if (G == "FALSE") ((Y.t = "b"), (Y.v = !1));
        else if (!isNaN((y = er(G))))
          ((Y.t = "n"), h.cellText !== !1 && (Y.w = G), (Y.v = y));
        else if (!isNaN(xn(G).getDate()) || (k && G.match(k))) {
          Y.z = h.dateNF || Xe[14];
          var ae = 0;
          (k &&
            G.match(k) &&
            ((G = oc(G, h.dateNF, G.match(k) || [])), (ae = 1)),
            h.cellDates
              ? ((Y.t = "d"), (Y.v = At(G, ae)))
              : ((Y.t = "n"), (Y.v = yt(At(G, ae)))),
            h.cellText !== !1 &&
              (Y.w = hr(Y.z, Y.v instanceof Date ? yt(Y.v) : Y.v)),
            h.cellNF || delete Y.z);
        } else ((Y.t = "s"), (Y.v = G));
        if (
          (Y.t == "z" ||
            (h.dense
              ? (m[v] || (m[v] = []), (m[v][T] = Y))
              : (m[Be({ c: T, r: v })] = Y)),
          (b = D + 1),
          (F = c.charCodeAt(b)),
          u.e.c < T && (u.e.c = T),
          u.e.r < v && (u.e.r = v),
          w == L)
        )
          ++T;
        else if (((T = 0), ++v, h.sheetRows && h.sheetRows <= v)) return !0;
      }
      e: for (; D < c.length; ++D)
        switch ((w = c.charCodeAt(D))) {
          case 34:
            F === 34 && (U = !U);
            break;
          case L:
          case 10:
          case 13:
            if (!U && W()) break e;
            break;
        }
      return (D - b > 0 && W(), (m["!ref"] = Qe(u)), m);
    }
    function s(c, x) {
      return !(x && x.PRN) ||
        x.FS ||
        c.slice(0, 4) == "sep=" ||
        c.indexOf("	") >= 0 ||
        c.indexOf(",") >= 0 ||
        c.indexOf(";") >= 0
        ? i(c, x)
        : Kr(r(c, x), x);
    }
    function l(c, x) {
      var h = "",
        d = x.type == "string" ? [0, 0, 0, 0] : ap(c, x);
      switch (x.type) {
        case "base64":
          h = rr(c);
          break;
        case "binary":
          h = c;
          break;
        case "buffer":
          x.codepage == 65001
            ? (h = c.toString("utf8"))
            : (x.codepage && typeof Xn < "u") ||
              (h = Ie && Buffer.isBuffer(c) ? c.toString("binary") : Tn(c));
          break;
        case "array":
          h = pa(c);
          break;
        case "string":
          h = c;
          break;
        default:
          throw new Error("Unrecognized type " + x.type);
      }
      return (
        d[0] == 239 && d[1] == 187 && d[2] == 191
          ? (h = sn(h.slice(3)))
          : x.type != "string" && x.type != "buffer" && x.codepage == 65001
            ? (h = sn(h))
            : x.type == "binary" && typeof Xn < "u",
        h.slice(0, 19) == "socialcalc:version:"
          ? Ns.to_sheet(x.type == "string" ? h : sn(h), x)
          : s(h, x)
      );
    }
    function o(c, x) {
      return Cr(l(c, x), x);
    }
    function f(c) {
      for (
        var x = [], h = He(c["!ref"]), d, m = Array.isArray(c), u = h.s.r;
        u <= h.e.r;
        ++u
      ) {
        for (var v = [], T = h.s.c; T <= h.e.c; ++T) {
          var y = Be({ r: u, c: T });
          if (((d = m ? (c[u] || [])[T] : c[y]), !d || d.v == null)) {
            v.push("          ");
            continue;
          }
          for (var b = (d.w || (nr(d), d.w) || "").slice(0, 10); b.length < 10;)
            b += " ";
          v.push(b + (T === 0 ? " " : ""));
        }
        x.push(v.join(""));
      }
      return x.join(`
`);
    }
    return { to_workbook: o, to_sheet: l, from_sheet: f };
  })(),
  si = (function () {
    function e(C, M, I) {
      if (C) {
        Ct(C, C.l || 0);
        for (var O = I.Enum || Et; C.l < C.length;) {
          var X = C.read_shift(2),
            de = O[X] || O[65535],
            ve = C.read_shift(2),
            he = C.l + ve,
            se = de.f && de.f(C, ve, I);
          if (((C.l = he), M(se, de, X))) return;
        }
      }
    }
    function r(C, M) {
      switch (M.type) {
        case "base64":
          return t(Ht(rr(C)), M);
        case "binary":
          return t(Ht(C), M);
        case "buffer":
        case "array":
          return t(C, M);
      }
      throw "Unsupported type " + M.type;
    }
    function t(C, M) {
      if (!C) return C;
      var I = M || {},
        O = I.dense ? [] : {},
        X = "Sheet1",
        de = "",
        ve = 0,
        he = {},
        se = [],
        Re = [],
        Ce = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } },
        it = I.sheetRows || 0;
      if (
        C[2] == 0 &&
        (C[3] == 8 || C[3] == 9) &&
        C.length >= 16 &&
        C[14] == 5 &&
        C[15] === 108
      )
        throw new Error("Unsupported Works 3 for Mac file");
      if (C[2] == 2)
        ((I.Enum = Et),
          e(
            C,
            function (ce, ht, Lt) {
              switch (Lt) {
                case 0:
                  ((I.vers = ce), ce >= 4096 && (I.qpro = !0));
                  break;
                case 6:
                  Ce = ce;
                  break;
                case 204:
                  ce && (de = ce);
                  break;
                case 222:
                  de = ce;
                  break;
                case 15:
                case 51:
                  I.qpro || (ce[1].v = ce[1].v.slice(1));
                case 13:
                case 14:
                case 16:
                  (Lt == 14 &&
                    (ce[2] & 112) == 112 &&
                    (ce[2] & 15) > 1 &&
                    (ce[2] & 15) < 15 &&
                    ((ce[1].z = I.dateNF || Xe[14]),
                    I.cellDates && ((ce[1].t = "d"), (ce[1].v = Ji(ce[1].v)))),
                    I.qpro &&
                      ce[3] > ve &&
                      ((O["!ref"] = Qe(Ce)),
                      (he[X] = O),
                      se.push(X),
                      (O = I.dense ? [] : {}),
                      (Ce = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }),
                      (ve = ce[3]),
                      (X = de || "Sheet" + (ve + 1)),
                      (de = "")));
                  var Qt = I.dense ? (O[ce[0].r] || [])[ce[0].c] : O[Be(ce[0])];
                  if (Qt) {
                    ((Qt.t = ce[1].t),
                      (Qt.v = ce[1].v),
                      ce[1].z != null && (Qt.z = ce[1].z),
                      ce[1].f != null && (Qt.f = ce[1].f));
                    break;
                  }
                  I.dense
                    ? (O[ce[0].r] || (O[ce[0].r] = []),
                      (O[ce[0].r][ce[0].c] = ce[1]))
                    : (O[Be(ce[0])] = ce[1]);
                  break;
              }
            },
            I,
          ));
      else if (C[2] == 26 || C[2] == 14)
        ((I.Enum = at),
          C[2] == 14 && ((I.qpro = !0), (C.l = 0)),
          e(
            C,
            function (ce, ht, Lt) {
              switch (Lt) {
                case 204:
                  X = ce;
                  break;
                case 22:
                  ce[1].v = ce[1].v.slice(1);
                case 23:
                case 24:
                case 25:
                case 37:
                case 39:
                case 40:
                  if (
                    (ce[3] > ve &&
                      ((O["!ref"] = Qe(Ce)),
                      (he[X] = O),
                      se.push(X),
                      (O = I.dense ? [] : {}),
                      (Ce = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }),
                      (ve = ce[3]),
                      (X = "Sheet" + (ve + 1))),
                    it > 0 && ce[0].r >= it)
                  )
                    break;
                  (I.dense
                    ? (O[ce[0].r] || (O[ce[0].r] = []),
                      (O[ce[0].r][ce[0].c] = ce[1]))
                    : (O[Be(ce[0])] = ce[1]),
                    Ce.e.c < ce[0].c && (Ce.e.c = ce[0].c),
                    Ce.e.r < ce[0].r && (Ce.e.r = ce[0].r));
                  break;
                case 27:
                  ce[14e3] && (Re[ce[14e3][0]] = ce[14e3][1]);
                  break;
                case 1537:
                  ((Re[ce[0]] = ce[1]), ce[0] == ve && (X = ce[1]));
                  break;
              }
            },
            I,
          ));
      else throw new Error("Unrecognized LOTUS BOF " + C[2]);
      if (
        ((O["!ref"] = Qe(Ce)), (he[de || X] = O), se.push(de || X), !Re.length)
      )
        return { SheetNames: se, Sheets: he };
      for (var ke = {}, Pt = [], We = 0; We < Re.length; ++We)
        he[se[We]]
          ? (Pt.push(Re[We] || se[We]), (ke[Re[We]] = he[Re[We]] || he[se[We]]))
          : (Pt.push(Re[We]), (ke[Re[We]] = { "!ref": "A1" }));
      return { SheetNames: Pt, Sheets: ke };
    }
    function n(C, M) {
      var I = M || {};
      if ((+I.codepage >= 0 && hn(+I.codepage), I.type == "string"))
        throw new Error("Cannot write WK1 to JS string");
      var O = St(),
        X = He(C["!ref"]),
        de = Array.isArray(C),
        ve = [];
      (re(O, 0, i(1030)), re(O, 6, o(X)));
      for (var he = Math.min(X.e.r, 8191), se = X.s.r; se <= he; ++se)
        for (var Re = ct(se), Ce = X.s.c; Ce <= X.e.c; ++Ce) {
          se === X.s.r && (ve[Ce] = mt(Ce));
          var it = ve[Ce] + Re,
            ke = de ? (C[se] || [])[Ce] : C[it];
          if (!(!ke || ke.t == "z"))
            if (ke.t == "n")
              (ke.v | 0) == ke.v && ke.v >= -32768 && ke.v <= 32767
                ? re(O, 13, d(se, Ce, ke.v))
                : re(O, 14, u(se, Ce, ke.v));
            else {
              var Pt = nr(ke);
              re(O, 15, x(se, Ce, Pt.slice(0, 239)));
            }
        }
      return (re(O, 1), O.end());
    }
    function a(C, M) {
      var I = M || {};
      if ((+I.codepage >= 0 && hn(+I.codepage), I.type == "string"))
        throw new Error("Cannot write WK3 to JS string");
      var O = St();
      re(O, 0, s(C));
      for (var X = 0, de = 0; X < C.SheetNames.length; ++X)
        (C.Sheets[C.SheetNames[X]] || {})["!ref"] &&
          re(O, 27, Ge(C.SheetNames[X], de++));
      var ve = 0;
      for (X = 0; X < C.SheetNames.length; ++X) {
        var he = C.Sheets[C.SheetNames[X]];
        if (!(!he || !he["!ref"])) {
          for (
            var se = He(he["!ref"]),
              Re = Array.isArray(he),
              Ce = [],
              it = Math.min(se.e.r, 8191),
              ke = se.s.r;
            ke <= it;
            ++ke
          )
            for (var Pt = ct(ke), We = se.s.c; We <= se.e.c; ++We) {
              ke === se.s.r && (Ce[We] = mt(We));
              var ce = Ce[We] + Pt,
                ht = Re ? (he[ke] || [])[We] : he[ce];
              if (!(!ht || ht.t == "z"))
                if (ht.t == "n") re(O, 23, W(ke, We, ve, ht.v));
                else {
                  var Lt = nr(ht);
                  re(O, 22, w(ke, We, ve, Lt.slice(0, 239)));
                }
            }
          ++ve;
        }
      }
      return (re(O, 1), O.end());
    }
    function i(C) {
      var M = H(2);
      return (M.write_shift(2, C), M);
    }
    function s(C) {
      var M = H(26);
      (M.write_shift(2, 4096), M.write_shift(2, 4), M.write_shift(4, 0));
      for (var I = 0, O = 0, X = 0, de = 0; de < C.SheetNames.length; ++de) {
        var ve = C.SheetNames[de],
          he = C.Sheets[ve];
        if (!(!he || !he["!ref"])) {
          ++X;
          var se = Ot(he["!ref"]);
          (I < se.e.r && (I = se.e.r), O < se.e.c && (O = se.e.c));
        }
      }
      return (
        I > 8191 && (I = 8191),
        M.write_shift(2, I),
        M.write_shift(1, X),
        M.write_shift(1, O),
        M.write_shift(2, 0),
        M.write_shift(2, 0),
        M.write_shift(1, 1),
        M.write_shift(1, 2),
        M.write_shift(4, 0),
        M.write_shift(4, 0),
        M
      );
    }
    function l(C, M, I) {
      var O = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
      return M == 8 && I.qpro
        ? ((O.s.c = C.read_shift(1)),
          C.l++,
          (O.s.r = C.read_shift(2)),
          (O.e.c = C.read_shift(1)),
          C.l++,
          (O.e.r = C.read_shift(2)),
          O)
        : ((O.s.c = C.read_shift(2)),
          (O.s.r = C.read_shift(2)),
          M == 12 && I.qpro && (C.l += 2),
          (O.e.c = C.read_shift(2)),
          (O.e.r = C.read_shift(2)),
          M == 12 && I.qpro && (C.l += 2),
          O.s.c == 65535 && (O.s.c = O.e.c = O.s.r = O.e.r = 0),
          O);
    }
    function o(C) {
      var M = H(8);
      return (
        M.write_shift(2, C.s.c),
        M.write_shift(2, C.s.r),
        M.write_shift(2, C.e.c),
        M.write_shift(2, C.e.r),
        M
      );
    }
    function f(C, M, I) {
      var O = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
      return (
        I.qpro && I.vers != 20768
          ? ((O[0].c = C.read_shift(1)),
            (O[3] = C.read_shift(1)),
            (O[0].r = C.read_shift(2)),
            (C.l += 2))
          : ((O[2] = C.read_shift(1)),
            (O[0].c = C.read_shift(2)),
            (O[0].r = C.read_shift(2))),
        O
      );
    }
    function c(C, M, I) {
      var O = C.l + M,
        X = f(C, M, I);
      if (((X[1].t = "s"), I.vers == 20768)) {
        C.l++;
        var de = C.read_shift(1);
        return ((X[1].v = C.read_shift(de, "utf8")), X);
      }
      return (I.qpro && C.l++, (X[1].v = C.read_shift(O - C.l, "cstr")), X);
    }
    function x(C, M, I) {
      var O = H(7 + I.length);
      (O.write_shift(1, 255),
        O.write_shift(2, M),
        O.write_shift(2, C),
        O.write_shift(1, 39));
      for (var X = 0; X < O.length; ++X) {
        var de = I.charCodeAt(X);
        O.write_shift(1, de >= 128 ? 95 : de);
      }
      return (O.write_shift(1, 0), O);
    }
    function h(C, M, I) {
      var O = f(C, M, I);
      return ((O[1].v = C.read_shift(2, "i")), O);
    }
    function d(C, M, I) {
      var O = H(7);
      return (
        O.write_shift(1, 255),
        O.write_shift(2, M),
        O.write_shift(2, C),
        O.write_shift(2, I, "i"),
        O
      );
    }
    function m(C, M, I) {
      var O = f(C, M, I);
      return ((O[1].v = C.read_shift(8, "f")), O);
    }
    function u(C, M, I) {
      var O = H(13);
      return (
        O.write_shift(1, 255),
        O.write_shift(2, M),
        O.write_shift(2, C),
        O.write_shift(8, I, "f"),
        O
      );
    }
    function v(C, M, I) {
      var O = C.l + M,
        X = f(C, M, I);
      if (((X[1].v = C.read_shift(8, "f")), I.qpro)) C.l = O;
      else {
        var de = C.read_shift(2);
        (D(C.slice(C.l, C.l + de), X), (C.l += de));
      }
      return X;
    }
    function T(C, M, I) {
      var O = M & 32768;
      return (
        (M &= -32769),
        (M = (O ? C : 0) + (M >= 8192 ? M - 16384 : M)),
        (O ? "" : "$") + (I ? mt(M) : ct(M))
      );
    }
    var y = {
        51: ["FALSE", 0],
        52: ["TRUE", 0],
        70: ["LEN", 1],
        80: ["SUM", 69],
        81: ["AVERAGEA", 69],
        82: ["COUNTA", 69],
        83: ["MINA", 69],
        84: ["MAXA", 69],
        111: ["T", 1],
      },
      b = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "+",
        "-",
        "*",
        "/",
        "^",
        "=",
        "<>",
        "<=",
        ">=",
        "<",
        ">",
        "",
        "",
        "",
        "",
        "&",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
      ];
    function D(C, M) {
      Ct(C, 0);
      for (
        var I = [], O = 0, X = "", de = "", ve = "", he = "";
        C.l < C.length;
      ) {
        var se = C[C.l++];
        switch (se) {
          case 0:
            I.push(C.read_shift(8, "f"));
            break;
          case 1:
            ((de = T(M[0].c, C.read_shift(2), !0)),
              (X = T(M[0].r, C.read_shift(2), !1)),
              I.push(de + X));
            break;
          case 2:
            {
              var Re = T(M[0].c, C.read_shift(2), !0),
                Ce = T(M[0].r, C.read_shift(2), !1);
              ((de = T(M[0].c, C.read_shift(2), !0)),
                (X = T(M[0].r, C.read_shift(2), !1)),
                I.push(Re + Ce + ":" + de + X));
            }
            break;
          case 3:
            if (C.l < C.length) {
              console.error("WK1 premature formula end");
              return;
            }
            break;
          case 4:
            I.push("(" + I.pop() + ")");
            break;
          case 5:
            I.push(C.read_shift(2));
            break;
          case 6:
            {
              for (var it = ""; (se = C[C.l++]);) it += String.fromCharCode(se);
              I.push('"' + it.replace(/"/g, '""') + '"');
            }
            break;
          case 8:
            I.push("-" + I.pop());
            break;
          case 23:
            I.push("+" + I.pop());
            break;
          case 22:
            I.push("NOT(" + I.pop() + ")");
            break;
          case 20:
          case 21:
            ((he = I.pop()),
              (ve = I.pop()),
              I.push(["AND", "OR"][se - 20] + "(" + ve + "," + he + ")"));
            break;
          default:
            if (se < 32 && b[se])
              ((he = I.pop()), (ve = I.pop()), I.push(ve + b[se] + he));
            else if (y[se]) {
              if (((O = y[se][1]), O == 69 && (O = C[C.l++]), O > I.length)) {
                console.error(
                  "WK1 bad formula parse 0x" +
                    se.toString(16) +
                    ":|" +
                    I.join("|") +
                    "|",
                );
                return;
              }
              var ke = I.slice(-O);
              ((I.length -= O), I.push(y[se][0] + "(" + ke.join(",") + ")"));
            } else
              return se <= 7
                ? console.error("WK1 invalid opcode " + se.toString(16))
                : se <= 24
                  ? console.error("WK1 unsupported op " + se.toString(16))
                  : se <= 30
                    ? console.error("WK1 invalid opcode " + se.toString(16))
                    : se <= 115
                      ? console.error(
                          "WK1 unsupported function opcode " + se.toString(16),
                        )
                      : console.error(
                          "WK1 unrecognized opcode " + se.toString(16),
                        );
        }
      }
      I.length == 1
        ? (M[1].f = "" + I[0])
        : console.error("WK1 bad formula parse |" + I.join("|") + "|");
    }
    function L(C) {
      var M = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
      return (
        (M[0].r = C.read_shift(2)),
        (M[3] = C[C.l++]),
        (M[0].c = C[C.l++]),
        M
      );
    }
    function U(C, M) {
      var I = L(C);
      return ((I[1].t = "s"), (I[1].v = C.read_shift(M - 4, "cstr")), I);
    }
    function w(C, M, I, O) {
      var X = H(6 + O.length);
      (X.write_shift(2, C),
        X.write_shift(1, I),
        X.write_shift(1, M),
        X.write_shift(1, 39));
      for (var de = 0; de < O.length; ++de) {
        var ve = O.charCodeAt(de);
        X.write_shift(1, ve >= 128 ? 95 : ve);
      }
      return (X.write_shift(1, 0), X);
    }
    function F(C, M) {
      var I = L(C);
      I[1].v = C.read_shift(2);
      var O = I[1].v >> 1;
      if (I[1].v & 1)
        switch (O & 7) {
          case 0:
            O = (O >> 3) * 5e3;
            break;
          case 1:
            O = (O >> 3) * 500;
            break;
          case 2:
            O = (O >> 3) / 20;
            break;
          case 3:
            O = (O >> 3) / 200;
            break;
          case 4:
            O = (O >> 3) / 2e3;
            break;
          case 5:
            O = (O >> 3) / 2e4;
            break;
          case 6:
            O = (O >> 3) / 16;
            break;
          case 7:
            O = (O >> 3) / 64;
            break;
        }
      return ((I[1].v = O), I);
    }
    function k(C, M) {
      var I = L(C),
        O = C.read_shift(4),
        X = C.read_shift(4),
        de = C.read_shift(2);
      if (de == 65535)
        return (
          O === 0 && X === 3221225472
            ? ((I[1].t = "e"), (I[1].v = 15))
            : O === 0 && X === 3489660928
              ? ((I[1].t = "e"), (I[1].v = 42))
              : (I[1].v = 0),
          I
        );
      var ve = de & 32768;
      return (
        (de = (de & 32767) - 16446),
        (I[1].v =
          (1 - ve * 2) * (X * Math.pow(2, de + 32) + O * Math.pow(2, de))),
        I
      );
    }
    function W(C, M, I, O) {
      var X = H(14);
      if (
        (X.write_shift(2, C), X.write_shift(1, I), X.write_shift(1, M), O == 0)
      )
        return (
          X.write_shift(4, 0),
          X.write_shift(4, 0),
          X.write_shift(2, 65535),
          X
        );
      var de = 0,
        ve = 0,
        he = 0,
        se = 0;
      return (
        O < 0 && ((de = 1), (O = -O)),
        (ve = Math.log2(O) | 0),
        (O /= Math.pow(2, ve - 31)),
        (se = O >>> 0),
        se & 2147483648 || ((O /= 2), ++ve, (se = O >>> 0)),
        (O -= se),
        (se |= 2147483648),
        (se >>>= 0),
        (O *= Math.pow(2, 32)),
        (he = O >>> 0),
        X.write_shift(4, he),
        X.write_shift(4, se),
        (ve += 16383 + (de ? 32768 : 0)),
        X.write_shift(2, ve),
        X
      );
    }
    function G(C, M) {
      var I = k(C);
      return ((C.l += M - 14), I);
    }
    function Y(C, M) {
      var I = L(C),
        O = C.read_shift(4);
      return ((I[1].v = O >> 6), I);
    }
    function ae(C, M) {
      var I = L(C),
        O = C.read_shift(8, "f");
      return ((I[1].v = O), I);
    }
    function Ae(C, M) {
      var I = ae(C);
      return ((C.l += M - 10), I);
    }
    function pe(C, M) {
      return C[C.l + M - 1] == 0 ? C.read_shift(M, "cstr") : "";
    }
    function ye(C, M) {
      var I = C[C.l++];
      I > M - 1 && (I = M - 1);
      for (var O = ""; O.length < I;) O += String.fromCharCode(C[C.l++]);
      return O;
    }
    function Ee(C, M, I) {
      if (!(!I.qpro || M < 21)) {
        var O = C.read_shift(1);
        ((C.l += 17), (C.l += 1), (C.l += 2));
        var X = C.read_shift(M - 21, "cstr");
        return [O, X];
      }
    }
    function Ve(C, M) {
      for (var I = {}, O = C.l + M; C.l < O;) {
        var X = C.read_shift(2);
        if (X == 14e3) {
          for (I[X] = [0, ""], I[X][0] = C.read_shift(2); C[C.l];)
            ((I[X][1] += String.fromCharCode(C[C.l])), C.l++);
          C.l++;
        }
      }
      return I;
    }
    function Ge(C, M) {
      var I = H(5 + C.length);
      (I.write_shift(2, 14e3), I.write_shift(2, M));
      for (var O = 0; O < C.length; ++O) {
        var X = C.charCodeAt(O);
        I[I.l++] = X > 127 ? 95 : X;
      }
      return ((I[I.l++] = 0), I);
    }
    var Et = {
        0: { n: "BOF", f: Ds },
        1: { n: "EOF" },
        2: { n: "CALCMODE" },
        3: { n: "CALCORDER" },
        4: { n: "SPLIT" },
        5: { n: "SYNC" },
        6: { n: "RANGE", f: l },
        7: { n: "WINDOW1" },
        8: { n: "COLW1" },
        9: { n: "WINTWO" },
        10: { n: "COLW2" },
        11: { n: "NAME" },
        12: { n: "BLANK" },
        13: { n: "INTEGER", f: h },
        14: { n: "NUMBER", f: m },
        15: { n: "LABEL", f: c },
        16: { n: "FORMULA", f: v },
        24: { n: "TABLE" },
        25: { n: "ORANGE" },
        26: { n: "PRANGE" },
        27: { n: "SRANGE" },
        28: { n: "FRANGE" },
        29: { n: "KRANGE1" },
        32: { n: "HRANGE" },
        35: { n: "KRANGE2" },
        36: { n: "PROTEC" },
        37: { n: "FOOTER" },
        38: { n: "HEADER" },
        39: { n: "SETUP" },
        40: { n: "MARGINS" },
        41: { n: "LABELFMT" },
        42: { n: "TITLES" },
        43: { n: "SHEETJS" },
        45: { n: "GRAPH" },
        46: { n: "NGRAPH" },
        47: { n: "CALCCOUNT" },
        48: { n: "UNFORMATTED" },
        49: { n: "CURSORW12" },
        50: { n: "WINDOW" },
        51: { n: "STRING", f: c },
        55: { n: "PASSWORD" },
        56: { n: "LOCKED" },
        60: { n: "QUERY" },
        61: { n: "QUERYNAME" },
        62: { n: "PRINT" },
        63: { n: "PRINTNAME" },
        64: { n: "GRAPH2" },
        65: { n: "GRAPHNAME" },
        66: { n: "ZOOM" },
        67: { n: "SYMSPLIT" },
        68: { n: "NSROWS" },
        69: { n: "NSCOLS" },
        70: { n: "RULER" },
        71: { n: "NNAME" },
        72: { n: "ACOMM" },
        73: { n: "AMACRO" },
        74: { n: "PARSE" },
        102: { n: "PRANGES??" },
        103: { n: "RRANGES??" },
        104: { n: "FNAME??" },
        105: { n: "MRANGES??" },
        204: { n: "SHEETNAMECS", f: pe },
        222: { n: "SHEETNAMELP", f: ye },
        65535: { n: "" },
      },
      at = {
        0: { n: "BOF" },
        1: { n: "EOF" },
        2: { n: "PASSWORD" },
        3: { n: "CALCSET" },
        4: { n: "WINDOWSET" },
        5: { n: "SHEETCELLPTR" },
        6: { n: "SHEETLAYOUT" },
        7: { n: "COLUMNWIDTH" },
        8: { n: "HIDDENCOLUMN" },
        9: { n: "USERRANGE" },
        10: { n: "SYSTEMRANGE" },
        11: { n: "ZEROFORCE" },
        12: { n: "SORTKEYDIR" },
        13: { n: "FILESEAL" },
        14: { n: "DATAFILLNUMS" },
        15: { n: "PRINTMAIN" },
        16: { n: "PRINTSTRING" },
        17: { n: "GRAPHMAIN" },
        18: { n: "GRAPHSTRING" },
        19: { n: "??" },
        20: { n: "ERRCELL" },
        21: { n: "NACELL" },
        22: { n: "LABEL16", f: U },
        23: { n: "NUMBER17", f: k },
        24: { n: "NUMBER18", f: F },
        25: { n: "FORMULA19", f: G },
        26: { n: "FORMULA1A" },
        27: { n: "XFORMAT", f: Ve },
        28: { n: "DTLABELMISC" },
        29: { n: "DTLABELCELL" },
        30: { n: "GRAPHWINDOW" },
        31: { n: "CPA" },
        32: { n: "LPLAUTO" },
        33: { n: "QUERY" },
        34: { n: "HIDDENSHEET" },
        35: { n: "??" },
        37: { n: "NUMBER25", f: Y },
        38: { n: "??" },
        39: { n: "NUMBER27", f: ae },
        40: { n: "FORMULA28", f: Ae },
        142: { n: "??" },
        147: { n: "??" },
        150: { n: "??" },
        151: { n: "??" },
        152: { n: "??" },
        153: { n: "??" },
        154: { n: "??" },
        155: { n: "??" },
        156: { n: "??" },
        163: { n: "??" },
        174: { n: "??" },
        175: { n: "??" },
        176: { n: "??" },
        177: { n: "??" },
        184: { n: "??" },
        185: { n: "??" },
        186: { n: "??" },
        187: { n: "??" },
        188: { n: "??" },
        195: { n: "??" },
        201: { n: "??" },
        204: { n: "SHEETNAMECS", f: pe },
        205: { n: "??" },
        206: { n: "??" },
        207: { n: "??" },
        208: { n: "??" },
        256: { n: "??" },
        259: { n: "??" },
        260: { n: "??" },
        261: { n: "??" },
        262: { n: "??" },
        263: { n: "??" },
        265: { n: "??" },
        266: { n: "??" },
        267: { n: "??" },
        268: { n: "??" },
        270: { n: "??" },
        271: { n: "??" },
        384: { n: "??" },
        389: { n: "??" },
        390: { n: "??" },
        393: { n: "??" },
        396: { n: "??" },
        512: { n: "??" },
        514: { n: "??" },
        513: { n: "??" },
        516: { n: "??" },
        517: { n: "??" },
        640: { n: "??" },
        641: { n: "??" },
        642: { n: "??" },
        643: { n: "??" },
        644: { n: "??" },
        645: { n: "??" },
        646: { n: "??" },
        647: { n: "??" },
        648: { n: "??" },
        658: { n: "??" },
        659: { n: "??" },
        660: { n: "??" },
        661: { n: "??" },
        662: { n: "??" },
        665: { n: "??" },
        666: { n: "??" },
        768: { n: "??" },
        772: { n: "??" },
        1537: { n: "SHEETINFOQP", f: Ee },
        1600: { n: "??" },
        1602: { n: "??" },
        1793: { n: "??" },
        1794: { n: "??" },
        1795: { n: "??" },
        1796: { n: "??" },
        1920: { n: "??" },
        2048: { n: "??" },
        2049: { n: "??" },
        2052: { n: "??" },
        2688: { n: "??" },
        10998: { n: "??" },
        12849: { n: "??" },
        28233: { n: "??" },
        28484: { n: "??" },
        65535: { n: "" },
      };
    return { sheet_to_wk1: n, book_to_wk3: a, to_workbook: r };
  })(),
  Xu = /^\s|\s$|[\t\n\r]/;
function Ps(e, r) {
  if (!r.bookSST) return "";
  var t = [Je];
  t[t.length] = te("sst", null, {
    xmlns: Xr[0],
    count: e.Count,
    uniqueCount: e.Unique,
  });
  for (var n = 0; n != e.length; ++n)
    if (e[n] != null) {
      var a = e[n],
        i = "<si>";
      (a.r
        ? (i += a.r)
        : ((i += "<t"),
          a.t || (a.t = ""),
          a.t.match(Xu) && (i += ' xml:space="preserve"'),
          (i += ">" + Le(a.t) + "</t>")),
        (i += "</si>"),
        (t[t.length] = i));
    }
  return (
    t.length > 2 &&
      ((t[t.length] = "</sst>"), (t[1] = t[1].replace("/>", ">"))),
    t.join("")
  );
}
function Ku(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function ju(e, r) {
  return (
    r || (r = H(8)),
    r.write_shift(4, e.Count),
    r.write_shift(4, e.Unique),
    r
  );
}
var Qu = Hc;
function Ju(e) {
  var r = St();
  j(r, 159, ju(e));
  for (var t = 0; t < e.length; ++t) j(r, 19, Qu(e[t]));
  return (j(r, 160), r.end());
}
function Zu(e) {
  for (var r = [], t = e.split(""), n = 0; n < t.length; ++n)
    r[n] = t[n].charCodeAt(0);
  return r;
}
function Ls(e) {
  var r = 0,
    t,
    n = Zu(e),
    a = n.length + 1,
    i,
    s,
    l,
    o,
    f;
  for (t = Sr(a), t[0] = n.length, i = 1; i != a; ++i) t[i] = n[i - 1];
  for (i = a - 1; i >= 0; --i)
    ((s = t[i]),
      (l = r & 16384 ? 1 : 0),
      (o = (r << 1) & 32767),
      (f = l | o),
      (r = f ^ s));
  return r ^ 52811;
}
var qu = (function () {
  function e(a, i) {
    switch (i.type) {
      case "base64":
        return r(rr(a), i);
      case "binary":
        return r(a, i);
      case "buffer":
        return r(Ie && Buffer.isBuffer(a) ? a.toString("binary") : Tn(a), i);
      case "array":
        return r(pa(a), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function r(a, i) {
    var s = i || {},
      l = s.dense ? [] : {},
      o = a.match(/\\trowd.*?\\row\b/g);
    if (!o.length) throw new Error("RTF missing table");
    var f = { s: { c: 0, r: 0 }, e: { c: 0, r: o.length - 1 } };
    return (
      o.forEach(function (c, x) {
        Array.isArray(l) && (l[x] = []);
        for (var h = /\\\w+\b/g, d = 0, m, u = -1; (m = h.exec(c));) {
          switch (m[0]) {
            case "\\cell":
              var v = c.slice(d, h.lastIndex - m[0].length);
              if ((v[0] == " " && (v = v.slice(1)), ++u, v.length)) {
                var T = { v, t: "s" };
                Array.isArray(l) ? (l[x][u] = T) : (l[Be({ r: x, c: u })] = T);
              }
              break;
          }
          d = h.lastIndex;
        }
        u > f.e.c && (f.e.c = u);
      }),
      (l["!ref"] = Qe(f)),
      l
    );
  }
  function t(a, i) {
    return Cr(e(a, i), i);
  }
  function n(a) {
    for (
      var i = ["{\\rtf1\\ansi"],
        s = He(a["!ref"]),
        l,
        o = Array.isArray(a),
        f = s.s.r;
      f <= s.e.r;
      ++f
    ) {
      i.push("\\trowd\\trautofit1");
      for (var c = s.s.c; c <= s.e.c; ++c) i.push("\\cellx" + (c + 1));
      for (i.push("\\pard\\intbl"), c = s.s.c; c <= s.e.c; ++c) {
        var x = Be({ r: f, c });
        ((l = o ? (a[f] || [])[c] : a[x]),
          !(!l || (l.v == null && (!l.f || l.F))) &&
            (i.push(" " + (l.w || (nr(l), l.w))), i.push("\\cell")));
      }
      i.push("\\pard\\intbl\\row");
    }
    return i.join("") + "}";
  }
  return { to_workbook: t, to_sheet: e, from_sheet: n };
})();
function li(e) {
  for (var r = 0, t = 1; r != 3; ++r)
    t = t * 256 + (e[r] > 255 ? 255 : e[r] < 0 ? 0 : e[r]);
  return t.toString(16).toUpperCase().slice(1);
}
var e1 = 6,
  tr = e1;
function ra(e) {
  return Math.floor((e + Math.round(128 / tr) / 256) * tr);
}
function na(e) {
  return Math.floor(((e - 5) / tr) * 100 + 0.5) / 100;
}
function Ga(e) {
  return Math.round(((e * tr + 5) / tr) * 256) / 256;
}
function d0(e) {
  (e.width
    ? ((e.wpx = ra(e.width)), (e.wch = na(e.wpx)), (e.MDW = tr))
    : e.wpx
      ? ((e.wch = na(e.wpx)), (e.width = Ga(e.wch)), (e.MDW = tr))
      : typeof e.wch == "number" &&
        ((e.width = Ga(e.wch)), (e.wpx = ra(e.width)), (e.MDW = tr)),
    e.customWidth && delete e.customWidth);
}
var t1 = 96,
  Bs = t1;
function aa(e) {
  return (e * 96) / Bs;
}
function Ms(e) {
  return (e * Bs) / 96;
}
function r1(e) {
  var r = ["<numFmts>"];
  return (
    [
      [5, 8],
      [23, 26],
      [41, 44],
      [50, 392],
    ].forEach(function (t) {
      for (var n = t[0]; n <= t[1]; ++n)
        e[n] != null &&
          (r[r.length] = te("numFmt", null, {
            numFmtId: n,
            formatCode: Le(e[n]),
          }));
    }),
    r.length === 1
      ? ""
      : ((r[r.length] = "</numFmts>"),
        (r[0] = te("numFmts", null, { count: r.length - 2 }).replace(
          "/>",
          ">",
        )),
        r.join(""))
  );
}
function n1(e) {
  var r = [];
  return (
    (r[r.length] = te("cellXfs", null)),
    e.forEach(function (t) {
      r[r.length] = te("xf", null, t);
    }),
    (r[r.length] = "</cellXfs>"),
    r.length === 2
      ? ""
      : ((r[0] = te("cellXfs", null, { count: r.length - 2 }).replace(
          "/>",
          ">",
        )),
        r.join(""))
  );
}
function Us(e, r) {
  var t = [Je, te("styleSheet", null, { xmlns: Xr[0], "xmlns:vt": tt.vt })],
    n;
  return (
    e.SSF && (n = r1(e.SSF)) != null && (t[t.length] = n),
    (t[t.length] =
      '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>'),
    (t[t.length] =
      '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>'),
    (t[t.length] =
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'),
    (t[t.length] =
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'),
    (n = n1(r.cellXfs)) && (t[t.length] = n),
    (t[t.length] =
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'),
    (t[t.length] = '<dxfs count="0"/>'),
    (t[t.length] =
      '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>'),
    t.length > 2 &&
      ((t[t.length] = "</styleSheet>"), (t[1] = t[1].replace("/>", ">"))),
    t.join("")
  );
}
function a1(e, r) {
  var t = e.read_shift(2),
    n = gt(e);
  return [t, n];
}
function i1(e, r, t) {
  (t || (t = H(6 + 4 * r.length)), t.write_shift(2, e), nt(r, t));
  var n = t.length > t.l ? t.slice(0, t.l) : t;
  return (t.l == null && (t.l = t.length), n);
}
function s1(e, r, t) {
  var n = {};
  n.sz = e.read_shift(2) / 20;
  var a = Xc(e);
  (a.fItalic && (n.italic = 1),
    a.fCondense && (n.condense = 1),
    a.fExtend && (n.extend = 1),
    a.fShadow && (n.shadow = 1),
    a.fOutline && (n.outline = 1),
    a.fStrikeout && (n.strike = 1));
  var i = e.read_shift(2);
  switch ((i === 700 && (n.bold = 1), e.read_shift(2))) {
    case 1:
      n.vertAlign = "superscript";
      break;
    case 2:
      n.vertAlign = "subscript";
      break;
  }
  var s = e.read_shift(1);
  s != 0 && (n.underline = s);
  var l = e.read_shift(1);
  l > 0 && (n.family = l);
  var o = e.read_shift(1);
  switch (
    (o > 0 && (n.charset = o), e.l++, (n.color = zc(e)), e.read_shift(1))
  ) {
    case 1:
      n.scheme = "major";
      break;
    case 2:
      n.scheme = "minor";
      break;
  }
  return ((n.name = gt(e)), n);
}
function l1(e, r) {
  (r || (r = H(25 + 4 * 32)),
    r.write_shift(2, e.sz * 20),
    Kc(e, r),
    r.write_shift(2, e.bold ? 700 : 400));
  var t = 0;
  (e.vertAlign == "superscript"
    ? (t = 1)
    : e.vertAlign == "subscript" && (t = 2),
    r.write_shift(2, t),
    r.write_shift(1, e.underline || 0),
    r.write_shift(1, e.family || 0),
    r.write_shift(1, e.charset || 0),
    r.write_shift(1, 0),
    ea(e.color, r));
  var n = 0;
  return (
    (n = 2),
    r.write_shift(1, n),
    nt(e.name, r),
    r.length > r.l ? r.slice(0, r.l) : r
  );
}
var f1 = [
    "none",
    "solid",
    "mediumGray",
    "darkGray",
    "lightGray",
    "darkHorizontal",
    "darkVertical",
    "darkDown",
    "darkUp",
    "darkGrid",
    "darkTrellis",
    "lightHorizontal",
    "lightVertical",
    "lightDown",
    "lightUp",
    "lightGrid",
    "lightTrellis",
    "gray125",
    "gray0625",
  ],
  Ia,
  o1 = jt;
function fi(e, r) {
  (r || (r = H(4 * 3 + 8 * 7 + 16 * 1)), Ia || (Ia = t0(f1)));
  var t = Ia[e.patternType];
  (t == null && (t = 40), r.write_shift(4, t));
  var n = 0;
  if (t != 40)
    for (ea({ auto: 1 }, r), ea({ auto: 1 }, r); n < 12; ++n)
      r.write_shift(4, 0);
  else {
    for (; n < 4; ++n) r.write_shift(4, 0);
    for (; n < 12; ++n) r.write_shift(4, 0);
  }
  return r.length > r.l ? r.slice(0, r.l) : r;
}
function c1(e, r) {
  var t = e.l + r,
    n = e.read_shift(2),
    a = e.read_shift(2);
  return ((e.l = t), { ixfe: n, numFmtId: a });
}
function Hs(e, r, t) {
  (t || (t = H(16)),
    t.write_shift(2, r || 0),
    t.write_shift(2, e.numFmtId || 0),
    t.write_shift(2, 0),
    t.write_shift(2, 0),
    t.write_shift(2, 0),
    t.write_shift(1, 0),
    t.write_shift(1, 0));
  var n = 0;
  return (
    t.write_shift(1, n),
    t.write_shift(1, 0),
    t.write_shift(1, 0),
    t.write_shift(1, 0),
    t
  );
}
function rn(e, r) {
  return (
    r || (r = H(10)),
    r.write_shift(1, 0),
    r.write_shift(1, 0),
    r.write_shift(4, 0),
    r.write_shift(4, 0),
    r
  );
}
var u1 = jt;
function h1(e, r) {
  return (
    r || (r = H(51)),
    r.write_shift(1, 0),
    rn(null, r),
    rn(null, r),
    rn(null, r),
    rn(null, r),
    rn(null, r),
    r.length > r.l ? r.slice(0, r.l) : r
  );
}
function d1(e, r) {
  return (
    r || (r = H(12 + 4 * 10)),
    r.write_shift(4, e.xfId),
    r.write_shift(2, 1),
    r.write_shift(1, 0),
    r.write_shift(1, 0),
    qn(e.name || "", r),
    r.length > r.l ? r.slice(0, r.l) : r
  );
}
function x1(e, r, t) {
  var n = H(2052);
  return (
    n.write_shift(4, e),
    qn(r, n),
    qn(t, n),
    n.length > n.l ? n.slice(0, n.l) : n
  );
}
function p1(e, r) {
  if (r) {
    var t = 0;
    ([
      [5, 8],
      [23, 26],
      [41, 44],
      [50, 392],
    ].forEach(function (n) {
      for (var a = n[0]; a <= n[1]; ++a) r[a] != null && ++t;
    }),
      t != 0 &&
        (j(e, 615, Gt(t)),
        [
          [5, 8],
          [23, 26],
          [41, 44],
          [50, 392],
        ].forEach(function (n) {
          for (var a = n[0]; a <= n[1]; ++a)
            r[a] != null && j(e, 44, i1(a, r[a]));
        }),
        j(e, 616)));
  }
}
function v1(e) {
  var r = 1;
  (j(e, 611, Gt(r)),
    j(e, 43, l1({ sz: 12, color: { theme: 1 }, name: "Calibri", family: 2 })),
    j(e, 612));
}
function m1(e) {
  var r = 2;
  (j(e, 603, Gt(r)),
    j(e, 45, fi({ patternType: "none" })),
    j(e, 45, fi({ patternType: "gray125" })),
    j(e, 604));
}
function g1(e) {
  var r = 1;
  (j(e, 613, Gt(r)), j(e, 46, h1()), j(e, 614));
}
function _1(e) {
  var r = 1;
  (j(e, 626, Gt(r)), j(e, 47, Hs({ numFmtId: 0 }, 65535)), j(e, 627));
}
function T1(e, r) {
  (j(e, 617, Gt(r.length)),
    r.forEach(function (t) {
      j(e, 47, Hs(t, 0));
    }),
    j(e, 618));
}
function A1(e) {
  var r = 1;
  (j(e, 619, Gt(r)), j(e, 48, d1({ xfId: 0, name: "Normal" })), j(e, 620));
}
function E1(e) {
  var r = 0;
  (j(e, 505, Gt(r)), j(e, 506));
}
function w1(e) {
  var r = 0;
  (j(e, 508, x1(r, "TableStyleMedium9", "PivotStyleMedium4")), j(e, 509));
}
function S1(e, r) {
  var t = St();
  return (
    j(t, 278),
    p1(t, e.SSF),
    v1(t),
    m1(t),
    g1(t),
    _1(t),
    T1(t, r.cellXfs),
    A1(t),
    E1(t),
    w1(t),
    j(t, 279),
    t.end()
  );
}
function Ws(e, r) {
  if (r && r.themeXLSX) return r.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var t = [Je];
  return (
    (t[t.length] =
      '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">'),
    (t[t.length] = "<a:themeElements>"),
    (t[t.length] = '<a:clrScheme name="Office">'),
    (t[t.length] =
      '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>'),
    (t[t.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>'),
    (t[t.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>'),
    (t[t.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>'),
    (t[t.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>'),
    (t[t.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>'),
    (t[t.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>'),
    (t[t.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>'),
    (t[t.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>'),
    (t[t.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>'),
    (t[t.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>'),
    (t[t.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>'),
    (t[t.length] = "</a:clrScheme>"),
    (t[t.length] = '<a:fontScheme name="Office">'),
    (t[t.length] = "<a:majorFont>"),
    (t[t.length] = '<a:latin typeface="Cambria"/>'),
    (t[t.length] = '<a:ea typeface=""/>'),
    (t[t.length] = '<a:cs typeface=""/>'),
    (t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>'),
    (t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>'),
    (t[t.length] = '<a:font script="Hans" typeface="宋体"/>'),
    (t[t.length] = '<a:font script="Hant" typeface="新細明體"/>'),
    (t[t.length] = '<a:font script="Arab" typeface="Times New Roman"/>'),
    (t[t.length] = '<a:font script="Hebr" typeface="Times New Roman"/>'),
    (t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>'),
    (t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>'),
    (t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>'),
    (t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>'),
    (t[t.length] = '<a:font script="Khmr" typeface="MoolBoran"/>'),
    (t[t.length] = '<a:font script="Knda" typeface="Tunga"/>'),
    (t[t.length] = '<a:font script="Guru" typeface="Raavi"/>'),
    (t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>'),
    (t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>'),
    (t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>'),
    (t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>'),
    (t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>'),
    (t[t.length] = '<a:font script="Deva" typeface="Mangal"/>'),
    (t[t.length] = '<a:font script="Telu" typeface="Gautami"/>'),
    (t[t.length] = '<a:font script="Taml" typeface="Latha"/>'),
    (t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>'),
    (t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>'),
    (t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>'),
    (t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>'),
    (t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>'),
    (t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>'),
    (t[t.length] = '<a:font script="Viet" typeface="Times New Roman"/>'),
    (t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>'),
    (t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>'),
    (t[t.length] = "</a:majorFont>"),
    (t[t.length] = "<a:minorFont>"),
    (t[t.length] = '<a:latin typeface="Calibri"/>'),
    (t[t.length] = '<a:ea typeface=""/>'),
    (t[t.length] = '<a:cs typeface=""/>'),
    (t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>'),
    (t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>'),
    (t[t.length] = '<a:font script="Hans" typeface="宋体"/>'),
    (t[t.length] = '<a:font script="Hant" typeface="新細明體"/>'),
    (t[t.length] = '<a:font script="Arab" typeface="Arial"/>'),
    (t[t.length] = '<a:font script="Hebr" typeface="Arial"/>'),
    (t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>'),
    (t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>'),
    (t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>'),
    (t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>'),
    (t[t.length] = '<a:font script="Khmr" typeface="DaunPenh"/>'),
    (t[t.length] = '<a:font script="Knda" typeface="Tunga"/>'),
    (t[t.length] = '<a:font script="Guru" typeface="Raavi"/>'),
    (t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>'),
    (t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>'),
    (t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>'),
    (t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>'),
    (t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>'),
    (t[t.length] = '<a:font script="Deva" typeface="Mangal"/>'),
    (t[t.length] = '<a:font script="Telu" typeface="Gautami"/>'),
    (t[t.length] = '<a:font script="Taml" typeface="Latha"/>'),
    (t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>'),
    (t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>'),
    (t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>'),
    (t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>'),
    (t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>'),
    (t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>'),
    (t[t.length] = '<a:font script="Viet" typeface="Arial"/>'),
    (t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>'),
    (t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>'),
    (t[t.length] = "</a:minorFont>"),
    (t[t.length] = "</a:fontScheme>"),
    (t[t.length] = '<a:fmtScheme name="Office">'),
    (t[t.length] = "<a:fillStyleLst>"),
    (t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'),
    (t[t.length] = '<a:gradFill rotWithShape="1">'),
    (t[t.length] = "<a:gsLst>"),
    (t[t.length] =
      '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>'),
    (t[t.length] = "</a:gsLst>"),
    (t[t.length] = '<a:lin ang="16200000" scaled="1"/>'),
    (t[t.length] = "</a:gradFill>"),
    (t[t.length] = '<a:gradFill rotWithShape="1">'),
    (t[t.length] = "<a:gsLst>"),
    (t[t.length] =
      '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>'),
    (t[t.length] = "</a:gsLst>"),
    (t[t.length] = '<a:lin ang="16200000" scaled="0"/>'),
    (t[t.length] = "</a:gradFill>"),
    (t[t.length] = "</a:fillStyleLst>"),
    (t[t.length] = "<a:lnStyleLst>"),
    (t[t.length] =
      '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>'),
    (t[t.length] =
      '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>'),
    (t[t.length] =
      '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>'),
    (t[t.length] = "</a:lnStyleLst>"),
    (t[t.length] = "<a:effectStyleLst>"),
    (t[t.length] = "<a:effectStyle>"),
    (t[t.length] = "<a:effectLst>"),
    (t[t.length] =
      '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>'),
    (t[t.length] = "</a:effectLst>"),
    (t[t.length] = "</a:effectStyle>"),
    (t[t.length] = "<a:effectStyle>"),
    (t[t.length] = "<a:effectLst>"),
    (t[t.length] =
      '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>'),
    (t[t.length] = "</a:effectLst>"),
    (t[t.length] = "</a:effectStyle>"),
    (t[t.length] = "<a:effectStyle>"),
    (t[t.length] = "<a:effectLst>"),
    (t[t.length] =
      '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>'),
    (t[t.length] = "</a:effectLst>"),
    (t[t.length] =
      '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>'),
    (t[t.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>'),
    (t[t.length] = "</a:effectStyle>"),
    (t[t.length] = "</a:effectStyleLst>"),
    (t[t.length] = "<a:bgFillStyleLst>"),
    (t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'),
    (t[t.length] = '<a:gradFill rotWithShape="1">'),
    (t[t.length] = "<a:gsLst>"),
    (t[t.length] =
      '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>'),
    (t[t.length] = "</a:gsLst>"),
    (t[t.length] =
      '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>'),
    (t[t.length] = "</a:gradFill>"),
    (t[t.length] = '<a:gradFill rotWithShape="1">'),
    (t[t.length] = "<a:gsLst>"),
    (t[t.length] =
      '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>'),
    (t[t.length] =
      '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>'),
    (t[t.length] = "</a:gsLst>"),
    (t[t.length] =
      '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>'),
    (t[t.length] = "</a:gradFill>"),
    (t[t.length] = "</a:bgFillStyleLst>"),
    (t[t.length] = "</a:fmtScheme>"),
    (t[t.length] = "</a:themeElements>"),
    (t[t.length] = "<a:objectDefaults>"),
    (t[t.length] = "<a:spDef>"),
    (t[t.length] =
      '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>'),
    (t[t.length] = "</a:spDef>"),
    (t[t.length] = "<a:lnDef>"),
    (t[t.length] =
      '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>'),
    (t[t.length] = "</a:lnDef>"),
    (t[t.length] = "</a:objectDefaults>"),
    (t[t.length] = "<a:extraClrSchemeLst/>"),
    (t[t.length] = "</a:theme>"),
    t.join("")
  );
}
function y1(e, r) {
  return { flags: e.read_shift(4), version: e.read_shift(4), name: gt(e) };
}
function b1(e) {
  var r = H(12 + 2 * e.name.length);
  return (
    r.write_shift(4, e.flags),
    r.write_shift(4, e.version),
    nt(e.name, r),
    r.slice(0, r.l)
  );
}
function F1(e) {
  for (var r = [], t = e.read_shift(4); t-- > 0;)
    r.push([e.read_shift(4), e.read_shift(4)]);
  return r;
}
function C1(e) {
  var r = H(4 + 8 * e.length);
  r.write_shift(4, e.length);
  for (var t = 0; t < e.length; ++t)
    (r.write_shift(4, e[t][0]), r.write_shift(4, e[t][1]));
  return r;
}
function D1(e, r) {
  var t = H(8 + 2 * r.length);
  return (t.write_shift(4, e), nt(r, t), t.slice(0, t.l));
}
function k1(e) {
  return ((e.l += 4), e.read_shift(4) != 0);
}
function O1(e, r) {
  var t = H(8);
  return (t.write_shift(4, e), t.write_shift(4, 1), t);
}
function I1() {
  var e = St();
  return (
    j(e, 332),
    j(e, 334, Gt(1)),
    j(e, 335, b1({ name: "XLDAPR", version: 12e4, flags: 3496657072 })),
    j(e, 336),
    j(e, 339, D1(1, "XLDAPR")),
    j(e, 52),
    j(e, 35, Gt(514)),
    j(e, 4096, Gt(0)),
    j(e, 4097, Rt(1)),
    j(e, 36),
    j(e, 53),
    j(e, 340),
    j(e, 337, O1(1)),
    j(e, 51, C1([[1, 0]])),
    j(e, 338),
    j(e, 333),
    e.end()
  );
}
function Vs() {
  var e = [Je];
  return (
    e.push(`<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xlrd="http://schemas.microsoft.com/office/spreadsheetml/2017/richdata" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray">
  <metadataTypes count="1">
    <metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/>
  </metadataTypes>
  <futureMetadata name="XLDAPR" count="1">
    <bk>
      <extLst>
        <ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}">
          <xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/>
        </ext>
      </extLst>
    </bk>
  </futureMetadata>
  <cellMetadata count="1">
    <bk>
      <rc t="1" v="0"/>
    </bk>
  </cellMetadata>
</metadata>`),
    e.join("")
  );
}
function R1(e) {
  var r = {};
  r.i = e.read_shift(4);
  var t = {};
  ((t.r = e.read_shift(4)), (t.c = e.read_shift(4)), (r.r = Be(t)));
  var n = e.read_shift(1);
  return (n & 2 && (r.l = "1"), n & 8 && (r.a = "1"), r);
}
var Ur = 1024;
function Gs(e, r) {
  for (
    var t = [21600, 21600],
      n = ["m0,0l0", t[1], t[0], t[1], t[0], "0xe"].join(","),
      a = [
        te("xml", null, {
          "xmlns:v": Dt.v,
          "xmlns:o": Dt.o,
          "xmlns:x": Dt.x,
          "xmlns:mv": Dt.mv,
        }).replace(/\/>/, ">"),
        te("o:shapelayout", te("o:idmap", null, { "v:ext": "edit", data: e }), {
          "v:ext": "edit",
        }),
        te(
          "v:shapetype",
          [
            te("v:stroke", null, { joinstyle: "miter" }),
            te("v:path", null, {
              gradientshapeok: "t",
              "o:connecttype": "rect",
            }),
          ].join(""),
          { id: "_x0000_t202", "o:spt": 202, coordsize: t.join(","), path: n },
        ),
      ];
    Ur < e * 1e3;
  )
    Ur += 1e3;
  return (
    r.forEach(function (i) {
      var s = rt(i[0]),
        l = { color2: "#BEFF82", type: "gradient" };
      l.type == "gradient" && (l.angle = "-180");
      var o =
          l.type == "gradient"
            ? te("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" })
            : null,
        f = te("v:fill", o, l),
        c = { on: "t", obscured: "t" };
      (++Ur,
        (a = a.concat([
          "<v:shape" +
            vn({
              id: "_x0000_s" + Ur,
              type: "#_x0000_t202",
              style:
                "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" +
                (i[1].hidden ? ";visibility:hidden" : ""),
              fillcolor: "#ECFAD4",
              strokecolor: "#edeaa1",
            }) +
            ">",
          f,
          te("v:shadow", null, c),
          te("v:path", null, { "o:connecttype": "none" }),
          '<v:textbox><div style="text-align:left"></div></v:textbox>',
          '<x:ClientData ObjectType="Note">',
          "<x:MoveWithCells/>",
          "<x:SizeWithCells/>",
          ot(
            "x:Anchor",
            [s.c + 1, 0, s.r + 1, 0, s.c + 3, 20, s.r + 5, 20].join(","),
          ),
          ot("x:AutoFill", "False"),
          ot("x:Row", String(s.r)),
          ot("x:Column", String(s.c)),
          i[1].hidden ? "" : "<x:Visible/>",
          "</x:ClientData>",
          "</v:shape>",
        ])));
    }),
    a.push("</xml>"),
    a.join("")
  );
}
function Ys(e) {
  var r = [Je, te("comments", null, { xmlns: Xr[0] })],
    t = [];
  return (
    r.push("<authors>"),
    e.forEach(function (n) {
      n[1].forEach(function (a) {
        var i = Le(a.a);
        (t.indexOf(i) == -1 &&
          (t.push(i), r.push("<author>" + i + "</author>")),
          a.T &&
            a.ID &&
            t.indexOf("tc=" + a.ID) == -1 &&
            (t.push("tc=" + a.ID), r.push("<author>tc=" + a.ID + "</author>")));
      });
    }),
    t.length == 0 && (t.push("SheetJ5"), r.push("<author>SheetJ5</author>")),
    r.push("</authors>"),
    r.push("<commentList>"),
    e.forEach(function (n) {
      var a = 0,
        i = [];
      if (
        (n[1][0] && n[1][0].T && n[1][0].ID
          ? (a = t.indexOf("tc=" + n[1][0].ID))
          : n[1].forEach(function (o) {
              (o.a && (a = t.indexOf(Le(o.a))), i.push(o.t || ""));
            }),
        r.push('<comment ref="' + n[0] + '" authorId="' + a + '"><text>'),
        i.length <= 1)
      )
        r.push(ot("t", Le(i[0] || "")));
      else {
        for (
          var s =
              `Comment:
    ` +
              i[0] +
              `
`,
            l = 1;
          l < i.length;
          ++l
        )
          s +=
            `Reply:
    ` +
            i[l] +
            `
`;
        r.push(ot("t", Le(s)));
      }
      r.push("</text></comment>");
    }),
    r.push("</commentList>"),
    r.length > 2 &&
      ((r[r.length] = "</comments>"), (r[1] = r[1].replace("/>", ">"))),
    r.join("")
  );
}
function N1(e, r, t) {
  var n = [
    Je,
    te("ThreadedComments", null, { xmlns: tt.TCMNT }).replace(/[\/]>/, ">"),
  ];
  return (
    e.forEach(function (a) {
      var i = "";
      (a[1] || []).forEach(function (s, l) {
        if (!s.T) {
          delete s.ID;
          return;
        }
        s.a && r.indexOf(s.a) == -1 && r.push(s.a);
        var o = {
          ref: a[0],
          id:
            "{54EE7951-7262-4200-6969-" +
            ("000000000000" + t.tcid++).slice(-12) +
            "}",
        };
        (l == 0 ? (i = o.id) : (o.parentId = i),
          (s.ID = o.id),
          s.a &&
            (o.personId =
              "{54EE7950-7262-4200-6969-" +
              ("000000000000" + r.indexOf(s.a)).slice(-12) +
              "}"),
          n.push(te("threadedComment", ot("text", s.t || ""), o)));
      });
    }),
    n.push("</ThreadedComments>"),
    n.join("")
  );
}
function P1(e) {
  var r = [
    Je,
    te("personList", null, { xmlns: tt.TCMNT, "xmlns:x": Xr[0] }).replace(
      /[\/]>/,
      ">",
    ),
  ];
  return (
    e.forEach(function (t, n) {
      r.push(
        te("person", null, {
          displayName: t,
          id:
            "{54EE7950-7262-4200-6969-" + ("000000000000" + n).slice(-12) + "}",
          userId: t,
          providerId: "None",
        }),
      );
    }),
    r.push("</personList>"),
    r.join("")
  );
}
function L1(e) {
  var r = {};
  r.iauthor = e.read_shift(4);
  var t = Ir(e);
  return ((r.rfx = t.s), (r.ref = Be(t.s)), (e.l += 16), r);
}
function B1(e, r) {
  return (
    r == null && (r = H(36)),
    r.write_shift(4, e[1].iauthor),
    jr(e[0], r),
    r.write_shift(4, 0),
    r.write_shift(4, 0),
    r.write_shift(4, 0),
    r.write_shift(4, 0),
    r
  );
}
var M1 = gt;
function U1(e) {
  return nt(e.slice(0, 54));
}
function H1(e) {
  var r = St(),
    t = [];
  return (
    j(r, 628),
    j(r, 630),
    e.forEach(function (n) {
      n[1].forEach(function (a) {
        t.indexOf(a.a) > -1 || (t.push(a.a.slice(0, 54)), j(r, 632, U1(a.a)));
      });
    }),
    j(r, 631),
    j(r, 633),
    e.forEach(function (n) {
      n[1].forEach(function (a) {
        a.iauthor = t.indexOf(a.a);
        var i = { s: rt(n[0]), e: rt(n[0]) };
        (j(r, 635, B1([i, a])),
          a.t && a.t.length > 0 && j(r, 637, Vc(a)),
          j(r, 636),
          delete a.iauthor);
      });
    }),
    j(r, 634),
    j(r, 629),
    r.end()
  );
}
function W1(e, r) {
  r.FullPaths.forEach(function (t, n) {
    if (n != 0) {
      var a = t.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      a.slice(-1) !== "/" && Ue.utils.cfb_add(e, a, r.FileIndex[n].content);
    }
  });
}
var $s = ["xlsb", "xlsm", "xlam", "biff8", "xla"],
  V1 = (function () {
    var e =
        /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g,
      r = { r: 0, c: 0 };
    function t(n, a, i, s) {
      var l = !1,
        o = !1;
      (i.length == 0
        ? (o = !0)
        : i.charAt(0) == "[" && ((o = !0), (i = i.slice(1, -1))),
        s.length == 0
          ? (l = !0)
          : s.charAt(0) == "[" && ((l = !0), (s = s.slice(1, -1))));
      var f = i.length > 0 ? parseInt(i, 10) | 0 : 0,
        c = s.length > 0 ? parseInt(s, 10) | 0 : 0;
      return (
        l ? (c += r.c) : --c,
        o ? (f += r.r) : --f,
        a + (l ? "" : "$") + mt(c) + (o ? "" : "$") + ct(f)
      );
    }
    return function (a, i) {
      return ((r = i), a.replace(e, t));
    };
  })(),
  x0 =
    /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g,
  p0 = (function () {
    return function (r, t) {
      return r.replace(x0, function (n, a, i, s, l, o) {
        var f = f0(s) - (i ? 0 : t.c),
          c = l0(o) - (l ? 0 : t.r),
          x = c == 0 ? "" : l ? c + 1 : "[" + c + "]",
          h = f == 0 ? "" : i ? f + 1 : "[" + f + "]";
        return a + "R" + x + "C" + h;
      });
    };
  })();
function G1(e, r) {
  return e.replace(x0, function (t, n, a, i, s, l) {
    return (
      n +
      (a == "$" ? a + i : mt(f0(i) + r.c)) +
      (s == "$" ? s + l : ct(l0(l) + r.r))
    );
  });
}
function Y1(e) {
  return e.length != 1;
}
function je(e) {
  e.l += 1;
}
function dr(e, r) {
  var t = e.read_shift(2);
  return [t & 16383, (t >> 14) & 1, (t >> 15) & 1];
}
function zs(e, r, t) {
  var n = 2;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return Xs(e);
    t.biff == 12 && (n = 4);
  }
  var a = e.read_shift(n),
    i = e.read_shift(n),
    s = dr(e),
    l = dr(e);
  return {
    s: { r: a, c: s[0], cRel: s[1], rRel: s[2] },
    e: { r: i, c: l[0], cRel: l[1], rRel: l[2] },
  };
}
function Xs(e) {
  var r = dr(e),
    t = dr(e),
    n = e.read_shift(1),
    a = e.read_shift(1);
  return {
    s: { r: r[0], c: n, cRel: r[1], rRel: r[2] },
    e: { r: t[0], c: a, cRel: t[1], rRel: t[2] },
  };
}
function $1(e, r, t) {
  if (t.biff < 8) return Xs(e);
  var n = e.read_shift(t.biff == 12 ? 4 : 2),
    a = e.read_shift(t.biff == 12 ? 4 : 2),
    i = dr(e),
    s = dr(e);
  return {
    s: { r: n, c: i[0], cRel: i[1], rRel: i[2] },
    e: { r: a, c: s[0], cRel: s[1], rRel: s[2] },
  };
}
function Ks(e, r, t) {
  if (t && t.biff >= 2 && t.biff <= 5) return z1(e);
  var n = e.read_shift(t && t.biff == 12 ? 4 : 2),
    a = dr(e);
  return { r: n, c: a[0], cRel: a[1], rRel: a[2] };
}
function z1(e) {
  var r = dr(e),
    t = e.read_shift(1);
  return { r: r[0], c: t, cRel: r[1], rRel: r[2] };
}
function X1(e) {
  var r = e.read_shift(2),
    t = e.read_shift(2);
  return {
    r,
    c: t & 255,
    fQuoted: !!(t & 16384),
    cRel: t >> 15,
    rRel: t >> 15,
  };
}
function K1(e, r, t) {
  var n = t && t.biff ? t.biff : 8;
  if (n >= 2 && n <= 5) return j1(e);
  var a = e.read_shift(n >= 12 ? 4 : 2),
    i = e.read_shift(2),
    s = (i & 16384) >> 14,
    l = (i & 32768) >> 15;
  if (((i &= 16383), l == 1)) for (; a > 524287;) a -= 1048576;
  if (s == 1) for (; i > 8191;) i = i - 16384;
  return { r: a, c: i, cRel: s, rRel: l };
}
function j1(e) {
  var r = e.read_shift(2),
    t = e.read_shift(1),
    n = (r & 32768) >> 15,
    a = (r & 16384) >> 14;
  return (
    (r &= 16383),
    n == 1 && r >= 8192 && (r = r - 16384),
    a == 1 && t >= 128 && (t = t - 256),
    { r, c: t, cRel: a, rRel: n }
  );
}
function Q1(e, r, t) {
  var n = (e[e.l++] & 96) >> 5,
    a = zs(e, t.biff >= 2 && t.biff <= 5 ? 6 : 8, t);
  return [n, a];
}
function J1(e, r, t) {
  var n = (e[e.l++] & 96) >> 5,
    a = e.read_shift(2, "i"),
    i = 8;
  if (t)
    switch (t.biff) {
      case 5:
        ((e.l += 12), (i = 6));
        break;
      case 12:
        i = 12;
        break;
    }
  var s = zs(e, i, t);
  return [n, a, s];
}
function Z1(e, r, t) {
  var n = (e[e.l++] & 96) >> 5;
  return ((e.l += t && t.biff > 8 ? 12 : t.biff < 8 ? 6 : 8), [n]);
}
function q1(e, r, t) {
  var n = (e[e.l++] & 96) >> 5,
    a = e.read_shift(2),
    i = 8;
  if (t)
    switch (t.biff) {
      case 5:
        ((e.l += 12), (i = 6));
        break;
      case 12:
        i = 12;
        break;
    }
  return ((e.l += i), [n, a]);
}
function eh(e, r, t) {
  var n = (e[e.l++] & 96) >> 5,
    a = $1(e, r - 1, t);
  return [n, a];
}
function th(e, r, t) {
  var n = (e[e.l++] & 96) >> 5;
  return ((e.l += t.biff == 2 ? 6 : t.biff == 12 ? 14 : 7), [n]);
}
function oi(e) {
  var r = e[e.l + 1] & 1,
    t = 1;
  return ((e.l += 4), [r, t]);
}
function rh(e, r, t) {
  e.l += 2;
  for (
    var n = e.read_shift(t && t.biff == 2 ? 1 : 2), a = [], i = 0;
    i <= n;
    ++i
  )
    a.push(e.read_shift(t && t.biff == 2 ? 1 : 2));
  return a;
}
function nh(e, r, t) {
  var n = e[e.l + 1] & 255 ? 1 : 0;
  return ((e.l += 2), [n, e.read_shift(t && t.biff == 2 ? 1 : 2)]);
}
function ah(e, r, t) {
  var n = e[e.l + 1] & 255 ? 1 : 0;
  return ((e.l += 2), [n, e.read_shift(t && t.biff == 2 ? 1 : 2)]);
}
function ih(e) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  return ((e.l += 2), [r, e.read_shift(2)]);
}
function sh(e, r, t) {
  var n = e[e.l + 1] & 255 ? 1 : 0;
  return ((e.l += t && t.biff == 2 ? 3 : 4), [n]);
}
function js(e) {
  var r = e.read_shift(1),
    t = e.read_shift(1);
  return [r, t];
}
function lh(e) {
  return (e.read_shift(2), js(e));
}
function fh(e) {
  return (e.read_shift(2), js(e));
}
function oh(e, r, t) {
  var n = (e[e.l] & 96) >> 5;
  e.l += 1;
  var a = Ks(e, 0, t);
  return [n, a];
}
function ch(e, r, t) {
  var n = (e[e.l] & 96) >> 5;
  e.l += 1;
  var a = K1(e, 0, t);
  return [n, a];
}
function uh(e, r, t) {
  var n = (e[e.l] & 96) >> 5;
  e.l += 1;
  var a = e.read_shift(2);
  t && t.biff == 5 && (e.l += 12);
  var i = Ks(e, 0, t);
  return [n, a, i];
}
function hh(e, r, t) {
  var n = (e[e.l] & 96) >> 5;
  e.l += 1;
  var a = e.read_shift(t && t.biff <= 3 ? 1 : 2);
  return [hd[a], Zs[a], n];
}
function dh(e, r, t) {
  var n = e[e.l++],
    a = e.read_shift(1),
    i = t && t.biff <= 3 ? [n == 88 ? -1 : 0, e.read_shift(1)] : xh(e);
  return [a, (i[0] === 0 ? Zs : ud)[i[1]]];
}
function xh(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function ph(e, r, t) {
  e.l += t && t.biff == 2 ? 3 : 4;
}
function vh(e, r, t) {
  if ((e.l++, t && t.biff == 12)) return [e.read_shift(4, "i"), 0];
  var n = e.read_shift(2),
    a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [n, a];
}
function mh(e) {
  return (e.l++, wn[e.read_shift(1)]);
}
function gh(e) {
  return (e.l++, e.read_shift(2));
}
function _h(e) {
  return (e.l++, e.read_shift(1) !== 0);
}
function Th(e) {
  return (e.l++, Qr(e));
}
function Ah(e, r, t) {
  return (e.l++, Os(e, r - 1, t));
}
function Eh(e, r) {
  var t = [e.read_shift(1)];
  if (r == 12)
    switch (t[0]) {
      case 2:
        t[0] = 4;
        break;
      case 4:
        t[0] = 16;
        break;
      case 0:
        t[0] = 1;
        break;
      case 1:
        t[0] = 2;
        break;
    }
  switch (t[0]) {
    case 4:
      ((t[1] = uu(e, 1) ? "TRUE" : "FALSE"), r != 12 && (e.l += 7));
      break;
    case 37:
    case 16:
      ((t[1] = wn[e[e.l]]), (e.l += r == 12 ? 4 : 8));
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      t[1] = Qr(e);
      break;
    case 2:
      t[1] = pu(e, 0, { biff: r > 0 && r < 8 ? 2 : r });
      break;
    default:
      throw new Error("Bad SerAr: " + t[0]);
  }
  return t;
}
function wh(e, r, t) {
  for (var n = e.read_shift(t.biff == 12 ? 4 : 2), a = [], i = 0; i != n; ++i)
    a.push((t.biff == 12 ? Ir : gu)(e));
  return a;
}
function Sh(e, r, t) {
  var n = 0,
    a = 0;
  (t.biff == 12
    ? ((n = e.read_shift(4)), (a = e.read_shift(4)))
    : ((a = 1 + e.read_shift(1)), (n = 1 + e.read_shift(2))),
    t.biff >= 2 && t.biff < 8 && (--n, --a == 0 && (a = 256)));
  for (var i = 0, s = []; i != n && (s[i] = []); ++i)
    for (var l = 0; l != a; ++l) s[i][l] = Eh(e, t.biff);
  return s;
}
function yh(e, r, t) {
  var n = (e.read_shift(1) >>> 5) & 3,
    a = !t || t.biff >= 8 ? 4 : 2,
    i = e.read_shift(a);
  switch (t.biff) {
    case 2:
      e.l += 5;
      break;
    case 3:
    case 4:
      e.l += 8;
      break;
    case 5:
      e.l += 12;
      break;
  }
  return [n, 0, i];
}
function bh(e, r, t) {
  if (t.biff == 5) return Fh(e);
  var n = (e.read_shift(1) >>> 5) & 3,
    a = e.read_shift(2),
    i = e.read_shift(4);
  return [n, a, i];
}
function Fh(e) {
  var r = (e.read_shift(1) >>> 5) & 3,
    t = e.read_shift(2, "i");
  e.l += 8;
  var n = e.read_shift(2);
  return ((e.l += 12), [r, t, n]);
}
function Ch(e, r, t) {
  var n = (e.read_shift(1) >>> 5) & 3;
  e.l += t && t.biff == 2 ? 3 : 4;
  var a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [n, a];
}
function Dh(e, r, t) {
  var n = (e.read_shift(1) >>> 5) & 3,
    a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [n, a];
}
function kh(e, r, t) {
  var n = (e.read_shift(1) >>> 5) & 3;
  return ((e.l += 4), t.biff < 8 && e.l--, t.biff == 12 && (e.l += 2), [n]);
}
function Oh(e, r, t) {
  var n = (e[e.l++] & 96) >> 5,
    a = e.read_shift(2),
    i = 4;
  if (t)
    switch (t.biff) {
      case 5:
        i = 15;
        break;
      case 12:
        i = 6;
        break;
    }
  return ((e.l += i), [n, a]);
}
var Ih = jt,
  Rh = jt,
  Nh = jt;
function Sn(e, r, t) {
  return ((e.l += 2), [X1(e)]);
}
function v0(e) {
  return ((e.l += 6), []);
}
var Ph = Sn,
  Lh = v0,
  Bh = v0,
  Mh = Sn;
function Qs(e) {
  return ((e.l += 2), [Ds(e), e.read_shift(2) & 1]);
}
var Uh = Sn,
  Hh = Qs,
  Wh = v0,
  Vh = Sn,
  Gh = Sn,
  Yh = [
    "Data",
    "All",
    "Headers",
    "??",
    "?Data2",
    "??",
    "?DataHeaders",
    "??",
    "Totals",
    "??",
    "??",
    "??",
    "?DataTotals",
    "??",
    "??",
    "??",
    "?Current",
  ];
function $h(e) {
  e.l += 2;
  var r = e.read_shift(2),
    t = e.read_shift(2),
    n = e.read_shift(4),
    a = e.read_shift(2),
    i = e.read_shift(2),
    s = Yh[(t >> 2) & 31];
  return { ixti: r, coltype: t & 3, rt: s, idx: n, c: a, C: i };
}
function zh(e) {
  return ((e.l += 2), [e.read_shift(4)]);
}
function Xh(e, r, t) {
  return ((e.l += 5), (e.l += 2), (e.l += t.biff == 2 ? 1 : 4), ["PTGSHEET"]);
}
function Kh(e, r, t) {
  return ((e.l += t.biff == 2 ? 4 : 5), ["PTGENDSHEET"]);
}
function jh(e) {
  var r = (e.read_shift(1) >>> 5) & 3,
    t = e.read_shift(2);
  return [r, t];
}
function Qh(e) {
  var r = (e.read_shift(1) >>> 5) & 3,
    t = e.read_shift(2);
  return [r, t];
}
function Jh(e) {
  return ((e.l += 4), [0, 0]);
}
var ci = {
    1: { n: "PtgExp", f: vh },
    2: { n: "PtgTbl", f: Nh },
    3: { n: "PtgAdd", f: je },
    4: { n: "PtgSub", f: je },
    5: { n: "PtgMul", f: je },
    6: { n: "PtgDiv", f: je },
    7: { n: "PtgPower", f: je },
    8: { n: "PtgConcat", f: je },
    9: { n: "PtgLt", f: je },
    10: { n: "PtgLe", f: je },
    11: { n: "PtgEq", f: je },
    12: { n: "PtgGe", f: je },
    13: { n: "PtgGt", f: je },
    14: { n: "PtgNe", f: je },
    15: { n: "PtgIsect", f: je },
    16: { n: "PtgUnion", f: je },
    17: { n: "PtgRange", f: je },
    18: { n: "PtgUplus", f: je },
    19: { n: "PtgUminus", f: je },
    20: { n: "PtgPercent", f: je },
    21: { n: "PtgParen", f: je },
    22: { n: "PtgMissArg", f: je },
    23: { n: "PtgStr", f: Ah },
    26: { n: "PtgSheet", f: Xh },
    27: { n: "PtgEndSheet", f: Kh },
    28: { n: "PtgErr", f: mh },
    29: { n: "PtgBool", f: _h },
    30: { n: "PtgInt", f: gh },
    31: { n: "PtgNum", f: Th },
    32: { n: "PtgArray", f: th },
    33: { n: "PtgFunc", f: hh },
    34: { n: "PtgFuncVar", f: dh },
    35: { n: "PtgName", f: yh },
    36: { n: "PtgRef", f: oh },
    37: { n: "PtgArea", f: Q1 },
    38: { n: "PtgMemArea", f: Ch },
    39: { n: "PtgMemErr", f: Ih },
    40: { n: "PtgMemNoMem", f: Rh },
    41: { n: "PtgMemFunc", f: Dh },
    42: { n: "PtgRefErr", f: kh },
    43: { n: "PtgAreaErr", f: Z1 },
    44: { n: "PtgRefN", f: ch },
    45: { n: "PtgAreaN", f: eh },
    46: { n: "PtgMemAreaN", f: jh },
    47: { n: "PtgMemNoMemN", f: Qh },
    57: { n: "PtgNameX", f: bh },
    58: { n: "PtgRef3d", f: uh },
    59: { n: "PtgArea3d", f: J1 },
    60: { n: "PtgRefErr3d", f: Oh },
    61: { n: "PtgAreaErr3d", f: q1 },
    255: {},
  },
  Zh = {
    64: 32,
    96: 32,
    65: 33,
    97: 33,
    66: 34,
    98: 34,
    67: 35,
    99: 35,
    68: 36,
    100: 36,
    69: 37,
    101: 37,
    70: 38,
    102: 38,
    71: 39,
    103: 39,
    72: 40,
    104: 40,
    73: 41,
    105: 41,
    74: 42,
    106: 42,
    75: 43,
    107: 43,
    76: 44,
    108: 44,
    77: 45,
    109: 45,
    78: 46,
    110: 46,
    79: 47,
    111: 47,
    88: 34,
    120: 34,
    89: 57,
    121: 57,
    90: 58,
    122: 58,
    91: 59,
    123: 59,
    92: 60,
    124: 60,
    93: 61,
    125: 61,
  },
  qh = {
    1: { n: "PtgElfLel", f: Qs },
    2: { n: "PtgElfRw", f: Vh },
    3: { n: "PtgElfCol", f: Ph },
    6: { n: "PtgElfRwV", f: Gh },
    7: { n: "PtgElfColV", f: Mh },
    10: { n: "PtgElfRadical", f: Uh },
    11: { n: "PtgElfRadicalS", f: Wh },
    13: { n: "PtgElfColS", f: Lh },
    15: { n: "PtgElfColSV", f: Bh },
    16: { n: "PtgElfRadicalLel", f: Hh },
    25: { n: "PtgList", f: $h },
    29: { n: "PtgSxName", f: zh },
    255: {},
  },
  ed = {
    0: { n: "PtgAttrNoop", f: Jh },
    1: { n: "PtgAttrSemi", f: sh },
    2: { n: "PtgAttrIf", f: ah },
    4: { n: "PtgAttrChoose", f: rh },
    8: { n: "PtgAttrGoto", f: nh },
    16: { n: "PtgAttrSum", f: ph },
    32: { n: "PtgAttrBaxcel", f: oi },
    33: { n: "PtgAttrBaxcel", f: oi },
    64: { n: "PtgAttrSpace", f: lh },
    65: { n: "PtgAttrSpaceSemi", f: fh },
    128: { n: "PtgAttrIfError", f: ih },
    255: {},
  };
function td(e, r, t, n) {
  if (n.biff < 8) return jt(e, r);
  for (var a = e.l + r, i = [], s = 0; s !== t.length; ++s)
    switch (t[s][0]) {
      case "PtgArray":
        ((t[s][1] = Sh(e, 0, n)), i.push(t[s][1]));
        break;
      case "PtgMemArea":
        ((t[s][2] = wh(e, t[s][1], n)), i.push(t[s][2]));
        break;
      case "PtgExp":
        n && n.biff == 12 && ((t[s][1][1] = e.read_shift(4)), i.push(t[s][1]));
        break;
      case "PtgList":
      case "PtgElfRadicalS":
      case "PtgElfColS":
      case "PtgElfColSV":
        throw "Unsupported " + t[s][0];
    }
  return ((r = a - e.l), r !== 0 && i.push(jt(e, r)), i);
}
function rd(e, r, t) {
  for (var n = e.l + r, a, i, s = []; n != e.l;)
    ((r = n - e.l),
      (i = e[e.l]),
      (a = ci[i] || ci[Zh[i]]),
      (i === 24 || i === 25) && (a = (i === 24 ? qh : ed)[e[e.l + 1]]),
      !a || !a.f ? jt(e, r) : s.push([a.n, a.f(e, r, t)]));
  return s;
}
function nd(e) {
  for (var r = [], t = 0; t < e.length; ++t) {
    for (var n = e[t], a = [], i = 0; i < n.length; ++i) {
      var s = n[i];
      if (s)
        switch (s[0]) {
          case 2:
            a.push('"' + s[1].replace(/"/g, '""') + '"');
            break;
          default:
            a.push(s[1]);
        }
      else a.push("");
    }
    r.push(a.join(","));
  }
  return r.join(";");
}
var ad = {
  PtgAdd: "+",
  PtgConcat: "&",
  PtgDiv: "/",
  PtgEq: "=",
  PtgGe: ">=",
  PtgGt: ">",
  PtgLe: "<=",
  PtgLt: "<",
  PtgMul: "*",
  PtgNe: "<>",
  PtgPower: "^",
  PtgSub: "-",
};
function id(e, r) {
  if (!e && !(r && r.biff <= 5 && r.biff >= 2))
    throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function Js(e, r, t) {
  if (!e) return "SH33TJSERR0";
  if (t.biff > 8 && (!e.XTI || !e.XTI[r])) return e.SheetNames[r];
  if (!e.XTI) return "SH33TJSERR6";
  var n = e.XTI[r];
  if (t.biff < 8)
    return (
      r > 1e4 && (r -= 65536),
      r < 0 && (r = -r),
      r == 0 ? "" : e.XTI[r - 1]
    );
  if (!n) return "SH33TJSERR1";
  var a = "";
  if (t.biff > 8)
    switch (e[n[0]][0]) {
      case 357:
        return (
          (a = n[1] == -1 ? "#REF" : e.SheetNames[n[1]]),
          n[1] == n[2] ? a : a + ":" + e.SheetNames[n[2]]
        );
      case 358:
        return t.SID != null ? e.SheetNames[t.SID] : "SH33TJSSAME" + e[n[0]][0];
      case 355:
      default:
        return "SH33TJSSRC" + e[n[0]][0];
    }
  switch (e[n[0]][0][0]) {
    case 1025:
      return (
        (a = n[1] == -1 ? "#REF" : e.SheetNames[n[1]] || "SH33TJSERR3"),
        n[1] == n[2] ? a : a + ":" + e.SheetNames[n[2]]
      );
    case 14849:
      return e[n[0]]
        .slice(1)
        .map(function (i) {
          return i.Name;
        })
        .join(";;");
    default:
      return e[n[0]][0][3]
        ? ((a = n[1] == -1 ? "#REF" : e[n[0]][0][3][n[1]] || "SH33TJSERR4"),
          n[1] == n[2] ? a : a + ":" + e[n[0]][0][3][n[2]])
        : "SH33TJSERR2";
  }
}
function ui(e, r, t) {
  var n = Js(e, r, t);
  return n == "#REF" ? n : id(n, t);
}
function zr(e, r, t, n, a) {
  var i = (a && a.biff) || 8,
    s = { s: { c: 0, r: 0 } },
    l = [],
    o,
    f,
    c,
    x = 0,
    h = 0,
    d,
    m = "";
  if (!e[0] || !e[0][0]) return "";
  for (var u = -1, v = "", T = 0, y = e[0].length; T < y; ++T) {
    var b = e[0][T];
    switch (b[0]) {
      case "PtgUminus":
        l.push("-" + l.pop());
        break;
      case "PtgUplus":
        l.push("+" + l.pop());
        break;
      case "PtgPercent":
        l.push(l.pop() + "%");
        break;
      case "PtgAdd":
      case "PtgConcat":
      case "PtgDiv":
      case "PtgEq":
      case "PtgGe":
      case "PtgGt":
      case "PtgLe":
      case "PtgLt":
      case "PtgMul":
      case "PtgNe":
      case "PtgPower":
      case "PtgSub":
        if (((o = l.pop()), (f = l.pop()), u >= 0)) {
          switch (e[0][u][1][0]) {
            case 0:
              v = ze(" ", e[0][u][1][1]);
              break;
            case 1:
              v = ze("\r", e[0][u][1][1]);
              break;
            default:
              if (((v = ""), a.WTF))
                throw new Error("Unexpected PtgAttrSpaceType " + e[0][u][1][0]);
          }
          ((f = f + v), (u = -1));
        }
        l.push(f + ad[b[0]] + o);
        break;
      case "PtgIsect":
        ((o = l.pop()), (f = l.pop()), l.push(f + " " + o));
        break;
      case "PtgUnion":
        ((o = l.pop()), (f = l.pop()), l.push(f + "," + o));
        break;
      case "PtgRange":
        ((o = l.pop()), (f = l.pop()), l.push(f + ":" + o));
        break;
      case "PtgAttrChoose":
        break;
      case "PtgAttrGoto":
        break;
      case "PtgAttrIf":
        break;
      case "PtgAttrIfError":
        break;
      case "PtgRef":
        ((c = fn(b[1][1], s, a)), l.push(on(c, i)));
        break;
      case "PtgRefN":
        ((c = t ? fn(b[1][1], t, a) : b[1][1]), l.push(on(c, i)));
        break;
      case "PtgRef3d":
        ((x = b[1][1]),
          (c = fn(b[1][2], s, a)),
          (m = ui(n, x, a)),
          l.push(m + "!" + on(c, i)));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var D = b[1][0],
          L = b[1][1];
        (D || (D = 0), (D &= 127));
        var U = D == 0 ? [] : l.slice(-D);
        ((l.length -= D),
          L === "User" && (L = U.shift()),
          l.push(L + "(" + U.join(",") + ")"));
        break;
      case "PtgBool":
        l.push(b[1] ? "TRUE" : "FALSE");
        break;
      case "PtgInt":
        l.push(b[1]);
        break;
      case "PtgNum":
        l.push(String(b[1]));
        break;
      case "PtgStr":
        l.push('"' + b[1].replace(/"/g, '""') + '"');
        break;
      case "PtgErr":
        l.push(b[1]);
        break;
      case "PtgAreaN":
        ((d = j0(b[1][1], t ? { s: t } : s, a)), l.push(ka(d, a)));
        break;
      case "PtgArea":
        ((d = j0(b[1][1], s, a)), l.push(ka(d, a)));
        break;
      case "PtgArea3d":
        ((x = b[1][1]),
          (d = b[1][2]),
          (m = ui(n, x, a)),
          l.push(m + "!" + ka(d, a)));
        break;
      case "PtgAttrSum":
        l.push("SUM(" + l.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        h = b[1][2];
        var w = (n.names || [])[h - 1] || (n[0] || [])[h],
          F = w ? w.Name : "SH33TJSNAME" + String(h);
        (F && F.slice(0, 6) == "_xlfn." && !a.xlfn && (F = F.slice(6)),
          l.push(F));
        break;
      case "PtgNameX":
        var k = b[1][1];
        h = b[1][2];
        var W;
        if (a.biff <= 5) (k < 0 && (k = -k), n[k] && (W = n[k][h]));
        else {
          var G = "";
          if (
            (((n[k] || [])[0] || [])[0] == 14849 ||
              (((n[k] || [])[0] || [])[0] == 1025
                ? n[k][h] &&
                  n[k][h].itab > 0 &&
                  (G = n.SheetNames[n[k][h].itab - 1] + "!")
                : (G = n.SheetNames[h - 1] + "!")),
            n[k] && n[k][h])
          )
            G += n[k][h].Name;
          else if (n[0] && n[0][h]) G += n[0][h].Name;
          else {
            var Y = (Js(n, k, a) || "").split(";;");
            Y[h - 1] ? (G = Y[h - 1]) : (G += "SH33TJSERRX");
          }
          l.push(G);
          break;
        }
        (W || (W = { Name: "SH33TJSERRY" }), l.push(W.Name));
        break;
      case "PtgParen":
        var ae = "(",
          Ae = ")";
        if (u >= 0) {
          switch (((v = ""), e[0][u][1][0])) {
            case 2:
              ae = ze(" ", e[0][u][1][1]) + ae;
              break;
            case 3:
              ae = ze("\r", e[0][u][1][1]) + ae;
              break;
            case 4:
              Ae = ze(" ", e[0][u][1][1]) + Ae;
              break;
            case 5:
              Ae = ze("\r", e[0][u][1][1]) + Ae;
              break;
            default:
              if (a.WTF)
                throw new Error("Unexpected PtgAttrSpaceType " + e[0][u][1][0]);
          }
          u = -1;
        }
        l.push(ae + l.pop() + Ae);
        break;
      case "PtgRefErr":
        l.push("#REF!");
        break;
      case "PtgRefErr3d":
        l.push("#REF!");
        break;
      case "PtgExp":
        c = { c: b[1][1], r: b[1][0] };
        var pe = { c: t.c, r: t.r };
        if (n.sharedf[Be(c)]) {
          var ye = n.sharedf[Be(c)];
          l.push(zr(ye, s, pe, n, a));
        } else {
          var Ee = !1;
          for (o = 0; o != n.arrayf.length; ++o)
            if (
              ((f = n.arrayf[o]),
              !(c.c < f[0].s.c || c.c > f[0].e.c) &&
                !(c.r < f[0].s.r || c.r > f[0].e.r))
            ) {
              (l.push(zr(f[1], s, pe, n, a)), (Ee = !0));
              break;
            }
          Ee || l.push(b[1]);
        }
        break;
      case "PtgArray":
        l.push("{" + nd(b[1]) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        u = T;
        break;
      case "PtgTbl":
        break;
      case "PtgMemErr":
        break;
      case "PtgMissArg":
        l.push("");
        break;
      case "PtgAreaErr":
        l.push("#REF!");
        break;
      case "PtgAreaErr3d":
        l.push("#REF!");
        break;
      case "PtgList":
        l.push("Table" + b[1].idx + "[#" + b[1].rt + "]");
        break;
      case "PtgMemAreaN":
      case "PtgMemNoMemN":
      case "PtgAttrNoop":
      case "PtgSheet":
      case "PtgEndSheet":
        break;
      case "PtgMemFunc":
        break;
      case "PtgMemNoMem":
        break;
      case "PtgElfCol":
      case "PtgElfColS":
      case "PtgElfColSV":
      case "PtgElfColV":
      case "PtgElfLel":
      case "PtgElfRadical":
      case "PtgElfRadicalLel":
      case "PtgElfRadicalS":
      case "PtgElfRw":
      case "PtgElfRwV":
        throw new Error("Unsupported ELFs");
      case "PtgSxName":
        throw new Error("Unrecognized Formula Token: " + String(b));
      default:
        throw new Error("Unrecognized Formula Token: " + String(b));
    }
    var Ve = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (a.biff != 3 && u >= 0 && Ve.indexOf(e[0][T][0]) == -1) {
      b = e[0][u];
      var Ge = !0;
      switch (b[1][0]) {
        case 4:
          Ge = !1;
        case 0:
          v = ze(" ", b[1][1]);
          break;
        case 5:
          Ge = !1;
        case 1:
          v = ze("\r", b[1][1]);
          break;
        default:
          if (((v = ""), a.WTF))
            throw new Error("Unexpected PtgAttrSpaceType " + b[1][0]);
      }
      (l.push((Ge ? v : "") + l.pop() + (Ge ? "" : v)), (u = -1));
    }
  }
  if (l.length > 1 && a.WTF) throw new Error("bad formula stack");
  return l[0];
}
function sd(e) {
  if (e == null) {
    var r = H(8);
    return (
      r.write_shift(1, 3),
      r.write_shift(1, 0),
      r.write_shift(2, 0),
      r.write_shift(2, 0),
      r.write_shift(2, 65535),
      r
    );
  } else if (typeof e == "number") return yr(e);
  return yr(0);
}
function ld(e, r, t, n, a) {
  var i = br(r, t, a),
    s = sd(e.v),
    l = H(6),
    o = 33;
  (l.write_shift(2, o), l.write_shift(4, 0));
  for (var f = H(e.bf.length), c = 0; c < e.bf.length; ++c) f[c] = e.bf[c];
  var x = ft([i, s, l, f]);
  return x;
}
function va(e, r, t) {
  var n = e.read_shift(4),
    a = rd(e, n, t),
    i = e.read_shift(4),
    s = i > 0 ? td(e, i, a, t) : null;
  return [a, s];
}
var fd = va,
  ma = va,
  od = va,
  cd = va,
  ud = {
    0: "BEEP",
    1: "OPEN",
    2: "OPEN.LINKS",
    3: "CLOSE.ALL",
    4: "SAVE",
    5: "SAVE.AS",
    6: "FILE.DELETE",
    7: "PAGE.SETUP",
    8: "PRINT",
    9: "PRINTER.SETUP",
    10: "QUIT",
    11: "NEW.WINDOW",
    12: "ARRANGE.ALL",
    13: "WINDOW.SIZE",
    14: "WINDOW.MOVE",
    15: "FULL",
    16: "CLOSE",
    17: "RUN",
    22: "SET.PRINT.AREA",
    23: "SET.PRINT.TITLES",
    24: "SET.PAGE.BREAK",
    25: "REMOVE.PAGE.BREAK",
    26: "FONT",
    27: "DISPLAY",
    28: "PROTECT.DOCUMENT",
    29: "PRECISION",
    30: "A1.R1C1",
    31: "CALCULATE.NOW",
    32: "CALCULATION",
    34: "DATA.FIND",
    35: "EXTRACT",
    36: "DATA.DELETE",
    37: "SET.DATABASE",
    38: "SET.CRITERIA",
    39: "SORT",
    40: "DATA.SERIES",
    41: "TABLE",
    42: "FORMAT.NUMBER",
    43: "ALIGNMENT",
    44: "STYLE",
    45: "BORDER",
    46: "CELL.PROTECTION",
    47: "COLUMN.WIDTH",
    48: "UNDO",
    49: "CUT",
    50: "COPY",
    51: "PASTE",
    52: "CLEAR",
    53: "PASTE.SPECIAL",
    54: "EDIT.DELETE",
    55: "INSERT",
    56: "FILL.RIGHT",
    57: "FILL.DOWN",
    61: "DEFINE.NAME",
    62: "CREATE.NAMES",
    63: "FORMULA.GOTO",
    64: "FORMULA.FIND",
    65: "SELECT.LAST.CELL",
    66: "SHOW.ACTIVE.CELL",
    67: "GALLERY.AREA",
    68: "GALLERY.BAR",
    69: "GALLERY.COLUMN",
    70: "GALLERY.LINE",
    71: "GALLERY.PIE",
    72: "GALLERY.SCATTER",
    73: "COMBINATION",
    74: "PREFERRED",
    75: "ADD.OVERLAY",
    76: "GRIDLINES",
    77: "SET.PREFERRED",
    78: "AXES",
    79: "LEGEND",
    80: "ATTACH.TEXT",
    81: "ADD.ARROW",
    82: "SELECT.CHART",
    83: "SELECT.PLOT.AREA",
    84: "PATTERNS",
    85: "MAIN.CHART",
    86: "OVERLAY",
    87: "SCALE",
    88: "FORMAT.LEGEND",
    89: "FORMAT.TEXT",
    90: "EDIT.REPEAT",
    91: "PARSE",
    92: "JUSTIFY",
    93: "HIDE",
    94: "UNHIDE",
    95: "WORKSPACE",
    96: "FORMULA",
    97: "FORMULA.FILL",
    98: "FORMULA.ARRAY",
    99: "DATA.FIND.NEXT",
    100: "DATA.FIND.PREV",
    101: "FORMULA.FIND.NEXT",
    102: "FORMULA.FIND.PREV",
    103: "ACTIVATE",
    104: "ACTIVATE.NEXT",
    105: "ACTIVATE.PREV",
    106: "UNLOCKED.NEXT",
    107: "UNLOCKED.PREV",
    108: "COPY.PICTURE",
    109: "SELECT",
    110: "DELETE.NAME",
    111: "DELETE.FORMAT",
    112: "VLINE",
    113: "HLINE",
    114: "VPAGE",
    115: "HPAGE",
    116: "VSCROLL",
    117: "HSCROLL",
    118: "ALERT",
    119: "NEW",
    120: "CANCEL.COPY",
    121: "SHOW.CLIPBOARD",
    122: "MESSAGE",
    124: "PASTE.LINK",
    125: "APP.ACTIVATE",
    126: "DELETE.ARROW",
    127: "ROW.HEIGHT",
    128: "FORMAT.MOVE",
    129: "FORMAT.SIZE",
    130: "FORMULA.REPLACE",
    131: "SEND.KEYS",
    132: "SELECT.SPECIAL",
    133: "APPLY.NAMES",
    134: "REPLACE.FONT",
    135: "FREEZE.PANES",
    136: "SHOW.INFO",
    137: "SPLIT",
    138: "ON.WINDOW",
    139: "ON.DATA",
    140: "DISABLE.INPUT",
    142: "OUTLINE",
    143: "LIST.NAMES",
    144: "FILE.CLOSE",
    145: "SAVE.WORKBOOK",
    146: "DATA.FORM",
    147: "COPY.CHART",
    148: "ON.TIME",
    149: "WAIT",
    150: "FORMAT.FONT",
    151: "FILL.UP",
    152: "FILL.LEFT",
    153: "DELETE.OVERLAY",
    155: "SHORT.MENUS",
    159: "SET.UPDATE.STATUS",
    161: "COLOR.PALETTE",
    162: "DELETE.STYLE",
    163: "WINDOW.RESTORE",
    164: "WINDOW.MAXIMIZE",
    166: "CHANGE.LINK",
    167: "CALCULATE.DOCUMENT",
    168: "ON.KEY",
    169: "APP.RESTORE",
    170: "APP.MOVE",
    171: "APP.SIZE",
    172: "APP.MINIMIZE",
    173: "APP.MAXIMIZE",
    174: "BRING.TO.FRONT",
    175: "SEND.TO.BACK",
    185: "MAIN.CHART.TYPE",
    186: "OVERLAY.CHART.TYPE",
    187: "SELECT.END",
    188: "OPEN.MAIL",
    189: "SEND.MAIL",
    190: "STANDARD.FONT",
    191: "CONSOLIDATE",
    192: "SORT.SPECIAL",
    193: "GALLERY.3D.AREA",
    194: "GALLERY.3D.COLUMN",
    195: "GALLERY.3D.LINE",
    196: "GALLERY.3D.PIE",
    197: "VIEW.3D",
    198: "GOAL.SEEK",
    199: "WORKGROUP",
    200: "FILL.GROUP",
    201: "UPDATE.LINK",
    202: "PROMOTE",
    203: "DEMOTE",
    204: "SHOW.DETAIL",
    206: "UNGROUP",
    207: "OBJECT.PROPERTIES",
    208: "SAVE.NEW.OBJECT",
    209: "SHARE",
    210: "SHARE.NAME",
    211: "DUPLICATE",
    212: "APPLY.STYLE",
    213: "ASSIGN.TO.OBJECT",
    214: "OBJECT.PROTECTION",
    215: "HIDE.OBJECT",
    216: "SET.EXTRACT",
    217: "CREATE.PUBLISHER",
    218: "SUBSCRIBE.TO",
    219: "ATTRIBUTES",
    220: "SHOW.TOOLBAR",
    222: "PRINT.PREVIEW",
    223: "EDIT.COLOR",
    224: "SHOW.LEVELS",
    225: "FORMAT.MAIN",
    226: "FORMAT.OVERLAY",
    227: "ON.RECALC",
    228: "EDIT.SERIES",
    229: "DEFINE.STYLE",
    240: "LINE.PRINT",
    243: "ENTER.DATA",
    249: "GALLERY.RADAR",
    250: "MERGE.STYLES",
    251: "EDITION.OPTIONS",
    252: "PASTE.PICTURE",
    253: "PASTE.PICTURE.LINK",
    254: "SPELLING",
    256: "ZOOM",
    259: "INSERT.OBJECT",
    260: "WINDOW.MINIMIZE",
    265: "SOUND.NOTE",
    266: "SOUND.PLAY",
    267: "FORMAT.SHAPE",
    268: "EXTEND.POLYGON",
    269: "FORMAT.AUTO",
    272: "GALLERY.3D.BAR",
    273: "GALLERY.3D.SURFACE",
    274: "FILL.AUTO",
    276: "CUSTOMIZE.TOOLBAR",
    277: "ADD.TOOL",
    278: "EDIT.OBJECT",
    279: "ON.DOUBLECLICK",
    280: "ON.ENTRY",
    281: "WORKBOOK.ADD",
    282: "WORKBOOK.MOVE",
    283: "WORKBOOK.COPY",
    284: "WORKBOOK.OPTIONS",
    285: "SAVE.WORKSPACE",
    288: "CHART.WIZARD",
    289: "DELETE.TOOL",
    290: "MOVE.TOOL",
    291: "WORKBOOK.SELECT",
    292: "WORKBOOK.ACTIVATE",
    293: "ASSIGN.TO.TOOL",
    295: "COPY.TOOL",
    296: "RESET.TOOL",
    297: "CONSTRAIN.NUMERIC",
    298: "PASTE.TOOL",
    302: "WORKBOOK.NEW",
    305: "SCENARIO.CELLS",
    306: "SCENARIO.DELETE",
    307: "SCENARIO.ADD",
    308: "SCENARIO.EDIT",
    309: "SCENARIO.SHOW",
    310: "SCENARIO.SHOW.NEXT",
    311: "SCENARIO.SUMMARY",
    312: "PIVOT.TABLE.WIZARD",
    313: "PIVOT.FIELD.PROPERTIES",
    314: "PIVOT.FIELD",
    315: "PIVOT.ITEM",
    316: "PIVOT.ADD.FIELDS",
    318: "OPTIONS.CALCULATION",
    319: "OPTIONS.EDIT",
    320: "OPTIONS.VIEW",
    321: "ADDIN.MANAGER",
    322: "MENU.EDITOR",
    323: "ATTACH.TOOLBARS",
    324: "VBAActivate",
    325: "OPTIONS.CHART",
    328: "VBA.INSERT.FILE",
    330: "VBA.PROCEDURE.DEFINITION",
    336: "ROUTING.SLIP",
    338: "ROUTE.DOCUMENT",
    339: "MAIL.LOGON",
    342: "INSERT.PICTURE",
    343: "EDIT.TOOL",
    344: "GALLERY.DOUGHNUT",
    350: "CHART.TREND",
    352: "PIVOT.ITEM.PROPERTIES",
    354: "WORKBOOK.INSERT",
    355: "OPTIONS.TRANSITION",
    356: "OPTIONS.GENERAL",
    370: "FILTER.ADVANCED",
    373: "MAIL.ADD.MAILER",
    374: "MAIL.DELETE.MAILER",
    375: "MAIL.REPLY",
    376: "MAIL.REPLY.ALL",
    377: "MAIL.FORWARD",
    378: "MAIL.NEXT.LETTER",
    379: "DATA.LABEL",
    380: "INSERT.TITLE",
    381: "FONT.PROPERTIES",
    382: "MACRO.OPTIONS",
    383: "WORKBOOK.HIDE",
    384: "WORKBOOK.UNHIDE",
    385: "WORKBOOK.DELETE",
    386: "WORKBOOK.NAME",
    388: "GALLERY.CUSTOM",
    390: "ADD.CHART.AUTOFORMAT",
    391: "DELETE.CHART.AUTOFORMAT",
    392: "CHART.ADD.DATA",
    393: "AUTO.OUTLINE",
    394: "TAB.ORDER",
    395: "SHOW.DIALOG",
    396: "SELECT.ALL",
    397: "UNGROUP.SHEETS",
    398: "SUBTOTAL.CREATE",
    399: "SUBTOTAL.REMOVE",
    400: "RENAME.OBJECT",
    412: "WORKBOOK.SCROLL",
    413: "WORKBOOK.NEXT",
    414: "WORKBOOK.PREV",
    415: "WORKBOOK.TAB.SPLIT",
    416: "FULL.SCREEN",
    417: "WORKBOOK.PROTECT",
    420: "SCROLLBAR.PROPERTIES",
    421: "PIVOT.SHOW.PAGES",
    422: "TEXT.TO.COLUMNS",
    423: "FORMAT.CHARTTYPE",
    424: "LINK.FORMAT",
    425: "TRACER.DISPLAY",
    430: "TRACER.NAVIGATE",
    431: "TRACER.CLEAR",
    432: "TRACER.ERROR",
    433: "PIVOT.FIELD.GROUP",
    434: "PIVOT.FIELD.UNGROUP",
    435: "CHECKBOX.PROPERTIES",
    436: "LABEL.PROPERTIES",
    437: "LISTBOX.PROPERTIES",
    438: "EDITBOX.PROPERTIES",
    439: "PIVOT.REFRESH",
    440: "LINK.COMBO",
    441: "OPEN.TEXT",
    442: "HIDE.DIALOG",
    443: "SET.DIALOG.FOCUS",
    444: "ENABLE.OBJECT",
    445: "PUSHBUTTON.PROPERTIES",
    446: "SET.DIALOG.DEFAULT",
    447: "FILTER",
    448: "FILTER.SHOW.ALL",
    449: "CLEAR.OUTLINE",
    450: "FUNCTION.WIZARD",
    451: "ADD.LIST.ITEM",
    452: "SET.LIST.ITEM",
    453: "REMOVE.LIST.ITEM",
    454: "SELECT.LIST.ITEM",
    455: "SET.CONTROL.VALUE",
    456: "SAVE.COPY.AS",
    458: "OPTIONS.LISTS.ADD",
    459: "OPTIONS.LISTS.DELETE",
    460: "SERIES.AXES",
    461: "SERIES.X",
    462: "SERIES.Y",
    463: "ERRORBAR.X",
    464: "ERRORBAR.Y",
    465: "FORMAT.CHART",
    466: "SERIES.ORDER",
    467: "MAIL.LOGOFF",
    468: "CLEAR.ROUTING.SLIP",
    469: "APP.ACTIVATE.MICROSOFT",
    470: "MAIL.EDIT.MAILER",
    471: "ON.SHEET",
    472: "STANDARD.WIDTH",
    473: "SCENARIO.MERGE",
    474: "SUMMARY.INFO",
    475: "FIND.FILE",
    476: "ACTIVE.CELL.FONT",
    477: "ENABLE.TIPWIZARD",
    478: "VBA.MAKE.ADDIN",
    480: "INSERTDATATABLE",
    481: "WORKGROUP.OPTIONS",
    482: "MAIL.SEND.MAILER",
    485: "AUTOCORRECT",
    489: "POST.DOCUMENT",
    491: "PICKLIST",
    493: "VIEW.SHOW",
    494: "VIEW.DEFINE",
    495: "VIEW.DELETE",
    509: "SHEET.BACKGROUND",
    510: "INSERT.MAP.OBJECT",
    511: "OPTIONS.MENONO",
    517: "MSOCHECKS",
    518: "NORMAL",
    519: "LAYOUT",
    520: "RM.PRINT.AREA",
    521: "CLEAR.PRINT.AREA",
    522: "ADD.PRINT.AREA",
    523: "MOVE.BRK",
    545: "HIDECURR.NOTE",
    546: "HIDEALL.NOTES",
    547: "DELETE.NOTE",
    548: "TRAVERSE.NOTES",
    549: "ACTIVATE.NOTES",
    620: "PROTECT.REVISIONS",
    621: "UNPROTECT.REVISIONS",
    647: "OPTIONS.ME",
    653: "WEB.PUBLISH",
    667: "NEWWEBQUERY",
    673: "PIVOT.TABLE.CHART",
    753: "OPTIONS.SAVE",
    755: "OPTIONS.SPELL",
    808: "HIDEALL.INKANNOTS",
  },
  Zs = {
    0: "COUNT",
    1: "IF",
    2: "ISNA",
    3: "ISERROR",
    4: "SUM",
    5: "AVERAGE",
    6: "MIN",
    7: "MAX",
    8: "ROW",
    9: "COLUMN",
    10: "NA",
    11: "NPV",
    12: "STDEV",
    13: "DOLLAR",
    14: "FIXED",
    15: "SIN",
    16: "COS",
    17: "TAN",
    18: "ATAN",
    19: "PI",
    20: "SQRT",
    21: "EXP",
    22: "LN",
    23: "LOG10",
    24: "ABS",
    25: "INT",
    26: "SIGN",
    27: "ROUND",
    28: "LOOKUP",
    29: "INDEX",
    30: "REPT",
    31: "MID",
    32: "LEN",
    33: "VALUE",
    34: "TRUE",
    35: "FALSE",
    36: "AND",
    37: "OR",
    38: "NOT",
    39: "MOD",
    40: "DCOUNT",
    41: "DSUM",
    42: "DAVERAGE",
    43: "DMIN",
    44: "DMAX",
    45: "DSTDEV",
    46: "VAR",
    47: "DVAR",
    48: "TEXT",
    49: "LINEST",
    50: "TREND",
    51: "LOGEST",
    52: "GROWTH",
    53: "GOTO",
    54: "HALT",
    55: "RETURN",
    56: "PV",
    57: "FV",
    58: "NPER",
    59: "PMT",
    60: "RATE",
    61: "MIRR",
    62: "IRR",
    63: "RAND",
    64: "MATCH",
    65: "DATE",
    66: "TIME",
    67: "DAY",
    68: "MONTH",
    69: "YEAR",
    70: "WEEKDAY",
    71: "HOUR",
    72: "MINUTE",
    73: "SECOND",
    74: "NOW",
    75: "AREAS",
    76: "ROWS",
    77: "COLUMNS",
    78: "OFFSET",
    79: "ABSREF",
    80: "RELREF",
    81: "ARGUMENT",
    82: "SEARCH",
    83: "TRANSPOSE",
    84: "ERROR",
    85: "STEP",
    86: "TYPE",
    87: "ECHO",
    88: "SET.NAME",
    89: "CALLER",
    90: "DEREF",
    91: "WINDOWS",
    92: "SERIES",
    93: "DOCUMENTS",
    94: "ACTIVE.CELL",
    95: "SELECTION",
    96: "RESULT",
    97: "ATAN2",
    98: "ASIN",
    99: "ACOS",
    100: "CHOOSE",
    101: "HLOOKUP",
    102: "VLOOKUP",
    103: "LINKS",
    104: "INPUT",
    105: "ISREF",
    106: "GET.FORMULA",
    107: "GET.NAME",
    108: "SET.VALUE",
    109: "LOG",
    110: "EXEC",
    111: "CHAR",
    112: "LOWER",
    113: "UPPER",
    114: "PROPER",
    115: "LEFT",
    116: "RIGHT",
    117: "EXACT",
    118: "TRIM",
    119: "REPLACE",
    120: "SUBSTITUTE",
    121: "CODE",
    122: "NAMES",
    123: "DIRECTORY",
    124: "FIND",
    125: "CELL",
    126: "ISERR",
    127: "ISTEXT",
    128: "ISNUMBER",
    129: "ISBLANK",
    130: "T",
    131: "N",
    132: "FOPEN",
    133: "FCLOSE",
    134: "FSIZE",
    135: "FREADLN",
    136: "FREAD",
    137: "FWRITELN",
    138: "FWRITE",
    139: "FPOS",
    140: "DATEVALUE",
    141: "TIMEVALUE",
    142: "SLN",
    143: "SYD",
    144: "DDB",
    145: "GET.DEF",
    146: "REFTEXT",
    147: "TEXTREF",
    148: "INDIRECT",
    149: "REGISTER",
    150: "CALL",
    151: "ADD.BAR",
    152: "ADD.MENU",
    153: "ADD.COMMAND",
    154: "ENABLE.COMMAND",
    155: "CHECK.COMMAND",
    156: "RENAME.COMMAND",
    157: "SHOW.BAR",
    158: "DELETE.MENU",
    159: "DELETE.COMMAND",
    160: "GET.CHART.ITEM",
    161: "DIALOG.BOX",
    162: "CLEAN",
    163: "MDETERM",
    164: "MINVERSE",
    165: "MMULT",
    166: "FILES",
    167: "IPMT",
    168: "PPMT",
    169: "COUNTA",
    170: "CANCEL.KEY",
    171: "FOR",
    172: "WHILE",
    173: "BREAK",
    174: "NEXT",
    175: "INITIATE",
    176: "REQUEST",
    177: "POKE",
    178: "EXECUTE",
    179: "TERMINATE",
    180: "RESTART",
    181: "HELP",
    182: "GET.BAR",
    183: "PRODUCT",
    184: "FACT",
    185: "GET.CELL",
    186: "GET.WORKSPACE",
    187: "GET.WINDOW",
    188: "GET.DOCUMENT",
    189: "DPRODUCT",
    190: "ISNONTEXT",
    191: "GET.NOTE",
    192: "NOTE",
    193: "STDEVP",
    194: "VARP",
    195: "DSTDEVP",
    196: "DVARP",
    197: "TRUNC",
    198: "ISLOGICAL",
    199: "DCOUNTA",
    200: "DELETE.BAR",
    201: "UNREGISTER",
    204: "USDOLLAR",
    205: "FINDB",
    206: "SEARCHB",
    207: "REPLACEB",
    208: "LEFTB",
    209: "RIGHTB",
    210: "MIDB",
    211: "LENB",
    212: "ROUNDUP",
    213: "ROUNDDOWN",
    214: "ASC",
    215: "DBCS",
    216: "RANK",
    219: "ADDRESS",
    220: "DAYS360",
    221: "TODAY",
    222: "VDB",
    223: "ELSE",
    224: "ELSE.IF",
    225: "END.IF",
    226: "FOR.CELL",
    227: "MEDIAN",
    228: "SUMPRODUCT",
    229: "SINH",
    230: "COSH",
    231: "TANH",
    232: "ASINH",
    233: "ACOSH",
    234: "ATANH",
    235: "DGET",
    236: "CREATE.OBJECT",
    237: "VOLATILE",
    238: "LAST.ERROR",
    239: "CUSTOM.UNDO",
    240: "CUSTOM.REPEAT",
    241: "FORMULA.CONVERT",
    242: "GET.LINK.INFO",
    243: "TEXT.BOX",
    244: "INFO",
    245: "GROUP",
    246: "GET.OBJECT",
    247: "DB",
    248: "PAUSE",
    251: "RESUME",
    252: "FREQUENCY",
    253: "ADD.TOOLBAR",
    254: "DELETE.TOOLBAR",
    255: "User",
    256: "RESET.TOOLBAR",
    257: "EVALUATE",
    258: "GET.TOOLBAR",
    259: "GET.TOOL",
    260: "SPELLING.CHECK",
    261: "ERROR.TYPE",
    262: "APP.TITLE",
    263: "WINDOW.TITLE",
    264: "SAVE.TOOLBAR",
    265: "ENABLE.TOOL",
    266: "PRESS.TOOL",
    267: "REGISTER.ID",
    268: "GET.WORKBOOK",
    269: "AVEDEV",
    270: "BETADIST",
    271: "GAMMALN",
    272: "BETAINV",
    273: "BINOMDIST",
    274: "CHIDIST",
    275: "CHIINV",
    276: "COMBIN",
    277: "CONFIDENCE",
    278: "CRITBINOM",
    279: "EVEN",
    280: "EXPONDIST",
    281: "FDIST",
    282: "FINV",
    283: "FISHER",
    284: "FISHERINV",
    285: "FLOOR",
    286: "GAMMADIST",
    287: "GAMMAINV",
    288: "CEILING",
    289: "HYPGEOMDIST",
    290: "LOGNORMDIST",
    291: "LOGINV",
    292: "NEGBINOMDIST",
    293: "NORMDIST",
    294: "NORMSDIST",
    295: "NORMINV",
    296: "NORMSINV",
    297: "STANDARDIZE",
    298: "ODD",
    299: "PERMUT",
    300: "POISSON",
    301: "TDIST",
    302: "WEIBULL",
    303: "SUMXMY2",
    304: "SUMX2MY2",
    305: "SUMX2PY2",
    306: "CHITEST",
    307: "CORREL",
    308: "COVAR",
    309: "FORECAST",
    310: "FTEST",
    311: "INTERCEPT",
    312: "PEARSON",
    313: "RSQ",
    314: "STEYX",
    315: "SLOPE",
    316: "TTEST",
    317: "PROB",
    318: "DEVSQ",
    319: "GEOMEAN",
    320: "HARMEAN",
    321: "SUMSQ",
    322: "KURT",
    323: "SKEW",
    324: "ZTEST",
    325: "LARGE",
    326: "SMALL",
    327: "QUARTILE",
    328: "PERCENTILE",
    329: "PERCENTRANK",
    330: "MODE",
    331: "TRIMMEAN",
    332: "TINV",
    334: "MOVIE.COMMAND",
    335: "GET.MOVIE",
    336: "CONCATENATE",
    337: "POWER",
    338: "PIVOT.ADD.DATA",
    339: "GET.PIVOT.TABLE",
    340: "GET.PIVOT.FIELD",
    341: "GET.PIVOT.ITEM",
    342: "RADIANS",
    343: "DEGREES",
    344: "SUBTOTAL",
    345: "SUMIF",
    346: "COUNTIF",
    347: "COUNTBLANK",
    348: "SCENARIO.GET",
    349: "OPTIONS.LISTS.GET",
    350: "ISPMT",
    351: "DATEDIF",
    352: "DATESTRING",
    353: "NUMBERSTRING",
    354: "ROMAN",
    355: "OPEN.DIALOG",
    356: "SAVE.DIALOG",
    357: "VIEW.GET",
    358: "GETPIVOTDATA",
    359: "HYPERLINK",
    360: "PHONETIC",
    361: "AVERAGEA",
    362: "MAXA",
    363: "MINA",
    364: "STDEVPA",
    365: "VARPA",
    366: "STDEVA",
    367: "VARA",
    368: "BAHTTEXT",
    369: "THAIDAYOFWEEK",
    370: "THAIDIGIT",
    371: "THAIMONTHOFYEAR",
    372: "THAINUMSOUND",
    373: "THAINUMSTRING",
    374: "THAISTRINGLENGTH",
    375: "ISTHAIDIGIT",
    376: "ROUNDBAHTDOWN",
    377: "ROUNDBAHTUP",
    378: "THAIYEAR",
    379: "RTD",
    380: "CUBEVALUE",
    381: "CUBEMEMBER",
    382: "CUBEMEMBERPROPERTY",
    383: "CUBERANKEDMEMBER",
    384: "HEX2BIN",
    385: "HEX2DEC",
    386: "HEX2OCT",
    387: "DEC2BIN",
    388: "DEC2HEX",
    389: "DEC2OCT",
    390: "OCT2BIN",
    391: "OCT2HEX",
    392: "OCT2DEC",
    393: "BIN2DEC",
    394: "BIN2OCT",
    395: "BIN2HEX",
    396: "IMSUB",
    397: "IMDIV",
    398: "IMPOWER",
    399: "IMABS",
    400: "IMSQRT",
    401: "IMLN",
    402: "IMLOG2",
    403: "IMLOG10",
    404: "IMSIN",
    405: "IMCOS",
    406: "IMEXP",
    407: "IMARGUMENT",
    408: "IMCONJUGATE",
    409: "IMAGINARY",
    410: "IMREAL",
    411: "COMPLEX",
    412: "IMSUM",
    413: "IMPRODUCT",
    414: "SERIESSUM",
    415: "FACTDOUBLE",
    416: "SQRTPI",
    417: "QUOTIENT",
    418: "DELTA",
    419: "GESTEP",
    420: "ISEVEN",
    421: "ISODD",
    422: "MROUND",
    423: "ERF",
    424: "ERFC",
    425: "BESSELJ",
    426: "BESSELK",
    427: "BESSELY",
    428: "BESSELI",
    429: "XIRR",
    430: "XNPV",
    431: "PRICEMAT",
    432: "YIELDMAT",
    433: "INTRATE",
    434: "RECEIVED",
    435: "DISC",
    436: "PRICEDISC",
    437: "YIELDDISC",
    438: "TBILLEQ",
    439: "TBILLPRICE",
    440: "TBILLYIELD",
    441: "PRICE",
    442: "YIELD",
    443: "DOLLARDE",
    444: "DOLLARFR",
    445: "NOMINAL",
    446: "EFFECT",
    447: "CUMPRINC",
    448: "CUMIPMT",
    449: "EDATE",
    450: "EOMONTH",
    451: "YEARFRAC",
    452: "COUPDAYBS",
    453: "COUPDAYS",
    454: "COUPDAYSNC",
    455: "COUPNCD",
    456: "COUPNUM",
    457: "COUPPCD",
    458: "DURATION",
    459: "MDURATION",
    460: "ODDLPRICE",
    461: "ODDLYIELD",
    462: "ODDFPRICE",
    463: "ODDFYIELD",
    464: "RANDBETWEEN",
    465: "WEEKNUM",
    466: "AMORDEGRC",
    467: "AMORLINC",
    468: "CONVERT",
    724: "SHEETJS",
    469: "ACCRINT",
    470: "ACCRINTM",
    471: "WORKDAY",
    472: "NETWORKDAYS",
    473: "GCD",
    474: "MULTINOMIAL",
    475: "LCM",
    476: "FVSCHEDULE",
    477: "CUBEKPIMEMBER",
    478: "CUBESET",
    479: "CUBESETCOUNT",
    480: "IFERROR",
    481: "COUNTIFS",
    482: "SUMIFS",
    483: "AVERAGEIF",
    484: "AVERAGEIFS",
  },
  hd = {
    2: 1,
    3: 1,
    10: 0,
    15: 1,
    16: 1,
    17: 1,
    18: 1,
    19: 0,
    20: 1,
    21: 1,
    22: 1,
    23: 1,
    24: 1,
    25: 1,
    26: 1,
    27: 2,
    30: 2,
    31: 3,
    32: 1,
    33: 1,
    34: 0,
    35: 0,
    38: 1,
    39: 2,
    40: 3,
    41: 3,
    42: 3,
    43: 3,
    44: 3,
    45: 3,
    47: 3,
    48: 2,
    53: 1,
    61: 3,
    63: 0,
    65: 3,
    66: 3,
    67: 1,
    68: 1,
    69: 1,
    70: 1,
    71: 1,
    72: 1,
    73: 1,
    74: 0,
    75: 1,
    76: 1,
    77: 1,
    79: 2,
    80: 2,
    83: 1,
    85: 0,
    86: 1,
    89: 0,
    90: 1,
    94: 0,
    95: 0,
    97: 2,
    98: 1,
    99: 1,
    101: 3,
    102: 3,
    105: 1,
    106: 1,
    108: 2,
    111: 1,
    112: 1,
    113: 1,
    114: 1,
    117: 2,
    118: 1,
    119: 4,
    121: 1,
    126: 1,
    127: 1,
    128: 1,
    129: 1,
    130: 1,
    131: 1,
    133: 1,
    134: 1,
    135: 1,
    136: 2,
    137: 2,
    138: 2,
    140: 1,
    141: 1,
    142: 3,
    143: 4,
    144: 4,
    161: 1,
    162: 1,
    163: 1,
    164: 1,
    165: 2,
    172: 1,
    175: 2,
    176: 2,
    177: 3,
    178: 2,
    179: 1,
    184: 1,
    186: 1,
    189: 3,
    190: 1,
    195: 3,
    196: 3,
    197: 1,
    198: 1,
    199: 3,
    201: 1,
    207: 4,
    210: 3,
    211: 1,
    212: 2,
    213: 2,
    214: 1,
    215: 1,
    225: 0,
    229: 1,
    230: 1,
    231: 1,
    232: 1,
    233: 1,
    234: 1,
    235: 3,
    244: 1,
    247: 4,
    252: 2,
    257: 1,
    261: 1,
    271: 1,
    273: 4,
    274: 2,
    275: 2,
    276: 2,
    277: 3,
    278: 3,
    279: 1,
    280: 3,
    281: 3,
    282: 3,
    283: 1,
    284: 1,
    285: 2,
    286: 4,
    287: 3,
    288: 2,
    289: 4,
    290: 3,
    291: 3,
    292: 3,
    293: 4,
    294: 1,
    295: 3,
    296: 1,
    297: 3,
    298: 1,
    299: 2,
    300: 3,
    301: 3,
    302: 4,
    303: 2,
    304: 2,
    305: 2,
    306: 2,
    307: 2,
    308: 2,
    309: 3,
    310: 2,
    311: 2,
    312: 2,
    313: 2,
    314: 2,
    315: 2,
    316: 4,
    325: 2,
    326: 2,
    327: 2,
    328: 2,
    331: 2,
    332: 2,
    337: 2,
    342: 1,
    343: 1,
    346: 2,
    347: 1,
    350: 4,
    351: 3,
    352: 1,
    353: 2,
    360: 1,
    368: 1,
    369: 1,
    370: 1,
    371: 1,
    372: 1,
    373: 1,
    374: 1,
    375: 1,
    376: 1,
    377: 1,
    378: 1,
    382: 3,
    385: 1,
    392: 1,
    393: 1,
    396: 2,
    397: 2,
    398: 2,
    399: 1,
    400: 1,
    401: 1,
    402: 1,
    403: 1,
    404: 1,
    405: 1,
    406: 1,
    407: 1,
    408: 1,
    409: 1,
    410: 1,
    414: 4,
    415: 1,
    416: 1,
    417: 2,
    420: 1,
    421: 1,
    422: 2,
    424: 1,
    425: 2,
    426: 2,
    427: 2,
    428: 2,
    430: 3,
    438: 3,
    439: 3,
    440: 3,
    443: 2,
    444: 2,
    445: 2,
    446: 2,
    447: 6,
    448: 6,
    449: 2,
    450: 2,
    464: 2,
    468: 3,
    476: 2,
    479: 1,
    480: 2,
    65535: 0,
  };
function dd(e) {
  var r = "of:=" + e.replace(x0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return r.replace(/;/g, "|").replace(/,/g, ";");
}
function xd(e) {
  return e.replace(/\./, "!");
}
var cn = typeof Map < "u";
function m0(e, r, t) {
  var n = 0,
    a = e.length;
  if (t) {
    if (cn ? t.has(r) : Object.prototype.hasOwnProperty.call(t, r)) {
      for (var i = cn ? t.get(r) : t[r]; n < i.length; ++n)
        if (e[i[n]].t === r) return (e.Count++, i[n]);
    }
  } else for (; n < a; ++n) if (e[n].t === r) return (e.Count++, n);
  return (
    (e[a] = { t: r }),
    e.Count++,
    e.Unique++,
    t &&
      (cn
        ? (t.has(r) || t.set(r, []), t.get(r).push(a))
        : (Object.prototype.hasOwnProperty.call(t, r) || (t[r] = []),
          t[r].push(a))),
    a
  );
}
function ga(e, r) {
  var t = { min: e + 1, max: e + 1 },
    n = -1;
  return (
    r.MDW && (tr = r.MDW),
    r.width != null
      ? (t.customWidth = 1)
      : r.wpx != null
        ? (n = na(r.wpx))
        : r.wch != null && (n = r.wch),
    n > -1
      ? ((t.width = Ga(n)), (t.customWidth = 1))
      : r.width != null && (t.width = r.width),
    r.hidden && (t.hidden = !0),
    r.level != null && (t.outlineLevel = t.level = r.level),
    t
  );
}
function qs(e, r) {
  if (e) {
    var t = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    (e.left == null && (e.left = t[0]),
      e.right == null && (e.right = t[1]),
      e.top == null && (e.top = t[2]),
      e.bottom == null && (e.bottom = t[3]),
      e.header == null && (e.header = t[4]),
      e.footer == null && (e.footer = t[5]));
  }
}
function mr(e, r, t) {
  var n = t.revssf[r.z != null ? r.z : "General"],
    a = 60,
    i = e.length;
  if (n == null && t.ssf) {
    for (; a < 392; ++a)
      if (t.ssf[a] == null) {
        (Ki(r.z, a), (t.ssf[a] = r.z), (t.revssf[r.z] = n = a));
        break;
      }
  }
  for (a = 0; a != i; ++a) if (e[a].numFmtId === n) return a;
  return (
    (e[i] = {
      numFmtId: n,
      fontId: 0,
      fillId: 0,
      borderId: 0,
      xfId: 0,
      applyNumberFormat: 1,
    }),
    i
  );
}
function pd(e, r, t) {
  if (e && e["!ref"]) {
    var n = He(e["!ref"]);
    if (n.e.c < n.s.c || n.e.r < n.s.r)
      throw new Error("Bad range (" + t + "): " + e["!ref"]);
  }
}
function vd(e) {
  if (e.length === 0) return "";
  for (
    var r = '<mergeCells count="' + e.length + '">', t = 0;
    t != e.length;
    ++t
  )
    r += '<mergeCell ref="' + Qe(e[t]) + '"/>';
  return r + "</mergeCells>";
}
function md(e, r, t, n, a) {
  var i = !1,
    s = {},
    l = null;
  if (n.bookType !== "xlsx" && r.vbaraw) {
    var o = r.SheetNames[t];
    try {
      r.Workbook && (o = r.Workbook.Sheets[t].CodeName || o);
    } catch {}
    ((i = !0), (s.codeName = pn(Le(o))));
  }
  if (e && e["!outline"]) {
    var f = { summaryBelow: 1, summaryRight: 1 };
    (e["!outline"].above && (f.summaryBelow = 0),
      e["!outline"].left && (f.summaryRight = 0),
      (l = (l || "") + te("outlinePr", null, f)));
  }
  (!i && !l) || (a[a.length] = te("sheetPr", l, s));
}
var gd = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"],
  _d = [
    "formatColumns",
    "formatRows",
    "formatCells",
    "insertColumns",
    "insertRows",
    "insertHyperlinks",
    "deleteColumns",
    "deleteRows",
    "sort",
    "autoFilter",
    "pivotTables",
  ];
function Td(e) {
  var r = { sheet: 1 };
  return (
    gd.forEach(function (t) {
      e[t] != null && e[t] && (r[t] = "1");
    }),
    _d.forEach(function (t) {
      e[t] != null && !e[t] && (r[t] = "0");
    }),
    e.password && (r.password = Ls(e.password).toString(16).toUpperCase()),
    te("sheetProtection", null, r)
  );
}
function Ad(e) {
  return (qs(e), te("pageMargins", null, e));
}
function Ed(e, r) {
  for (var t = ["<cols>"], n, a = 0; a != r.length; ++a)
    (n = r[a]) && (t[t.length] = te("col", null, ga(a, n)));
  return ((t[t.length] = "</cols>"), t.join(""));
}
function wd(e, r, t, n) {
  var a = typeof e.ref == "string" ? e.ref : Qe(e.ref);
  (t.Workbook || (t.Workbook = { Sheets: [] }),
    t.Workbook.Names || (t.Workbook.Names = []));
  var i = t.Workbook.Names,
    s = Ot(a);
  s.s.r == s.e.r && ((s.e.r = Ot(r["!ref"]).e.r), (a = Qe(s)));
  for (var l = 0; l < i.length; ++l) {
    var o = i[l];
    if (o.Name == "_xlnm._FilterDatabase" && o.Sheet == n) {
      o.Ref = "'" + t.SheetNames[n] + "'!" + a;
      break;
    }
  }
  return (
    l == i.length &&
      i.push({
        Name: "_xlnm._FilterDatabase",
        Sheet: n,
        Ref: "'" + t.SheetNames[n] + "'!" + a,
      }),
    te("autoFilter", null, { ref: a })
  );
}
function Sd(e, r, t, n) {
  var a = { workbookViewId: "0" };
  return (
    (((n || {}).Workbook || {}).Views || [])[0] &&
      (a.rightToLeft = n.Workbook.Views[0].RTL ? "1" : "0"),
    te("sheetViews", te("sheetView", null, a), {})
  );
}
function yd(e, r, t, n) {
  if (
    (e.c && t["!comments"].push([r, e.c]),
    (e.v === void 0 && typeof e.f != "string") || (e.t === "z" && !e.f))
  )
    return "";
  var a = "",
    i = e.t,
    s = e.v;
  if (e.t !== "z")
    switch (e.t) {
      case "b":
        a = e.v ? "1" : "0";
        break;
      case "n":
        a = "" + e.v;
        break;
      case "e":
        a = wn[e.v];
        break;
      case "d":
        (n && n.cellDates
          ? (a = At(e.v, -1).toISOString())
          : ((e = bt(e)), (e.t = "n"), (a = "" + (e.v = yt(At(e.v))))),
          typeof e.z > "u" && (e.z = Xe[14]));
        break;
      default:
        a = e.v;
        break;
    }
  var l = ot("v", Le(a)),
    o = { r },
    f = mr(n.cellXfs, e, n);
  switch ((f !== 0 && (o.s = f), e.t)) {
    case "n":
      break;
    case "d":
      o.t = "d";
      break;
    case "b":
      o.t = "b";
      break;
    case "e":
      o.t = "e";
      break;
    case "z":
      break;
    default:
      if (e.v == null) {
        delete e.t;
        break;
      }
      if (e.v.length > 32767)
        throw new Error("Text length must not exceed 32767 characters");
      if (n && n.bookSST) {
        ((l = ot("v", "" + m0(n.Strings, e.v, n.revStrings))), (o.t = "s"));
        break;
      }
      o.t = "str";
      break;
  }
  if ((e.t != i && ((e.t = i), (e.v = s)), typeof e.f == "string" && e.f)) {
    var c =
      e.F && e.F.slice(0, r.length) == r ? { t: "array", ref: e.F } : null;
    l = te("f", Le(e.f), c) + (e.v != null ? l : "");
  }
  return (e.l && t["!links"].push([r, e.l]), e.D && (o.cm = 1), te("c", l, o));
}
function bd(e, r, t, n) {
  var a = [],
    i = [],
    s = He(e["!ref"]),
    l = "",
    o,
    f = "",
    c = [],
    x = 0,
    h = 0,
    d = e["!rows"],
    m = Array.isArray(e),
    u = { r: f },
    v,
    T = -1;
  for (h = s.s.c; h <= s.e.c; ++h) c[h] = mt(h);
  for (x = s.s.r; x <= s.e.r; ++x) {
    for (i = [], f = ct(x), h = s.s.c; h <= s.e.c; ++h) {
      o = c[h] + f;
      var y = m ? (e[x] || [])[h] : e[o];
      y !== void 0 && (l = yd(y, o, e, r)) != null && i.push(l);
    }
    (i.length > 0 || (d && d[x])) &&
      ((u = { r: f }),
      d &&
        d[x] &&
        ((v = d[x]),
        v.hidden && (u.hidden = 1),
        (T = -1),
        v.hpx ? (T = aa(v.hpx)) : v.hpt && (T = v.hpt),
        T > -1 && ((u.ht = T), (u.customHeight = 1)),
        v.level && (u.outlineLevel = v.level)),
      (a[a.length] = te("row", i.join(""), u)));
  }
  if (d)
    for (; x < d.length; ++x)
      d &&
        d[x] &&
        ((u = { r: x + 1 }),
        (v = d[x]),
        v.hidden && (u.hidden = 1),
        (T = -1),
        v.hpx ? (T = aa(v.hpx)) : v.hpt && (T = v.hpt),
        T > -1 && ((u.ht = T), (u.customHeight = 1)),
        v.level && (u.outlineLevel = v.level),
        (a[a.length] = te("row", "", u)));
  return a.join("");
}
function el(e, r, t, n) {
  var a = [Je, te("worksheet", null, { xmlns: Xr[0], "xmlns:r": tt.r })],
    i = t.SheetNames[e],
    s = 0,
    l = "",
    o = t.Sheets[i];
  o == null && (o = {});
  var f = o["!ref"] || "A1",
    c = He(f);
  if (c.e.c > 16383 || c.e.r > 1048575) {
    if (r.WTF)
      throw new Error("Range " + f + " exceeds format limit A1:XFD1048576");
    ((c.e.c = Math.min(c.e.c, 16383)),
      (c.e.r = Math.min(c.e.c, 1048575)),
      (f = Qe(c)));
  }
  (n || (n = {}), (o["!comments"] = []));
  var x = [];
  (md(o, t, e, r, a),
    (a[a.length] = te("dimension", null, { ref: f })),
    (a[a.length] = Sd(o, r, e, t)),
    r.sheetFormat &&
      (a[a.length] = te("sheetFormatPr", null, {
        defaultRowHeight: r.sheetFormat.defaultRowHeight || "16",
        baseColWidth: r.sheetFormat.baseColWidth || "10",
        outlineLevelRow: r.sheetFormat.outlineLevelRow || "7",
      })),
    o["!cols"] != null &&
      o["!cols"].length > 0 &&
      (a[a.length] = Ed(o, o["!cols"])),
    (a[(s = a.length)] = "<sheetData/>"),
    (o["!links"] = []),
    o["!ref"] != null && ((l = bd(o, r)), l.length > 0 && (a[a.length] = l)),
    a.length > s + 1 &&
      ((a[a.length] = "</sheetData>"), (a[s] = a[s].replace("/>", ">"))),
    o["!protect"] && (a[a.length] = Td(o["!protect"])),
    o["!autofilter"] != null && (a[a.length] = wd(o["!autofilter"], o, t, e)),
    o["!merges"] != null &&
      o["!merges"].length > 0 &&
      (a[a.length] = vd(o["!merges"])));
  var h = -1,
    d,
    m = -1;
  return (
    o["!links"].length > 0 &&
      ((a[a.length] = "<hyperlinks>"),
      o["!links"].forEach(function (u) {
        u[1].Target &&
          ((d = { ref: u[0] }),
          u[1].Target.charAt(0) != "#" &&
            ((m = Pe(n, -1, Le(u[1].Target).replace(/#.*$/, ""), Oe.HLINK)),
            (d["r:id"] = "rId" + m)),
          (h = u[1].Target.indexOf("#")) > -1 &&
            (d.location = Le(u[1].Target.slice(h + 1))),
          u[1].Tooltip && (d.tooltip = Le(u[1].Tooltip)),
          (a[a.length] = te("hyperlink", null, d)));
      }),
      (a[a.length] = "</hyperlinks>")),
    delete o["!links"],
    o["!margins"] != null && (a[a.length] = Ad(o["!margins"])),
    (!r || r.ignoreEC || r.ignoreEC == null) &&
      (a[a.length] = ot(
        "ignoredErrors",
        te("ignoredError", null, { numberStoredAsText: 1, sqref: f }),
      )),
    x.length > 0 &&
      ((m = Pe(n, -1, "../drawings/drawing" + (e + 1) + ".xml", Oe.DRAW)),
      (a[a.length] = te("drawing", null, { "r:id": "rId" + m })),
      (o["!drawing"] = x)),
    o["!comments"].length > 0 &&
      ((m = Pe(n, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Oe.VML)),
      (a[a.length] = te("legacyDrawing", null, { "r:id": "rId" + m })),
      (o["!legacy"] = m)),
    a.length > 1 &&
      ((a[a.length] = "</worksheet>"), (a[1] = a[1].replace("/>", ">"))),
    a.join("")
  );
}
function Fd(e, r) {
  var t = {},
    n = e.l + r;
  ((t.r = e.read_shift(4)), (e.l += 4));
  var a = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return (
    (e.l = n),
    i & 7 && (t.level = i & 7),
    i & 16 && (t.hidden = !0),
    i & 32 && (t.hpt = a / 20),
    t
  );
}
function Cd(e, r, t) {
  var n = H(145),
    a = (t["!rows"] || [])[e] || {};
  (n.write_shift(4, e), n.write_shift(4, 0));
  var i = 320;
  (a.hpx ? (i = aa(a.hpx) * 20) : a.hpt && (i = a.hpt * 20),
    n.write_shift(2, i),
    n.write_shift(1, 0));
  var s = 0;
  (a.level && (s |= a.level),
    a.hidden && (s |= 16),
    (a.hpx || a.hpt) && (s |= 32),
    n.write_shift(1, s),
    n.write_shift(1, 0));
  var l = 0,
    o = n.l;
  n.l += 4;
  for (var f = { r: e, c: 0 }, c = 0; c < 16; ++c)
    if (!(r.s.c > (c + 1) << 10 || r.e.c < c << 10)) {
      for (var x = -1, h = -1, d = c << 10; d < (c + 1) << 10; ++d) {
        f.c = d;
        var m = Array.isArray(t) ? (t[f.r] || [])[f.c] : t[Be(f)];
        m && (x < 0 && (x = d), (h = d));
      }
      x < 0 || (++l, n.write_shift(4, x), n.write_shift(4, h));
    }
  var u = n.l;
  return (
    (n.l = o),
    n.write_shift(4, l),
    (n.l = u),
    n.length > n.l ? n.slice(0, n.l) : n
  );
}
function Dd(e, r, t, n) {
  var a = Cd(n, t, r);
  (a.length > 17 || (r["!rows"] || [])[n]) && j(e, 0, a);
}
var kd = Ir,
  Od = jr;
function Id() {}
function Rd(e, r) {
  var t = {},
    n = e[e.l];
  return (
    ++e.l,
    (t.above = !(n & 64)),
    (t.left = !(n & 128)),
    (e.l += 18),
    (t.name = Gc(e)),
    t
  );
}
function Nd(e, r, t) {
  t == null && (t = H(84 + 4 * e.length));
  var n = 192;
  (r && (r.above && (n &= -65), r.left && (n &= -129)), t.write_shift(1, n));
  for (var a = 1; a < 3; ++a) t.write_shift(1, 0);
  return (
    ea({ auto: 1 }, t),
    t.write_shift(-4, -1),
    t.write_shift(-4, -1),
    ps(e, t),
    t.slice(0, t.l)
  );
}
function Pd(e) {
  var r = Nt(e);
  return [r];
}
function Ld(e, r, t) {
  return (t == null && (t = H(8)), Dr(r, t));
}
function Bd(e) {
  var r = kr(e);
  return [r];
}
function Md(e, r, t) {
  return (t == null && (t = H(4)), Or(r, t));
}
function Ud(e) {
  var r = Nt(e),
    t = e.read_shift(1);
  return [r, t, "b"];
}
function Hd(e, r, t) {
  return (t == null && (t = H(9)), Dr(r, t), t.write_shift(1, e.v ? 1 : 0), t);
}
function Wd(e) {
  var r = kr(e),
    t = e.read_shift(1);
  return [r, t, "b"];
}
function Vd(e, r, t) {
  return (t == null && (t = H(5)), Or(r, t), t.write_shift(1, e.v ? 1 : 0), t);
}
function Gd(e) {
  var r = Nt(e),
    t = e.read_shift(1);
  return [r, t, "e"];
}
function Yd(e, r, t) {
  return (t == null && (t = H(9)), Dr(r, t), t.write_shift(1, e.v), t);
}
function $d(e) {
  var r = kr(e),
    t = e.read_shift(1);
  return [r, t, "e"];
}
function zd(e, r, t) {
  return (
    t == null && (t = H(8)),
    Or(r, t),
    t.write_shift(1, e.v),
    t.write_shift(2, 0),
    t.write_shift(1, 0),
    t
  );
}
function Xd(e) {
  var r = Nt(e),
    t = e.read_shift(4);
  return [r, t, "s"];
}
function Kd(e, r, t) {
  return (t == null && (t = H(12)), Dr(r, t), t.write_shift(4, r.v), t);
}
function jd(e) {
  var r = kr(e),
    t = e.read_shift(4);
  return [r, t, "s"];
}
function Qd(e, r, t) {
  return (t == null && (t = H(8)), Or(r, t), t.write_shift(4, r.v), t);
}
function Jd(e) {
  var r = Nt(e),
    t = Qr(e);
  return [r, t, "n"];
}
function Zd(e, r, t) {
  return (t == null && (t = H(16)), Dr(r, t), yr(e.v, t), t);
}
function qd(e) {
  var r = kr(e),
    t = Qr(e);
  return [r, t, "n"];
}
function ex(e, r, t) {
  return (t == null && (t = H(12)), Or(r, t), yr(e.v, t), t);
}
function tx(e) {
  var r = Nt(e),
    t = vs(e);
  return [r, t, "n"];
}
function rx(e, r, t) {
  return (t == null && (t = H(12)), Dr(r, t), ms(e.v, t), t);
}
function nx(e) {
  var r = kr(e),
    t = vs(e);
  return [r, t, "n"];
}
function ax(e, r, t) {
  return (t == null && (t = H(8)), Or(r, t), ms(e.v, t), t);
}
function ix(e) {
  var r = Nt(e),
    t = o0(e);
  return [r, t, "is"];
}
function sx(e) {
  var r = Nt(e),
    t = gt(e);
  return [r, t, "str"];
}
function lx(e, r, t) {
  return (
    t == null && (t = H(12 + 4 * e.v.length)),
    Dr(r, t),
    nt(e.v, t),
    t.length > t.l ? t.slice(0, t.l) : t
  );
}
function fx(e) {
  var r = kr(e),
    t = gt(e);
  return [r, t, "str"];
}
function ox(e, r, t) {
  return (
    t == null && (t = H(8 + 4 * e.v.length)),
    Or(r, t),
    nt(e.v, t),
    t.length > t.l ? t.slice(0, t.l) : t
  );
}
function cx(e, r, t) {
  var n = e.l + r,
    a = Nt(e);
  a.r = t["!row"];
  var i = e.read_shift(1),
    s = [a, i, "b"];
  if (t.cellFormula) {
    e.l += 2;
    var l = ma(e, n - e.l, t);
    s[3] = zr(l, null, a, t.supbooks, t);
  } else e.l = n;
  return s;
}
function ux(e, r, t) {
  var n = e.l + r,
    a = Nt(e);
  a.r = t["!row"];
  var i = e.read_shift(1),
    s = [a, i, "e"];
  if (t.cellFormula) {
    e.l += 2;
    var l = ma(e, n - e.l, t);
    s[3] = zr(l, null, a, t.supbooks, t);
  } else e.l = n;
  return s;
}
function hx(e, r, t) {
  var n = e.l + r,
    a = Nt(e);
  a.r = t["!row"];
  var i = Qr(e),
    s = [a, i, "n"];
  if (t.cellFormula) {
    e.l += 2;
    var l = ma(e, n - e.l, t);
    s[3] = zr(l, null, a, t.supbooks, t);
  } else e.l = n;
  return s;
}
function dx(e, r, t) {
  var n = e.l + r,
    a = Nt(e);
  a.r = t["!row"];
  var i = gt(e),
    s = [a, i, "str"];
  if (t.cellFormula) {
    e.l += 2;
    var l = ma(e, n - e.l, t);
    s[3] = zr(l, null, a, t.supbooks, t);
  } else e.l = n;
  return s;
}
var xx = Ir,
  px = jr;
function vx(e, r) {
  return (r == null && (r = H(4)), r.write_shift(4, e), r);
}
function mx(e, r) {
  var t = e.l + r,
    n = Ir(e),
    a = c0(e),
    i = gt(e),
    s = gt(e),
    l = gt(e);
  e.l = t;
  var o = { rfx: n, relId: a, loc: i, display: l };
  return (s && (o.Tooltip = s), o);
}
function gx(e, r) {
  var t = H(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  (jr({ s: rt(e[0]), e: rt(e[0]) }, t), u0("rId" + r, t));
  var n = e[1].Target.indexOf("#"),
    a = n == -1 ? "" : e[1].Target.slice(n + 1);
  return (
    nt(a || "", t),
    nt(e[1].Tooltip || "", t),
    nt("", t),
    t.slice(0, t.l)
  );
}
function _x() {}
function Tx(e, r, t) {
  var n = e.l + r,
    a = gs(e),
    i = e.read_shift(1),
    s = [a];
  if (((s[2] = i), t.cellFormula)) {
    var l = fd(e, n - e.l, t);
    s[1] = l;
  } else e.l = n;
  return s;
}
function Ax(e, r, t) {
  var n = e.l + r,
    a = Ir(e),
    i = [a];
  if (t.cellFormula) {
    var s = cd(e, n - e.l, t);
    ((i[1] = s), (e.l = n));
  } else e.l = n;
  return i;
}
function Ex(e, r, t) {
  t == null && (t = H(18));
  var n = ga(e, r);
  (t.write_shift(-4, e),
    t.write_shift(-4, e),
    t.write_shift(4, (n.width || 10) * 256),
    t.write_shift(4, 0));
  var a = 0;
  return (
    r.hidden && (a |= 1),
    typeof n.width == "number" && (a |= 2),
    r.level && (a |= r.level << 8),
    t.write_shift(2, a),
    t
  );
}
var tl = ["left", "right", "top", "bottom", "header", "footer"];
function wx(e) {
  var r = {};
  return (
    tl.forEach(function (t) {
      r[t] = Qr(e);
    }),
    r
  );
}
function Sx(e, r) {
  return (
    r == null && (r = H(6 * 8)),
    qs(e),
    tl.forEach(function (t) {
      yr(e[t], r);
    }),
    r
  );
}
function yx(e) {
  var r = e.read_shift(2);
  return ((e.l += 28), { RTL: r & 32 });
}
function bx(e, r, t) {
  t == null && (t = H(30));
  var n = 924;
  return (
    (((r || {}).Views || [])[0] || {}).RTL && (n |= 32),
    t.write_shift(2, n),
    t.write_shift(4, 0),
    t.write_shift(4, 0),
    t.write_shift(4, 0),
    t.write_shift(1, 0),
    t.write_shift(1, 0),
    t.write_shift(2, 0),
    t.write_shift(2, 100),
    t.write_shift(2, 0),
    t.write_shift(2, 0),
    t.write_shift(2, 0),
    t.write_shift(4, 0),
    t
  );
}
function Fx(e) {
  var r = H(24);
  return (r.write_shift(4, 4), r.write_shift(4, 1), jr(e, r), r);
}
function Cx(e, r) {
  return (
    r == null && (r = H(16 * 4 + 2)),
    r.write_shift(2, e.password ? Ls(e.password) : 0),
    r.write_shift(4, 1),
    [
      ["objects", !1],
      ["scenarios", !1],
      ["formatCells", !0],
      ["formatColumns", !0],
      ["formatRows", !0],
      ["insertColumns", !0],
      ["insertRows", !0],
      ["insertHyperlinks", !0],
      ["deleteColumns", !0],
      ["deleteRows", !0],
      ["selectLockedCells", !1],
      ["sort", !0],
      ["autoFilter", !0],
      ["pivotTables", !0],
      ["selectUnlockedCells", !1],
    ].forEach(function (t) {
      t[1]
        ? r.write_shift(4, e[t[0]] != null && !e[t[0]] ? 1 : 0)
        : r.write_shift(4, e[t[0]] != null && e[t[0]] ? 0 : 1);
    }),
    r
  );
}
function Dx() {}
function kx() {}
function Ox(e, r, t, n, a, i, s) {
  if (r.v === void 0) return !1;
  var l = "";
  switch (r.t) {
    case "b":
      l = r.v ? "1" : "0";
      break;
    case "d":
      ((r = bt(r)), (r.z = r.z || Xe[14]), (r.v = yt(At(r.v))), (r.t = "n"));
      break;
    case "n":
    case "e":
      l = "" + r.v;
      break;
    default:
      l = r.v;
      break;
  }
  var o = { r: t, c: n };
  switch (
    ((o.s = mr(a.cellXfs, r, a)),
    r.l && i["!links"].push([Be(o), r.l]),
    r.c && i["!comments"].push([Be(o), r.c]),
    r.t)
  ) {
    case "s":
    case "str":
      return (
        a.bookSST
          ? ((l = m0(a.Strings, r.v, a.revStrings)),
            (o.t = "s"),
            (o.v = l),
            s ? j(e, 18, Qd(r, o)) : j(e, 7, Kd(r, o)))
          : ((o.t = "str"), s ? j(e, 17, ox(r, o)) : j(e, 6, lx(r, o))),
        !0
      );
    case "n":
      return (
        r.v == (r.v | 0) && r.v > -1e3 && r.v < 1e3
          ? s
            ? j(e, 13, ax(r, o))
            : j(e, 2, rx(r, o))
          : s
            ? j(e, 16, ex(r, o))
            : j(e, 5, Zd(r, o)),
        !0
      );
    case "b":
      return ((o.t = "b"), s ? j(e, 15, Vd(r, o)) : j(e, 4, Hd(r, o)), !0);
    case "e":
      return ((o.t = "e"), s ? j(e, 14, zd(r, o)) : j(e, 3, Yd(r, o)), !0);
  }
  return (s ? j(e, 12, Md(r, o)) : j(e, 1, Ld(r, o)), !0);
}
function Ix(e, r, t, n) {
  var a = He(r["!ref"] || "A1"),
    i,
    s = "",
    l = [];
  j(e, 145);
  var o = Array.isArray(r),
    f = a.e.r;
  r["!rows"] && (f = Math.max(a.e.r, r["!rows"].length - 1));
  for (var c = a.s.r; c <= f; ++c) {
    ((s = ct(c)), Dd(e, r, a, c));
    var x = !1;
    if (c <= a.e.r)
      for (var h = a.s.c; h <= a.e.c; ++h) {
        (c === a.s.r && (l[h] = mt(h)), (i = l[h] + s));
        var d = o ? (r[c] || [])[h] : r[i];
        if (!d) {
          x = !1;
          continue;
        }
        x = Ox(e, d, c, h, n, r, x);
      }
  }
  j(e, 146);
}
function Rx(e, r) {
  !r ||
    !r["!merges"] ||
    (j(e, 177, vx(r["!merges"].length)),
    r["!merges"].forEach(function (t) {
      j(e, 176, px(t));
    }),
    j(e, 178));
}
function Nx(e, r) {
  !r ||
    !r["!cols"] ||
    (j(e, 390),
    r["!cols"].forEach(function (t, n) {
      t && j(e, 60, Ex(n, t));
    }),
    j(e, 391));
}
function Px(e, r) {
  !r || !r["!ref"] || (j(e, 648), j(e, 649, Fx(He(r["!ref"]))), j(e, 650));
}
function Lx(e, r, t) {
  (r["!links"].forEach(function (n) {
    if (n[1].Target) {
      var a = Pe(t, -1, n[1].Target.replace(/#.*$/, ""), Oe.HLINK);
      j(e, 494, gx(n, a));
    }
  }),
    delete r["!links"]);
}
function Bx(e, r, t, n) {
  if (r["!comments"].length > 0) {
    var a = Pe(n, -1, "../drawings/vmlDrawing" + (t + 1) + ".vml", Oe.VML);
    (j(e, 551, u0("rId" + a)), (r["!legacy"] = a));
  }
}
function Mx(e, r, t, n) {
  if (r["!autofilter"]) {
    var a = r["!autofilter"],
      i = typeof a.ref == "string" ? a.ref : Qe(a.ref);
    (t.Workbook || (t.Workbook = { Sheets: [] }),
      t.Workbook.Names || (t.Workbook.Names = []));
    var s = t.Workbook.Names,
      l = Ot(i);
    l.s.r == l.e.r && ((l.e.r = Ot(r["!ref"]).e.r), (i = Qe(l)));
    for (var o = 0; o < s.length; ++o) {
      var f = s[o];
      if (f.Name == "_xlnm._FilterDatabase" && f.Sheet == n) {
        f.Ref = "'" + t.SheetNames[n] + "'!" + i;
        break;
      }
    }
    (o == s.length &&
      s.push({
        Name: "_xlnm._FilterDatabase",
        Sheet: n,
        Ref: "'" + t.SheetNames[n] + "'!" + i,
      }),
      j(e, 161, jr(He(i))),
      j(e, 162));
  }
}
function Ux(e, r, t) {
  (j(e, 133), j(e, 137, bx(r, t)), j(e, 138), j(e, 134));
}
function Hx(e, r) {
  r["!protect"] && j(e, 535, Cx(r["!protect"]));
}
function Wx(e, r, t, n) {
  var a = St(),
    i = t.SheetNames[e],
    s = t.Sheets[i] || {},
    l = i;
  try {
    t && t.Workbook && (l = t.Workbook.Sheets[e].CodeName || l);
  } catch {}
  var o = He(s["!ref"] || "A1");
  if (o.e.c > 16383 || o.e.r > 1048575) {
    if (r.WTF)
      throw new Error(
        "Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576",
      );
    ((o.e.c = Math.min(o.e.c, 16383)), (o.e.r = Math.min(o.e.c, 1048575)));
  }
  return (
    (s["!links"] = []),
    (s["!comments"] = []),
    j(a, 129),
    (t.vbaraw || s["!outline"]) && j(a, 147, Nd(l, s["!outline"])),
    j(a, 148, Od(o)),
    Ux(a, s, t.Workbook),
    Nx(a, s),
    Ix(a, s, e, r),
    Hx(a, s),
    Mx(a, s, t, e),
    Rx(a, s),
    Lx(a, s, n),
    s["!margins"] && j(a, 476, Sx(s["!margins"])),
    (!r || r.ignoreEC || r.ignoreEC == null) && Px(a, s),
    Bx(a, s, e, n),
    j(a, 130),
    a.end()
  );
}
function Vx(e, r) {
  e.l += 10;
  var t = gt(e);
  return { name: t };
}
var Gx = [
  ["allowRefreshQuery", !1, "bool"],
  ["autoCompressPictures", !0, "bool"],
  ["backupFile", !1, "bool"],
  ["checkCompatibility", !1, "bool"],
  ["CodeName", ""],
  ["date1904", !1, "bool"],
  ["defaultThemeVersion", 0, "int"],
  ["filterPrivacy", !1, "bool"],
  ["hidePivotFieldList", !1, "bool"],
  ["promptedSolutions", !1, "bool"],
  ["publishItems", !1, "bool"],
  ["refreshAllConnections", !1, "bool"],
  ["saveExternalLinkValues", !0, "bool"],
  ["showBorderUnselectedTables", !0, "bool"],
  ["showInkAnnotation", !0, "bool"],
  ["showObjects", "all"],
  ["showPivotChartFilter", !1, "bool"],
  ["updateLinks", "userSet"],
];
function Yx(e) {
  return !e.Workbook || !e.Workbook.WBProps
    ? "false"
    : Ac(e.Workbook.WBProps.date1904)
      ? "true"
      : "false";
}
var $x = "][*?/\\".split("");
function rl(e, r) {
  if (e.length > 31) throw new Error("Sheet names cannot exceed 31 chars");
  var t = !0;
  return (
    $x.forEach(function (n) {
      if (e.indexOf(n) != -1)
        throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
    }),
    t
  );
}
function zx(e, r, t) {
  e.forEach(function (n, a) {
    rl(n);
    for (var i = 0; i < a; ++i)
      if (n == e[i]) throw new Error("Duplicate Sheet Name: " + n);
    if (t) {
      var s = (r && r[a] && r[a].CodeName) || n;
      if (s.charCodeAt(0) == 95 && s.length > 22)
        throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function Xx(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var r = (e.Workbook && e.Workbook.Sheets) || [];
  zx(e.SheetNames, r, !!e.vbaraw);
  for (var t = 0; t < e.SheetNames.length; ++t)
    pd(e.Sheets[e.SheetNames[t]], e.SheetNames[t], t);
}
function nl(e) {
  var r = [Je];
  r[r.length] = te("workbook", null, { xmlns: Xr[0], "xmlns:r": tt.r });
  var t = e.Workbook && (e.Workbook.Names || []).length > 0,
    n = { codeName: "ThisWorkbook" };
  (e.Workbook &&
    e.Workbook.WBProps &&
    (Gx.forEach(function (l) {
      e.Workbook.WBProps[l[0]] != null &&
        e.Workbook.WBProps[l[0]] != l[1] &&
        (n[l[0]] = e.Workbook.WBProps[l[0]]);
    }),
    e.Workbook.WBProps.CodeName &&
      ((n.codeName = e.Workbook.WBProps.CodeName), delete n.CodeName)),
    (r[r.length] = te("workbookPr", null, n)));
  var a = (e.Workbook && e.Workbook.Sheets) || [],
    i = 0;
  if (a && a[0] && a[0].Hidden) {
    for (
      r[r.length] = "<bookViews>", i = 0;
      i != e.SheetNames.length && !(!a[i] || !a[i].Hidden);
      ++i
    );
    (i == e.SheetNames.length && (i = 0),
      (r[r.length] =
        '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>'),
      (r[r.length] = "</bookViews>"));
  }
  for (r[r.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: Le(e.SheetNames[i].slice(0, 31)) };
    if (((s.sheetId = "" + (i + 1)), (s["r:id"] = "rId" + (i + 1)), a[i]))
      switch (a[i].Hidden) {
        case 1:
          s.state = "hidden";
          break;
        case 2:
          s.state = "veryHidden";
          break;
      }
    r[r.length] = te("sheet", null, s);
  }
  return (
    (r[r.length] = "</sheets>"),
    t &&
      ((r[r.length] = "<definedNames>"),
      e.Workbook &&
        e.Workbook.Names &&
        e.Workbook.Names.forEach(function (l) {
          var o = { name: l.Name };
          (l.Comment && (o.comment = l.Comment),
            l.Sheet != null && (o.localSheetId = "" + l.Sheet),
            l.Hidden && (o.hidden = "1"),
            l.Ref && (r[r.length] = te("definedName", Le(l.Ref), o)));
        }),
      (r[r.length] = "</definedNames>")),
    r.length > 2 &&
      ((r[r.length] = "</workbook>"), (r[1] = r[1].replace("/>", ">"))),
    r.join("")
  );
}
function Kx(e, r) {
  var t = {};
  return (
    (t.Hidden = e.read_shift(4)),
    (t.iTabID = e.read_shift(4)),
    (t.strRelID = Va(e)),
    (t.name = gt(e)),
    t
  );
}
function jx(e, r) {
  return (
    r || (r = H(127)),
    r.write_shift(4, e.Hidden),
    r.write_shift(4, e.iTabID),
    u0(e.strRelID, r),
    nt(e.name.slice(0, 31), r),
    r.length > r.l ? r.slice(0, r.l) : r
  );
}
function Qx(e, r) {
  var t = {},
    n = e.read_shift(4);
  t.defaultThemeVersion = e.read_shift(4);
  var a = r > 8 ? gt(e) : "";
  return (
    a.length > 0 && (t.CodeName = a),
    (t.autoCompressPictures = !!(n & 65536)),
    (t.backupFile = !!(n & 64)),
    (t.checkCompatibility = !!(n & 4096)),
    (t.date1904 = !!(n & 1)),
    (t.filterPrivacy = !!(n & 8)),
    (t.hidePivotFieldList = !!(n & 1024)),
    (t.promptedSolutions = !!(n & 16)),
    (t.publishItems = !!(n & 2048)),
    (t.refreshAllConnections = !!(n & 262144)),
    (t.saveExternalLinkValues = !!(n & 128)),
    (t.showBorderUnselectedTables = !!(n & 4)),
    (t.showInkAnnotation = !!(n & 32)),
    (t.showObjects = ["all", "placeholders", "none"][(n >> 13) & 3]),
    (t.showPivotChartFilter = !!(n & 32768)),
    (t.updateLinks = ["userSet", "never", "always"][(n >> 8) & 3]),
    t
  );
}
function Jx(e, r) {
  r || (r = H(72));
  var t = 0;
  return (
    e && e.filterPrivacy && (t |= 8),
    r.write_shift(4, t),
    r.write_shift(4, 0),
    ps((e && e.CodeName) || "ThisWorkbook", r),
    r.slice(0, r.l)
  );
}
function Zx(e, r, t) {
  var n = e.l + r;
  ((e.l += 4), (e.l += 1));
  var a = e.read_shift(4),
    i = Yc(e),
    s = od(e, 0, t),
    l = c0(e);
  e.l = n;
  var o = { Name: i, Ptg: s };
  return (a < 268435455 && (o.Sheet = a), l && (o.Comment = l), o);
}
function qx(e, r) {
  j(e, 143);
  for (var t = 0; t != r.SheetNames.length; ++t) {
    var n =
        (r.Workbook &&
          r.Workbook.Sheets &&
          r.Workbook.Sheets[t] &&
          r.Workbook.Sheets[t].Hidden) ||
        0,
      a = {
        Hidden: n,
        iTabID: t + 1,
        strRelID: "rId" + (t + 1),
        name: r.SheetNames[t],
      };
    j(e, 156, jx(a));
  }
  j(e, 144);
}
function e2(e, r) {
  r || (r = H(127));
  for (var t = 0; t != 4; ++t) r.write_shift(4, 0);
  return (
    nt("SheetJS", r),
    nt(zn.version, r),
    nt(zn.version, r),
    nt("7262", r),
    r.length > r.l ? r.slice(0, r.l) : r
  );
}
function t2(e, r) {
  (r || (r = H(29)),
    r.write_shift(-4, 0),
    r.write_shift(-4, 460),
    r.write_shift(4, 28800),
    r.write_shift(4, 17600),
    r.write_shift(4, 500),
    r.write_shift(4, e),
    r.write_shift(4, e));
  var t = 120;
  return (r.write_shift(1, t), r.length > r.l ? r.slice(0, r.l) : r);
}
function r2(e, r) {
  if (!(!r.Workbook || !r.Workbook.Sheets)) {
    for (var t = r.Workbook.Sheets, n = 0, a = -1, i = -1; n < t.length; ++n)
      !t[n] || (!t[n].Hidden && a == -1)
        ? (a = n)
        : t[n].Hidden == 1 && i == -1 && (i = n);
    i > a || (j(e, 135), j(e, 158, t2(a)), j(e, 136));
  }
}
function n2(e, r) {
  var t = St();
  return (
    j(t, 131),
    j(t, 128, e2()),
    j(t, 153, Jx((e.Workbook && e.Workbook.WBProps) || null)),
    r2(t, e),
    qx(t, e),
    j(t, 132),
    t.end()
  );
}
function a2(e, r, t) {
  return (r.slice(-4) === ".bin" ? n2 : nl)(e);
}
function i2(e, r, t, n, a) {
  return (r.slice(-4) === ".bin" ? Wx : el)(e, t, n, a);
}
function s2(e, r, t) {
  return (r.slice(-4) === ".bin" ? S1 : Us)(e, t);
}
function l2(e, r, t) {
  return (r.slice(-4) === ".bin" ? Ju : Ps)(e, t);
}
function f2(e, r, t) {
  return (r.slice(-4) === ".bin" ? H1 : Ys)(e);
}
function o2(e) {
  return (e.slice(-4) === ".bin" ? I1 : Vs)();
}
function c2(e, r) {
  var t = [];
  return (
    e.Props && t.push(su(e.Props, r)),
    e.Custprops && t.push(lu(e.Props, e.Custprops)),
    t.join("")
  );
}
function u2() {
  return "";
}
function h2(e, r) {
  var t = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return (
    r.cellXfs.forEach(function (n, a) {
      var i = [];
      i.push(te("NumberFormat", null, { "ss:Format": Le(Xe[n.numFmtId]) }));
      var s = { "ss:ID": "s" + (21 + a) };
      t.push(te("Style", i.join(""), s));
    }),
    te("Styles", t.join(""))
  );
}
function al(e) {
  return te("NamedRange", null, {
    "ss:Name": e.Name,
    "ss:RefersTo": "=" + p0(e.Ref, { r: 0, c: 0 }),
  });
}
function d2(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var r = e.Workbook.Names, t = [], n = 0; n < r.length; ++n) {
    var a = r[n];
    a.Sheet == null && (a.Name.match(/^_xlfn\./) || t.push(al(a)));
  }
  return te("Names", t.join(""));
}
function x2(e, r, t, n) {
  if (!e || !((n || {}).Workbook || {}).Names) return "";
  for (var a = n.Workbook.Names, i = [], s = 0; s < a.length; ++s) {
    var l = a[s];
    l.Sheet == t && (l.Name.match(/^_xlfn\./) || i.push(al(l)));
  }
  return i.join("");
}
function p2(e, r, t, n) {
  if (!e) return "";
  var a = [];
  if (
    (e["!margins"] &&
      (a.push("<PageSetup>"),
      e["!margins"].header &&
        a.push(te("Header", null, { "x:Margin": e["!margins"].header })),
      e["!margins"].footer &&
        a.push(te("Footer", null, { "x:Margin": e["!margins"].footer })),
      a.push(
        te("PageMargins", null, {
          "x:Bottom": e["!margins"].bottom || "0.75",
          "x:Left": e["!margins"].left || "0.7",
          "x:Right": e["!margins"].right || "0.7",
          "x:Top": e["!margins"].top || "0.75",
        }),
      ),
      a.push("</PageSetup>")),
    n && n.Workbook && n.Workbook.Sheets && n.Workbook.Sheets[t])
  )
    if (n.Workbook.Sheets[t].Hidden)
      a.push(
        te(
          "Visible",
          n.Workbook.Sheets[t].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden",
          {},
        ),
      );
    else {
      for (
        var i = 0;
        i < t && !(n.Workbook.Sheets[i] && !n.Workbook.Sheets[i].Hidden);
        ++i
      );
      i == t && a.push("<Selected/>");
    }
  return (
    ((((n || {}).Workbook || {}).Views || [])[0] || {}).RTL &&
      a.push("<DisplayRightToLeft/>"),
    e["!protect"] &&
      (a.push(ot("ProtectContents", "True")),
      e["!protect"].objects && a.push(ot("ProtectObjects", "True")),
      e["!protect"].scenarios && a.push(ot("ProtectScenarios", "True")),
      e["!protect"].selectLockedCells != null &&
      !e["!protect"].selectLockedCells
        ? a.push(ot("EnableSelection", "NoSelection"))
        : e["!protect"].selectUnlockedCells != null &&
          !e["!protect"].selectUnlockedCells &&
          a.push(ot("EnableSelection", "UnlockedCells")),
      [
        ["formatCells", "AllowFormatCells"],
        ["formatColumns", "AllowSizeCols"],
        ["formatRows", "AllowSizeRows"],
        ["insertColumns", "AllowInsertCols"],
        ["insertRows", "AllowInsertRows"],
        ["insertHyperlinks", "AllowInsertHyperlinks"],
        ["deleteColumns", "AllowDeleteCols"],
        ["deleteRows", "AllowDeleteRows"],
        ["sort", "AllowSort"],
        ["autoFilter", "AllowFilter"],
        ["pivotTables", "AllowUsePivotTables"],
      ].forEach(function (s) {
        e["!protect"][s[0]] && a.push("<" + s[1] + "/>");
      })),
    a.length == 0 ? "" : te("WorksheetOptions", a.join(""), { xmlns: Dt.x })
  );
}
function v2(e) {
  return e
    .map(function (r) {
      var t = Tc(r.t || ""),
        n = te("ss:Data", t, { xmlns: "http://www.w3.org/TR/REC-html40" });
      return te("Comment", n, { "ss:Author": r.a });
    })
    .join("");
}
function m2(e, r, t, n, a, i, s) {
  if (!e || (e.v == null && e.f == null)) return "";
  var l = {};
  if (
    (e.f && (l["ss:Formula"] = "=" + Le(p0(e.f, s))),
    e.F && e.F.slice(0, r.length) == r)
  ) {
    var o = rt(e.F.slice(r.length + 1));
    l["ss:ArrayRange"] =
      "RC:R" +
      (o.r == s.r ? "" : "[" + (o.r - s.r) + "]") +
      "C" +
      (o.c == s.c ? "" : "[" + (o.c - s.c) + "]");
  }
  if (
    (e.l &&
      e.l.Target &&
      ((l["ss:HRef"] = Le(e.l.Target)),
      e.l.Tooltip && (l["x:HRefScreenTip"] = Le(e.l.Tooltip))),
    t["!merges"])
  )
    for (var f = t["!merges"], c = 0; c != f.length; ++c)
      f[c].s.c != s.c ||
        f[c].s.r != s.r ||
        (f[c].e.c > f[c].s.c && (l["ss:MergeAcross"] = f[c].e.c - f[c].s.c),
        f[c].e.r > f[c].s.r && (l["ss:MergeDown"] = f[c].e.r - f[c].s.r));
  var x = "",
    h = "";
  switch (e.t) {
    case "z":
      if (!n.sheetStubs) return "";
      break;
    case "n":
      ((x = "Number"), (h = String(e.v)));
      break;
    case "b":
      ((x = "Boolean"), (h = e.v ? "1" : "0"));
      break;
    case "e":
      ((x = "Error"), (h = wn[e.v]));
      break;
    case "d":
      ((x = "DateTime"),
        (h = new Date(e.v).toISOString()),
        e.z == null && (e.z = e.z || Xe[14]));
      break;
    case "s":
      ((x = "String"), (h = _c(e.v || "")));
      break;
  }
  var d = mr(n.cellXfs, e, n);
  ((l["ss:StyleID"] = "s" + (21 + d)), (l["ss:Index"] = s.c + 1));
  var m = e.v != null ? h : "",
    u = e.t == "z" ? "" : '<Data ss:Type="' + x + '">' + m + "</Data>";
  return ((e.c || []).length > 0 && (u += v2(e.c)), te("Cell", u, l));
}
function g2(e, r) {
  var t = '<Row ss:Index="' + (e + 1) + '"';
  return (
    r &&
      (r.hpt && !r.hpx && (r.hpx = Ms(r.hpt)),
      r.hpx && (t += ' ss:AutoFitHeight="0" ss:Height="' + r.hpx + '"'),
      r.hidden && (t += ' ss:Hidden="1"')),
    t + ">"
  );
}
function _2(e, r, t, n) {
  if (!e["!ref"]) return "";
  var a = He(e["!ref"]),
    i = e["!merges"] || [],
    s = 0,
    l = [];
  e["!cols"] &&
    e["!cols"].forEach(function (v, T) {
      d0(v);
      var y = !!v.width,
        b = ga(T, v),
        D = { "ss:Index": T + 1 };
      (y && (D["ss:Width"] = ra(b.width)),
        v.hidden && (D["ss:Hidden"] = "1"),
        l.push(te("Column", null, D)));
    });
  for (var o = Array.isArray(e), f = a.s.r; f <= a.e.r; ++f) {
    for (var c = [g2(f, (e["!rows"] || [])[f])], x = a.s.c; x <= a.e.c; ++x) {
      var h = !1;
      for (s = 0; s != i.length; ++s)
        if (
          !(i[s].s.c > x) &&
          !(i[s].s.r > f) &&
          !(i[s].e.c < x) &&
          !(i[s].e.r < f)
        ) {
          (i[s].s.c != x || i[s].s.r != f) && (h = !0);
          break;
        }
      if (!h) {
        var d = { r: f, c: x },
          m = Be(d),
          u = o ? (e[f] || [])[x] : e[m];
        c.push(m2(u, m, e, r, t, n, d));
      }
    }
    (c.push("</Row>"), c.length > 2 && l.push(c.join("")));
  }
  return l.join("");
}
function T2(e, r, t) {
  var n = [],
    a = t.SheetNames[e],
    i = t.Sheets[a],
    s = i ? x2(i, r, e, t) : "";
  return (
    s.length > 0 && n.push("<Names>" + s + "</Names>"),
    (s = i ? _2(i, r, e, t) : ""),
    s.length > 0 && n.push("<Table>" + s + "</Table>"),
    n.push(p2(i, r, e, t)),
    n.join("")
  );
}
function A2(e, r) {
  (r || (r = {}),
    e.SSF || (e.SSF = bt(Xe)),
    e.SSF &&
      (da(),
      ha(e.SSF),
      (r.revssf = xa(e.SSF)),
      (r.revssf[e.SSF[65535]] = 0),
      (r.ssf = e.SSF),
      (r.cellXfs = []),
      mr(r.cellXfs, {}, { revssf: { General: 0 } })));
  var t = [];
  (t.push(c2(e, r)), t.push(u2()), t.push(""), t.push(""));
  for (var n = 0; n < e.SheetNames.length; ++n)
    t.push(te("Worksheet", T2(n, r, e), { "ss:Name": Le(e.SheetNames[n]) }));
  return (
    (t[2] = h2(e, r)),
    (t[3] = d2(e)),
    Je +
      te("Workbook", t.join(""), {
        xmlns: Dt.ss,
        "xmlns:o": Dt.o,
        "xmlns:x": Dt.x,
        "xmlns:ss": Dt.ss,
        "xmlns:dt": Dt.dt,
        "xmlns:html": Dt.html,
      })
  );
}
var Ra = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae",
};
function E2(e, r) {
  var t = [],
    n = [],
    a = [],
    i = 0,
    s,
    l = M0(J0, "n"),
    o = M0(Z0, "n");
  if (e.Props)
    for (s = ut(e.Props), i = 0; i < s.length; ++i)
      (Object.prototype.hasOwnProperty.call(l, s[i])
        ? t
        : Object.prototype.hasOwnProperty.call(o, s[i])
          ? n
          : a
      ).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = ut(e.Custprops), i = 0; i < s.length; ++i)
      Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) ||
        (Object.prototype.hasOwnProperty.call(l, s[i])
          ? t
          : Object.prototype.hasOwnProperty.call(o, s[i])
            ? n
            : a
        ).push([s[i], e.Custprops[s[i]]]);
  var f = [];
  for (i = 0; i < a.length; ++i)
    Cs.indexOf(a[i][0]) > -1 ||
      ys.indexOf(a[i][0]) > -1 ||
      (a[i][1] != null && f.push(a[i]));
  (n.length && Ue.utils.cfb_add(r, "/SummaryInformation", ni(n, Ra.SI, o, Z0)),
    (t.length || f.length) &&
      Ue.utils.cfb_add(
        r,
        "/DocumentSummaryInformation",
        ni(t, Ra.DSI, l, J0, f.length ? f : null, Ra.UDI),
      ));
}
function w2(e, r) {
  var t = r || {},
    n = Ue.utils.cfb_new({ root: "R" }),
    a = "/Workbook";
  switch (t.bookType || "xls") {
    case "xls":
      t.bookType = "biff8";
    case "xla":
      t.bookType || (t.bookType = "xla");
    case "biff8":
      ((a = "/Workbook"), (t.biff = 8));
      break;
    case "biff5":
      ((a = "/Book"), (t.biff = 5));
      break;
    default:
      throw new Error("invalid type " + t.bookType + " for XLS CFB");
  }
  return (
    Ue.utils.cfb_add(n, a, il(e, t)),
    t.biff == 8 && (e.Props || e.Custprops) && E2(e, n),
    t.biff == 8 &&
      e.vbaraw &&
      W1(
        n,
        Ue.read(e.vbaraw, {
          type: typeof e.vbaraw == "string" ? "binary" : "buffer",
        }),
      ),
    n
  );
}
var S2 = {
  0: { f: Fd },
  1: { f: Pd },
  2: { f: tx },
  3: { f: Gd },
  4: { f: Ud },
  5: { f: Jd },
  6: { f: sx },
  7: { f: Xd },
  8: { f: dx },
  9: { f: hx },
  10: { f: cx },
  11: { f: ux },
  12: { f: Bd },
  13: { f: nx },
  14: { f: $d },
  15: { f: Wd },
  16: { f: qd },
  17: { f: fx },
  18: { f: jd },
  19: { f: o0 },
  20: {},
  21: {},
  22: {},
  23: {},
  24: {},
  25: {},
  26: {},
  27: {},
  28: {},
  29: {},
  30: {},
  31: {},
  32: {},
  33: {},
  34: {},
  35: { T: 1 },
  36: { T: -1 },
  37: { T: 1 },
  38: { T: -1 },
  39: { f: Zx },
  40: {},
  42: {},
  43: { f: s1 },
  44: { f: a1 },
  45: { f: o1 },
  46: { f: u1 },
  47: { f: c1 },
  48: {},
  49: { f: Bc },
  50: {},
  51: { f: F1 },
  52: { T: 1 },
  53: { T: -1 },
  54: { T: 1 },
  55: { T: -1 },
  56: { T: 1 },
  57: { T: -1 },
  58: {},
  59: {},
  60: { f: Mu },
  62: { f: ix },
  63: { f: R1 },
  64: { f: Dx },
  65: {},
  66: {},
  67: {},
  68: {},
  69: {},
  70: {},
  128: {},
  129: { T: 1 },
  130: { T: -1 },
  131: { T: 1, f: jt, p: 0 },
  132: { T: -1 },
  133: { T: 1 },
  134: { T: -1 },
  135: { T: 1 },
  136: { T: -1 },
  137: { T: 1, f: yx },
  138: { T: -1 },
  139: { T: 1 },
  140: { T: -1 },
  141: { T: 1 },
  142: { T: -1 },
  143: { T: 1 },
  144: { T: -1 },
  145: { T: 1 },
  146: { T: -1 },
  147: { f: Rd },
  148: { f: kd, p: 16 },
  151: { f: _x },
  152: {},
  153: { f: Qx },
  154: {},
  155: {},
  156: { f: Kx },
  157: {},
  158: {},
  159: { T: 1, f: Ku },
  160: { T: -1 },
  161: { T: 1, f: Ir },
  162: { T: -1 },
  163: { T: 1 },
  164: { T: -1 },
  165: { T: 1 },
  166: { T: -1 },
  167: {},
  168: {},
  169: {},
  170: {},
  171: {},
  172: { T: 1 },
  173: { T: -1 },
  174: {},
  175: {},
  176: { f: xx },
  177: { T: 1 },
  178: { T: -1 },
  179: { T: 1 },
  180: { T: -1 },
  181: { T: 1 },
  182: { T: -1 },
  183: { T: 1 },
  184: { T: -1 },
  185: { T: 1 },
  186: { T: -1 },
  187: { T: 1 },
  188: { T: -1 },
  189: { T: 1 },
  190: { T: -1 },
  191: { T: 1 },
  192: { T: -1 },
  193: { T: 1 },
  194: { T: -1 },
  195: { T: 1 },
  196: { T: -1 },
  197: { T: 1 },
  198: { T: -1 },
  199: { T: 1 },
  200: { T: -1 },
  201: { T: 1 },
  202: { T: -1 },
  203: { T: 1 },
  204: { T: -1 },
  205: { T: 1 },
  206: { T: -1 },
  207: { T: 1 },
  208: { T: -1 },
  209: { T: 1 },
  210: { T: -1 },
  211: { T: 1 },
  212: { T: -1 },
  213: { T: 1 },
  214: { T: -1 },
  215: { T: 1 },
  216: { T: -1 },
  217: { T: 1 },
  218: { T: -1 },
  219: { T: 1 },
  220: { T: -1 },
  221: { T: 1 },
  222: { T: -1 },
  223: { T: 1 },
  224: { T: -1 },
  225: { T: 1 },
  226: { T: -1 },
  227: { T: 1 },
  228: { T: -1 },
  229: { T: 1 },
  230: { T: -1 },
  231: { T: 1 },
  232: { T: -1 },
  233: { T: 1 },
  234: { T: -1 },
  235: { T: 1 },
  236: { T: -1 },
  237: { T: 1 },
  238: { T: -1 },
  239: { T: 1 },
  240: { T: -1 },
  241: { T: 1 },
  242: { T: -1 },
  243: { T: 1 },
  244: { T: -1 },
  245: { T: 1 },
  246: { T: -1 },
  247: { T: 1 },
  248: { T: -1 },
  249: { T: 1 },
  250: { T: -1 },
  251: { T: 1 },
  252: { T: -1 },
  253: { T: 1 },
  254: { T: -1 },
  255: { T: 1 },
  256: { T: -1 },
  257: { T: 1 },
  258: { T: -1 },
  259: { T: 1 },
  260: { T: -1 },
  261: { T: 1 },
  262: { T: -1 },
  263: { T: 1 },
  264: { T: -1 },
  265: { T: 1 },
  266: { T: -1 },
  267: { T: 1 },
  268: { T: -1 },
  269: { T: 1 },
  270: { T: -1 },
  271: { T: 1 },
  272: { T: -1 },
  273: { T: 1 },
  274: { T: -1 },
  275: { T: 1 },
  276: { T: -1 },
  277: {},
  278: { T: 1 },
  279: { T: -1 },
  280: { T: 1 },
  281: { T: -1 },
  282: { T: 1 },
  283: { T: 1 },
  284: { T: -1 },
  285: { T: 1 },
  286: { T: -1 },
  287: { T: 1 },
  288: { T: -1 },
  289: { T: 1 },
  290: { T: -1 },
  291: { T: 1 },
  292: { T: -1 },
  293: { T: 1 },
  294: { T: -1 },
  295: { T: 1 },
  296: { T: -1 },
  297: { T: 1 },
  298: { T: -1 },
  299: { T: 1 },
  300: { T: -1 },
  301: { T: 1 },
  302: { T: -1 },
  303: { T: 1 },
  304: { T: -1 },
  305: { T: 1 },
  306: { T: -1 },
  307: { T: 1 },
  308: { T: -1 },
  309: { T: 1 },
  310: { T: -1 },
  311: { T: 1 },
  312: { T: -1 },
  313: { T: -1 },
  314: { T: 1 },
  315: { T: -1 },
  316: { T: 1 },
  317: { T: -1 },
  318: { T: 1 },
  319: { T: -1 },
  320: { T: 1 },
  321: { T: -1 },
  322: { T: 1 },
  323: { T: -1 },
  324: { T: 1 },
  325: { T: -1 },
  326: { T: 1 },
  327: { T: -1 },
  328: { T: 1 },
  329: { T: -1 },
  330: { T: 1 },
  331: { T: -1 },
  332: { T: 1 },
  333: { T: -1 },
  334: { T: 1 },
  335: { f: y1 },
  336: { T: -1 },
  337: { f: k1, T: 1 },
  338: { T: -1 },
  339: { T: 1 },
  340: { T: -1 },
  341: { T: 1 },
  342: { T: -1 },
  343: { T: 1 },
  344: { T: -1 },
  345: { T: 1 },
  346: { T: -1 },
  347: { T: 1 },
  348: { T: -1 },
  349: { T: 1 },
  350: { T: -1 },
  351: {},
  352: {},
  353: { T: 1 },
  354: { T: -1 },
  355: { f: Va },
  357: {},
  358: {},
  359: {},
  360: { T: 1 },
  361: {},
  362: { f: Iu },
  363: {},
  364: {},
  366: {},
  367: {},
  368: {},
  369: {},
  370: {},
  371: {},
  372: { T: 1 },
  373: { T: -1 },
  374: { T: 1 },
  375: { T: -1 },
  376: { T: 1 },
  377: { T: -1 },
  378: { T: 1 },
  379: { T: -1 },
  380: { T: 1 },
  381: { T: -1 },
  382: { T: 1 },
  383: { T: -1 },
  384: { T: 1 },
  385: { T: -1 },
  386: { T: 1 },
  387: { T: -1 },
  388: { T: 1 },
  389: { T: -1 },
  390: { T: 1 },
  391: { T: -1 },
  392: { T: 1 },
  393: { T: -1 },
  394: { T: 1 },
  395: { T: -1 },
  396: {},
  397: {},
  398: {},
  399: {},
  400: {},
  401: { T: 1 },
  403: {},
  404: {},
  405: {},
  406: {},
  407: {},
  408: {},
  409: {},
  410: {},
  411: {},
  412: {},
  413: {},
  414: {},
  415: {},
  416: {},
  417: {},
  418: {},
  419: {},
  420: {},
  421: {},
  422: { T: 1 },
  423: { T: 1 },
  424: { T: -1 },
  425: { T: -1 },
  426: { f: Tx },
  427: { f: Ax },
  428: {},
  429: { T: 1 },
  430: { T: -1 },
  431: { T: 1 },
  432: { T: -1 },
  433: { T: 1 },
  434: { T: -1 },
  435: { T: 1 },
  436: { T: -1 },
  437: { T: 1 },
  438: { T: -1 },
  439: { T: 1 },
  440: { T: -1 },
  441: { T: 1 },
  442: { T: -1 },
  443: { T: 1 },
  444: { T: -1 },
  445: { T: 1 },
  446: { T: -1 },
  447: { T: 1 },
  448: { T: -1 },
  449: { T: 1 },
  450: { T: -1 },
  451: { T: 1 },
  452: { T: -1 },
  453: { T: 1 },
  454: { T: -1 },
  455: { T: 1 },
  456: { T: -1 },
  457: { T: 1 },
  458: { T: -1 },
  459: { T: 1 },
  460: { T: -1 },
  461: { T: 1 },
  462: { T: -1 },
  463: { T: 1 },
  464: { T: -1 },
  465: { T: 1 },
  466: { T: -1 },
  467: { T: 1 },
  468: { T: -1 },
  469: { T: 1 },
  470: { T: -1 },
  471: {},
  472: {},
  473: { T: 1 },
  474: { T: -1 },
  475: {},
  476: { f: wx },
  477: {},
  478: {},
  479: { T: 1 },
  480: { T: -1 },
  481: { T: 1 },
  482: { T: -1 },
  483: { T: 1 },
  484: { T: -1 },
  485: { f: Id },
  486: { T: 1 },
  487: { T: -1 },
  488: { T: 1 },
  489: { T: -1 },
  490: { T: 1 },
  491: { T: -1 },
  492: { T: 1 },
  493: { T: -1 },
  494: { f: mx },
  495: { T: 1 },
  496: { T: -1 },
  497: { T: 1 },
  498: { T: -1 },
  499: {},
  500: { T: 1 },
  501: { T: -1 },
  502: { T: 1 },
  503: { T: -1 },
  504: {},
  505: { T: 1 },
  506: { T: -1 },
  507: {},
  508: { T: 1 },
  509: { T: -1 },
  510: { T: 1 },
  511: { T: -1 },
  512: {},
  513: {},
  514: { T: 1 },
  515: { T: -1 },
  516: { T: 1 },
  517: { T: -1 },
  518: { T: 1 },
  519: { T: -1 },
  520: { T: 1 },
  521: { T: -1 },
  522: {},
  523: {},
  524: {},
  525: {},
  526: {},
  527: {},
  528: { T: 1 },
  529: { T: -1 },
  530: { T: 1 },
  531: { T: -1 },
  532: { T: 1 },
  533: { T: -1 },
  534: {},
  535: {},
  536: {},
  537: {},
  538: { T: 1 },
  539: { T: -1 },
  540: { T: 1 },
  541: { T: -1 },
  542: { T: 1 },
  548: {},
  549: {},
  550: { f: Va },
  551: {},
  552: {},
  553: {},
  554: { T: 1 },
  555: { T: -1 },
  556: { T: 1 },
  557: { T: -1 },
  558: { T: 1 },
  559: { T: -1 },
  560: { T: 1 },
  561: { T: -1 },
  562: {},
  564: {},
  565: { T: 1 },
  566: { T: -1 },
  569: { T: 1 },
  570: { T: -1 },
  572: {},
  573: { T: 1 },
  574: { T: -1 },
  577: {},
  578: {},
  579: {},
  580: {},
  581: {},
  582: {},
  583: {},
  584: {},
  585: {},
  586: {},
  587: {},
  588: { T: -1 },
  589: {},
  590: { T: 1 },
  591: { T: -1 },
  592: { T: 1 },
  593: { T: -1 },
  594: { T: 1 },
  595: { T: -1 },
  596: {},
  597: { T: 1 },
  598: { T: -1 },
  599: { T: 1 },
  600: { T: -1 },
  601: { T: 1 },
  602: { T: -1 },
  603: { T: 1 },
  604: { T: -1 },
  605: { T: 1 },
  606: { T: -1 },
  607: {},
  608: { T: 1 },
  609: { T: -1 },
  610: {},
  611: { T: 1 },
  612: { T: -1 },
  613: { T: 1 },
  614: { T: -1 },
  615: { T: 1 },
  616: { T: -1 },
  617: { T: 1 },
  618: { T: -1 },
  619: { T: 1 },
  620: { T: -1 },
  625: {},
  626: { T: 1 },
  627: { T: -1 },
  628: { T: 1 },
  629: { T: -1 },
  630: { T: 1 },
  631: { T: -1 },
  632: { f: M1 },
  633: { T: 1 },
  634: { T: -1 },
  635: { T: 1, f: L1 },
  636: { T: -1 },
  637: { f: Wc },
  638: { T: 1 },
  639: {},
  640: { T: -1 },
  641: { T: 1 },
  642: { T: -1 },
  643: { T: 1 },
  644: {},
  645: { T: -1 },
  646: { T: 1 },
  648: { T: 1 },
  649: {},
  650: { T: -1 },
  651: { f: Vx },
  652: {},
  653: { T: 1 },
  654: { T: -1 },
  655: { T: 1 },
  656: { T: -1 },
  657: { T: 1 },
  658: { T: -1 },
  659: {},
  660: { T: 1 },
  661: {},
  662: { T: -1 },
  663: {},
  664: { T: 1 },
  665: {},
  666: { T: -1 },
  667: {},
  668: {},
  669: {},
  671: { T: 1 },
  672: { T: -1 },
  673: { T: 1 },
  674: { T: -1 },
  675: {},
  676: {},
  677: {},
  678: {},
  679: {},
  680: {},
  681: {},
  1024: {},
  1025: {},
  1026: { T: 1 },
  1027: { T: -1 },
  1028: { T: 1 },
  1029: { T: -1 },
  1030: {},
  1031: { T: 1 },
  1032: { T: -1 },
  1033: { T: 1 },
  1034: { T: -1 },
  1035: {},
  1036: {},
  1037: {},
  1038: { T: 1 },
  1039: { T: -1 },
  1040: {},
  1041: { T: 1 },
  1042: { T: -1 },
  1043: {},
  1044: {},
  1045: {},
  1046: { T: 1 },
  1047: { T: -1 },
  1048: { T: 1 },
  1049: { T: -1 },
  1050: {},
  1051: { T: 1 },
  1052: { T: 1 },
  1053: { f: kx },
  1054: { T: 1 },
  1055: {},
  1056: { T: 1 },
  1057: { T: -1 },
  1058: { T: 1 },
  1059: { T: -1 },
  1061: {},
  1062: { T: 1 },
  1063: { T: -1 },
  1064: { T: 1 },
  1065: { T: -1 },
  1066: { T: 1 },
  1067: { T: -1 },
  1068: { T: 1 },
  1069: { T: -1 },
  1070: { T: 1 },
  1071: { T: -1 },
  1072: { T: 1 },
  1073: { T: -1 },
  1075: { T: 1 },
  1076: { T: -1 },
  1077: { T: 1 },
  1078: { T: -1 },
  1079: { T: 1 },
  1080: { T: -1 },
  1081: { T: 1 },
  1082: { T: -1 },
  1083: { T: 1 },
  1084: { T: -1 },
  1085: {},
  1086: { T: 1 },
  1087: { T: -1 },
  1088: { T: 1 },
  1089: { T: -1 },
  1090: { T: 1 },
  1091: { T: -1 },
  1092: { T: 1 },
  1093: { T: -1 },
  1094: { T: 1 },
  1095: { T: -1 },
  1096: {},
  1097: { T: 1 },
  1098: {},
  1099: { T: -1 },
  1100: { T: 1 },
  1101: { T: -1 },
  1102: {},
  1103: {},
  1104: {},
  1105: {},
  1111: {},
  1112: {},
  1113: { T: 1 },
  1114: { T: -1 },
  1115: { T: 1 },
  1116: { T: -1 },
  1117: {},
  1118: { T: 1 },
  1119: { T: -1 },
  1120: { T: 1 },
  1121: { T: -1 },
  1122: { T: 1 },
  1123: { T: -1 },
  1124: { T: 1 },
  1125: { T: -1 },
  1126: {},
  1128: { T: 1 },
  1129: { T: -1 },
  1130: {},
  1131: { T: 1 },
  1132: { T: -1 },
  1133: { T: 1 },
  1134: { T: -1 },
  1135: { T: 1 },
  1136: { T: -1 },
  1137: { T: 1 },
  1138: { T: -1 },
  1139: { T: 1 },
  1140: { T: -1 },
  1141: {},
  1142: { T: 1 },
  1143: { T: -1 },
  1144: { T: 1 },
  1145: { T: -1 },
  1146: {},
  1147: { T: 1 },
  1148: { T: -1 },
  1149: { T: 1 },
  1150: { T: -1 },
  1152: { T: 1 },
  1153: { T: -1 },
  1154: { T: -1 },
  1155: { T: -1 },
  1156: { T: -1 },
  1157: { T: 1 },
  1158: { T: -1 },
  1159: { T: 1 },
  1160: { T: -1 },
  1161: { T: 1 },
  1162: { T: -1 },
  1163: { T: 1 },
  1164: { T: -1 },
  1165: { T: 1 },
  1166: { T: -1 },
  1167: { T: 1 },
  1168: { T: -1 },
  1169: { T: 1 },
  1170: { T: -1 },
  1171: {},
  1172: { T: 1 },
  1173: { T: -1 },
  1177: {},
  1178: { T: 1 },
  1180: {},
  1181: {},
  1182: {},
  2048: { T: 1 },
  2049: { T: -1 },
  2050: {},
  2051: { T: 1 },
  2052: { T: -1 },
  2053: {},
  2054: {},
  2055: { T: 1 },
  2056: { T: -1 },
  2057: { T: 1 },
  2058: { T: -1 },
  2060: {},
  2067: {},
  2068: { T: 1 },
  2069: { T: -1 },
  2070: {},
  2071: {},
  2072: { T: 1 },
  2073: { T: -1 },
  2075: {},
  2076: {},
  2077: { T: 1 },
  2078: { T: -1 },
  2079: {},
  2080: { T: 1 },
  2081: { T: -1 },
  2082: {},
  2083: { T: 1 },
  2084: { T: -1 },
  2085: { T: 1 },
  2086: { T: -1 },
  2087: { T: 1 },
  2088: { T: -1 },
  2089: { T: 1 },
  2090: { T: -1 },
  2091: {},
  2092: {},
  2093: { T: 1 },
  2094: { T: -1 },
  2095: {},
  2096: { T: 1 },
  2097: { T: -1 },
  2098: { T: 1 },
  2099: { T: -1 },
  2100: { T: 1 },
  2101: { T: -1 },
  2102: {},
  2103: { T: 1 },
  2104: { T: -1 },
  2105: {},
  2106: { T: 1 },
  2107: { T: -1 },
  2108: {},
  2109: { T: 1 },
  2110: { T: -1 },
  2111: { T: 1 },
  2112: { T: -1 },
  2113: { T: 1 },
  2114: { T: -1 },
  2115: {},
  2116: {},
  2117: {},
  2118: { T: 1 },
  2119: { T: -1 },
  2120: {},
  2121: { T: 1 },
  2122: { T: -1 },
  2123: { T: 1 },
  2124: { T: -1 },
  2125: {},
  2126: { T: 1 },
  2127: { T: -1 },
  2128: {},
  2129: { T: 1 },
  2130: { T: -1 },
  2131: { T: 1 },
  2132: { T: -1 },
  2133: { T: 1 },
  2134: {},
  2135: {},
  2136: {},
  2137: { T: 1 },
  2138: { T: -1 },
  2139: { T: 1 },
  2140: { T: -1 },
  2141: {},
  3072: {},
  3073: {},
  4096: { T: 1 },
  4097: { T: -1 },
  5002: { T: 1 },
  5003: { T: -1 },
  5081: { T: 1 },
  5082: { T: -1 },
  5083: {},
  5084: { T: 1 },
  5085: { T: -1 },
  5086: { T: 1 },
  5087: { T: -1 },
  5088: {},
  5089: {},
  5090: {},
  5092: { T: 1 },
  5093: { T: -1 },
  5094: {},
  5095: { T: 1 },
  5096: { T: -1 },
  5097: {},
  5099: {},
  65535: { n: "" },
};
function re(e, r, t, n) {
  var a = r;
  if (!isNaN(a)) {
    var i = n || (t || []).length || 0,
      s = e.next(4);
    (s.write_shift(2, a), s.write_shift(2, i), i > 0 && s0(t) && e.push(t));
  }
}
function y2(e, r, t, n) {
  var a = (t || []).length || 0;
  if (a <= 8224) return re(e, r, t, a);
  var i = r;
  if (!isNaN(i)) {
    for (
      var s = t.parts || [], l = 0, o = 0, f = 0;
      f + (s[l] || 8224) <= 8224;
    )
      ((f += s[l] || 8224), l++);
    var c = e.next(4);
    for (
      c.write_shift(2, i),
        c.write_shift(2, f),
        e.push(t.slice(o, o + f)),
        o += f;
      o < a;
    ) {
      for (
        c = e.next(4), c.write_shift(2, 60), f = 0;
        f + (s[l] || 8224) <= 8224;
      )
        ((f += s[l] || 8224), l++);
      (c.write_shift(2, f), e.push(t.slice(o, o + f)), (o += f));
    }
  }
}
function yn(e, r, t) {
  return (
    e || (e = H(7)),
    e.write_shift(2, r),
    e.write_shift(2, t),
    e.write_shift(2, 0),
    e.write_shift(1, 0),
    e
  );
}
function b2(e, r, t, n) {
  var a = H(9);
  return (yn(a, e, r), ks(t, n || "b", a), a);
}
function F2(e, r, t) {
  var n = H(8 + 2 * t.length);
  return (
    yn(n, e, r),
    n.write_shift(1, t.length),
    n.write_shift(t.length, t, "sbcs"),
    n.l < n.length ? n.slice(0, n.l) : n
  );
}
function C2(e, r, t, n) {
  if (r.v != null)
    switch (r.t) {
      case "d":
      case "n":
        var a = r.t == "d" ? yt(At(r.v)) : r.v;
        a == (a | 0) && a >= 0 && a < 65536
          ? re(e, 2, Vu(t, n, a))
          : re(e, 3, Wu(t, n, a));
        return;
      case "b":
      case "e":
        re(e, 5, b2(t, n, r.v, r.t));
        return;
      case "s":
      case "str":
        re(e, 4, F2(t, n, (r.v || "").slice(0, 255)));
        return;
    }
  re(e, 1, yn(null, t, n));
}
function D2(e, r, t, n) {
  var a = Array.isArray(r),
    i = He(r["!ref"] || "A1"),
    s,
    l = "",
    o = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (n.WTF)
      throw new Error(
        "Range " + (r["!ref"] || "A1") + " exceeds format limit A1:IV16384",
      );
    ((i.e.c = Math.min(i.e.c, 255)),
      (i.e.r = Math.min(i.e.c, 16383)),
      (s = Qe(i)));
  }
  for (var f = i.s.r; f <= i.e.r; ++f) {
    l = ct(f);
    for (var c = i.s.c; c <= i.e.c; ++c) {
      (f === i.s.r && (o[c] = mt(c)), (s = o[c] + l));
      var x = a ? (r[f] || [])[c] : r[s];
      x && C2(e, x, f, c);
    }
  }
}
function k2(e, r) {
  for (var t = r || {}, n = St(), a = 0, i = 0; i < e.SheetNames.length; ++i)
    e.SheetNames[i] == t.sheet && (a = i);
  if (a == 0 && t.sheet && e.SheetNames[0] != t.sheet)
    throw new Error("Sheet not found: " + t.sheet);
  return (
    re(n, t.biff == 4 ? 1033 : t.biff == 3 ? 521 : 9, h0(e, 16, t)),
    D2(n, e.Sheets[e.SheetNames[a]], a, t),
    re(n, 10),
    n.end()
  );
}
function O2(e, r, t) {
  re(e, 49, Su({ sz: 12, name: "Arial" }, t));
}
function I2(e, r, t) {
  r &&
    [
      [5, 8],
      [23, 26],
      [41, 44],
      [50, 392],
    ].forEach(function (n) {
      for (var a = n[0]; a <= n[1]; ++a)
        r[a] != null && re(e, 1054, Fu(a, r[a], t));
    });
}
function R2(e, r) {
  var t = H(19);
  (t.write_shift(4, 2151),
    t.write_shift(4, 0),
    t.write_shift(4, 0),
    t.write_shift(2, 3),
    t.write_shift(1, 1),
    t.write_shift(4, 0),
    re(e, 2151, t),
    (t = H(39)),
    t.write_shift(4, 2152),
    t.write_shift(4, 0),
    t.write_shift(4, 0),
    t.write_shift(2, 3),
    t.write_shift(1, 0),
    t.write_shift(4, 0),
    t.write_shift(2, 1),
    t.write_shift(4, 4),
    t.write_shift(2, 0),
    Rs(He(r["!ref"] || "A1"), t),
    t.write_shift(4, 4),
    re(e, 2152, t));
}
function N2(e, r) {
  for (var t = 0; t < 16; ++t) re(e, 224, ii({ numFmtId: 0, style: !0 }, 0, r));
  r.cellXfs.forEach(function (n) {
    re(e, 224, ii(n, 0, r));
  });
}
function P2(e, r) {
  for (var t = 0; t < r["!links"].length; ++t) {
    var n = r["!links"][t];
    (re(e, 440, Pu(n)), n[1].Tooltip && re(e, 2048, Lu(n)));
  }
  delete r["!links"];
}
function L2(e, r) {
  if (r) {
    var t = 0;
    r.forEach(function (n, a) {
      ++t <= 256 && n && re(e, 125, Uu(ga(a, n), a));
    });
  }
}
function B2(e, r, t, n, a) {
  var i = 16 + mr(a.cellXfs, r, a);
  if (r.v == null && !r.bf) {
    re(e, 513, br(t, n, i));
    return;
  }
  if (r.bf) re(e, 6, ld(r, t, n, a, i));
  else
    switch (r.t) {
      case "d":
      case "n":
        var s = r.t == "d" ? yt(At(r.v)) : r.v;
        re(e, 515, Ou(t, n, s, i));
        break;
      case "b":
      case "e":
        re(e, 517, ku(t, n, r.v, i, a, r.t));
        break;
      case "s":
      case "str":
        if (a.bookSST) {
          var l = m0(a.Strings, r.v, a.revStrings);
          re(e, 253, yu(t, n, l, i));
        } else re(e, 516, bu(t, n, (r.v || "").slice(0, 255), i, a));
        break;
      default:
        re(e, 513, br(t, n, i));
    }
}
function M2(e, r, t) {
  var n = St(),
    a = t.SheetNames[e],
    i = t.Sheets[a] || {},
    s = (t || {}).Workbook || {},
    l = (s.Sheets || [])[e] || {},
    o = Array.isArray(i),
    f = r.biff == 8,
    c,
    x = "",
    h = [],
    d = He(i["!ref"] || "A1"),
    m = f ? 65536 : 16384;
  if (d.e.c > 255 || d.e.r >= m) {
    if (r.WTF)
      throw new Error(
        "Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384",
      );
    ((d.e.c = Math.min(d.e.c, 255)), (d.e.r = Math.min(d.e.c, m - 1)));
  }
  (re(n, 2057, h0(t, 16, r)),
    re(n, 13, Rt(1)),
    re(n, 12, Rt(100)),
    re(n, 15, Tt(!0)),
    re(n, 17, Tt(!1)),
    re(n, 16, yr(0.001)),
    re(n, 95, Tt(!0)),
    re(n, 42, Tt(!1)),
    re(n, 43, Tt(!1)),
    re(n, 130, Rt(1)),
    re(n, 128, Du()),
    re(n, 131, Tt(!1)),
    re(n, 132, Tt(!1)),
    f && L2(n, i["!cols"]),
    re(n, 512, Cu(d, r)),
    f && (i["!links"] = []));
  for (var u = d.s.r; u <= d.e.r; ++u) {
    x = ct(u);
    for (var v = d.s.c; v <= d.e.c; ++v) {
      (u === d.s.r && (h[v] = mt(v)), (c = h[v] + x));
      var T = o ? (i[u] || [])[v] : i[c];
      T && (B2(n, T, u, v, r), f && T.l && i["!links"].push([c, T.l]));
    }
  }
  var y = l.CodeName || l.name || a;
  return (
    f && re(n, 574, wu((s.Views || [])[0])),
    f && (i["!merges"] || []).length && re(n, 229, Nu(i["!merges"])),
    f && P2(n, i),
    re(n, 442, Is(y)),
    f && R2(n, i),
    re(n, 10),
    n.end()
  );
}
function U2(e, r, t) {
  var n = St(),
    a = (e || {}).Workbook || {},
    i = a.Sheets || [],
    s = a.WBProps || {},
    l = t.biff == 8,
    o = t.biff == 5;
  if (
    (re(n, 2057, h0(e, 5, t)),
    t.bookType == "xla" && re(n, 135),
    re(n, 225, l ? Rt(1200) : null),
    re(n, 193, cu(2)),
    o && re(n, 191),
    o && re(n, 192),
    re(n, 226),
    re(n, 92, _u("SheetJS", t)),
    re(n, 66, Rt(l ? 1200 : 1252)),
    l && re(n, 353, Rt(0)),
    l && re(n, 448),
    re(n, 317, Hu(e.SheetNames.length)),
    l && e.vbaraw && re(n, 211),
    l && e.vbaraw)
  ) {
    var f = s.CodeName || "ThisWorkbook";
    re(n, 442, Is(f));
  }
  (re(n, 156, Rt(17)),
    re(n, 25, Tt(!1)),
    re(n, 18, Tt(!1)),
    re(n, 19, Rt(0)),
    l && re(n, 431, Tt(!1)),
    l && re(n, 444, Rt(0)),
    re(n, 61, Eu()),
    re(n, 64, Tt(!1)),
    re(n, 141, Rt(0)),
    re(n, 34, Tt(Yx(e) == "true")),
    re(n, 14, Tt(!0)),
    l && re(n, 439, Tt(!1)),
    re(n, 218, Rt(0)),
    O2(n, e, t),
    I2(n, e.SSF, t),
    N2(n, t),
    l && re(n, 352, Tt(!1)));
  var c = n.end(),
    x = St();
  (l && re(x, 140, Bu()),
    l && t.Strings && y2(x, 252, Au(t.Strings)),
    re(x, 10));
  var h = x.end(),
    d = St(),
    m = 0,
    u = 0;
  for (u = 0; u < e.SheetNames.length; ++u)
    m += (l ? 12 : 11) + (l ? 2 : 1) * e.SheetNames[u].length;
  var v = c.length + m + h.length;
  for (u = 0; u < e.SheetNames.length; ++u) {
    var T = i[u] || {};
    (re(
      d,
      133,
      Tu({ pos: v, hs: T.Hidden || 0, dt: 0, name: e.SheetNames[u] }, t),
    ),
      (v += r[u].length));
  }
  var y = d.end();
  if (m != y.length) throw new Error("BS8 " + m + " != " + y.length);
  var b = [];
  return (
    c.length && b.push(c),
    y.length && b.push(y),
    h.length && b.push(h),
    ft(b)
  );
}
function H2(e, r) {
  var t = r || {},
    n = [];
  (e && !e.SSF && (e.SSF = bt(Xe)),
    e &&
      e.SSF &&
      (da(),
      ha(e.SSF),
      (t.revssf = xa(e.SSF)),
      (t.revssf[e.SSF[65535]] = 0),
      (t.ssf = e.SSF)),
    (t.Strings = []),
    (t.Strings.Count = 0),
    (t.Strings.Unique = 0),
    g0(t),
    (t.cellXfs = []),
    mr(t.cellXfs, {}, { revssf: { General: 0 } }),
    e.Props || (e.Props = {}));
  for (var a = 0; a < e.SheetNames.length; ++a) n[n.length] = M2(a, t, e);
  return (n.unshift(U2(e, n, t)), ft(n));
}
function il(e, r) {
  for (var t = 0; t <= e.SheetNames.length; ++t) {
    var n = e.Sheets[e.SheetNames[t]];
    if (!(!n || !n["!ref"])) {
      var a = Ot(n["!ref"]);
      a.e.c > 255 &&
        typeof console < "u" &&
        console.error &&
        console.error(
          "Worksheet '" +
            e.SheetNames[t] +
            "' extends beyond column IV (255).  Data may be lost.",
        );
    }
  }
  var i = r || {};
  switch (i.biff || 2) {
    case 8:
    case 5:
      return H2(e, r);
    case 4:
    case 3:
    case 2:
      return k2(e, r);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function W2(e, r, t, n) {
  for (var a = e["!merges"] || [], i = [], s = r.s.c; s <= r.e.c; ++s) {
    for (var l = 0, o = 0, f = 0; f < a.length; ++f)
      if (!(a[f].s.r > t || a[f].s.c > s) && !(a[f].e.r < t || a[f].e.c < s)) {
        if (a[f].s.r < t || a[f].s.c < s) {
          l = -1;
          break;
        }
        ((l = a[f].e.r - a[f].s.r + 1), (o = a[f].e.c - a[f].s.c + 1));
        break;
      }
    if (!(l < 0)) {
      var c = Be({ r: t, c: s }),
        x = n.dense ? (e[t] || [])[s] : e[c],
        h = (x && x.v != null && (x.h || gc(x.w || (nr(x), x.w) || ""))) || "",
        d = {};
      (l > 1 && (d.rowspan = l),
        o > 1 && (d.colspan = o),
        n.editable
          ? (h = '<span contenteditable="true">' + h + "</span>")
          : x &&
            ((d["data-t"] = (x && x.t) || "z"),
            x.v != null && (d["data-v"] = x.v),
            x.z != null && (d["data-z"] = x.z),
            x.l &&
              (x.l.Target || "#").charAt(0) != "#" &&
              (h = '<a href="' + x.l.Target + '">' + h + "</a>")),
        (d.id = (n.id || "sjs") + "-" + c),
        i.push(te("td", h, d)));
    }
  }
  var m = "<tr>";
  return m + i.join("") + "</tr>";
}
var V2 =
    '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>',
  G2 = "</body></html>";
function Y2(e, r, t) {
  var n = [];
  return n.join("") + "<table" + (t && t.id ? ' id="' + t.id + '"' : "") + ">";
}
function sl(e, r) {
  var t = r || {},
    n = t.header != null ? t.header : V2,
    a = t.footer != null ? t.footer : G2,
    i = [n],
    s = Ot(e["!ref"]);
  ((t.dense = Array.isArray(e)), i.push(Y2(e, s, t)));
  for (var l = s.s.r; l <= s.e.r; ++l) i.push(W2(e, s, l, t));
  return (i.push("</table>" + a), i.join(""));
}
function ll(e, r, t) {
  var n = t || {},
    a = 0,
    i = 0;
  if (n.origin != null)
    if (typeof n.origin == "number") a = n.origin;
    else {
      var s = typeof n.origin == "string" ? rt(n.origin) : n.origin;
      ((a = s.r), (i = s.c));
    }
  var l = r.getElementsByTagName("tr"),
    o = Math.min(n.sheetRows || 1e7, l.length),
    f = { s: { r: 0, c: 0 }, e: { r: a, c: i } };
  if (e["!ref"]) {
    var c = Ot(e["!ref"]);
    ((f.s.r = Math.min(f.s.r, c.s.r)),
      (f.s.c = Math.min(f.s.c, c.s.c)),
      (f.e.r = Math.max(f.e.r, c.e.r)),
      (f.e.c = Math.max(f.e.c, c.e.c)),
      a == -1 && (f.e.r = a = c.e.r + 1));
  }
  var x = [],
    h = 0,
    d = e["!rows"] || (e["!rows"] = []),
    m = 0,
    u = 0,
    v = 0,
    T = 0,
    y = 0,
    b = 0;
  for (e["!cols"] || (e["!cols"] = []); m < l.length && u < o; ++m) {
    var D = l[m];
    if (hi(D)) {
      if (n.display) continue;
      d[u] = { hidden: !0 };
    }
    var L = D.children;
    for (v = T = 0; v < L.length; ++v) {
      var U = L[v];
      if (!(n.display && hi(U))) {
        var w = U.hasAttribute("data-v")
            ? U.getAttribute("data-v")
            : U.hasAttribute("v")
              ? U.getAttribute("v")
              : Ec(U.innerHTML),
          F = U.getAttribute("data-z") || U.getAttribute("z");
        for (h = 0; h < x.length; ++h) {
          var k = x[h];
          k.s.c == T + i &&
            k.s.r < u + a &&
            u + a <= k.e.r &&
            ((T = k.e.c + 1 - i), (h = -1));
        }
        ((b = +U.getAttribute("colspan") || 1),
          ((y = +U.getAttribute("rowspan") || 1) > 1 || b > 1) &&
            x.push({
              s: { r: u + a, c: T + i },
              e: { r: u + a + (y || 1) - 1, c: T + i + (b || 1) - 1 },
            }));
        var W = { t: "s", v: w },
          G = U.getAttribute("data-t") || U.getAttribute("t") || "";
        (w != null &&
          (w.length == 0
            ? (W.t = G || "z")
            : n.raw ||
              w.trim().length == 0 ||
              G == "s" ||
              (w === "TRUE"
                ? (W = { t: "b", v: !0 })
                : w === "FALSE"
                  ? (W = { t: "b", v: !1 })
                  : isNaN(er(w))
                    ? isNaN(xn(w).getDate()) ||
                      ((W = { t: "d", v: At(w) }),
                      n.cellDates || (W = { t: "n", v: yt(W.v) }),
                      (W.z = n.dateNF || Xe[14]))
                    : (W = { t: "n", v: er(w) }))),
          W.z === void 0 && F != null && (W.z = F));
        var Y = "",
          ae = U.getElementsByTagName("A");
        if (ae && ae.length)
          for (
            var Ae = 0;
            Ae < ae.length &&
            !(
              ae[Ae].hasAttribute("href") &&
              ((Y = ae[Ae].getAttribute("href")), Y.charAt(0) != "#")
            );
            ++Ae
          );
        (Y && Y.charAt(0) != "#" && (W.l = { Target: Y }),
          n.dense
            ? (e[u + a] || (e[u + a] = []), (e[u + a][T + i] = W))
            : (e[Be({ c: T + i, r: u + a })] = W),
          f.e.c < T + i && (f.e.c = T + i),
          (T += b));
      }
    }
    ++u;
  }
  return (
    x.length && (e["!merges"] = (e["!merges"] || []).concat(x)),
    (f.e.r = Math.max(f.e.r, u - 1 + a)),
    (e["!ref"] = Qe(f)),
    u >= o && (e["!fullref"] = Qe(((f.e.r = l.length - m + u - 1 + a), f))),
    e
  );
}
function fl(e, r) {
  var t = r || {},
    n = t.dense ? [] : {};
  return ll(n, e, r);
}
function $2(e, r) {
  return Cr(fl(e, r), r);
}
function hi(e) {
  var r = "",
    t = z2(e);
  return (
    t && (r = t(e).getPropertyValue("display")),
    r || (r = e.style && e.style.display),
    r === "none"
  );
}
function z2(e) {
  return e.ownerDocument.defaultView &&
    typeof e.ownerDocument.defaultView.getComputedStyle == "function"
    ? e.ownerDocument.defaultView.getComputedStyle
    : typeof getComputedStyle == "function"
      ? getComputedStyle
      : null;
}
var X2 = (function () {
    var e = [
        "<office:master-styles>",
        '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
        "<style:header/>",
        '<style:header-left style:display="false"/>',
        "<style:footer/>",
        '<style:footer-left style:display="false"/>',
        "</style:master-page>",
        "</office:master-styles>",
      ].join(""),
      r =
        "<office:document-styles " +
        vn({
          "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
          "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
          "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
          "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
          "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
          "xmlns:fo":
            "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
          "xmlns:xlink": "http://www.w3.org/1999/xlink",
          "xmlns:dc": "http://purl.org/dc/elements/1.1/",
          "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
          "xmlns:svg":
            "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
          "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
          "office:version": "1.2",
        }) +
        ">" +
        e +
        "</office:document-styles>";
    return function () {
      return Je + r;
    };
  })(),
  di = (function () {
    var e = function (i) {
        return Le(i)
          .replace(/  +/g, function (s) {
            return '<text:s text:c="' + s.length + '"/>';
          })
          .replace(/\t/g, "<text:tab/>")
          .replace(/\n/g, "</text:p><text:p>")
          .replace(/^ /, "<text:s/>")
          .replace(/ $/, "<text:s/>");
      },
      r = `          <table:table-cell />
`,
      t = `          <table:covered-table-cell/>
`,
      n = function (i, s, l) {
        var o = [];
        o.push(
          '      <table:table table:name="' +
            Le(s.SheetNames[l]) +
            `" table:style-name="ta1">
`,
        );
        var f = 0,
          c = 0,
          x = Ot(i["!ref"] || "A1"),
          h = i["!merges"] || [],
          d = 0,
          m = Array.isArray(i);
        if (i["!cols"])
          for (c = 0; c <= x.e.c; ++c)
            o.push(
              "        <table:table-column" +
                (i["!cols"][c]
                  ? ' table:style-name="co' + i["!cols"][c].ods + '"'
                  : "") +
                `></table:table-column>
`,
            );
        var u = "",
          v = i["!rows"] || [];
        for (f = 0; f < x.s.r; ++f)
          ((u = v[f] ? ' table:style-name="ro' + v[f].ods + '"' : ""),
            o.push(
              "        <table:table-row" +
                u +
                `></table:table-row>
`,
            ));
        for (; f <= x.e.r; ++f) {
          for (
            u = v[f] ? ' table:style-name="ro' + v[f].ods + '"' : "",
              o.push(
                "        <table:table-row" +
                  u +
                  `>
`,
              ),
              c = 0;
            c < x.s.c;
            ++c
          )
            o.push(r);
          for (; c <= x.e.c; ++c) {
            var T = !1,
              y = {},
              b = "";
            for (d = 0; d != h.length; ++d)
              if (
                !(h[d].s.c > c) &&
                !(h[d].s.r > f) &&
                !(h[d].e.c < c) &&
                !(h[d].e.r < f)
              ) {
                ((h[d].s.c != c || h[d].s.r != f) && (T = !0),
                  (y["table:number-columns-spanned"] = h[d].e.c - h[d].s.c + 1),
                  (y["table:number-rows-spanned"] = h[d].e.r - h[d].s.r + 1));
                break;
              }
            if (T) {
              o.push(t);
              continue;
            }
            var D = Be({ r: f, c }),
              L = m ? (i[f] || [])[c] : i[D];
            if (
              L &&
              L.f &&
              ((y["table:formula"] = Le(dd(L.f))),
              L.F && L.F.slice(0, D.length) == D)
            ) {
              var U = Ot(L.F);
              ((y["table:number-matrix-columns-spanned"] = U.e.c - U.s.c + 1),
                (y["table:number-matrix-rows-spanned"] = U.e.r - U.s.r + 1));
            }
            if (!L) {
              o.push(r);
              continue;
            }
            switch (L.t) {
              case "b":
                ((b = L.v ? "TRUE" : "FALSE"),
                  (y["office:value-type"] = "boolean"),
                  (y["office:boolean-value"] = L.v ? "true" : "false"));
                break;
              case "n":
                ((b = L.w || String(L.v || 0)),
                  (y["office:value-type"] = "float"),
                  (y["office:value"] = L.v || 0));
                break;
              case "s":
              case "str":
                ((b = L.v == null ? "" : L.v),
                  (y["office:value-type"] = "string"));
                break;
              case "d":
                ((b = L.w || At(L.v).toISOString()),
                  (y["office:value-type"] = "date"),
                  (y["office:date-value"] = At(L.v).toISOString()),
                  (y["table:style-name"] = "ce1"));
                break;
              default:
                o.push(r);
                continue;
            }
            var w = e(b);
            if (L.l && L.l.Target) {
              var F = L.l.Target;
              ((F = F.charAt(0) == "#" ? "#" + xd(F.slice(1)) : F),
                F.charAt(0) != "#" && !F.match(/^\w+:/) && (F = "../" + F),
                (w = te("text:a", w, {
                  "xlink:href": F.replace(/&/g, "&amp;"),
                })));
            }
            o.push(
              "          " +
                te("table:table-cell", te("text:p", w, {}), y) +
                `
`,
            );
          }
          o.push(`        </table:table-row>
`);
        }
        return (
          o.push(`      </table:table>
`),
          o.join("")
        );
      },
      a = function (i, s) {
        (i.push(` <office:automatic-styles>
`),
          i.push(`  <number:date-style style:name="N37" number:automatic-order="true">
`),
          i.push(`   <number:month number:style="long"/>
`),
          i.push(`   <number:text>/</number:text>
`),
          i.push(`   <number:day number:style="long"/>
`),
          i.push(`   <number:text>/</number:text>
`),
          i.push(`   <number:year/>
`),
          i.push(`  </number:date-style>
`));
        var l = 0;
        s.SheetNames.map(function (f) {
          return s.Sheets[f];
        }).forEach(function (f) {
          if (f && f["!cols"]) {
            for (var c = 0; c < f["!cols"].length; ++c)
              if (f["!cols"][c]) {
                var x = f["!cols"][c];
                if (x.width == null && x.wpx == null && x.wch == null) continue;
                (d0(x), (x.ods = l));
                var h = f["!cols"][c].wpx + "px";
                (i.push(
                  '  <style:style style:name="co' +
                    l +
                    `" style:family="table-column">
`,
                ),
                  i.push(
                    '   <style:table-column-properties fo:break-before="auto" style:column-width="' +
                      h +
                      `"/>
`,
                  ),
                  i.push(`  </style:style>
`),
                  ++l);
              }
          }
        });
        var o = 0;
        (s.SheetNames.map(function (f) {
          return s.Sheets[f];
        }).forEach(function (f) {
          if (f && f["!rows"]) {
            for (var c = 0; c < f["!rows"].length; ++c)
              if (f["!rows"][c]) {
                f["!rows"][c].ods = o;
                var x = f["!rows"][c].hpx + "px";
                (i.push(
                  '  <style:style style:name="ro' +
                    o +
                    `" style:family="table-row">
`,
                ),
                  i.push(
                    '   <style:table-row-properties fo:break-before="auto" style:row-height="' +
                      x +
                      `"/>
`,
                  ),
                  i.push(`  </style:style>
`),
                  ++o);
              }
          }
        }),
          i.push(`  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">
`),
          i.push(`   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>
`),
          i.push(`  </style:style>
`),
          i.push(`  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>
`),
          i.push(` </office:automatic-styles>
`));
      };
    return function (s, l) {
      var o = [Je],
        f = vn({
          "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
          "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
          "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
          "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
          "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
          "xmlns:fo":
            "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
          "xmlns:xlink": "http://www.w3.org/1999/xlink",
          "xmlns:dc": "http://purl.org/dc/elements/1.1/",
          "xmlns:meta": "urn:oasis:names:tc:opendocument:xmlns:meta:1.0",
          "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
          "xmlns:presentation":
            "urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
          "xmlns:svg":
            "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
          "xmlns:chart": "urn:oasis:names:tc:opendocument:xmlns:chart:1.0",
          "xmlns:dr3d": "urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0",
          "xmlns:math": "http://www.w3.org/1998/Math/MathML",
          "xmlns:form": "urn:oasis:names:tc:opendocument:xmlns:form:1.0",
          "xmlns:script": "urn:oasis:names:tc:opendocument:xmlns:script:1.0",
          "xmlns:ooo": "http://openoffice.org/2004/office",
          "xmlns:ooow": "http://openoffice.org/2004/writer",
          "xmlns:oooc": "http://openoffice.org/2004/calc",
          "xmlns:dom": "http://www.w3.org/2001/xml-events",
          "xmlns:xforms": "http://www.w3.org/2002/xforms",
          "xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
          "xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
          "xmlns:sheet": "urn:oasis:names:tc:opendocument:sh33tjs:1.0",
          "xmlns:rpt": "http://openoffice.org/2005/report",
          "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
          "xmlns:xhtml": "http://www.w3.org/1999/xhtml",
          "xmlns:grddl": "http://www.w3.org/2003/g/data-view#",
          "xmlns:tableooo": "http://openoffice.org/2009/table",
          "xmlns:drawooo": "http://openoffice.org/2010/draw",
          "xmlns:calcext":
            "urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0",
          "xmlns:loext":
            "urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0",
          "xmlns:field":
            "urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0",
          "xmlns:formx":
            "urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0",
          "xmlns:css3t": "http://www.w3.org/TR/css3-text/",
          "office:version": "1.2",
        }),
        c = vn({
          "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
          "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet",
        });
      (l.bookType == "fods"
        ? (o.push(
            "<office:document" +
              f +
              c +
              `>
`,
          ),
          o.push(ws().replace(/office:document-meta/g, "office:meta")))
        : o.push(
            "<office:document-content" +
              f +
              `>
`,
          ),
        a(o, s),
        o.push(`  <office:body>
`),
        o.push(`    <office:spreadsheet>
`));
      for (var x = 0; x != s.SheetNames.length; ++x)
        o.push(n(s.Sheets[s.SheetNames[x]], s, x));
      return (
        o.push(`    </office:spreadsheet>
`),
        o.push(`  </office:body>
`),
        l.bookType == "fods"
          ? o.push("</office:document>")
          : o.push("</office:document-content>"),
        o.join("")
      );
    };
  })();
function ol(e, r) {
  if (r.bookType == "fods") return di(e, r);
  var t = r0(),
    n = "",
    a = [],
    i = [];
  return (
    (n = "mimetype"),
    Se(t, n, "application/vnd.oasis.opendocument.spreadsheet"),
    (n = "content.xml"),
    Se(t, n, di(e, r)),
    a.push([n, "text/xml"]),
    i.push([n, "ContentFile"]),
    (n = "styles.xml"),
    Se(t, n, X2(e, r)),
    a.push([n, "text/xml"]),
    i.push([n, "StylesFile"]),
    (n = "meta.xml"),
    Se(t, n, Je + ws()),
    a.push([n, "text/xml"]),
    i.push([n, "MetadataFile"]),
    (n = "manifest.rdf"),
    Se(t, n, iu(i)),
    a.push([n, "application/rdf+xml"]),
    (n = "META-INF/manifest.xml"),
    Se(t, n, nu(a)),
    t
  );
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */ function ia(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function K2(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : Ht(pn(e));
}
function j2(e, r) {
  e: for (var t = 0; t <= e.length - r.length; ++t) {
    for (var n = 0; n < r.length; ++n) if (e[t + n] != r[n]) continue e;
    return !0;
  }
  return !1;
}
function xr(e) {
  var r = e.reduce(function (a, i) {
      return a + i.length;
    }, 0),
    t = new Uint8Array(r),
    n = 0;
  return (
    e.forEach(function (a) {
      (t.set(a, n), (n += a.length));
    }),
    t
  );
}
function Q2(e, r, t) {
  var n =
      Math.floor(t == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(t))) + 6176 - 20,
    a = t / Math.pow(10, n - 6176);
  ((e[r + 15] |= n >> 7), (e[r + 14] |= (n & 127) << 1));
  for (var i = 0; a >= 1; ++i, a /= 256) e[r + i] = a & 255;
  e[r + 15] |= t >= 0 ? 0 : 128;
}
function mn(e, r) {
  var t = r ? r[0] : 0,
    n = e[t] & 127;
  e: if (
    e[t++] >= 128 &&
    ((n |= (e[t] & 127) << 7),
    e[t++] < 128 ||
      ((n |= (e[t] & 127) << 14), e[t++] < 128) ||
      ((n |= (e[t] & 127) << 21), e[t++] < 128) ||
      ((n += (e[t] & 127) * Math.pow(2, 28)), ++t, e[t++] < 128) ||
      ((n += (e[t] & 127) * Math.pow(2, 35)), ++t, e[t++] < 128) ||
      ((n += (e[t] & 127) * Math.pow(2, 42)), ++t, e[t++] < 128))
  )
    break e;
  return (r && (r[0] = t), n);
}
function Ne(e) {
  var r = new Uint8Array(7);
  r[0] = e & 127;
  var t = 1;
  e: if (e > 127) {
    if (
      ((r[t - 1] |= 128),
      (r[t] = (e >> 7) & 127),
      ++t,
      e <= 16383 ||
        ((r[t - 1] |= 128), (r[t] = (e >> 14) & 127), ++t, e <= 2097151) ||
        ((r[t - 1] |= 128), (r[t] = (e >> 21) & 127), ++t, e <= 268435455) ||
        ((r[t - 1] |= 128),
        (r[t] = ((e / 256) >>> 21) & 127),
        ++t,
        e <= 34359738367) ||
        ((r[t - 1] |= 128),
        (r[t] = ((e / 65536) >>> 21) & 127),
        ++t,
        e <= 4398046511103))
    )
      break e;
    ((r[t - 1] |= 128), (r[t] = ((e / 16777216) >>> 21) & 127), ++t);
  }
  return r.slice(0, t);
}
function $r(e) {
  var r = 0,
    t = e[r] & 127;
  e: if (e[r++] >= 128) {
    if (
      ((t |= (e[r] & 127) << 7),
      e[r++] < 128 ||
        ((t |= (e[r] & 127) << 14), e[r++] < 128) ||
        ((t |= (e[r] & 127) << 21), e[r++] < 128))
    )
      break e;
    t |= (e[r] & 127) << 28;
  }
  return t;
}
function Ze(e) {
  for (var r = [], t = [0]; t[0] < e.length;) {
    var n = t[0],
      a = mn(e, t),
      i = a & 7;
    a = Math.floor(a / 8);
    var s = 0,
      l;
    if (a == 0) break;
    switch (i) {
      case 0:
        {
          for (var o = t[0]; e[t[0]++] >= 128;);
          l = e.slice(o, t[0]);
        }
        break;
      case 5:
        ((s = 4), (l = e.slice(t[0], t[0] + s)), (t[0] += s));
        break;
      case 1:
        ((s = 8), (l = e.slice(t[0], t[0] + s)), (t[0] += s));
        break;
      case 2:
        ((s = mn(e, t)), (l = e.slice(t[0], t[0] + s)), (t[0] += s));
        break;
      case 3:
      case 4:
      default:
        throw new Error(
          "PB Type "
            .concat(i, " for Field ")
            .concat(a, " at offset ")
            .concat(n),
        );
    }
    var f = { data: l, type: i };
    r[a] == null ? (r[a] = [f]) : r[a].push(f);
  }
  return r;
}
function st(e) {
  var r = [];
  return (
    e.forEach(function (t, n) {
      t.forEach(function (a) {
        a.data &&
          (r.push(Ne(n * 8 + a.type)),
          a.type == 2 && r.push(Ne(a.data.length)),
          r.push(a.data));
      });
    }),
    xr(r)
  );
}
function Mt(e) {
  for (var r, t = [], n = [0]; n[0] < e.length;) {
    var a = mn(e, n),
      i = Ze(e.slice(n[0], n[0] + a));
    n[0] += a;
    var s = { id: $r(i[1][0].data), messages: [] };
    (i[2].forEach(function (l) {
      var o = Ze(l.data),
        f = $r(o[3][0].data);
      (s.messages.push({ meta: o, data: e.slice(n[0], n[0] + f) }),
        (n[0] += f));
    }),
      (r = i[3]) != null && r[0] && (s.merge = $r(i[3][0].data) >>> 0 > 0),
      t.push(s));
  }
  return t;
}
function Lr(e) {
  var r = [];
  return (
    e.forEach(function (t) {
      var n = [];
      ((n[1] = [{ data: Ne(t.id), type: 0 }]),
        (n[2] = []),
        t.merge != null && (n[3] = [{ data: Ne(+!!t.merge), type: 0 }]));
      var a = [];
      t.messages.forEach(function (s) {
        (a.push(s.data),
          (s.meta[3] = [{ type: 0, data: Ne(s.data.length) }]),
          n[2].push({ data: st(s.meta), type: 2 }));
      });
      var i = st(n);
      (r.push(Ne(i.length)),
        r.push(i),
        a.forEach(function (s) {
          return r.push(s);
        }));
    }),
    xr(r)
  );
}
function J2(e, r) {
  if (e != 0) throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var t = [0], n = mn(r, t), a = []; t[0] < r.length;) {
    var i = r[t[0]] & 3;
    if (i == 0) {
      var s = r[t[0]++] >> 2;
      if (s < 60) ++s;
      else {
        var l = s - 59;
        ((s = r[t[0]]),
          l > 1 && (s |= r[t[0] + 1] << 8),
          l > 2 && (s |= r[t[0] + 2] << 16),
          l > 3 && (s |= r[t[0] + 3] << 24),
          (s >>>= 0),
          s++,
          (t[0] += l));
      }
      (a.push(r.slice(t[0], t[0] + s)), (t[0] += s));
      continue;
    } else {
      var o = 0,
        f = 0;
      if (
        (i == 1
          ? ((f = ((r[t[0]] >> 2) & 7) + 4),
            (o = (r[t[0]++] & 224) << 3),
            (o |= r[t[0]++]))
          : ((f = (r[t[0]++] >> 2) + 1),
            i == 2
              ? ((o = r[t[0]] | (r[t[0] + 1] << 8)), (t[0] += 2))
              : ((o =
                  (r[t[0]] |
                    (r[t[0] + 1] << 8) |
                    (r[t[0] + 2] << 16) |
                    (r[t[0] + 3] << 24)) >>>
                  0),
                (t[0] += 4))),
        (a = [xr(a)]),
        o == 0)
      )
        throw new Error("Invalid offset 0");
      if (o > a[0].length) throw new Error("Invalid offset beyond length");
      if (f >= o)
        for (a.push(a[0].slice(-o)), f -= o; f >= a[a.length - 1].length;)
          (a.push(a[a.length - 1]), (f -= a[a.length - 1].length));
      a.push(a[0].slice(-o, -o + f));
    }
  }
  var c = xr(a);
  if (c.length != n)
    throw new Error("Unexpected length: ".concat(c.length, " != ").concat(n));
  return c;
}
function Ut(e) {
  for (var r = [], t = 0; t < e.length;) {
    var n = e[t++],
      a = e[t] | (e[t + 1] << 8) | (e[t + 2] << 16);
    ((t += 3), r.push(J2(n, e.slice(t, t + a))), (t += a));
  }
  if (t !== e.length) throw new Error("data is not a valid framed stream!");
  return xr(r);
}
function Br(e) {
  for (var r = [], t = 0; t < e.length;) {
    var n = Math.min(e.length - t, 268435455),
      a = new Uint8Array(4);
    r.push(a);
    var i = Ne(n),
      s = i.length;
    (r.push(i),
      n <= 60
        ? (s++, r.push(new Uint8Array([(n - 1) << 2])))
        : n <= 256
          ? ((s += 2), r.push(new Uint8Array([240, (n - 1) & 255])))
          : n <= 65536
            ? ((s += 3),
              r.push(
                new Uint8Array([244, (n - 1) & 255, ((n - 1) >> 8) & 255]),
              ))
            : n <= 16777216
              ? ((s += 4),
                r.push(
                  new Uint8Array([
                    248,
                    (n - 1) & 255,
                    ((n - 1) >> 8) & 255,
                    ((n - 1) >> 16) & 255,
                  ]),
                ))
              : n <= 4294967296 &&
                ((s += 5),
                r.push(
                  new Uint8Array([
                    252,
                    (n - 1) & 255,
                    ((n - 1) >> 8) & 255,
                    ((n - 1) >> 16) & 255,
                    ((n - 1) >>> 24) & 255,
                  ]),
                )),
      r.push(e.slice(t, t + n)),
      (s += n),
      (a[0] = 0),
      (a[1] = s & 255),
      (a[2] = (s >> 8) & 255),
      (a[3] = (s >> 16) & 255),
      (t += n));
  }
  return xr(r);
}
function Na(e, r) {
  var t = new Uint8Array(32),
    n = ia(t),
    a = 12,
    i = 0;
  switch (((t[0] = 5), e.t)) {
    case "n":
      ((t[1] = 2), Q2(t, a, e.v), (i |= 1), (a += 16));
      break;
    case "b":
      ((t[1] = 6), n.setFloat64(a, e.v ? 1 : 0, !0), (i |= 2), (a += 8));
      break;
    case "s":
      if (r.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      ((t[1] = 3), n.setUint32(a, r.indexOf(e.v), !0), (i |= 8), (a += 4));
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return (n.setUint32(8, i, !0), t.slice(0, a));
}
function Pa(e, r) {
  var t = new Uint8Array(32),
    n = ia(t),
    a = 12,
    i = 0;
  switch (((t[0] = 3), e.t)) {
    case "n":
      ((t[2] = 2), n.setFloat64(a, e.v, !0), (i |= 32), (a += 8));
      break;
    case "b":
      ((t[2] = 6), n.setFloat64(a, e.v ? 1 : 0, !0), (i |= 32), (a += 8));
      break;
    case "s":
      if (r.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      ((t[2] = 3), n.setUint32(a, r.indexOf(e.v), !0), (i |= 16), (a += 4));
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return (n.setUint32(4, i, !0), t.slice(0, a));
}
function sr(e) {
  var r = Ze(e);
  return mn(r[1][0].data);
}
function Z2(e, r, t) {
  var n, a, i, s;
  if (!((n = e[6]) != null && n[0]) || !((a = e[7]) != null && a[0]))
    throw "Mutation only works on post-BNC storages!";
  var l =
    (((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) &&
      $r(e[8][0].data) > 0) ||
    !1;
  if (l) throw "Math only works with normal offsets";
  for (
    var o = 0,
      f = ia(e[7][0].data),
      c = 0,
      x = [],
      h = ia(e[4][0].data),
      d = 0,
      m = [],
      u = 0;
    u < r.length;
    ++u
  ) {
    if (r[u] == null) {
      (f.setUint16(u * 2, 65535, !0), h.setUint16(u * 2, 65535));
      continue;
    }
    (f.setUint16(u * 2, c, !0), h.setUint16(u * 2, d, !0));
    var v, T;
    switch (typeof r[u]) {
      case "string":
        ((v = Na({ t: "s", v: r[u] }, t)), (T = Pa({ t: "s", v: r[u] }, t)));
        break;
      case "number":
        ((v = Na({ t: "n", v: r[u] }, t)), (T = Pa({ t: "n", v: r[u] }, t)));
        break;
      case "boolean":
        ((v = Na({ t: "b", v: r[u] }, t)), (T = Pa({ t: "b", v: r[u] }, t)));
        break;
      default:
        throw new Error("Unsupported value " + r[u]);
    }
    (x.push(v), (c += v.length), m.push(T), (d += T.length), ++o);
  }
  for (e[2][0].data = Ne(o); u < e[7][0].data.length / 2; ++u)
    (f.setUint16(u * 2, 65535, !0), h.setUint16(u * 2, 65535, !0));
  return ((e[6][0].data = xr(x)), (e[3][0].data = xr(m)), o);
}
function q2(e, r) {
  if (!r || !r.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var t = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 &&
    console.error("The Numbers writer currently writes only the first table");
  var n = Ot(t["!ref"]);
  n.s.r = n.s.c = 0;
  var a = !1;
  (n.e.c > 9 && ((a = !0), (n.e.c = 9)),
    n.e.r > 49 && ((a = !0), (n.e.r = 49)),
    a &&
      console.error(
        "The Numbers writer is currently limited to ".concat(Qe(n)),
      ));
  var i = sa(t, { range: n, header: 1 }),
    s = ["~Sh33tJ5~"];
  i.forEach(function (M) {
    return M.forEach(function (I) {
      typeof I == "string" && s.push(I);
    });
  });
  var l = {},
    o = [],
    f = Ue.read(r.numbers, { type: "base64" });
  (f.FileIndex.map(function (M, I) {
    return [M, f.FullPaths[I]];
  }).forEach(function (M) {
    var I = M[0],
      O = M[1];
    if (I.type == 2 && I.name.match(/\.iwa/)) {
      var X = I.content,
        de = Ut(X),
        ve = Mt(de);
      ve.forEach(function (he) {
        (o.push(he.id),
          (l[he.id] = {
            deps: [],
            location: O,
            type: $r(he.messages[0].meta[1][0].data),
          }));
      });
    }
  }),
    o.sort(function (M, I) {
      return M - I;
    }));
  var c = o
    .filter(function (M) {
      return M > 1;
    })
    .map(function (M) {
      return [M, Ne(M)];
    });
  f.FileIndex.map(function (M, I) {
    return [M, f.FullPaths[I]];
  }).forEach(function (M) {
    var I = M[0];
    if ((M[1], !!I.name.match(/\.iwa/))) {
      var O = Mt(Ut(I.content));
      O.forEach(function (X) {
        X.messages.forEach(function (de) {
          c.forEach(function (ve) {
            X.messages.some(function (he) {
              return $r(he.meta[1][0].data) != 11006 && j2(he.data, ve[1]);
            }) && l[ve[0]].deps.push(X.id);
          });
        });
      });
    }
  });
  for (
    var x = Ue.find(f, l[1].location), h = Mt(Ut(x.content)), d, m = 0;
    m < h.length;
    ++m
  ) {
    var u = h[m];
    u.id == 1 && (d = u);
  }
  var v = sr(Ze(d.messages[0].data)[1][0].data);
  for (
    x = Ue.find(f, l[v].location), h = Mt(Ut(x.content)), m = 0;
    m < h.length;
    ++m
  )
    ((u = h[m]), u.id == v && (d = u));
  for (
    v = sr(Ze(d.messages[0].data)[2][0].data),
      x = Ue.find(f, l[v].location),
      h = Mt(Ut(x.content)),
      m = 0;
    m < h.length;
    ++m
  )
    ((u = h[m]), u.id == v && (d = u));
  for (
    v = sr(Ze(d.messages[0].data)[2][0].data),
      x = Ue.find(f, l[v].location),
      h = Mt(Ut(x.content)),
      m = 0;
    m < h.length;
    ++m
  )
    ((u = h[m]), u.id == v && (d = u));
  var T = Ze(d.messages[0].data);
  {
    ((T[6][0].data = Ne(n.e.r + 1)), (T[7][0].data = Ne(n.e.c + 1)));
    var y = sr(T[46][0].data),
      b = Ue.find(f, l[y].location),
      D = Mt(Ut(b.content));
    {
      for (var L = 0; L < D.length && D[L].id != y; ++L);
      if (D[L].id != y) throw "Bad ColumnRowUIDMapArchive";
      var U = Ze(D[L].messages[0].data);
      ((U[1] = []), (U[2] = []), (U[3] = []));
      for (var w = 0; w <= n.e.c; ++w) {
        var F = [];
        ((F[1] = F[2] = [{ type: 0, data: Ne(w + 420690) }]),
          U[1].push({ type: 2, data: st(F) }),
          U[2].push({ type: 0, data: Ne(w) }),
          U[3].push({ type: 0, data: Ne(w) }));
      }
      ((U[4] = []), (U[5] = []), (U[6] = []));
      for (var k = 0; k <= n.e.r; ++k)
        ((F = []),
          (F[1] = F[2] = [{ type: 0, data: Ne(k + 726270) }]),
          U[4].push({ type: 2, data: st(F) }),
          U[5].push({ type: 0, data: Ne(k) }),
          U[6].push({ type: 0, data: Ne(k) }));
      D[L].messages[0].data = st(U);
    }
    ((b.content = Br(Lr(D))), (b.size = b.content.length), delete T[46]);
    var W = Ze(T[4][0].data);
    {
      W[7][0].data = Ne(n.e.r + 1);
      var G = Ze(W[1][0].data),
        Y = sr(G[2][0].data);
      ((b = Ue.find(f, l[Y].location)), (D = Mt(Ut(b.content))));
      {
        if (D[0].id != Y) throw "Bad HeaderStorageBucket";
        var ae = Ze(D[0].messages[0].data);
        for (k = 0; k < i.length; ++k) {
          var Ae = Ze(ae[2][0].data);
          ((Ae[1][0].data = Ne(k)),
            (Ae[4][0].data = Ne(i[k].length)),
            (ae[2][k] = { type: ae[2][0].type, data: st(Ae) }));
        }
        D[0].messages[0].data = st(ae);
      }
      ((b.content = Br(Lr(D))), (b.size = b.content.length));
      var pe = sr(W[2][0].data);
      ((b = Ue.find(f, l[pe].location)), (D = Mt(Ut(b.content))));
      {
        if (D[0].id != pe) throw "Bad HeaderStorageBucket";
        for (ae = Ze(D[0].messages[0].data), w = 0; w <= n.e.c; ++w)
          ((Ae = Ze(ae[2][0].data)),
            (Ae[1][0].data = Ne(w)),
            (Ae[4][0].data = Ne(n.e.r + 1)),
            (ae[2][w] = { type: ae[2][0].type, data: st(Ae) }));
        D[0].messages[0].data = st(ae);
      }
      ((b.content = Br(Lr(D))), (b.size = b.content.length));
      var ye = sr(W[4][0].data);
      (function () {
        for (
          var M = Ue.find(f, l[ye].location), I = Mt(Ut(M.content)), O, X = 0;
          X < I.length;
          ++X
        ) {
          var de = I[X];
          de.id == ye && (O = de);
        }
        var ve = Ze(O.messages[0].data);
        {
          ve[3] = [];
          var he = [];
          s.forEach(function (Ce, it) {
            ((he[1] = [{ type: 0, data: Ne(it) }]),
              (he[2] = [{ type: 0, data: Ne(1) }]),
              (he[3] = [{ type: 2, data: K2(Ce) }]),
              ve[3].push({ type: 2, data: st(he) }));
          });
        }
        O.messages[0].data = st(ve);
        var se = Lr(I),
          Re = Br(se);
        ((M.content = Re), (M.size = M.content.length));
      })();
      var Ee = Ze(W[3][0].data);
      {
        var Ve = Ee[1][0];
        delete Ee[2];
        var Ge = Ze(Ve.data);
        {
          var Et = sr(Ge[2][0].data);
          (function () {
            for (
              var M = Ue.find(f, l[Et].location),
                I = Mt(Ut(M.content)),
                O,
                X = 0;
              X < I.length;
              ++X
            ) {
              var de = I[X];
              de.id == Et && (O = de);
            }
            var ve = Ze(O.messages[0].data);
            {
              (delete ve[6], delete Ee[7]);
              var he = new Uint8Array(ve[5][0].data);
              ve[5] = [];
              for (var se = 0, Re = 0; Re <= n.e.r; ++Re) {
                var Ce = Ze(he);
                ((se += Z2(Ce, i[Re], s)),
                  (Ce[1][0].data = Ne(Re)),
                  ve[5].push({ data: st(Ce), type: 2 }));
              }
              ((ve[1] = [{ type: 0, data: Ne(n.e.c + 1) }]),
                (ve[2] = [{ type: 0, data: Ne(n.e.r + 1) }]),
                (ve[3] = [{ type: 0, data: Ne(se) }]),
                (ve[4] = [{ type: 0, data: Ne(n.e.r + 1) }]));
            }
            O.messages[0].data = st(ve);
            var it = Lr(I),
              ke = Br(it);
            ((M.content = ke), (M.size = M.content.length));
          })();
        }
        Ve.data = st(Ge);
      }
      W[3][0].data = st(Ee);
    }
    T[4][0].data = st(W);
  }
  d.messages[0].data = st(T);
  var at = Lr(h),
    C = Br(at);
  return ((x.content = C), (x.size = x.content.length), f);
}
function ep(e) {
  return function (t) {
    for (var n = 0; n != e.length; ++n) {
      var a = e[n];
      (t[a[0]] === void 0 && (t[a[0]] = a[1]),
        a[2] === "n" && (t[a[0]] = Number(t[a[0]])));
    }
  };
}
function g0(e) {
  ep([
    ["cellDates", !1],
    ["bookSST", !1],
    ["bookType", "xlsx"],
    ["compression", !1],
    ["WTF", !1],
  ])(e);
}
function tp(e, r) {
  return r.bookType == "ods"
    ? ol(e, r)
    : r.bookType == "numbers"
      ? q2(e, r)
      : r.bookType == "xlsb"
        ? rp(e, r)
        : np(e, r);
}
function rp(e, r) {
  ((Ur = 1024),
    e && !e.SSF && (e.SSF = bt(Xe)),
    e &&
      e.SSF &&
      (da(),
      ha(e.SSF),
      (r.revssf = xa(e.SSF)),
      (r.revssf[e.SSF[65535]] = 0),
      (r.ssf = e.SSF)),
    (r.rels = {}),
    (r.wbrels = {}),
    (r.Strings = []),
    (r.Strings.Count = 0),
    (r.Strings.Unique = 0),
    cn
      ? (r.revStrings = new Map())
      : ((r.revStrings = {}),
        (r.revStrings.foo = []),
        delete r.revStrings.foo));
  var t = r.bookType == "xlsb" ? "bin" : "xml",
    n = $s.indexOf(r.bookType) > -1,
    a = Ts();
  g0((r = r || {}));
  var i = r0(),
    s = "",
    l = 0;
  if (
    ((r.cellXfs = []),
    mr(r.cellXfs, {}, { revssf: { General: 0 } }),
    e.Props || (e.Props = {}),
    (s = "docProps/core.xml"),
    Se(i, s, Ss(e.Props, r)),
    a.coreprops.push(s),
    Pe(r.rels, 2, s, Oe.CORE_PROPS),
    (s = "docProps/app.xml"),
    !(e.Props && e.Props.SheetNames))
  )
    if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
    else {
      for (var o = [], f = 0; f < e.SheetNames.length; ++f)
        (e.Workbook.Sheets[f] || {}).Hidden != 2 && o.push(e.SheetNames[f]);
      e.Props.SheetNames = o;
    }
  for (
    e.Props.Worksheets = e.Props.SheetNames.length,
      Se(i, s, bs(e.Props)),
      a.extprops.push(s),
      Pe(r.rels, 3, s, Oe.EXT_PROPS),
      e.Custprops !== e.Props &&
        ut(e.Custprops || {}).length > 0 &&
        ((s = "docProps/custom.xml"),
        Se(i, s, Fs(e.Custprops)),
        a.custprops.push(s),
        Pe(r.rels, 4, s, Oe.CUST_PROPS)),
      l = 1;
    l <= e.SheetNames.length;
    ++l
  ) {
    var c = { "!id": {} },
      x = e.Sheets[e.SheetNames[l - 1]],
      h = (x || {})["!type"] || "sheet";
    switch (h) {
      case "chart":
      default:
        ((s = "xl/worksheets/sheet" + l + "." + t),
          Se(i, s, i2(l - 1, s, r, e, c)),
          a.sheets.push(s),
          Pe(r.wbrels, -1, "worksheets/sheet" + l + "." + t, Oe.WS[0]));
    }
    if (x) {
      var d = x["!comments"],
        m = !1,
        u = "";
      (d &&
        d.length > 0 &&
        ((u = "xl/comments" + l + "." + t),
        Se(i, u, f2(d, u)),
        a.comments.push(u),
        Pe(c, -1, "../comments" + l + "." + t, Oe.CMNT),
        (m = !0)),
        x["!legacy"] &&
          m &&
          Se(i, "xl/drawings/vmlDrawing" + l + ".vml", Gs(l, x["!comments"])),
        delete x["!comments"],
        delete x["!legacy"]);
    }
    c["!id"].rId1 && Se(i, Es(s), Gr(c));
  }
  return (
    r.Strings != null &&
      r.Strings.length > 0 &&
      ((s = "xl/sharedStrings." + t),
      Se(i, s, l2(r.Strings, s, r)),
      a.strs.push(s),
      Pe(r.wbrels, -1, "sharedStrings." + t, Oe.SST)),
    (s = "xl/workbook." + t),
    Se(i, s, a2(e, s)),
    a.workbooks.push(s),
    Pe(r.rels, 1, s, Oe.WB),
    (s = "xl/theme/theme1.xml"),
    Se(i, s, Ws(e.Themes, r)),
    a.themes.push(s),
    Pe(r.wbrels, -1, "theme/theme1.xml", Oe.THEME),
    (s = "xl/styles." + t),
    Se(i, s, s2(e, s, r)),
    a.styles.push(s),
    Pe(r.wbrels, -1, "styles." + t, Oe.STY),
    e.vbaraw &&
      n &&
      ((s = "xl/vbaProject.bin"),
      Se(i, s, e.vbaraw),
      a.vba.push(s),
      Pe(r.wbrels, -1, "vbaProject.bin", Oe.VBA)),
    (s = "xl/metadata." + t),
    Se(i, s, o2(s)),
    a.metadata.push(s),
    Pe(r.wbrels, -1, "metadata." + t, Oe.XLMETA),
    Se(i, "[Content_Types].xml", As(a, r)),
    Se(i, "_rels/.rels", Gr(r.rels)),
    Se(i, "xl/_rels/workbook." + t + ".rels", Gr(r.wbrels)),
    delete r.revssf,
    delete r.ssf,
    i
  );
}
function np(e, r) {
  ((Ur = 1024),
    e && !e.SSF && (e.SSF = bt(Xe)),
    e &&
      e.SSF &&
      (da(),
      ha(e.SSF),
      (r.revssf = xa(e.SSF)),
      (r.revssf[e.SSF[65535]] = 0),
      (r.ssf = e.SSF)),
    (r.rels = {}),
    (r.wbrels = {}),
    (r.Strings = []),
    (r.Strings.Count = 0),
    (r.Strings.Unique = 0),
    cn
      ? (r.revStrings = new Map())
      : ((r.revStrings = {}),
        (r.revStrings.foo = []),
        delete r.revStrings.foo));
  var t = "xml",
    n = $s.indexOf(r.bookType) > -1,
    a = Ts();
  g0((r = r || {}));
  var i = r0(),
    s = "",
    l = 0;
  if (
    ((r.cellXfs = []),
    mr(r.cellXfs, {}, { revssf: { General: 0 } }),
    e.Props || (e.Props = {}),
    (s = "docProps/core.xml"),
    Se(i, s, Ss(e.Props, r)),
    a.coreprops.push(s),
    Pe(r.rels, 2, s, Oe.CORE_PROPS),
    (s = "docProps/app.xml"),
    !(e.Props && e.Props.SheetNames))
  )
    if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
    else {
      for (var o = [], f = 0; f < e.SheetNames.length; ++f)
        (e.Workbook.Sheets[f] || {}).Hidden != 2 && o.push(e.SheetNames[f]);
      e.Props.SheetNames = o;
    }
  ((e.Props.Worksheets = e.Props.SheetNames.length),
    Se(i, s, bs(e.Props)),
    a.extprops.push(s),
    Pe(r.rels, 3, s, Oe.EXT_PROPS),
    e.Custprops !== e.Props &&
      ut(e.Custprops || {}).length > 0 &&
      ((s = "docProps/custom.xml"),
      Se(i, s, Fs(e.Custprops)),
      a.custprops.push(s),
      Pe(r.rels, 4, s, Oe.CUST_PROPS)));
  var c = ["SheetJ5"];
  for (r.tcid = 0, l = 1; l <= e.SheetNames.length; ++l) {
    var x = { "!id": {} },
      h = e.Sheets[e.SheetNames[l - 1]],
      d = (h || {})["!type"] || "sheet";
    switch (d) {
      case "chart":
      default:
        ((s = "xl/worksheets/sheet" + l + "." + t),
          Se(i, s, el(l - 1, r, e, x)),
          a.sheets.push(s),
          Pe(r.wbrels, -1, "worksheets/sheet" + l + "." + t, Oe.WS[0]));
    }
    if (h) {
      var m = h["!comments"],
        u = !1,
        v = "";
      if (m && m.length > 0) {
        var T = !1;
        (m.forEach(function (y) {
          y[1].forEach(function (b) {
            b.T == !0 && (T = !0);
          });
        }),
          T &&
            ((v = "xl/threadedComments/threadedComment" + l + "." + t),
            Se(i, v, N1(m, c, r)),
            a.threadedcomments.push(v),
            Pe(
              x,
              -1,
              "../threadedComments/threadedComment" + l + "." + t,
              Oe.TCMNT,
            )),
          (v = "xl/comments" + l + "." + t),
          Se(i, v, Ys(m)),
          a.comments.push(v),
          Pe(x, -1, "../comments" + l + "." + t, Oe.CMNT),
          (u = !0));
      }
      (h["!legacy"] &&
        u &&
        Se(i, "xl/drawings/vmlDrawing" + l + ".vml", Gs(l, h["!comments"])),
        delete h["!comments"],
        delete h["!legacy"]);
    }
    x["!id"].rId1 && Se(i, Es(s), Gr(x));
  }
  return (
    r.Strings != null &&
      r.Strings.length > 0 &&
      ((s = "xl/sharedStrings." + t),
      Se(i, s, Ps(r.Strings, r)),
      a.strs.push(s),
      Pe(r.wbrels, -1, "sharedStrings." + t, Oe.SST)),
    (s = "xl/workbook." + t),
    Se(i, s, nl(e)),
    a.workbooks.push(s),
    Pe(r.rels, 1, s, Oe.WB),
    (s = "xl/theme/theme1.xml"),
    Se(i, s, Ws(e.Themes, r)),
    a.themes.push(s),
    Pe(r.wbrels, -1, "theme/theme1.xml", Oe.THEME),
    (s = "xl/styles." + t),
    Se(i, s, Us(e, r)),
    a.styles.push(s),
    Pe(r.wbrels, -1, "styles." + t, Oe.STY),
    e.vbaraw &&
      n &&
      ((s = "xl/vbaProject.bin"),
      Se(i, s, e.vbaraw),
      a.vba.push(s),
      Pe(r.wbrels, -1, "vbaProject.bin", Oe.VBA)),
    (s = "xl/metadata." + t),
    Se(i, s, Vs()),
    a.metadata.push(s),
    Pe(r.wbrels, -1, "metadata." + t, Oe.XLMETA),
    c.length > 1 &&
      ((s = "xl/persons/person.xml"),
      Se(i, s, P1(c)),
      a.people.push(s),
      Pe(r.wbrels, -1, "persons/person.xml", Oe.PEOPLE)),
    Se(i, "[Content_Types].xml", As(a, r)),
    Se(i, "_rels/.rels", Gr(r.rels)),
    Se(i, "xl/_rels/workbook." + t + ".rels", Gr(r.wbrels)),
    delete r.revssf,
    delete r.ssf,
    i
  );
}
function ap(e, r) {
  var t = "";
  switch ((r || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      t = rr(e.slice(0, 12));
      break;
    case "binary":
      t = e;
      break;
    case "array":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    default:
      throw new Error("Unrecognized type " + ((r && r.type) || "undefined"));
  }
  return [
    t.charCodeAt(0),
    t.charCodeAt(1),
    t.charCodeAt(2),
    t.charCodeAt(3),
    t.charCodeAt(4),
    t.charCodeAt(5),
    t.charCodeAt(6),
    t.charCodeAt(7),
  ];
}
function cl(e, r) {
  switch (r.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      r.type = "";
      break;
    case "file":
      return An(r.file, Ue.write(e, { type: Ie ? "buffer" : "" }));
    case "string":
      throw new Error(
        "'string' output type invalid for '" + r.bookType + "' files",
      );
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return Ue.write(e, r);
}
function ip(e, r) {
  var t = bt(r || {}),
    n = tp(e, t);
  return sp(n, t);
}
function sp(e, r) {
  var t = {},
    n = Ie ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
  if ((r.compression && (t.compression = "DEFLATE"), r.password)) t.type = n;
  else
    switch (r.type) {
      case "base64":
        t.type = "base64";
        break;
      case "binary":
        t.type = "string";
        break;
      case "string":
        throw new Error(
          "'string' output type invalid for '" + r.bookType + "' files",
        );
      case "buffer":
      case "file":
        t.type = n;
        break;
      default:
        throw new Error("Unrecognized type " + r.type);
    }
  var a = e.FullPaths
    ? Ue.write(e, {
        fileType: "zip",
        type: { nodebuffer: "buffer", string: "binary" }[t.type] || t.type,
        compression: !!r.compression,
      })
    : e.generate(t);
  if (typeof Deno < "u" && typeof a == "string") {
    if (r.type == "binary" || r.type == "base64") return a;
    a = new Uint8Array(ua(a));
  }
  return r.password && typeof encrypt_agile < "u"
    ? cl(encrypt_agile(a, r.password), r)
    : r.type === "file"
      ? An(r.file, a)
      : r.type == "string"
        ? sn(a)
        : a;
}
function lp(e, r) {
  var t = r || {},
    n = w2(e, t);
  return cl(n, t);
}
function Xt(e, r, t) {
  t || (t = "");
  var n = t + e;
  switch (r.type) {
    case "base64":
      return dn(pn(n));
    case "binary":
      return pn(n);
    case "string":
      return e;
    case "file":
      return An(r.file, n, "utf8");
    case "buffer":
      return Ie
        ? ar(n, "utf8")
        : typeof TextEncoder < "u"
          ? new TextEncoder().encode(n)
          : Xt(n, { type: "binary" })
              .split("")
              .map(function (a) {
                return a.charCodeAt(0);
              });
  }
  throw new Error("Unrecognized type " + r.type);
}
function fp(e, r) {
  switch (r.type) {
    case "base64":
      return dn(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return An(r.file, e, "binary");
    case "buffer":
      return Ie
        ? ar(e, "binary")
        : e.split("").map(function (t) {
            return t.charCodeAt(0);
          });
  }
  throw new Error("Unrecognized type " + r.type);
}
function Mn(e, r) {
  switch (r.type) {
    case "string":
    case "base64":
    case "binary":
      for (var t = "", n = 0; n < e.length; ++n) t += String.fromCharCode(e[n]);
      return r.type == "base64" ? dn(t) : r.type == "string" ? sn(t) : t;
    case "file":
      return An(r.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
}
function ul(e, r) {
  (Lo(), Xx(e));
  var t = bt(r || {});
  if (
    (t.cellStyles && ((t.cellNF = !0), (t.sheetStubs = !0)), t.type == "array")
  ) {
    t.type = "binary";
    var n = ul(e, t);
    return ((t.type = "array"), ua(n));
  }
  var a = 0;
  if (
    t.sheet &&
    (typeof t.sheet == "number"
      ? (a = t.sheet)
      : (a = e.SheetNames.indexOf(t.sheet)),
    !e.SheetNames[a])
  )
    throw new Error("Sheet not found: " + t.sheet + " : " + typeof t.sheet);
  switch (t.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Xt(A2(e, t), t);
    case "slk":
    case "sylk":
      return Xt(Yu.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "htm":
    case "html":
      return Xt(sl(e.Sheets[e.SheetNames[a]], t), t);
    case "txt":
      return fp(hl(e.Sheets[e.SheetNames[a]], t), t);
    case "csv":
      return Xt(_0(e.Sheets[e.SheetNames[a]], t), t, "\uFEFF");
    case "dif":
      return Xt($u.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "dbf":
      return Mn(Gu.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "prn":
      return Xt(zu.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "rtf":
      return Xt(qu.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "eth":
      return Xt(Ns.from_sheet(e.Sheets[e.SheetNames[a]], t), t);
    case "fods":
      return Xt(ol(e, t), t);
    case "wk1":
      return Mn(si.sheet_to_wk1(e.Sheets[e.SheetNames[a]], t), t);
    case "wk3":
      return Mn(si.book_to_wk3(e, t), t);
    case "biff2":
      t.biff || (t.biff = 2);
    case "biff3":
      t.biff || (t.biff = 3);
    case "biff4":
      return (t.biff || (t.biff = 4), Mn(il(e, t), t));
    case "biff5":
      t.biff || (t.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return (t.biff || (t.biff = 8), lp(e, t));
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return ip(e, t);
    default:
      throw new Error("Unrecognized bookType |" + t.bookType + "|");
  }
}
function op(e) {
  if (!e.bookType) {
    var r = {
        xls: "biff8",
        htm: "html",
        slk: "sylk",
        socialcalc: "eth",
        Sh33tJS: "WTF",
      },
      t = e.file.slice(e.file.lastIndexOf(".")).toLowerCase();
    (t.match(/^\.[a-z]+$/) && (e.bookType = t.slice(1)),
      (e.bookType = r[e.bookType] || e.bookType));
  }
}
function cp(e, r, t) {
  var n = {};
  return ((n.type = "file"), (n.file = r), op(n), ul(e, n));
}
function up(e, r, t, n, a, i, s, l) {
  var o = ct(t),
    f = l.defval,
    c = l.raw || !Object.prototype.hasOwnProperty.call(l, "raw"),
    x = !0,
    h = a === 1 ? [] : {};
  if (a !== 1)
    if (Object.defineProperty)
      try {
        Object.defineProperty(h, "__rowNum__", { value: t, enumerable: !1 });
      } catch {
        h.__rowNum__ = t;
      }
    else h.__rowNum__ = t;
  if (!s || e[t])
    for (var d = r.s.c; d <= r.e.c; ++d) {
      var m = s ? e[t][d] : e[n[d] + o];
      if (m === void 0 || m.t === void 0) {
        if (f === void 0) continue;
        i[d] != null && (h[i[d]] = f);
        continue;
      }
      var u = m.v;
      switch (m.t) {
        case "z":
          if (u == null) break;
          continue;
        case "e":
          u = u == 0 ? null : void 0;
          break;
        case "s":
        case "d":
        case "b":
        case "n":
          break;
        default:
          throw new Error("unrecognized type " + m.t);
      }
      if (i[d] != null) {
        if (u == null)
          if (m.t == "e" && u === null) h[i[d]] = null;
          else if (f !== void 0) h[i[d]] = f;
          else if (c && u === null) h[i[d]] = null;
          else continue;
        else
          h[i[d]] =
            c && (m.t !== "n" || (m.t === "n" && l.rawNumbers !== !1))
              ? u
              : nr(m, u, l);
        u != null && (x = !1);
      }
    }
  return { row: h, isempty: x };
}
function sa(e, r) {
  if (e == null || e["!ref"] == null) return [];
  var t = { t: "n", v: 0 },
    n = 0,
    a = 1,
    i = [],
    s = 0,
    l = "",
    o = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } },
    f = r || {},
    c = f.range != null ? f.range : e["!ref"];
  switch (
    (f.header === 1
      ? (n = 1)
      : f.header === "A"
        ? (n = 2)
        : Array.isArray(f.header)
          ? (n = 3)
          : f.header == null && (n = 0),
    typeof c)
  ) {
    case "string":
      o = He(c);
      break;
    case "number":
      ((o = He(e["!ref"])), (o.s.r = c));
      break;
    default:
      o = c;
  }
  n > 0 && (a = 0);
  var x = ct(o.s.r),
    h = [],
    d = [],
    m = 0,
    u = 0,
    v = Array.isArray(e),
    T = o.s.r,
    y = 0,
    b = {};
  v && !e[T] && (e[T] = []);
  var D = (f.skipHidden && e["!cols"]) || [],
    L = (f.skipHidden && e["!rows"]) || [];
  for (y = o.s.c; y <= o.e.c; ++y)
    if (!(D[y] || {}).hidden)
      switch (((h[y] = mt(y)), (t = v ? e[T][y] : e[h[y] + x]), n)) {
        case 1:
          i[y] = y - o.s.c;
          break;
        case 2:
          i[y] = h[y];
          break;
        case 3:
          i[y] = f.header[y - o.s.c];
          break;
        default:
          if (
            (t == null && (t = { w: "__EMPTY", t: "s" }),
            (l = s = nr(t, null, f)),
            (u = b[s] || 0),
            !u)
          )
            b[s] = 1;
          else {
            do l = s + "_" + u++;
            while (b[l]);
            ((b[s] = u), (b[l] = 1));
          }
          i[y] = l;
      }
  for (T = o.s.r + a; T <= o.e.r; ++T)
    if (!(L[T] || {}).hidden) {
      var U = up(e, o, T, h, n, i, v, f);
      (U.isempty === !1 || (n === 1 ? f.blankrows !== !1 : f.blankrows)) &&
        (d[m++] = U.row);
    }
  return ((d.length = m), d);
}
var xi = /"/g;
function hp(e, r, t, n, a, i, s, l) {
  for (var o = !0, f = [], c = "", x = ct(t), h = r.s.c; h <= r.e.c; ++h)
    if (n[h]) {
      var d = l.dense ? (e[t] || [])[h] : e[n[h] + x];
      if (d == null) c = "";
      else if (d.v != null) {
        ((o = !1),
          (c = "" + (l.rawNumbers && d.t == "n" ? d.v : nr(d, null, l))));
        for (var m = 0, u = 0; m !== c.length; ++m)
          if (
            (u = c.charCodeAt(m)) === a ||
            u === i ||
            u === 34 ||
            l.forceQuotes
          ) {
            c = '"' + c.replace(xi, '""') + '"';
            break;
          }
        c == "ID" && (c = '"ID"');
      } else
        d.f != null && !d.F
          ? ((o = !1),
            (c = "=" + d.f),
            c.indexOf(",") >= 0 && (c = '"' + c.replace(xi, '""') + '"'))
          : (c = "");
      f.push(c);
    }
  return l.blankrows === !1 && o ? null : f.join(s);
}
function _0(e, r) {
  var t = [],
    n = r ?? {};
  if (e == null || e["!ref"] == null) return "";
  var a = He(e["!ref"]),
    i = n.FS !== void 0 ? n.FS : ",",
    s = i.charCodeAt(0),
    l =
      n.RS !== void 0
        ? n.RS
        : `
`,
    o = l.charCodeAt(0),
    f = new RegExp((i == "|" ? "\\|" : i) + "+$"),
    c = "",
    x = [];
  n.dense = Array.isArray(e);
  for (
    var h = (n.skipHidden && e["!cols"]) || [],
      d = (n.skipHidden && e["!rows"]) || [],
      m = a.s.c;
    m <= a.e.c;
    ++m
  )
    (h[m] || {}).hidden || (x[m] = mt(m));
  for (var u = 0, v = a.s.r; v <= a.e.r; ++v)
    (d[v] || {}).hidden ||
      ((c = hp(e, a, v, x, s, o, i, n)),
      c != null &&
        (n.strip && (c = c.replace(f, "")),
        (c || n.blankrows !== !1) && t.push((u++ ? l : "") + c)));
  return (delete n.dense, t.join(""));
}
function hl(e, r) {
  (r || (r = {}),
    (r.FS = "	"),
    (r.RS = `
`));
  var t = _0(e, r);
  return t;
}
function dp(e) {
  var r = "",
    t,
    n = "";
  if (e == null || e["!ref"] == null) return [];
  var a = He(e["!ref"]),
    i = "",
    s = [],
    l,
    o = [],
    f = Array.isArray(e);
  for (l = a.s.c; l <= a.e.c; ++l) s[l] = mt(l);
  for (var c = a.s.r; c <= a.e.r; ++c)
    for (i = ct(c), l = a.s.c; l <= a.e.c; ++l)
      if (
        ((r = s[l] + i),
        (t = f ? (e[c] || [])[l] : e[r]),
        (n = ""),
        t !== void 0)
      ) {
        if (t.F != null) {
          if (((r = t.F), !t.f)) continue;
          ((n = t.f), r.indexOf(":") == -1 && (r = r + ":" + r));
        }
        if (t.f != null) n = t.f;
        else {
          if (t.t == "z") continue;
          if (t.t == "n" && t.v != null) n = "" + t.v;
          else if (t.t == "b") n = t.v ? "TRUE" : "FALSE";
          else if (t.w !== void 0) n = "'" + t.w;
          else {
            if (t.v === void 0) continue;
            t.t == "s" ? (n = "'" + t.v) : (n = "" + t.v);
          }
        }
        o[o.length] = r + "=" + n;
      }
  return o;
}
function dl(e, r, t) {
  var n = t || {},
    a = +!n.skipHeader,
    i = e || {},
    s = 0,
    l = 0;
  if (i && n.origin != null)
    if (typeof n.origin == "number") s = n.origin;
    else {
      var o = typeof n.origin == "string" ? rt(n.origin) : n.origin;
      ((s = o.r), (l = o.c));
    }
  var f,
    c = { s: { c: 0, r: 0 }, e: { c: l, r: s + r.length - 1 + a } };
  if (i["!ref"]) {
    var x = He(i["!ref"]);
    ((c.e.c = Math.max(c.e.c, x.e.c)),
      (c.e.r = Math.max(c.e.r, x.e.r)),
      s == -1 && ((s = x.e.r + 1), (c.e.r = s + r.length - 1 + a)));
  } else s == -1 && ((s = 0), (c.e.r = r.length - 1 + a));
  var h = n.header || [],
    d = 0;
  (r.forEach(function (u, v) {
    ut(u).forEach(function (T) {
      (d = h.indexOf(T)) == -1 && (h[(d = h.length)] = T);
      var y = u[T],
        b = "z",
        D = "",
        L = Be({ c: l + d, r: s + v + a });
      ((f = gn(i, L)),
        y && typeof y == "object" && !(y instanceof Date)
          ? (i[L] = y)
          : (typeof y == "number"
              ? (b = "n")
              : typeof y == "boolean"
                ? (b = "b")
                : typeof y == "string"
                  ? (b = "s")
                  : y instanceof Date
                    ? ((b = "d"),
                      n.cellDates || ((b = "n"), (y = yt(y))),
                      (D = n.dateNF || Xe[14]))
                    : y === null && n.nullError && ((b = "e"), (y = 0)),
            f
              ? ((f.t = b), (f.v = y), delete f.w, delete f.R, D && (f.z = D))
              : (i[L] = f = { t: b, v: y }),
            D && (f.z = D)));
    });
  }),
    (c.e.c = Math.max(c.e.c, l + h.length - 1)));
  var m = ct(s);
  if (a) for (d = 0; d < h.length; ++d) i[mt(d + l) + m] = { t: "s", v: h[d] };
  return ((i["!ref"] = Qe(c)), i);
}
function xp(e, r) {
  return dl(null, e, r);
}
function gn(e, r, t) {
  if (typeof r == "string") {
    if (Array.isArray(e)) {
      var n = rt(r);
      return (
        e[n.r] || (e[n.r] = []),
        e[n.r][n.c] || (e[n.r][n.c] = { t: "z" })
      );
    }
    return e[r] || (e[r] = { t: "z" });
  }
  return typeof r != "number" ? gn(e, Be(r)) : gn(e, Be({ r, c: t || 0 }));
}
function pp(e, r) {
  if (typeof r == "number") {
    if (r >= 0 && e.SheetNames.length > r) return r;
    throw new Error("Cannot find sheet # " + r);
  } else if (typeof r == "string") {
    var t = e.SheetNames.indexOf(r);
    if (t > -1) return t;
    throw new Error("Cannot find sheet name |" + r + "|");
  } else throw new Error("Cannot find sheet |" + r + "|");
}
function vp() {
  return { SheetNames: [], Sheets: {} };
}
function mp(e, r, t, n) {
  var a = 1;
  if (!t)
    for (
      ;
      a <= 65535 && e.SheetNames.indexOf((t = "Sheet" + a)) != -1;
      ++a, t = void 0
    );
  if (!t || e.SheetNames.length >= 65535)
    throw new Error("Too many worksheets");
  if (n && e.SheetNames.indexOf(t) >= 0) {
    var i = t.match(/(^.*?)(\d+)$/);
    a = (i && +i[2]) || 0;
    var s = (i && i[1]) || t;
    for (++a; a <= 65535 && e.SheetNames.indexOf((t = s + a)) != -1; ++a);
  }
  if ((rl(t), e.SheetNames.indexOf(t) >= 0))
    throw new Error("Worksheet with name |" + t + "| already exists!");
  return (e.SheetNames.push(t), (e.Sheets[t] = r), t);
}
function gp(e, r, t) {
  (e.Workbook || (e.Workbook = {}),
    e.Workbook.Sheets || (e.Workbook.Sheets = []));
  var n = pp(e, r);
  switch ((e.Workbook.Sheets[n] || (e.Workbook.Sheets[n] = {}), t)) {
    case 0:
    case 1:
    case 2:
      break;
    default:
      throw new Error("Bad sheet visibility setting " + t);
  }
  e.Workbook.Sheets[n].Hidden = t;
}
function _p(e, r) {
  return ((e.z = r), e);
}
function xl(e, r, t) {
  return (r ? ((e.l = { Target: r }), t && (e.l.Tooltip = t)) : delete e.l, e);
}
function Tp(e, r, t) {
  return xl(e, "#" + r, t);
}
function Ap(e, r, t) {
  (e.c || (e.c = []), e.c.push({ t: r, a: t || "SheetJS" }));
}
function Ep(e, r, t, n) {
  for (
    var a = typeof r != "string" ? r : He(r),
      i = typeof r == "string" ? r : Qe(r),
      s = a.s.r;
    s <= a.e.r;
    ++s
  )
    for (var l = a.s.c; l <= a.e.c; ++l) {
      var o = gn(e, s, l);
      ((o.t = "n"),
        (o.F = i),
        delete o.v,
        s == a.s.r && l == a.s.c && ((o.f = t), n && (o.D = !0)));
    }
  return e;
}
var La = {
  encode_col: mt,
  encode_row: ct,
  encode_cell: Be,
  encode_range: Qe,
  decode_col: f0,
  decode_row: l0,
  split_cell: Lc,
  decode_cell: rt,
  decode_range: Ot,
  format_cell: nr,
  sheet_add_aoa: xs,
  sheet_add_json: dl,
  sheet_add_dom: ll,
  aoa_to_sheet: Kr,
  json_to_sheet: xp,
  table_to_sheet: fl,
  table_to_book: $2,
  sheet_to_csv: _0,
  sheet_to_txt: hl,
  sheet_to_json: sa,
  sheet_to_html: sl,
  sheet_to_formulae: dp,
  sheet_to_row_object_array: sa,
  sheet_get_cell: gn,
  book_new: vp,
  book_append_sheet: mp,
  book_set_sheet_visibility: gp,
  cell_set_number_format: _p,
  cell_set_hyperlink: xl,
  cell_set_internal_link: Tp,
  cell_add_comment: Ap,
  sheet_set_array_formula: Ep,
  consts: { SHEET_VISIBLE: 0, SHEET_HIDDEN: 1, SHEET_VERY_HIDDEN: 2 },
};
const wp = (e, r, t = "data.xlsx") => {
    const n = r.map((l) => l.header),
      a = e.map((l) => {
        const o = {};
        return (
          r.forEach((f) => {
            (f.key === "isPending" &&
              (l.isPending = l.isPending ? "档期待定" : "档期确定"),
              f.key === "isSettle" &&
                (l.isSettle = l.isSettle ? "已结清" : "未结清"),
              (o[f.header] = l[f.key]));
          }),
          o
        );
      }),
      i = La.json_to_sheet(a, { header: n }),
      s = La.book_new();
    (La.book_append_sheet(s, i, "Sheet1"), cp(s, t));
  },
  Sp = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  yp = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  bp = { class: "mt-9 flex justify-end" },
  Fp = Yt({
    __name: "editSession",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(e, { expose: r, emit: t }) {
      const n = ur(Qa),
        a = Fr(),
        i = pr(),
        s = ge(!1),
        l = qe(() => (c.value.id !== void 0 ? "修改场次" : "场次设置")),
        o = t,
        f = ge(),
        c = ge({
          startTime: "",
          maxQuantity: "",
          scheduleSettingId: null,
          endTime: "",
          createBy: a.userInfo.id,
        }),
        x = ur({
          startTime: [
            { required: !0, message: "请选择场次时间点", trigger: "change" },
          ],
          maxQuantity: [
            { required: !0, message: "请输入本场饱和量", trigger: "change" },
            {
              validator: (T, y, b) => {
                /^\d+$/.test(y)
                  ? y > 100
                    ? b(new Error("本场饱和量不能超过100"))
                    : b()
                  : b(new Error("本场饱和量必须为正数字"));
              },
              trigger: "change",
            },
          ],
        }),
        h = (T, y) => {
          const b = [];
          for (let D = T; D <= y; D++) b.push(D);
          return b;
        },
        d = ge(),
        m = ge(),
        u = (T) => {
          ((d.value = () => h(0, Number(T[0]) - 1)),
            (m.value = (y) => {
              if (!c.value.startTime) return [];
              const b = Number(T[0]),
                D = Number(T[1]);
              return y === b ? h(0, D - 1) : [];
            }));
        };
      Zt(
        () => i.info,
        (T) => {
          if (
            ((c.value.scheduleSettingId = T.id),
            T.cusSessions && T.cusSessions.length > 0)
          ) {
            const b = T.cusSessions[T.cusSessions.length - 1].startTime;
            if (b) {
              const D = b.split(":");
              ((c.value.startTime = D[0] + ":" + D[1]), u(D));
            } else ((c.value.startTime = "09:00"), u(["09", "00"]));
          } else ((c.value.startTime = "09:00"), u(["09", "00"]));
        },
        { deep: !0, immediate: !0 },
      );
      const v = async (T) => {
        T &&
          (await T.validate(async (y, b) => {
            if (y) {
              s.value = !0;
              try {
                let D = "";
                (c.value.id !== void 0
                  ? ((D = "修改成功"), await Nl(c.value))
                  : ((D = "新增成功"), await Pl(c.value)),
                  Me({
                    message: D,
                    onClose: () => {
                      (o("close"), (s.value = !1), i.querySchedule());
                    },
                  }));
              } catch (D) {
                ((s.value = !1), Me({ message: D.data.msg }));
              }
            }
          }));
      };
      return (
        r({ form: c }),
        (T, y) => {
          const b = Ci,
            D = ca,
            L = Ka,
            U = oa,
            w = ja,
            F = Kt;
          return (
            ne(),
            et(
              cr,
              {
                visible: e.visible,
                "class-name": "w-[365px]",
                onClose: y[4] || (y[4] = (k) => o("close")),
              },
              {
                title: le(() => [
                  K("div", Sp, [
                    Fe(Te(l.value), 1),
                    y[5] ||
                      (y[5] = K(
                        "span",
                        {
                          class:
                            "relative top-[2px] left-[4px] text-[#808080] text-[12px]",
                        },
                        "(场次饱和单已满时，该场会自动关闭)",
                        -1,
                      )),
                  ]),
                ]),
                default: le(() => [
                  K("div", yp, [
                    Q(
                      w,
                      {
                        model: c.value,
                        ref_key: "formRef",
                        ref: f,
                        "label-width": "100px",
                        "label-position": "top",
                        rules: x,
                        "hide-required-asterisk": "",
                      },
                      {
                        default: le(() => [
                          Q(
                            L,
                            {
                              label: "场次时间点",
                              class: "reset-el-style hidden-icon",
                              prop: "startTime",
                            },
                            {
                              default: le(() => [
                                Q(
                                  D,
                                  { locale: n },
                                  {
                                    default: le(() => [
                                      Q(
                                        b,
                                        {
                                          modelValue: c.value.startTime,
                                          "onUpdate:modelValue":
                                            y[0] ||
                                            (y[0] = (k) =>
                                              (c.value.startTime = k)),
                                          format: "HH:mm",
                                          placeholder: "选择场次时间点",
                                          class: "!w-[100%]",
                                          "value-format": "HH:mm",
                                        },
                                        null,
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["locale"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          Q(
                            L,
                            {
                              label: "本场饱和量",
                              class: "reset-el-style",
                              prop: "maxQuantity",
                            },
                            {
                              default: le(() => [
                                Q(
                                  U,
                                  {
                                    placeholder: "输入本场饱和量",
                                    modelValue: c.value.maxQuantity,
                                    "onUpdate:modelValue":
                                      y[1] ||
                                      (y[1] = (k) => (c.value.maxQuantity = k)),
                                    maxlength: "5",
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
                    K("div", bp, [
                      Q(
                        F,
                        {
                          class: "cancel-btn",
                          onClick: y[2] || (y[2] = (k) => o("close")),
                        },
                        {
                          default: le(() => [
                            ...(y[6] || (y[6] = [Fe("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      Q(
                        F,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: y[3] || (y[3] = (k) => v(f.value)),
                          loading: s.value,
                        },
                        {
                          default: le(() => [
                            ...(y[7] || (y[7] = [Fe("确定", -1)])),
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
  Cp = vr(Fp, [["__scopeId", "data-v-84abc3f6"]]),
  Dp = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  kp = { class: "flex justify-between gap-[10px]" },
  Op = { class: "text-[12px] text-[#808080]" },
  Ip = { class: "flex justify-center mt-[20px]" },
  Rp = Yt({
    __name: "openDate",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(e, { expose: r, emit: t }) {
      const n = ur(Qa),
        a = ge(!1),
        i = ge(!0),
        s = t,
        l = pr(),
        o = ge(),
        f = ge({ startDate: "", endDate: "" }),
        c = (v) => {
          const T = new Date();
          return (T.setHours(0, 0, 0, 0), v.getTime() < T.getTime());
        },
        x = ur({
          dateRange: [
            {
              validator: (v, T, y) => {
                !f.value.startDate || !f.value.endDate
                  ? y(new Error("请选择开始和结束日期"))
                  : f.value.startDate > f.value.endDate
                    ? y(new Error("开始日期不能晚于结束日期"))
                    : y();
              },
              trigger: "change",
            },
          ],
        }),
        h = qe(() =>
          i.value
            ? "开启时，将开放所选指定日期的档期"
            : "关闭时，将关闭所选指定日期的档期",
        ),
        d = (v) => {
          const T = l.info;
          v
            ? T.openStartDate &&
              T.openEndDate &&
              ((f.value.startDate = T.openStartDate),
              (f.value.endDate = T.openEndDate))
            : T.closeStartDate &&
              T.closeEndDate &&
              ((f.value.startDate = T.closeStartDate),
              (f.value.endDate = T.closeEndDate));
        },
        m = () => {
          const v = l.info;
          v.openStartDate && v.openEndDate
            ? ((f.value.startDate = v.openStartDate),
              (f.value.endDate = v.openEndDate),
              (i.value = !0))
            : v.closeStartDate && v.closeEndDate
              ? ((f.value.startDate = v.closeStartDate),
                (f.value.endDate = v.closeEndDate),
                (i.value = !1))
              : ((f.value.startDate = ""),
                (f.value.endDate = ""),
                (i.value = !0));
        },
        u = async (v) => {
          v &&
            (await v.validate(async (T, y) => {
              var b;
              if (T) {
                a.value = !0;
                try {
                  (await Ll({
                    startDate: f.value.startDate,
                    endDate: f.value.endDate,
                    type: i.value ? 1 : 2,
                  }),
                    Me({
                      message: "设置成功",
                      onClose: () => {
                        (s("close"),
                          s("refresh", {
                            startDate: f.value.startDate,
                            endDate: f.value.endDate,
                            isOpen: i.value,
                          }),
                          (a.value = !1));
                      },
                    }));
                } catch (D) {
                  ((a.value = !1),
                    Me({
                      message:
                        ((b = D.data) == null ? void 0 : b.msg) || "设置失败",
                    }));
                }
              }
            }));
        };
      return (
        r({ form: f, initData: m }),
        (v, T) => {
          const y = Di,
            b = ca,
            D = Ka,
            L = Ja,
            U = ja,
            w = Kt;
          return (
            ne(),
            et(
              cr,
              {
                visible: e.visible,
                "class-name": "w-[395px]",
                onClose: T[5] || (T[5] = (F) => s("close")),
              },
              {
                title: le(() => [
                  ...(T[6] ||
                    (T[6] = [
                      K(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        " 指定开放日期 ",
                        -1,
                      ),
                    ])),
                ]),
                default: le(() => [
                  K("div", Dp, [
                    Q(
                      U,
                      {
                        model: f.value,
                        ref_key: "formRef",
                        ref: o,
                        "label-width": "100px",
                        rules: x,
                        "hide-required-asterisk": "",
                      },
                      {
                        default: le(() => [
                          Q(
                            D,
                            {
                              label: "选择指定日期",
                              class:
                                "reset-el-style hidden-icon flex items-center",
                              prop: "dateRange",
                            },
                            {
                              default: le(() => [
                                Q(
                                  b,
                                  { locale: n },
                                  {
                                    default: le(() => [
                                      K("div", kp, [
                                        Q(
                                          y,
                                          {
                                            modelValue: f.value.startDate,
                                            "onUpdate:modelValue":
                                              T[0] ||
                                              (T[0] = (F) =>
                                                (f.value.startDate = F)),
                                            type: "date",
                                            placeholder: "选择开始时间",
                                            class:
                                              "!w-[120px] !h-[40px] !relative",
                                            format: "YYYY-MM-DD",
                                            "value-format": "YYYY-MM-DD",
                                            "disabled-date": c,
                                          },
                                          null,
                                          8,
                                          ["modelValue"],
                                        ),
                                        Q(
                                          y,
                                          {
                                            modelValue: f.value.endDate,
                                            "onUpdate:modelValue":
                                              T[1] ||
                                              (T[1] = (F) =>
                                                (f.value.endDate = F)),
                                            type: "date",
                                            placeholder: "选择结束时间",
                                            class:
                                              "!w-[120px] !h-[40px] !relative",
                                            format: "YYYY-MM-DD",
                                            "value-format": "YYYY-MM-DD",
                                            "disabled-date": c,
                                          },
                                          null,
                                          8,
                                          ["modelValue"],
                                        ),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["locale"],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          Q(
                            D,
                            {
                              label: "开放指定日期",
                              class:
                                "reset-el-style hidden-icon items-center !mb-[0]",
                            },
                            {
                              default: le(() => [
                                Q(
                                  L,
                                  {
                                    modelValue: i.value,
                                    "onUpdate:modelValue":
                                      T[2] || (T[2] = (F) => (i.value = F)),
                                    "inline-prompt": "",
                                    "active-text": i.value ? "开" : "关",
                                    "inactive-text": i.value ? "开" : "关",
                                    style: {
                                      "--el-switch-on-color": "#0067FF",
                                      "--el-switch-off-color": "#808080",
                                    },
                                    size: "large",
                                    class: "ml-[6px]",
                                    onChange: d,
                                  },
                                  null,
                                  8,
                                  [
                                    "modelValue",
                                    "active-text",
                                    "inactive-text",
                                  ],
                                ),
                              ]),
                              _: 1,
                            },
                          ),
                          K("div", Op, Te(h.value), 1),
                        ]),
                        _: 1,
                      },
                      8,
                      ["model", "rules"],
                    ),
                    T[9] ||
                      (T[9] = K(
                        "div",
                        {
                          class:
                            "text-[12px] text-[#808080] text-center mt-[140px]",
                        },
                        "*后设置的会覆盖之前的设置",
                        -1,
                      )),
                    K("div", Ip, [
                      Q(
                        w,
                        {
                          class: "cancel-btn",
                          onClick: T[3] || (T[3] = (F) => s("close")),
                        },
                        {
                          default: le(() => [
                            ...(T[7] || (T[7] = [Fe("取消", -1)])),
                          ]),
                          _: 1,
                        },
                      ),
                      Q(
                        w,
                        {
                          type: "primary",
                          class: "confirm-btn",
                          onClick: T[4] || (T[4] = (F) => u(o.value)),
                          loading: a.value,
                        },
                        {
                          default: le(() => [
                            ...(T[8] || (T[8] = [Fe("确定", -1)])),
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
  Np = vr(Rp, [["__scopeId", "data-v-ff2ec81d"]]),
  Pp = { class: "text-[18px] mb-[24px] text-white flex items-center" },
  Lp = { class: "flex gap-[10px] mt-[10px]" },
  Bp = ["onClick"],
  Mp = { class: "w-[550px]" },
  Up = { class: "text-[18px] mb-[24px] text-white flex items-center" },
  Hp = { class: "text-[14px] mt-[14px] mb-[4px] text-white" },
  Wp = { class: "max-h-[144px] overflow-y-auto custom-scrollbar" },
  Vp = { class: "text-[12px] flex items-center text-white" },
  Gp = { class: "text-[12px] text-white ml-[60px]" },
  Yp = { class: "flex gap-[22px] category-actions justify-end ml-[auto]" },
  $p = { class: "text-[18px] mb-[24px] text-white flex items-center" },
  zp = {
    class:
      "relative top-[-10px] flex items-center text-[14px] mb-[4px] text-white",
  },
  Xp = Yt({
    __name: "scheduleSet",
    props: { scrollH: {} },
    emits: ["close", "openEdit"],
    setup(e, { emit: r }) {
      const t = e,
        n = pr(),
        a = Fr(),
        i = ge(!1),
        s = ge(!1),
        l = ge(!1),
        o = ge(!1),
        f = ge(),
        c = ge(),
        x = ge(
          n.info.dailySingleQuantity != null ? n.info.dailySingleQuantity : 10,
        ),
        h = ge([
          { name: "周日", value: 7, checked: !0 },
          { name: "周一", value: 1, checked: !0 },
          { name: "周二", value: 2, checked: !0 },
          { name: "周三", value: 3, checked: !0 },
          { name: "周四", value: 4, checked: !0 },
          { name: "周五", value: 5, checked: !0 },
          { name: "周六", value: 6, checked: !0 },
        ]);
      Zt(
        () => n.info,
        (w) => {
          ((o.value = !!w.onlineBooking),
            (x.value =
              w.dailySingleQuantity != null ? w.dailySingleQuantity : 10));
          const F = w.openSchedule || "";
          if (F) {
            const k = F.split(";");
            h.value = h.value.map(
              (W) => (
                k.indexOf(String(W.value)) > -1
                  ? (W.checked = !0)
                  : (W.checked = !1),
                W
              ),
            );
          } else h.value = h.value.map((k) => ((k.checked = !1), k));
        },
        { deep: !0, immediate: !0 },
      );
      const d = () => {
          ((s.value = !0),
            Ar(() => {
              c.value && c.value.initData();
            }));
        },
        m = qe(() => n.info.cusSessions || []),
        u = async (w) => {
          if ([$n.UNOPEN, $n.DATELINE].includes(a.vipInfo)) {
            ((o.value = !w),
              await Fi("线上预约功能需要开通会员，请先开通会员"));
            return;
          }
          try {
            let F = { onlineBooking: Number(w) };
            (n.info.id ? ((F.id = n.info.id), await Sa(F)) : await ya(F),
              n.querySchedule(),
              Me({ message: "设置成功" }));
          } catch {
            ((o.value = !w), Me({ message: "设置失败" }));
          }
        },
        v = async (w) => {
          w.checked = !w.checked;
          const F = L();
          try {
            let k = { openSchedule: F };
            (n.info.id ? ((k.id = n.info.id), await Sa(k)) : await ya(k),
              n.querySchedule(),
              Me({ message: "设置成功" }));
          } catch {
            ((w.checked = !w.checked), Me({ message: "设置失败" }));
          }
        },
        T = async (w) => {
          await Ba.confirm({
            title: "删除场次",
            message: "确认删除该场次吗？",
          });
          try {
            (await Bl({ id: w.id }),
              Me({ message: "删除成功" }),
              n.querySchedule());
          } catch {
            Me({ message: "删除失败" });
          }
        },
        y = (w) => {
          ((i.value = !0),
            Ar(() => {
              f.value.form = w;
            }));
        },
        b = () => {
          i.value = !0;
        },
        D = async (w) => {
          try {
            let F = { dailySingleQuantity: w };
            (n.info.id ? ((F.id = n.info.id), await Sa(F)) : await ya(F),
              n.querySchedule(),
              Me({ message: "设置成功" }));
          } catch {
            Me({ message: "设置失败" });
          }
        },
        L = () => {
          let w = [];
          return (
            h.value.forEach((F) => {
              F.checked && w.push(F.value);
            }),
            w.join(";")
          );
        },
        U = async (w) => {
          n.querySchedule();
        };
      return (w, F) => {
        const k = fa,
          W = Oi,
          G = _n,
          Y = bi,
          ae = Kt,
          Ae = Ja,
          pe = wi,
          ye = ki;
        return (
          ne(),
          ue(
            "div",
            {
              class: "p-[24px] overflow-y-auto custom-scrollbar",
              style: Hr({ height: t.scrollH }),
            },
            [
              F[15] ||
                (F[15] = K(
                  "div",
                  {
                    class:
                      "flex w-full items-center text-[20px] mb-[20px] text-base text-white",
                  },
                  " 档期设置 ",
                  -1,
                )),
              Q(
                pe,
                { class: "bg-[#17181A] rounded-b-[8px] !p-10" },
                {
                  default: le(() => [
                    K("div", Pp, [
                      Q(k, {
                        direction: "vertical",
                        class: "!m-0 border-[2px] !mr-[10px]",
                      }),
                      F[5] || (F[5] = Fe("开放档期", -1)),
                    ]),
                    F[12] ||
                      (F[12] = K(
                        "div",
                        { class: "text-[14px] text-white" },
                        "指定开放星期",
                        -1,
                      )),
                    K("div", Lp, [
                      (ne(!0),
                      ue(
                        wt,
                        null,
                        Vt(
                          h.value,
                          (Ee, Ve) => (
                            ne(),
                            ue(
                              "div",
                              {
                                key: Ve,
                                onClick: (Ge) => v(Ee),
                                class: vt([
                                  "flex items-center justify-center cursor-pointer border-[2px] bg-[#303030] text-[#fffc] w-[70px] h-[30px] rounded-[22px] border-[#303030] text-[14px]",
                                  Ee.checked
                                    ? "!border-[#00A8FF] !text-[#00A8FF]"
                                    : "",
                                ]),
                              },
                              Te(Ee.name),
                              11,
                              Bp,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                    K("div", { class: "mt-[20px] flex items-center" }, [
                      F[6] ||
                        (F[6] = K(
                          "div",
                          { class: "text-[14px] text-white" },
                          "指定开放日期",
                          -1,
                        )),
                      K(
                        "div",
                        {
                          class:
                            "text-[14px] text-[#00A8FF] cursor-pointer ml-[6px]",
                          onClick: d,
                        },
                        "设置 >",
                      ),
                    ]),
                    F[13] ||
                      (F[13] = K(
                        "div",
                        { class: "text-[#808080] text-[12px] mt-[3px]" },
                        "选择开放或关闭指定日期的档期",
                        -1,
                      )),
                    Q(k, { class: "!border-[#323232] !mt-[20px] !mb-[20px]" }),
                    K("div", Mp, [
                      K("div", Up, [
                        Q(k, {
                          direction: "vertical",
                          class: "!m-0 border-[2px] !mr-[10px]",
                        }),
                        F[7] || (F[7] = Fe("饱和单量", -1)),
                      ]),
                      K(
                        "div",
                        Hp,
                        "每日接单量：" + Te(x.value === 100 ? "不限" : x.value),
                        1,
                      ),
                      Q(
                        W,
                        {
                          modelValue: x.value,
                          "onUpdate:modelValue":
                            F[0] || (F[0] = (Ee) => (x.value = Ee)),
                          onChange: D,
                        },
                        null,
                        8,
                        ["modelValue"],
                      ),
                      F[9] ||
                        (F[9] = K(
                          "div",
                          {
                            class: "text-[14px] mt-[24px] mb-[4px] text-white",
                          },
                          "自定义场次：",
                          -1,
                        )),
                      K("div", Wp, [
                        (ne(!0),
                        ue(
                          wt,
                          null,
                          Vt(
                            m.value,
                            (Ee, Ve) => (
                              ne(),
                              ue(
                                "div",
                                {
                                  key: Ve,
                                  class:
                                    "flex items-center mt-[10px] h-[38px] rounded-[4px] bg-[#303030] text-white pl-[15px] pr-[15px]",
                                },
                                [
                                  K("div", Vp, [
                                    Q(
                                      G,
                                      {
                                        class: "w-[12px] mr-[15px]",
                                        src: ee(Ni),
                                        fit: "fill",
                                      },
                                      null,
                                      8,
                                      ["src"],
                                    ),
                                    Fe(" " + Te(Ee.startTime), 1),
                                  ]),
                                  K(
                                    "div",
                                    Gp,
                                    " 本场饱和量：" + Te(Ee.maxQuantity),
                                    1,
                                  ),
                                  K("div", Yp, [
                                    Q(
                                      G,
                                      {
                                        class:
                                          "w-[12px] h-[12px] cursor-pointer",
                                        onClick: (Ge) => y(Ee),
                                        src: ee(Ii),
                                        fit: "fill",
                                      },
                                      null,
                                      8,
                                      ["onClick", "src"],
                                    ),
                                    Q(
                                      G,
                                      {
                                        class:
                                          "relative w-[14px] h-[15px] top-[-2px] cursor-pointer",
                                        onClick: (Ge) => T(Ee),
                                        src: ee(Ri),
                                        fit: "fill",
                                      },
                                      null,
                                      8,
                                      ["onClick", "src"],
                                    ),
                                  ]),
                                ],
                              )
                            ),
                          ),
                          128,
                        )),
                      ]),
                      Q(
                        ae,
                        {
                          class:
                            "w-[100%] h-[40px] !bg-[#303030] !border-[#303030] !text-[#00A8FF] mt-[10px]",
                          onClick: b,
                        },
                        {
                          default: le(() => [
                            Q(
                              Y,
                              { class: "text-[10px] !text-[#00A8FF] mr-[4px]" },
                              { default: le(() => [Q(ee(Ua))]), _: 1 },
                            ),
                            F[8] || (F[8] = Fe(" 添加场次 ", -1)),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    Q(k, { class: "!border-[#323232] !mt-[20px] !mb-[20px]" }),
                    K("div", $p, [
                      Q(k, {
                        direction: "vertical",
                        class: "!m-0 border-[2px] !mr-[10px]",
                      }),
                      F[10] || (F[10] = Fe("预约设置", -1)),
                    ]),
                    K("div", zp, [
                      F[11] || (F[11] = Fe(" 允许客户线上预约 ", -1)),
                      Q(
                        Ae,
                        {
                          modelValue: o.value,
                          "onUpdate:modelValue":
                            F[1] || (F[1] = (Ee) => (o.value = Ee)),
                          "inline-prompt": "",
                          "active-text": "开",
                          "inactive-text": "关",
                          style: {
                            "--el-switch-on-color": "#0067FF",
                            "--el-switch-off-color": "#808080",
                          },
                          size: "large",
                          class: "ml-[14px]",
                          onChange: u,
                        },
                        null,
                        8,
                        ["modelValue"],
                      ),
                    ]),
                    F[14] ||
                      (F[14] = K(
                        "div",
                        {
                          class:
                            "text-[12px] mt-[-6px] mb-[4px] text-[#808080]",
                        },
                        "开启后，客户可以通过小程序主页预约档期",
                        -1,
                      )),
                  ]),
                  _: 1,
                },
              ),
              i.value
                ? (ne(),
                  et(
                    Cp,
                    {
                      key: 0,
                      ref_key: "editSessionRef",
                      ref: f,
                      visible: i.value,
                      onClose: F[2] || (F[2] = (Ee) => (i.value = !1)),
                    },
                    null,
                    8,
                    ["visible"],
                  ))
                : be("", !0),
              s.value
                ? (ne(),
                  et(
                    Np,
                    {
                      key: 1,
                      ref_key: "openDateRef",
                      ref: c,
                      visible: s.value,
                      onClose: F[3] || (F[3] = (Ee) => (s.value = !1)),
                      onRefresh: U,
                    },
                    null,
                    8,
                    ["visible"],
                  ))
                : be("", !0),
              l.value
                ? (ne(),
                  et(
                    cr,
                    { key: 2, visible: l.value },
                    {
                      default: le(() => [
                        Q(ye, {
                          onClose: F[4] || (F[4] = (Ee) => (l.value = !1)),
                        }),
                      ]),
                      _: 1,
                    },
                    8,
                    ["visible"],
                  ))
                : be("", !0),
            ],
            4,
          )
        );
      };
    },
  }),
  Kp = vr(Xp, [["__scopeId", "data-v-416b3e1e"]]);
class jp {
  constructor(r, t) {
    tn(this, "scheduleSetting");
    tn(this, "dailySessions");
    tn(this, "dateEnabledCache", new Map());
    tn(this, "availableSessionsCache", new Map());
    ((this.scheduleSetting = r), (this.dailySessions = t));
  }
  isDateEnabled(r) {
    const t = typeof r == "string" ? r : this.formatDate(r),
      n = t;
    if (this.dateEnabledCache.has(n)) return this.dateEnabledCache.get(n);
    const a = this.checkDateEnabled(t);
    return (this.dateEnabledCache.set(n, a), a);
  }
  clearCache() {
    (this.dateEnabledCache.clear(), this.availableSessionsCache.clear());
  }
  checkDateEnabled(r) {
    const t = this.checkWeekdayStatus(r),
      n = this.checkSpecifiedDateStatus(r),
      a = this.getScheduleSettingUpdateTime(),
      i = this.checkSessionStatus(r),
      s = this.getSessionUpdateTime(r),
      l = [];
    if (
      (n !== null &&
        a !== null &&
        l.push({ status: n, time: a, type: "specified" }),
      i !== null &&
        s !== null &&
        l.push({ status: i, time: s, type: "session" }),
      l.length > 0)
    ) {
      l.sort((f, c) =>
        f.time && c.time ? c.time.getTime() - f.time.getTime() : 0,
      );
      const o = l[0];
      if (o.status !== null)
        return {
          isEnabled: o.status,
          reason:
            o.type === "specified"
              ? o.status
                ? "指定开放日期"
                : "指定关闭日期"
              : o.status
                ? "当日场次开放"
                : "当日场次关闭",
        };
    }
    return { isEnabled: t, reason: "基础周期规则" };
  }
  hasAvailableSessions(r) {
    const t = typeof r == "string" ? r : this.formatDate(r),
      n = `available_${t}`;
    if (this.availableSessionsCache.has(n))
      return this.availableSessionsCache.get(n);
    if (!this.dailySessions)
      return (this.availableSessionsCache.set(n, !0), !0);
    const a = this.dailySessions.get(t);
    if (
      !a ||
      !a.todaySettingCusSessions ||
      a.todaySettingCusSessions.length === 0
    )
      return (this.availableSessionsCache.set(n, !0), !0);
    const i = a.todaySettingCusSessions.some((s) => s.fieldLock === 0);
    return (this.availableSessionsCache.set(n, i), i);
  }
  checkSessionStatus(r) {
    if (!this.dailySessions) return null;
    const t = this.dailySessions.get(r);
    if (!t) return null;
    if (t.isOpen === 1) return !1;
    if (!t.todaySettingCusSessions || t.todaySettingCusSessions.length === 0)
      return t.isOpen === 0;
    const n = t.todaySettingCusSessions.some((a) => a.fieldLock === 0);
    return t.isOpen === 0 && n;
  }
  getSessionUpdateTime(r) {
    if (!this.dailySessions) return null;
    const t = this.dailySessions.get(r);
    if (!t) return null;
    const n = t.updateTime || t.createTime;
    if (n)
      try {
        return new Date(n);
      } catch (a) {
        console.error("解析当日场次更新时间出错:", a);
      }
    return null;
  }
  getScheduleSettingUpdateTime() {
    if (!this.scheduleSetting) return null;
    const r = this.scheduleSetting.specifyDateUpdateTime;
    if (r)
      try {
        return new Date(r);
      } catch (t) {
        console.error("解析指定日期设置更新时间出错:", t);
      }
    return null;
  }
  checkSpecifiedDateStatus(r) {
    if (!this.scheduleSetting) return null;
    const t = this.scheduleSetting.effectType ?? 0,
      n = this.scheduleSetting.openStartDate,
      a = this.scheduleSetting.openEndDate,
      i = this.scheduleSetting.closeStartDate,
      s = this.scheduleSetting.closeEndDate;
    if (t === 1) {
      if (this.isDateInRange(r, n, a)) return !0;
      if (this.isDateInRange(r, i, s)) return !1;
    } else if (t === 2) {
      if (this.isDateInRange(r, i, s)) return !1;
      if (this.isDateInRange(r, n, a)) return !0;
    } else {
      if (this.isDateInRange(r, i, s)) return !1;
      if (this.isDateInRange(r, n, a)) return !0;
    }
    return null;
  }
  checkWeekdayStatus(r) {
    if (!this.scheduleSetting) return !0;
    if (!this.scheduleSetting.openSchedule) return !1;
    const t = this.scheduleSetting.openSchedule
      .split(";")
      .filter((i) => i !== "");
    if (t.length === 0) return !1;
    const n = new Date(r),
      a = n.getDay() === 0 ? 7 : n.getDay();
    return t.includes(a.toString());
  }
  isDateInRange(r, t, n) {
    return !t || !n ? !1 : r >= t && r <= n;
  }
  formatDate(r) {
    const t = r.getFullYear(),
      n = (r.getMonth() + 1).toString().padStart(2, "0"),
      a = r.getDate().toString().padStart(2, "0");
    return `${t}-${n}-${a}`;
  }
}
const Qp = { key: 0 },
  Jp = { class: "mb-[25px] flex justify-between" },
  Zp = { class: "flex" },
  qp = { key: 0 },
  ev = { class: "flex" },
  tv = ["onClick"],
  rv = { class: "flex justify-between items-baseline" },
  nv = { class: "el-calendar-day_date-cell date-class" },
  av = { key: 0, class: "text-[15px] ml-[6px] mr-[7px]" },
  iv = { key: 1, class: "text-[15px] ml-[6px] mr-[7px]" },
  sv = { class: "text-[10px] text-[#999999]" },
  lv = ["innerHTML"],
  fv = {
    key: 0,
    class:
      "text-[10px] ml-auto hover:bg-[#3F3F40] w-[18px] h-[14px] rounded-[2px] flex items-center justify-center show",
  },
  ov = { class: "el-dropdown-link" },
  cv = ["src"],
  uv = ["src"],
  hv = ["src"],
  dv = { key: 0, class: "mt-[4px]" },
  xv = {
    key: 0,
    class: "schedule-calendar-row w-[100%] text-[11px] text-white flex justify-between",
  },
  pv = { class: "schedule-calendar-customer flex items-center" },
  vv = { class: "schedule-calendar-title truncate" },
  mv = { key: 0, class: "schedule-calendar-time text-right" },
  gv = { key: 1, class: "schedule-calendar-time text-right" },
  _v = {
    class:
      "absolute p-2 bottom-0 text-[10px] left-0 right-0 flex justify-between",
  },
  Tv = { key: 1, class: "text-[10px] text-[#999999] ml-auto" },
  Av = { key: 0 },
  Ev = { key: 1 },
  wv = {
    class:
      "relative w-[290px] h-[667px] p-5 pt-2 bg-[#1B1B1C] flex-shrink-0 ml-6",
  },
  Sv = { class: "flex items-center border-b border-[#323232]" },
  yv = { class: "text-[60px] text-white" },
  bv = { class: "ml-[10px]" },
  Fv = { class: "text-[14px] text-white" },
  Cv = { class: "text-[12px] text-[#666666]" },
  Dv = { class: "flex justify-between items-center mt-5" },
  kv = { class: "text-[14px] text-white" },
  Ov = ["onClick"],
  Iv = { class: "flex justify-between text-white text-[12px]" },
  Rv = { key: 0 },
  Nv = { key: 1 },
  Pv = { class: "flex items-center whitespace-nowrap shrink-0 ml-2" },
  Lv = { class: "text-[12px] text-white flex items-center mt-[10px]" },
  Bv = { class: "truncate" },
  Mv = { key: 0, class: "shrink-0" },
  Uv = { key: 1, class: "shrink-0" },
  Hv = { key: 2, class: "shrink-0" },
  Wv = { key: 3, class: "shrink-0" },
  Vv = { key: 0, class: "text-[12px] text-white flex items-center mt-[10px]" },
  Gv = { class: "line-clamp-2" },
  Yv = { class: "absolute flex justify-center mt-[20px] left-5 bottom-5" },
  $v = Yt({
    name: "schedule",
    __name: "index",
    setup(e) {
      const {
          hasPermission: r,
          checkSubAccountPermission: t,
          PermissionCodes: n,
        } = Ei(),
        a = ge(),
        i = Hl(),
        s = pr(),
        l = Fr(),
        o = ur({
          scheduleDialog: !1,
          scheduleDetail: !1,
          scheduleSetting: !1,
          searchDialog: !1,
          waitingDialog: !1,
          waitingQueryDialog: !1,
          dayliScheduleSetting: !1,
        }),
        f = ge(),
        c = ge({}),
        x = ge(0),
        h = ge(),
        d = ge(null),
        m = (J) => {
          const z = new Date(J || Date.now()),
            xe = z.getFullYear(),
            me = z.getMonth() + 1,
            De = z.getDate();
          return `${xe}-${me < 10 ? "0" + me : me}-${De < 10 ? "0" + De : De}`;
        },
        u = ge(!1),
        v = ge("auto"),
        T = ur(Df),
        y = ge(),
        b = ge(new Date()),
        D = ge(0),
        L = ge({}),
        U = ge(new Set()),
        w = ge(m()),
        F = ge({}),
        k = (J) => {
          if (!y.value) return;
          (y.value.selectDate(J), ht(), dt());
          const z = m(b.value);
          I({ day: z });
        },
        W = qe(() => i.path.includes("/set")),
        G = (J) => {
          var xe;
          const z = (xe = s.info) == null ? void 0 : xe.dailySingleQuantity;
          return z === void 0 ? !1 : z < 100 ? J >= z : (z >= 100, !1);
        },
        Y = (J) => {
          var z, xe, me;
          if (new Date(m()).getTime() > new Date(m(J)).getTime())
            return "expired";
          if (d.value) {
            if (!d.value.isDateEnabled(J).isEnabled) return "disabled";
          } else {
            if (!((z = s.info) != null && z.openSchedule)) return "disabled";
            const De = at.getLunar(J),
              xt = (xe = s.info.openSchedule) == null ? void 0 : xe.split(";"),
              Ke = ((me = F.value[J]) == null ? void 0 : me.isOpen) === 0;
            if (
              s.info.openSchedule === "" ||
              !(xt != null && xt.includes(String(De.nWeek))) ||
              !Ke
            )
              return "disabled";
          }
          return "";
        },
        ae = (J) => {
          const z = m();
          return new Date(z).getTime() == new Date(J).getTime();
        },
        Ae = qe(() => L.value[w.value] || []),
        pe = ge({}),
        ye = ge(null),
        Ee = ge(),
        Ve = () => {
          Ee.value && Ee.value.handleOpen();
        },
        Ge = (J) => {
          ((ye.value = J), (b.value = J));
        },
        Et = (J, z) => {
          if (r(n.SCHEDULE_ONLINE_C)) {
            (t(), J.preventDefault(), J.stopPropagation());
            return;
          }
          const xe = Y(z);
          u.value = !xe;
        },
        at = {
          isFestival(J) {
            let z = J.day.split("-"),
              xe = Fa.solar2lunar(z[0], z[1], z[2]),
              me = [];
            return (
              me.push(xe.festival == null ? "" : " " + xe.festival),
              me.push(xe.lunarFestival == null ? "" : "" + xe.lunarFestival),
              me.push(xe.Term == null ? "" : "" + xe.Term),
              (me = me.join("")),
              me != ""
            );
          },
          solarToLunar(J) {
            let z = J.split("-"),
              xe = Fa.solar2lunar(z[0], z[1], z[2]),
              me = xe.IMonthCn + xe.IDayCn,
              De = "";
            return (
              (De += xe.festival == null ? "" : xe.festival + " "),
              (De += xe.lunarFestival == null ? "" : xe.lunarFestival + " "),
              (De += xe.Term == null ? "" : xe.Term + " "),
              De == "" ? me : De
            );
          },
          getLunar(J) {
            let z = J.split("-");
            return Fa.solar2lunar(z[0], z[1], z[2]);
          },
        },
        C = () => {
          const J = new Map();
          (Object.keys(F.value).forEach((z) => {
            J.set(z, F.value[z]);
          }),
            (d.value = new jp(s.info, J)));
        },
        M = (J) => {
          const z = new Date(J),
            xe = z.getFullYear(),
            me = z.getMonth() + 1,
            De = z.getDate();
          return { month: `${xe}年${me}月`, day: `${De}` };
        },
        I = (J) => {
          ((w.value = J.day), (pe.value = M(J.day)));
          const z = at.getLunar(J.day);
          pe.value.lunar = `农历${z.IDayCn} ${z.festival || ""}`;
        };
      (Zt(
        () => s.info,
        () => {
          C();
        },
        { deep: !0 },
      ),
        Zt(
          () => s.scheduleTotal,
          (J) => {
            J && (c.value = J);
          },
          { deep: !0, immediate: !0 },
        ));
      const O = () => {
        ((o.searchDialog = !1), s.updateSearchStatus(!1));
      };
      Zt(
        () => s.status,
        (J) => {
          J && (o.searchDialog = !0);
        },
        { deep: !0, immediate: !0 },
      );
      const X = async () => {
          if (
            (await new Promise((J) => setTimeout(J, 50)),
            r(n.SCHEDULE_ONLINE_C))
          )
            return t();
          ((o.scheduleDialog = !0),
            Ar(() => {
              f.value.form.startTime = m(b.value);
            }),
            s.setSchedule({}));
        },
        de = (J) => {
          const z = new Date();
          z.setHours(0, 0, 0, 0);
          const xe = new Date(J);
          return (xe.setHours(0, 0, 0, 0), xe.getTime() < z.getTime());
        },
        ve = () => {
          o.dayliScheduleSetting = !0;
          let J = {
            dateStr: w.value,
            date: w.value.replace(/-/g, "."),
            weekName: Jl(w.value),
            dayliInfo: F.value[w.value] ?? {},
          };
          ((J.dayliInfo.isOpen = u.value ? 0 : 1),
            Ar(() => {
              h.value.setConfig(JSON.parse(JSON.stringify(J)));
            }));
        },
        he = async () => {
          var De, xt;
          let J = F.value[w.value] || void 0,
            z = J == null ? void 0 : J.todaySettingCusSessions,
            xe = J == null ? void 0 : J.dailySingleQuantity;
          J === void 0 &&
            ((z =
              (xt = (De = s.info) == null ? void 0 : De.cusSessions) == null
                ? void 0
                : xt.map(
                    (Ke) => (
                      Ke.fieldLock == null && (Ke.fieldLock = 0),
                      Ke.updateTime || (Ke.updateTime = Ma(new Date())),
                      delete Ke.id,
                      delete Ke.updateBy,
                      delete Ke.updateTime,
                      Ke
                    ),
                  )),
            (xe = s.info.dailySingleQuantity));
          let me = {
            dateStr: w.value,
            isOpen: u.value ? 1 : 0,
            userId: l.userInfo.id,
            dailySingleQuantity: xe,
            todaySettingCusSessions: z,
          };
          try {
            if (J === void 0) {
              const Ke = await Si(me);
              console.log("修改状态", Ke);
            } else {
              me.id = J.id;
              const Ke = await yi(me);
              console.log("设置状态", Ke);
            }
            (J === void 0
              ? await dt()
              : ((J.isOpen = u.value ? 1 : 0), (J.updateTime = Ma(new Date()))),
              C(),
              (b.value = new Date(w.value)),
              D.value++,
              Me({ message: " 设置成功" }));
          } catch (Ke) {
            console.error("Error updating daily schedule:", Ke);
          }
        },
        se = async (J) => {
          try {
            const { data: z } = await Yn({ id: J.id });
            (s.setSchedule(z), (o.scheduleDetail = !0));
          } catch (z) {
            (console.error("获取档期详情失败:", z),
              Me({ message: "获取档期详情失败" }));
          }
        },
        Re = () => {
          ((o.scheduleDetail = !0),
            Ar(() => {
              var J;
              (J = f.value) == null || J.modifyForm();
            }),
            s.updateSearchStatus(!1));
        },
        Ce = () => {
          ((o.scheduleDetail = !1),
            (o.scheduleDialog = !0),
            Ar(() => {
              var J;
              (J = f.value) == null || J.modifyForm();
            }));
        },
        it = () => {
          if (r(n.SCHEDULE_ONLINE_C)) return t();
          w0.push({ name: "ScheduleSet" });
        },
        ke = () => {
          if (r(n.CUSTOMER_MANAGE_NOT_C)) return t();
          w0.push({ name: "ScheduleOrder" });
        },
        Pt = (J) => {
          const z = {};
          return (
            J.forEach((xe) => {
              if (!xe.startTime) return;
              const me = xe.startTime.split(" ")[0];
              ((xe.hourAndMinute = window.__ONEFOLIO_SCHEDULE__.scheduleTime(xe)),
                z[me] || (z[me] = []),
                z[me].push(xe));
            }),
            z
          );
        },
        We = (J) => {
          const z = {};
          return (
            J.forEach((xe) => {
              if (!xe.dateStr) return;
              const me = xe.dateStr;
              z[me] = xe;
            }),
            z
          );
        },
        ce = (J) =>
          `${J.getFullYear()}-${String(J.getMonth() + 1).padStart(2, "0")}`,
        ht = async () => {
          var J;
          try {
            const z = ce(b.value);
            if (U.value.has(z)) return;
            const { firstDay: xe, lastDay: me } = S0(b.value),
              { data: De } = await Vn({
                isPending: 0,
                userId: l.userInfo.id,
                startTime: xe + " 00:00:00",
                endTime: me + " 23:59:59",
              }),
              xt = Pt(De);
            (Object.assign(L.value, xt), U.value.add(z));
          } catch (z) {
            (console.error("获取档期数据失败:", z),
              Me({
                message:
                  ((J = z.data) == null ? void 0 : J.msg) || "获取档期数据失败",
              }));
          }
        },
        Lt = async () => {
          if (r(n.CUSTOMER_MANAGE_NOT_C)) return t();
          const J = l.vipInfo;
          if ([$n.UNOPEN, $n.DATELINE].includes(J)) {
            await Fi("导出Excel为VIP专属功能，请开通VIP后使用");
            return;
          }
          try {
            const { firstDay: z, lastDay: xe } = S0(b.value),
              { data: me } = await Vn({
                userId: l.userInfo.id,
                startTime: z + " 00:00:00",
                endTime: xe + " 23:59:59",
              });
            if (!me || me.length === 0)
              return Me({ message: "没有可导出的数据" });
            const De = [
                { header: "创建时间", key: "createTime" },
                { header: "开始时间", key: "startTime" },
                { header: "档期状态", key: "scheduleStatusLabel" },
                { header: "时段", key: "timeSlotLabel" },
                { header: "公司", key: "company" },
                { header: "其他联系人", key: "contactsLabel" },
                { header: "预留天数", key: "reservedDays" },
                { header: "客户姓名", key: "customerName" },
                { header: "电话", key: "phone" },
                { header: "总价", key: "amount" },
                { header: "已付金额", key: "paidAmount" },
                { header: "未付金额", key: "unpaidAmount" },
                { header: "是否结清", key: "isSettle" },
                { header: "备注信息", key: "remark" },
                { header: "预约套餐", key: "servicePackageName" },
                { header: "档期类型", key: "typeName" },
                { header: "服务地点", key: "servicePlace" },
              ],
              xt = Zl(b.value);
            (wp(me.map((row) => ({
                ...row,
                paidAmount: row.isSettle ? row.amount : row.paidAmount,
                unpaidAmount: row.isSettle ? 0 : row.unpaidAmount,
                scheduleStatusLabel: window.__ONEFOLIO_SCHEDULE__.scheduleStatus(row).label,
                timeSlotLabel: window.__ONEFOLIO_SCHEDULE__.scheduleTimeSlots.find((slot) => slot.value === row.timeSlot)?.label || "具体时间",
                contactsLabel: (row.contacts || []).map((contact) => [contact.role, contact.name, contact.phone].filter(Boolean).join(" ")).join("、"),
              })), De, xt.substring(0, 8) + "档期数据.xlsx"),
              Me({ message: "导出成功" }));
          } catch (z) {
            (console.error("导出Excel失败:", z),
              Me({ message: "导出Excel失败" }));
          }
        },
        Qt = async () => {
          if (Ae.value.length === 0) return Me({ message: "没有可复制的数据" });
          try {
            const z = (
              await Promise.all(
                Ae.value.map(async (me) => {
                  if (me.id) {
                    const { data: De } = await Yn({ id: me.id });
                    return De;
                  }
                  return me;
                }),
              )
            ).map((me) => {
              const De = JSON.parse(JSON.stringify(me));
              return (
                De.userCustomerInfos &&
                  (De.userCustomerInfos = [...De.userCustomerInfos]),
                De
              );
            });
            (await af(z))
              ? Me({ message: "复制成功" })
              : Me({ message: "复制失败" });
          } catch (J) {
            (console.error("复制数据失败:", J),
              Me({ message: "复制失败，请稍后重试" }));
          }
        },
        $t = () => {
          v.value = window.innerHeight - 56 + "px";
        },
        Rr = async () => {
          try {
            const { data: J } = await ql();
            x.value = J || 0;
          } catch (J) {
            console.error("获取待确认订单数量失败:", J);
          }
        },
        gr = Ml(async () => {
          (U.value.clear(),
            (L.value = {}),
            ht(),
            s.savePackageList(),
            s.setScheduleType(),
            s.querySchedule(),
            s.queryScheduleCount(),
            Rr(),
            dt(),
            C(),
            l.getStrong(),
            un.$emit("refreshSearchAndWaitDialog"),
            await new Promise((J) => setTimeout(J, 1950)));
        }, 1950),
        dt = async () => {
          try {
            const { startDateStr: J, endDateStr: z } = Wl(b.value);
            let xe = { startDateStr: J, endDateStr: z, userId: l.userInfo.id };
            const me = await s.queryUserDailySchedule(xe);
            ((F.value = We(me)), C());
          } catch (J) {
            (console.error("获取当日档期设置失败:", J),
              Me({ message: "获取当日档期设置失败" }));
          }
        };
      return (
        Zt(
          () => l.userInfo,
          (J) => {
            J != null &&
              J.id &&
              (U.value.clear(),
              (L.value = {}),
              ht(),
              s.savePackageList(),
              s.setScheduleType(),
              s.querySchedule(),
              s.queryScheduleCount(),
              Rr(),
              dt(),
              C());
          },
          { immediate: !0 },
        ),
        $a(async () => {
          (window.addEventListener("resize", $t, !0), $t());
          const J = m();
          I({ day: J });
        }),
        za(() => {
          window.removeEventListener("resize", $t, !0);
        }),
        Ul(() => {
          Rr();
        }),
        (J, z) => {
          const xe = bi,
            me = Kt,
            De = fa,
            xt = Di,
            Ke = _i,
            ir = _n,
            bn = zl,
            Nr = Ql,
            Fn = jl,
            _a = Xl,
            Ta = Cf,
            Cn = Xa,
            Dn = ca;
          return (
            ne(),
            ue(
              wt,
              null,
              [
                W.value
                  ? be("", !0)
                  : (ne(),
                    ue("div", Qp, [
                      K(
                        "div",
                        {
                          class: "p-6 overflow-y-auto custom-scrollbar",
                          style: Hr({ height: v.value }),
                        },
                        [
                          Q(
                            Dn,
                            { locale: T },
                            {
                              default: le(() => [
                                K("div", Jp, [
                                  Q(Ke, null, {
                                    default: le(() => [
                                      Q(
                                        me,
                                        {
                                          class: "!bg-[transparent]",
                                          text: "",
                                          onClick:
                                            z[0] ||
                                            (z[0] = (_e) => k("prev-month")),
                                        },
                                        {
                                          default: le(() => [
                                            Q(
                                              xe,
                                              { class: "el-icon--right" },
                                              {
                                                default: le(() => [Q(ee(Vl))]),
                                                _: 1,
                                              },
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      K(
                                        "div",
                                        {
                                          class:
                                            "relative float-left rounded-[6px] overflow-hidden",
                                          onClick: Ve,
                                        },
                                        [
                                          Q(
                                            me,
                                            { class: "button-style" },
                                            {
                                              default: le(() => [
                                                Fe(
                                                  Te(ee(E0)(b.value).year) +
                                                    " ",
                                                  1,
                                                ),
                                                Q(De, {
                                                  direction: "vertical",
                                                }),
                                                Fe(
                                                  " " +
                                                    Te(ee(E0)(b.value).month),
                                                  1,
                                                ),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                          Gl(
                                            Q(
                                              xt,
                                              {
                                                ref_key: "monthPicker",
                                                ref: Ee,
                                                modelValue: ye.value,
                                                "onUpdate:modelValue":
                                                  z[1] ||
                                                  (z[1] = (_e) =>
                                                    (ye.value = _e)),
                                                type: "month",
                                                placeholder: "选择日期",
                                                onChange: Ge,
                                              },
                                              null,
                                              8,
                                              ["modelValue"],
                                            ),
                                            [[Yl, !1]],
                                          ),
                                        ],
                                      ),
                                      Q(
                                        me,
                                        {
                                          class: "!bg-[transparent]",
                                          text: "",
                                          onClick:
                                            z[2] ||
                                            (z[2] = (_e) => k("next-month")),
                                        },
                                        {
                                          default: le(() => [
                                            Q(
                                              xe,
                                              { class: "el-icon--right" },
                                              {
                                                default: le(() => [Q(ee($l))]),
                                                _: 1,
                                              },
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                    ]),
                                    _: 1,
                                  }),
                                  K("div", Zp, [
                                    Q(
                                      sf,
                                      {
                                        text: "刷新",
                                        "button-color": "#303030",
                                        "button-class": "!w-[72px]",
                                        "on-refresh": ee(gr),
                                      },
                                      null,
                                      8,
                                      ["on-refresh"],
                                    ),
                                    Q(
                                      me,
                                      {
                                        class: "black-btn mr-[12px]",
                                        onClick: Lt,
                                      },
                                      {
                                        default: le(() => [
                                          Q(
                                            ir,
                                            {
                                              class: "w-[12px] mr-[4px]",
                                              src: ee(Nf),
                                              fit: "fill",
                                            },
                                            null,
                                            8,
                                            ["src"],
                                          ),
                                          z[9] || (z[9] = Fe("导出Excel ", -1)),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                    Q(
                                      bn,
                                      {
                                        value: x.value,
                                        hidden: x.value <= 0,
                                        max: 99,
                                        class: "mr-[12px]",
                                        "badge-class": "badgeStyle",
                                      },
                                      {
                                        default: le(() => [
                                          Q(
                                            me,
                                            { class: "black-btn", onClick: ke },
                                            {
                                              default: le(() => [
                                                Q(
                                                  ir,
                                                  {
                                                    class: "w-[16px] mr-[4px]",
                                                    src: ee(Pf),
                                                    fit: "fill",
                                                  },
                                                  null,
                                                  8,
                                                  ["src"],
                                                ),
                                                z[10] ||
                                                  (z[10] = Fe("预约订单 ", -1)),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                        ]),
                                        _: 1,
                                      },
                                      8,
                                      ["value", "hidden"],
                                    ),
                                    Q(
                                      me,
                                      {
                                        class: "black-btn",
                                        onClick:
                                          z[3] ||
                                          (z[3] = (_e) =>
                                            (o.waitingDialog = !0)),
                                      },
                                      {
                                        default: le(() => [
                                          Q(
                                            ir,
                                            {
                                              class: "w-[12px] mr-[4px]",
                                              src: ee(Rf),
                                              fit: "fill",
                                            },
                                            null,
                                            8,
                                            ["src"],
                                          ),
                                          z[11] || (z[11] = Fe("待定档期", -1)),
                                          c.value.pendingTotal
                                            ? (ne(),
                                              ue(
                                                "span",
                                                qp,
                                                "(" +
                                                  Te(
                                                    c.value.pendingTotal || "",
                                                  ) +
                                                  ")",
                                                1,
                                              ))
                                            : be("", !0),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                    Q(
                                      me,
                                      { class: "black-btn", onClick: it },
                                      {
                                        default: le(() => [
                                          Q(
                                            ir,
                                            {
                                              class: "w-[12px] mr-[4px]",
                                              src: ee(C0),
                                              fit: "fill",
                                            },
                                            null,
                                            8,
                                            ["src"],
                                          ),
                                          z[12] ||
                                            (z[12] = Fe("档期设置 ", -1)),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                  ]),
                                ]),
                                K("div", ev, [
                                  (ne(),
                                  et(
                                    Ta,
                                    {
                                      ref_key: "calendar",
                                      ref: y,
                                      modelValue: b.value,
                                      "onUpdate:modelValue":
                                        z[4] || (z[4] = (_e) => (b.value = _e)),
                                      key: D.value,
                                      class: "!bg-[#121212]",
                                    },
                                    {
                                      "date-cell": le(({ data: _e }) => [
                                        K(
                                          "div",
                                          {
                                            class: vt([
                                              "relative h-[100%] p-2",
                                              [
                                                Y(_e.day) === "expired"
                                                  ? "black-expired"
                                                  : Y(_e.day) === "disabled"
                                                    ? "black-disabled"
                                                    : "",
                                              ],
                                            ]),
                                            onClick: (Bt) => I(_e),
                                          },
                                          [
                                            K("div", rv, [
                                              K("div", nv, [
                                                ae(_e.day)
                                                  ? (ne(),
                                                    ue("div", av, "今天"))
                                                  : (ne(),
                                                    ue(
                                                      "div",
                                                      iv,
                                                      Te(
                                                        _e.day
                                                          .split("-")
                                                          .slice(1)[1],
                                                      ),
                                                      1,
                                                    )),
                                                K("div", sv, [
                                                  K(
                                                    "span",
                                                    {
                                                      innerHTML:
                                                        at.solarToLunar(_e.day),
                                                    },
                                                    null,
                                                    8,
                                                    lv,
                                                  ),
                                                ]),
                                              ]),
                                              de(_e.day)
                                                ? be("", !0)
                                                : (ne(),
                                                  ue("div", fv, [
                                                    Q(
                                                      _a,
                                                      {
                                                        trigger: "click",
                                                        ref_key: "dropdownRef",
                                                        ref: a,
                                                      },
                                                      {
                                                        dropdown: le(() => [
                                                          Q(Fn, null, {
                                                            default: le(() => [
                                                              Q(
                                                                Nr,
                                                                { onClick: he },
                                                                {
                                                                  default: le(
                                                                    () => [
                                                                      K(
                                                                        "img",
                                                                        {
                                                                          class:
                                                                            "item-icon",
                                                                          src: u.value
                                                                            ? ee(
                                                                                Of,
                                                                              )
                                                                            : ee(
                                                                                If,
                                                                              ),
                                                                        },
                                                                        null,
                                                                        8,
                                                                        cv,
                                                                      ),
                                                                      Fe(
                                                                        Te(
                                                                          u.value
                                                                            ? "关闭当日档期"
                                                                            : "开放当日档期",
                                                                        ),
                                                                        1,
                                                                      ),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ),
                                                              Q(
                                                                Nr,
                                                                { onClick: X },
                                                                {
                                                                  default: le(
                                                                    () => [
                                                                      K(
                                                                        "img",
                                                                        {
                                                                          class:
                                                                            "item-icon",
                                                                          src: ee(
                                                                            kf,
                                                                          ),
                                                                        },
                                                                        null,
                                                                        8,
                                                                        uv,
                                                                      ),
                                                                      z[13] ||
                                                                        (z[13] =
                                                                          Fe(
                                                                            "添加档期 ",
                                                                            -1,
                                                                          )),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ),
                                                              Q(
                                                                Nr,
                                                                { onClick: ve },
                                                                {
                                                                  default: le(
                                                                    () => [
                                                                      K(
                                                                        "img",
                                                                        {
                                                                          class:
                                                                            "item-icon",
                                                                          src: ee(
                                                                            C0,
                                                                          ),
                                                                        },
                                                                        null,
                                                                        8,
                                                                        hv,
                                                                      ),
                                                                      z[14] ||
                                                                        (z[14] =
                                                                          Fe(
                                                                            "当日设置 ",
                                                                            -1,
                                                                          )),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ),
                                                            ]),
                                                            _: 1,
                                                          }),
                                                        ]),
                                                        default: le(() => [
                                                          K("span", ov, [
                                                            Q(
                                                              xe,
                                                              {
                                                                class:
                                                                  "!text-[#ffffff]",
                                                                onClick: (Bt) =>
                                                                  Et(
                                                                    Bt,
                                                                    _e.day,
                                                                  ),
                                                              },
                                                              {
                                                                default: le(
                                                                  () => [
                                                                    Q(ee(Kl)),
                                                                  ],
                                                                ),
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
                                                  ])),
                                            ]),
                                            L.value[_e.day]
                                              ? (ne(),
                                                ue("ul", dv, [
                                                  (ne(!0),
                                                  ue(
                                                    wt,
                                                    null,
                                                    Vt(
                                                      L.value[_e.day],
                                                      (Bt, Jr) => (
                                                        ne(),
                                                        ue(
                                                          "li",
                                                          {
                                                            class: "mt-[3px]",
                                                            key: Jr,
                                                          },
                                                          [
                                                            Jr < 3
                                                              ? (ne(),
                                                                ue("div", xv, [
                                                                  K("div", pv, [
                                                                    K(
                                                                      "i",
                                                                      {
                                                                        style:
                                                                          Hr({
                                                                            "background-color":
                                                                              ee(
                                                                                Gn,
                                                                              )(
                                                                                Bt,
                                                                              ),
                                                                          }),
                                                                        class:
                                                                          "w-[5px] h-[5px] rounded-[50%] block mr-[4px]",
                                                                      },
                                                                      null,
                                                                      4,
                                                                    ),
                                                                    K(
                                                                      "span",
                                                                      vv,
                                                                      Te(
                                                                        window.__ONEFOLIO_SCHEDULE__.scheduleTitle(Bt),
                                                                      ),
                                                                      1,
                                                                    ),
                                                                  ]),
                                                                  Bt.hourAndMinute
                                                                    ? (ne(),
                                                                      ue(
                                                                        "div",
                                                                        mv,
                                                                        Te(
                                                                          window.__ONEFOLIO_SCHEDULE__.scheduleTime(Bt).split(" ")[0],
                                                                        ),
                                                                        1,
                                                                      ))
                                                                    : (ne(),
                                                                      ue(
                                                                        "div",
                                                                        gv,
                                                                        "待定",
                                                                      )),
                                                                ]))
                                                              : be("", !0),
                                                          ],
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                                ]))
                                              : be("", !0),
                                            K("div", _v, [
                                              de(_e.day)
                                                ? be("", !0)
                                                : (ne(),
                                                  ue(
                                                    "span",
                                                    {
                                                      key: 0,
                                                      class:
                                                        "show flex items-center text-[#00A8FF]",
                                                      onClick: X,
                                                    },
                                                    [
                                                      Q(
                                                        xe,
                                                        {
                                                          class:
                                                            "el-icon--right ml-0 text-[#00A8FF]",
                                                          size: "8px",
                                                        },
                                                        {
                                                          default: le(() => [
                                                            Q(ee(Ua)),
                                                          ]),
                                                          _: 1,
                                                        },
                                                      ),
                                                      z[15] ||
                                                        (z[15] = Fe(
                                                          "添加",
                                                          -1,
                                                        )),
                                                    ],
                                                  )),
                                              L.value[_e.day]
                                                ? (ne(),
                                                  ue("div", Tv, [
                                                    G(L.value[_e.day].length)
                                                      ? (ne(),
                                                        ue("span", Av, "满"))
                                                      : (ne(),
                                                        ue(
                                                          "span",
                                                          Ev,
                                                          Te(
                                                            L.value[_e.day]
                                                              .length,
                                                          ) + "条",
                                                          1,
                                                        )),
                                                  ]))
                                                : be("", !0),
                                            ]),
                                          ],
                                          10,
                                          tv,
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["modelValue"],
                                  )),
                                  K("div", wv, [
                                    K("div", Sv, [
                                      K("div", yv, Te(pe.value.day), 1),
                                      K("div", bv, [
                                        K("div", Fv, Te(pe.value.month), 1),
                                        K("div", Cv, Te(pe.value.lunar), 1),
                                      ]),
                                    ]),
                                    K("div", Dv, [
                                      K(
                                        "div",
                                        kv,
                                        "当日档期：" + Te(Ae.value.length) + "条",
                                        1,
                                      ),
                                      K(
                                        "div",
                                        {
                                          class:
                                            "text-[12px] text-[#0067FF] underline cursor-pointer",
                                          onClick: Qt,
                                        },
                                        "复制档期 ",
                                      ),
                                    ]),
                                    Q(
                                      Cn,
                                      { class: "!h-[430px] !bg-[#1B1B1C]" },
                                      {
                                        default: le(() => [
                                          (ne(!0),
                                          ue(
                                            wt,
                                            null,
                                            Vt(
                                              Ae.value,
                                              (_e, Bt) => (
                                                ne(),
                                                ue(
                                                  "div",
                                                  {
                                                    class:
                                                      "relative p-[15px] bg-[#373739] cursor-pointer mt-[10px] left-bar",
                                                    style: Hr({
                                                      "border-left-color":
                                                        ee(Gn)(_e),
                                                    }),
                                                    key: Bt,
                                                    onClick: (Jr) => se(_e),
                                                  },
                                                  [
                                                    K("div", Iv, [
                                                      ee(r)(
                                                        ee(n)
                                                          .CUSTOMER_MANAGE_NOT_C,
                                                      )
                                                        ? (ne(),
                                                          ue(
                                                            "span",
                                                            Nv,
                                                            Te(
                                                              window.__ONEFOLIO_SCHEDULE__.scheduleTitle(_e),
                                                            ),
                                                            1,
                                                          ))
                                                        : (ne(),
                                                          ue(
                                                            "span",
                                                            Rv,
                                                            Te(
                                                              _e.phone
                                                                ? window.__ONEFOLIO_SCHEDULE__.scheduleTitle(_e) +
                                                                    " / " +
                                                                    _e.phone
                                                                : window.__ONEFOLIO_SCHEDULE__.scheduleTitle(_e),
                                                            ),
                                                            1,
                                                          )),
                                                      K("span", Pv, [
                                                        Q(
                                                          ir,
                                                          {
                                                            class:
                                                              "w-[12px] mr-[2px]",
                                                            src: ee(Za),
                                                            fit: "fill",
                                                          },
                                                          null,
                                                          8,
                                                          ["src"],
                                                        ),
                                                        Fe(
                                                          Te(_e.hourAndMinute),
                                                          1,
                                                        ),
                                                      ]),
                                                    ]),
                                                    K("div", {class: "schedule-card-meta"},
                                                      [_e.company, _e.servicePlace, _e.typeName].filter(Boolean).join(" · "),
                                                      1,
                                                    ),
                                                    K("div", {...Lv, style: _e.status === "blocked" ? {display: "none"} : null}, [
                                                      K(
                                                        "span",
                                                        Bv,
                                                        Te(
                                                          _e.servicePackageName ||
                                                            "无",
                                                        ),
                                                        1,
                                                      ),
                                                      Q(De, {
                                                        direction: "vertical",
                                                        class:
                                                          "!ml-[10px] !mr-[10px]",
                                                      }),
                                                      _e.amount
                                                        ? be("", !0)
                                                        : (ne(),
                                                          ue(
                                                            "span",
                                                            Mv,
                                                            "￥ 0.00",
                                                          )),
                                                      _e.paidAmount &&
                                                      _e.isSettle == 0
                                                        ? (ne(),
                                                          ue(
                                                            "span",
                                                            Uv,
                                                            "￥ " +
                                                              Te(_e.amount) +
                                                              "（已付定金）",
                                                            1,
                                                          ))
                                                        : be("", !0),
                                                      _e.isSettle == 1
                                                        ? (ne(),
                                                          ue(
                                                            "span",
                                                            Hv,
                                                            "￥ " +
                                                              Te(_e.amount) +
                                                              "（已付全款）",
                                                            1,
                                                          ))
                                                        : be("", !0),
                                                      !_e.paidAmount &&
                                                      _e.isSettle == 0 &&
                                                      _e.amount
                                                        ? (ne(),
                                                          ue(
                                                            "span",
                                                            Wv,
                                                            "￥ " +
                                                              Te(_e.amount) +
                                                              "（未付款）",
                                                            1,
                                                          ))
                                                        : be("", !0),
                                                    ], 4),
                                                    _e.remark
                                                      ? (ne(),
                                                        ue("div", Vv, [
                                                          z[16] ||
                                                            (z[16] = K(
                                                              "span",
                                                              {
                                                                class:
                                                                  "flex-shrink-0",
                                                              },
                                                              "备注：",
                                                              -1,
                                                            )),
                                                          K(
                                                            "span",
                                                            Gv,
                                                            Te(_e.remark),
                                                            1,
                                                          ),
                                                        ]))
                                                      : be("", !0),
                                                  ],
                                                  12,
                                                  Ov,
                                                )
                                              ),
                                            ),
                                            128,
                                          )),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                    K("div", Yv, [
                                      Q(
                                        me,
                                        {
                                          type: "primary",
                                          class: "w-[120px] !h-[40px]",
                                          onClick: X,
                                        },
                                        {
                                          default: le(() => [
                                            Q(
                                              xe,
                                              {
                                                class:
                                                  "el-icon--right mr-[6px]",
                                                size: "10px",
                                              },
                                              {
                                                default: le(() => [Q(ee(Ua))]),
                                                _: 1,
                                              },
                                            ),
                                            z[17] ||
                                              (z[17] = Fe("添加档期 ", -1)),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                    ]),
                                  ]),
                                ]),
                              ]),
                              _: 1,
                            },
                            8,
                            ["locale"],
                          ),
                        ],
                        4,
                      ),
                      o.scheduleDialog
                        ? (ne(),
                          et(
                            rf,
                            {
                              key: 0,
                              visible: o.scheduleDialog,
                              onClose:
                                z[5] ||
                                (z[5] = (_e) => (o.scheduleDialog = !1)),
                              onRefresh: ee(gr),
                              ref_key: "editScheduleRef",
                              ref: f,
                            },
                            null,
                            8,
                            ["visible", "onRefresh"],
                          ))
                        : be("", !0),
                      o.scheduleDetail
                        ? (ne(),
                          et(
                            nf,
                            {
                              key: 1,
                              visible: o.scheduleDetail,
                              onClose:
                                z[6] ||
                                (z[6] = (_e) => (o.scheduleDetail = !1)),
                              onOpenEdit: Ce,
                              onRefresh: ee(gr),
                            },
                            null,
                            8,
                            ["visible", "onRefresh"],
                          ))
                        : be("", !0),
                      o.searchDialog
                        ? (ne(),
                          et(
                            Qf,
                            {
                              key: 2,
                              visible: o.searchDialog,
                              onClose: O,
                              onOpenSchedule: Re,
                            },
                            null,
                            8,
                            ["visible"],
                          ))
                        : be("", !0),
                      o.waitingDialog
                        ? (ne(),
                          et(
                            uo,
                            {
                              key: 3,
                              visible: o.waitingDialog,
                              onClose:
                                z[7] || (z[7] = (_e) => (o.waitingDialog = !1)),
                              onOpenSchedule: Re,
                            },
                            null,
                            8,
                            ["visible"],
                          ))
                        : be("", !0),
                      o.dayliScheduleSetting
                        ? (ne(),
                          et(
                            Ro,
                            {
                              key: 4,
                              ref_key: "dayliSetRef",
                              ref: h,
                              onClose:
                                z[8] ||
                                (z[8] = (_e) => (o.dayliScheduleSetting = !1)),
                              onRefresh: dt,
                              visible: o.dayliScheduleSetting,
                            },
                            null,
                            8,
                            ["visible"],
                          ))
                        : be("", !0),
                    ])),
                W.value
                  ? (ne(),
                    et(Kp, { key: 1, scrollH: v.value }, null, 8, ["scrollH"]))
                  : be("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  Em = vr($v, [["__scopeId", "data-v-99718d52"]]);
export { Em as default };
