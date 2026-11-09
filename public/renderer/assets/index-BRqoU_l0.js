import {
  cT as Dl,
  bt as Oe,
  bu as ve,
  cZ as _e,
  bs as et,
  P as v,
  e4 as ct,
  cX as Al,
  gg as Re,
  d0 as Mt,
  gh as Vl,
  gi as al,
  gj as Fl,
  dB as sl,
  d as Pe,
  bz as Ee,
  w as me,
  aB as Bl,
  d3 as Me,
  I as Ie,
  r as V,
  H as ut,
  y as n,
  gk as Hl,
  aH as dt,
  F as xe,
  bC as ft,
  bI as ql,
  d4 as Ve,
  dD as Wl,
  p as Ot,
  dl as Je,
  dv as Kl,
  M as Gl,
  d9 as Ul,
  dA as Bt,
  ah as be,
  gl as jl,
  de as Zl,
  cV as Rt,
  e as oe,
  bv as ht,
  dc as Ht,
  o as x,
  k as j,
  j as le,
  c as ae,
  b as Z,
  f as ke,
  f4 as vt,
  z as P,
  aa as we,
  dH as pt,
  d6 as Yl,
  by as nl,
  fB as Xl,
  al as gt,
  m as Ye,
  t as Se,
  bA as ge,
  x as Ke,
  h as mt,
  fL as yt,
  gm as Fe,
  dU as bt,
  bD as qt,
  da as Jl,
  dq as Ql,
  cY as Be,
  gn as _l,
  dI as ol,
  go as ea,
  gp as Wt,
  ec as Kt,
  gq as il,
  fJ as ta,
  dr as St,
  ds as ce,
  gr as rl,
  d8 as la,
  bJ as cl,
  dd as aa,
  dW as sa,
  dm as nt,
  dK as na,
  dX as oa,
  cU as ia,
  d5 as ra,
  e0 as ca,
  dY as ua,
  e2 as da,
  e1 as fa,
  dF as ha,
  d$ as va,
  dE as pa,
  s as De,
  Y as Xe,
  ag as ga,
  bF as ma,
  dp as ya,
  J as Gt,
  bM as ba,
  v as Sa,
  fG as ka,
  g4 as Ut,
  gs as xa,
  fK as Ca,
} from "./index-H5P69xwE.js";
import { t as jt, E as ot, C as Na } from "./index-BcpYX-RA.js";
import { a as wa } from "./index-Dh0xwAF8.js";
import { a as Ea } from "./el-radio-B8vcGEdN.js";
var Ta = 1 / 0;
function za(e) {
  var l = e == null ? 0 : e.length;
  return l ? Dl(e, Ta) : [];
}
const ul = Oe({
    modelValue: { type: ve([Number, String, Array, Object]) },
    options: { type: ve(Array), default: () => [] },
    props: { type: ve(Object), default: () => ({}) },
    virtualScroll: Boolean,
    itemSize: { type: Number, default: 34 },
    height: { type: Number, default: 204 },
  }),
  $a = {
    expandTrigger: "click",
    multiple: !1,
    checkStrictly: !1,
    emitPath: !0,
    lazy: !1,
    lazyLoad: ct,
    value: "value",
    label: "label",
    children: "children",
    leaf: "leaf",
    disabled: "disabled",
    hoverThreshold: 500,
    checkOnClickNode: !1,
    checkOnClickLeaf: !0,
    showPrefix: !0,
  },
  Ia = Oe({
    ...ul,
    border: { type: Boolean, default: !0 },
    renderLabel: { type: Function },
  }),
  Zt = (e) => !0,
  La = { [et]: Zt, [_e]: Zt, close: () => !0, "expand-change": (e) => e },
  Ma = (e) => v(() => ({ ...$a, ...e.props })),
  Yt = "itemRendered",
  Xt = "scroll",
  it = "end-reached",
  dl = "forward",
  Oa = "backward",
  kt = "auto",
  Ra = "start",
  Jt = "center",
  Pa = "horizontal",
  fl = "vertical",
  xt = "negative",
  hl = "positive-ascending",
  vl = "positive-descending",
  Da = { [Pa]: "left", [fl]: "top" },
  Ct = Re({ type: ve([Number, Function]), required: !0 }),
  Nt = Re({ type: Number }),
  wt = Re({ type: Number, default: 2 }),
  Aa = Re({ type: String, values: ["ltr", "rtl"], default: "ltr" }),
  Et = Re({ type: Number, default: 0 }),
  Qe = Re({ type: Number, required: !0 }),
  pl = Re({ type: String, values: ["horizontal", "vertical"], default: fl }),
  gl = Oe({
    className: { type: String, default: "" },
    containerElement: { type: ve([String, Object]), default: "div" },
    data: { type: ve(Array), default: () => Al([]) },
    direction: Aa,
    height: { type: [String, Number], required: !0 },
    innerElement: { type: [String, Object], default: "div" },
    innerProps: { type: ve(Object), default: () => ({}) },
    style: { type: ve([Object, String, Array, Boolean]), default: void 0 },
    useIsScrolling: Boolean,
    width: { type: [Number, String], required: !1 },
    innerWidth: { type: [Number, String], required: !1 },
    perfMode: { type: Boolean, default: !0 },
    scrollbarAlwaysOn: Boolean,
  }),
  Va = Oe({
    cache: wt,
    estimatedItemSize: Nt,
    layout: pl,
    initScrollOffset: Et,
    total: Qe,
    itemSize: Ct,
    ...gl,
  }),
  Tt = { type: Number, default: 6 },
  ml = { type: Number, default: 0 },
  yl = { type: Number, default: 2 },
  Ss = Oe({
    columnCache: wt,
    columnWidth: Ct,
    estimatedColumnWidth: Nt,
    estimatedRowHeight: Nt,
    initScrollLeft: Et,
    initScrollTop: Et,
    itemKey: {
      type: ve(Function),
      default: ({ columnIndex: e, rowIndex: l }) => `${l}:${e}`,
    },
    rowCache: wt,
    rowHeight: Ct,
    totalColumn: Qe,
    totalRow: Qe,
    hScrollbarSize: Tt,
    vScrollbarSize: Tt,
    scrollbarStartGap: ml,
    scrollbarEndGap: yl,
    role: String,
    ...gl,
  }),
  Fa = Oe({
    alwaysOn: Boolean,
    class: String,
    layout: pl,
    total: Qe,
    ratio: { type: Number, required: !0 },
    clientSize: { type: Number, required: !0 },
    scrollFrom: { type: Number, required: !0 },
    scrollbarSize: Tt,
    startGap: ml,
    endGap: yl,
    visible: Boolean,
  }),
  Ba = (e, l) => (e < l ? dl : Oa),
  zt = (e) => e === "ltr" || e === "rtl" || e === "horizontal";
let Ae = null;
function Qt(e = !1) {
  if (Ae === null || e) {
    const l = document.createElement("div"),
      a = l.style;
    ((a.width = "50px"),
      (a.height = "50px"),
      (a.overflow = "scroll"),
      (a.direction = "rtl"));
    const u = document.createElement("div"),
      s = u.style;
    return (
      (s.width = "100px"),
      (s.height = "100px"),
      l.appendChild(u),
      document.body.appendChild(l),
      l.scrollLeft > 0
        ? (Ae = vl)
        : ((l.scrollLeft = 1), l.scrollLeft === 0 ? (Ae = xt) : (Ae = hl)),
      document.body.removeChild(l),
      Ae
    );
  }
  return Ae;
}
function Ha({ move: e, size: l, bar: a }, u) {
  const s = {},
    f = `translate${a.axis}(${e}px)`;
  return (
    (s[a.size] = l),
    (s.transform = f),
    u === "horizontal" ? (s.height = "100%") : (s.width = "100%"),
    s
  );
}
var _t =
  Number.isNaN ||
  function (l) {
    return typeof l == "number" && l !== l;
  };
function qa(e, l) {
  return !!(e === l || (_t(e) && _t(l)));
}
function Wa(e, l) {
  if (e.length !== l.length) return !1;
  for (var a = 0; a < e.length; a++) if (!qa(e[a], l[a])) return !1;
  return !0;
}
function Ka(e, l) {
  l === void 0 && (l = Wa);
  var a = null;
  function u() {
    for (var s = [], f = 0; f < arguments.length; f++) s[f] = arguments[f];
    if (a && a.lastThis === this && l(s, a.lastArgs)) return a.lastResult;
    var y = e.apply(this, s);
    return ((a = { lastResult: y, lastArgs: s, lastThis: this }), y);
  }
  return (
    (u.clear = function () {
      a = null;
    }),
    u
  );
}
const Ga = () => {
    const e = Mt().proxy.$props;
    return v(() => {
      const l = (a, u, s) => ({});
      return e.perfMode ? Vl(l) : Ka(l);
    });
  },
  Ua = ({ atEndEdge: e, atStartEdge: l, layout: a }, u) => {
    let s,
      f = 0;
    const y = (g) => (g < 0 && l.value) || (g > 0 && e.value);
    return {
      hasReachedEdge: y,
      onWheel: (g) => {
        al(s);
        let { deltaX: d, deltaY: o } = g;
        g.shiftKey && o !== 0 && ((d = o), (o = 0));
        const C = a.value === "horizontal" ? d : o;
        y(C) ||
          ((f += C),
          !Fl() && C !== 0 && g.preventDefault(),
          (s = sl(() => {
            (u(f), (f = 0));
          })));
      },
    };
  },
  ja = Pe({
    name: "ElVirtualScrollBar",
    props: Fa,
    emits: ["scroll", "start-move", "stop-move"],
    setup(e, { emit: l }) {
      const a = v(() => e.startGap + e.endGap),
        u = Ee("virtual-scrollbar"),
        s = Ee("scrollbar"),
        f = V(),
        y = V();
      let b = null,
        g = null;
      const d = ut({ isDragging: !1, traveled: 0 }),
        o = v(() => Hl[e.layout]),
        C = v(() => e.clientSize - n(a)),
        M = v(() => ({
          position: "absolute",
          width: `${e.layout === "horizontal" ? C.value : e.scrollbarSize}px`,
          height: `${e.layout === "horizontal" ? e.scrollbarSize : C.value}px`,
          [Da[e.layout]]: "2px",
          right: "2px",
          bottom: "2px",
          borderRadius: "4px",
        })),
        Y = v(() => {
          const S = e.ratio;
          if (S >= 100) return Number.POSITIVE_INFINITY;
          if (S >= 50) return (S * C.value) / 100;
          const h = C.value / 3;
          return Math.floor(Math.min(Math.max((S * C.value) / 100, 20), h));
        }),
        T = v(() => {
          if (!Number.isFinite(Y.value)) return { display: "none" };
          const S = `${Y.value}px`;
          return Ha({ bar: o.value, size: S, move: d.traveled }, e.layout);
        }),
        $ = v(() => Math.ceil(e.clientSize - Y.value - n(a))),
        ee = () => {
          (window.addEventListener("mousemove", I),
            window.addEventListener("mouseup", J));
          const S = n(y);
          S &&
            ((g = document.onselectstart),
            (document.onselectstart = () => !1),
            S.addEventListener("touchmove", I, { passive: !0 }),
            S.addEventListener("touchend", J));
        },
        X = () => {
          (window.removeEventListener("mousemove", I),
            window.removeEventListener("mouseup", J),
            (document.onselectstart = g),
            (g = null));
          const S = n(y);
          S &&
            (S.removeEventListener("touchmove", I),
            S.removeEventListener("touchend", J));
        },
        _ = (S) => {
          (S.stopImmediatePropagation(),
            !(S.ctrlKey || [1, 2].includes(S.button)) &&
              ((d.isDragging = !0),
              (d[o.value.axis] =
                S.currentTarget[o.value.offset] -
                (S[o.value.client] -
                  S.currentTarget.getBoundingClientRect()[o.value.direction])),
              l("start-move"),
              ee()));
        },
        J = () => {
          ((d.isDragging = !1), (d[o.value.axis] = 0), l("stop-move"), X());
        },
        I = (S) => {
          const { isDragging: h } = d;
          if (!h || !y.value || !f.value) return;
          const R = d[o.value.axis];
          if (!R) return;
          al(b);
          const m =
            (f.value.getBoundingClientRect()[o.value.direction] -
              S[o.value.client]) *
              -1 -
            (y.value[o.value.offset] - R);
          b = sl(() => {
            ((d.traveled = Math.max(0, Math.min(m, $.value))),
              l("scroll", m, $.value));
          });
        },
        q = (S) => {
          const h =
            Math.abs(
              S.target.getBoundingClientRect()[o.value.direction] -
                S[o.value.client],
            ) -
            y.value[o.value.offset] / 2;
          ((d.traveled = Math.max(0, Math.min(h, $.value))),
            l("scroll", h, $.value));
        };
      return (
        me(
          () => e.scrollFrom,
          (S) => {
            d.isDragging || (d.traveled = Math.ceil(S * $.value));
          },
        ),
        Bl(() => {
          X();
        }),
        () =>
          Me(
            "div",
            {
              role: "presentation",
              ref: f,
              class: [
                u.b(),
                e.class,
                (e.alwaysOn || d.isDragging) && "always-on",
              ],
              style: M.value,
              onMousedown: Ie(q, ["stop", "prevent"]),
              onTouchstartPrevent: _,
            },
            Me(
              "div",
              { ref: y, class: s.e("thumb"), style: T.value, onMousedown: _ },
              [],
            ),
          )
      );
    },
  }),
  Za = ({
    name: e,
    getOffset: l,
    getItemSize: a,
    getItemOffset: u,
    getEstimatedTotalSize: s,
    getStartIndexForOffset: f,
    getStopIndexForStartIndex: y,
    initCache: b,
    clearCache: g,
    validateProps: d,
  }) =>
    Pe({
      name: e ?? "ElVirtualList",
      props: Va,
      emits: [Yt, Xt, it],
      setup(o, { emit: C, expose: M }) {
        d(o);
        const Y = Mt(),
          T = Ee("vl"),
          $ = V(b(o, Y)),
          ee = Ga(),
          X = V(),
          _ = V(),
          J = V(),
          I = V({
            isScrolling: !1,
            scrollDir: dl,
            scrollOffset: Ve(o.initScrollOffset) ? o.initScrollOffset : 0,
            updateRequested: !1,
            isScrollbarDragging: !1,
          }),
          q = v(() => {
            const { total: p, cache: O } = o,
              { isScrolling: E, scrollDir: Q, scrollOffset: U } = n(I);
            if (p === 0) return [0, 0, 0, 0];
            const te = f(o, U, n($)),
              ye = y(o, te, U, n($)),
              ze = !E || Q === "backward" ? Math.max(1, O) : 1,
              $e = !E || Q === "forward" ? Math.max(1, O) : 1;
            return [
              Math.max(0, te - ze),
              Math.max(0, Math.min(p - 1, ye + $e)),
              te,
              ye,
            ];
          }),
          S = v(() => s(o, n($))),
          h = v(() => zt(o.layout)),
          R = v(() => [
            {
              position: "relative",
              [`overflow-${h.value ? "x" : "y"}`]: "scroll",
              WebkitOverflowScrolling: "touch",
              willChange: "transform",
            },
            {
              direction: o.direction,
              height: Ve(o.height) ? `${o.height}px` : o.height,
              width: Ve(o.width) ? `${o.width}px` : o.width,
            },
            o.style,
          ]),
          m = v(() => {
            const p = n(S),
              O = n(h),
              E = o.innerWidth;
            return {
              height: O ? "100%" : `${p}px`,
              pointerEvents: n(I).isScrolling ? "none" : void 0,
              width: O
                ? `${p}px`
                : E !== void 0
                  ? Ve(E)
                    ? `${E}px`
                    : E
                  : "100%",
              margin: 0,
              boxSizing: "border-box",
            };
          }),
          N = v(() => (h.value ? o.width : o.height)),
          F = v(() => Math.max(0, S.value - N.value)),
          B = (p) => jl(p, 0, F.value),
          ue = 1,
          se = (p) => ({ start: !Bt(p, 0, ue), end: !Bt(F.value, p, ue) }),
          H = v(() => B(I.value.scrollOffset)),
          W = v(() => se(H.value));
        let ie = W.value;
        const { onWheel: fe } = Ua(
          {
            atStartEdge: v(() => W.value.start),
            atEndEdge: v(() => W.value.end),
            layout: v(() => o.layout),
          },
          (p) => {
            var O, E;
            ((E = (O = J.value).onMouseUp) == null || E.call(O),
              G(Math.min(I.value.scrollOffset + p, F.value)));
          },
        );
        Wl(X, "wheel", fe, { passive: !1 });
        const Te = () => {
            const { total: p } = o;
            if (p > 0) {
              const [U, te, ye, ze] = n(q);
              C(Yt, U, te, ye, ze);
            }
            const { scrollDir: O, scrollOffset: E, updateRequested: Q } = n(I);
            C(Xt, O, E, Q);
          },
          c = (p, O) => {
            const E = se(O),
              Q = o.direction === "rtl" ? "left" : "right",
              U = o.direction === "rtl" ? "right" : "left";
            (p === "forward" &&
              E.end &&
              !ie.end &&
              C(it, h.value ? Q : "bottom"),
              p === "backward" &&
                E.start &&
                !ie.start &&
                C(it, h.value ? U : "top"),
              (ie = E));
          },
          k = (p, { isScrolling: O, updateRequested: E }) => {
            const Q = n(I),
              U = Math.max(p, 0);
            if (U === Q.scrollOffset) return;
            const te = Ba(Q.scrollOffset, U);
            ((I.value = {
              ...Q,
              isScrolling: O,
              scrollDir: te,
              scrollOffset: U,
              updateRequested: E,
            }),
              c(te, B(U)),
              be(Le));
          },
          w = (p) => {
            const {
              clientHeight: O,
              scrollHeight: E,
              scrollTop: Q,
            } = p.currentTarget;
            n(I).scrollOffset !== Q &&
              k(Math.min(Q, E - O), { isScrolling: !0, updateRequested: !1 });
          },
          K = (p) => {
            const {
              clientWidth: O,
              scrollLeft: E,
              scrollWidth: Q,
            } = p.currentTarget;
            if (n(I).scrollOffset === E) return;
            const { direction: U } = o;
            let te = E;
            if (U === "rtl")
              switch (Qt()) {
                case xt:
                  te = -E;
                  break;
                case vl:
                  te = Q - O - E;
                  break;
              }
            k(Math.min(te, Q - O), { isScrolling: !0, updateRequested: !1 });
          },
          L = (p) => {
            (n(h) ? K(p) : w(p), Te());
          },
          z = (p, O) => {
            const E = (F.value / O) * p;
            G(Math.min(F.value, E));
          },
          G = (p) => {
            k(p, { isScrolling: n(I).isScrolling, updateRequested: !0 });
          },
          D = (p, O = kt) => {
            const { scrollOffset: E } = n(I);
            ((p = Math.max(0, Math.min(p, o.total - 1))),
              G(l(o, p, O, E, n($))));
          },
          de = (p) => {
            const { direction: O, itemSize: E, layout: Q } = o,
              U = ee.value(g && E, g && Q, g && O);
            let te;
            if (Ul(U, String(p))) te = U[p];
            else {
              const ye = u(o, p, n($)),
                ze = a(o, p, n($)),
                $e = n(h),
                He = O === "rtl",
                Ge = $e ? ye : 0;
              U[p] = te = {
                position: "absolute",
                left: He ? void 0 : `${Ge}px`,
                right: He ? `${Ge}px` : void 0,
                top: $e ? 0 : `${ye}px`,
                height: $e ? "100%" : `${ze}px`,
                width: $e ? `${ze}px` : "100%",
              };
            }
            return te;
          },
          Le = () => {
            ((I.value.isScrolling = !1),
              be(() => {
                ee.value(-1, null, null);
              }));
          },
          Ce = () => {
            const p = X.value;
            p && (p.scrollTop = 0);
          };
        (Ot(() => {
          if (!Je) return;
          const { initScrollOffset: p } = o,
            O = n(X);
          (Ve(p) && O && (n(h) ? (O.scrollLeft = p) : (O.scrollTop = p)), Te());
        }),
          Kl(() => {
            const { direction: p, layout: O } = o,
              { scrollOffset: E, updateRequested: Q } = n(I),
              U = n(X);
            if (Q && U)
              if (O === "horizontal")
                if (p === "rtl")
                  switch (Qt()) {
                    case xt:
                      U.scrollLeft = -E;
                      break;
                    case hl:
                      U.scrollLeft = E;
                      break;
                    default: {
                      const { clientWidth: te, scrollWidth: ye } = U;
                      U.scrollLeft = ye - te - E;
                      break;
                    }
                  }
                else U.scrollLeft = E;
              else U.scrollTop = E;
          }),
          Gl(() => {
            n(X).scrollTop = n(I).scrollOffset;
          }),
          me(F, () => {
            ie = W.value;
          }));
        const Ne = {
          ns: T,
          clientSize: N,
          estimatedTotalSize: S,
          windowStyle: R,
          windowRef: X,
          innerRef: _,
          innerStyle: m,
          itemsToRender: q,
          scrollbarRef: J,
          states: I,
          getItemStyle: de,
          onScroll: L,
          onScrollbarScroll: z,
          onWheel: fe,
          scrollTo: G,
          scrollToItem: D,
          resetScrollTop: Ce,
        };
        return (
          M({
            windowRef: X,
            innerRef: _,
            getItemStyleCache: ee,
            scrollTo: G,
            scrollToItem: D,
            resetScrollTop: Ce,
            states: I,
          }),
          Ne
        );
      },
      render(o) {
        var k;
        const {
            $slots: C,
            className: M,
            clientSize: Y,
            containerElement: T,
            data: $,
            getItemStyle: ee,
            innerElement: X,
            itemsToRender: _,
            innerStyle: J,
            layout: I,
            scrollbarAlwaysOn: q,
            total: S,
            onScroll: h,
            onScrollbarScroll: R,
            states: m,
            useIsScrolling: N,
            windowStyle: F,
            ns: B,
          } = o,
          [ue, se] = _,
          H = dt(T),
          W = dt(X),
          ie = [];
        if (S > 0)
          for (let w = ue; w <= se; w++)
            ie.push(
              Me(
                xe,
                { key: w },
                (k = C.default) == null
                  ? void 0
                  : k.call(C, {
                      data: $,
                      index: w,
                      isScrolling: N ? m.isScrolling : void 0,
                      style: ee(w),
                    }),
              ),
            );
        const fe = [
            Me(
              W,
              ql(o.innerProps, { style: J, ref: "innerRef" }),
              ft(W) ? ie : { default: () => ie },
            ),
          ],
          Te = Me(ja, {
            ref: "scrollbarRef",
            clientSize: Y,
            layout: I,
            onScroll: R,
            ratio: (Y * 100) / this.estimatedTotalSize,
            scrollFrom: m.scrollOffset / (this.estimatedTotalSize - Y),
            total: S,
            alwaysOn: q,
          }),
          c = Me(
            H,
            {
              class: [B.e("window"), M],
              style: F,
              onScroll: h,
              ref: "windowRef",
              key: 0,
            },
            ft(H) ? [fe] : { default: () => [fe] },
          );
        return Me(
          "div",
          { key: 0, class: [B.e("wrapper"), q ? "always-on" : ""] },
          [c, Te],
        );
      },
    }),
  bl = Za({
    name: "ElFixedSizeList",
    getItemOffset: ({ itemSize: e }, l) => l * e,
    getItemSize: ({ itemSize: e }) => e,
    getEstimatedTotalSize: ({ total: e, itemSize: l }) => l * e,
    getOffset: (
      { height: e, total: l, itemSize: a, layout: u, width: s },
      f,
      y,
      b,
    ) => {
      const g = zt(u) ? s : e;
      ft(g) &&
        Zl(
          "[ElVirtualList]",
          `
        You should set
          width/height
        to number when your layout is
          horizontal/vertical
      `,
        );
      const d = Math.max(0, l * a - g),
        o = Math.min(d, f * a),
        C = Math.max(0, (f + 1) * a - g);
      switch (
        (y === "smart" && (b >= C - g && b <= o + g ? (y = kt) : (y = Jt)), y)
      ) {
        case Ra:
          return o;
        case "end":
          return C;
        case Jt: {
          const M = Math.round(C + (o - C) / 2);
          return M < Math.ceil(g / 2) ? 0 : M > d + Math.floor(g / 2) ? d : M;
        }
        case kt:
        default:
          return b >= C && b <= o ? b : b < C ? C : o;
      }
    },
    getStartIndexForOffset: ({ total: e, itemSize: l }, a) =>
      Math.max(0, Math.min(e - 1, Math.floor(a / l))),
    getStopIndexForStartIndex: (
      { height: e, total: l, itemSize: a, layout: u, width: s },
      f,
      y,
    ) => {
      const b = f * a,
        g = zt(u) ? s : e,
        d = Math.ceil((g + y - b) / a);
      return Math.max(0, Math.min(l - 1, f + d - 1));
    },
    initCache() {},
    clearCache: !0,
    validateProps() {},
  }),
  tt = Symbol();
function Ya(e) {
  return !!(ht(e)
    ? e.every(({ type: l }) => l === Ht)
    : (e == null ? void 0 : e.type) === Ht);
}
var Xa = Pe({
  name: "NodeContent",
  props: { node: { type: Object, required: !0 } },
  setup(e) {
    const l = Ee("cascader-node"),
      { renderLabelFn: a } = Rt(tt),
      { node: u } = e,
      { data: s, label: f } = u,
      y = () => {
        const b = a == null ? void 0 : a({ node: u, data: s });
        return Ya(b) ? f : (b ?? f);
      };
    return () => oe("span", { class: l.e("label") }, [y()]);
  },
});
const Ja = ["id", "aria-haspopup", "aria-owns", "aria-expanded", "tabindex"];
var Qa = Pe({
    name: "ElCascaderNode",
    __name: "node",
    props: {
      node: { type: Object, required: !0 },
      menuId: { type: String, required: !1 },
    },
    emits: ["expand"],
    setup(e, { emit: l }) {
      const a = e,
        u = l,
        s = Rt(tt),
        f = Ee("cascader-node"),
        y = v(() => s.isHoverMenu),
        b = v(() => s.config.multiple),
        g = v(() => s.config.checkStrictly),
        d = v(() => s.config.showPrefix),
        o = v(() => {
          var m;
          return (m = s.checkedNodes[0]) == null ? void 0 : m.uid;
        }),
        C = v(() => a.node.isDisabled),
        M = v(() => a.node.isLeaf),
        Y = v(() => (g.value && !M.value) || !C.value),
        T = v(() => ee(s.expandingNode)),
        $ = v(() => g.value && s.checkedNodes.some(ee)),
        ee = (m) => {
          var B;
          const { level: N, uid: F } = a.node;
          return (
            ((B = m == null ? void 0 : m.pathNodes[N - 1]) == null
              ? void 0
              : B.uid) === F
          );
        },
        X = () => {
          T.value || s.expandNode(a.node);
        },
        _ = (m) => {
          const { node: N } = a;
          m !== N.checked && s.handleCheckChange(N, m);
        },
        J = () => {
          s.lazyLoad(a.node, () => {
            M.value || X();
          });
        },
        I = (m) => {
          y.value && (q(), !M.value && u("expand", m));
        },
        q = () => {
          const { node: m } = a;
          !Y.value || m.loading || (m.loaded ? X() : J());
        },
        S = () => {
          M.value && !C.value && !g.value && !b.value
            ? R(!0)
            : ((s.config.checkOnClickNode && (b.value || g.value)) ||
                  (M.value && s.config.checkOnClickLeaf)) &&
                !C.value
              ? h(!a.node.checked)
              : y.value || q();
        },
        h = (m) => {
          g.value ? (_(m), a.node.loaded && X()) : R(m);
        },
        R = (m) => {
          a.node.loaded ? (_(m), !g.value && X()) : J();
        };
      return (m, N) => (
        x(),
        j(
          "li",
          {
            id: `${e.menuId}-${e.node.uid}`,
            role: "menuitem",
            "aria-haspopup": !M.value,
            "aria-owns": M.value ? void 0 : e.menuId,
            "aria-expanded": T.value,
            tabindex: Y.value ? -1 : void 0,
            class: P([
              n(f).b(),
              n(f).is("selectable", g.value),
              n(f).is("active", e.node.checked),
              n(f).is("disabled", !Y.value),
              T.value && "in-active-path",
              $.value && "in-checked-path",
            ]),
            onMouseenter: I,
            onFocus: I,
            onClick: S,
          },
          [
            le(" prefix "),
            b.value && d.value
              ? (x(),
                ae(
                  n(wa),
                  {
                    key: 0,
                    "model-value": e.node.checked,
                    indeterminate: e.node.indeterminate,
                    disabled: C.value,
                    onClick: N[0] || (N[0] = Ie(() => {}, ["stop"])),
                    "onUpdate:modelValue": h,
                  },
                  null,
                  8,
                  ["model-value", "indeterminate", "disabled"],
                ))
              : g.value && d.value
                ? (x(),
                  ae(
                    n(Ea),
                    {
                      key: 1,
                      "model-value": o.value,
                      label: e.node.uid,
                      disabled: C.value,
                      "onUpdate:modelValue": h,
                      onClick: N[1] || (N[1] = Ie(() => {}, ["stop"])),
                    },
                    {
                      default: Z(() => [
                        le(`
        Add an empty element to avoid render label,
        do not use empty fragment here for https://github.com/vuejs/vue-next/pull/2485
      `),
                        N[2] || (N[2] = ke("span", null, null, -1)),
                      ]),
                      _: 1,
                    },
                    8,
                    ["model-value", "label", "disabled"],
                  ))
                : M.value && e.node.checked
                  ? (x(),
                    ae(
                      n(we),
                      { key: 2, class: P(n(f).e("prefix")) },
                      { default: Z(() => [oe(n(vt))]), _: 1 },
                      8,
                      ["class"],
                    ))
                  : le("v-if", !0),
            le(" content "),
            oe(n(Xa), { node: e.node }, null, 8, ["node"]),
            le(" postfix "),
            M.value
              ? le("v-if", !0)
              : (x(),
                j(
                  xe,
                  { key: 3 },
                  [
                    e.node.loading
                      ? (x(),
                        ae(
                          n(we),
                          {
                            key: 0,
                            class: P([n(f).is("loading"), n(f).e("postfix")]),
                          },
                          { default: Z(() => [oe(n(pt))]), _: 1 },
                          8,
                          ["class"],
                        ))
                      : (x(),
                        ae(
                          n(we),
                          {
                            key: 1,
                            class: P(["arrow-right", n(f).e("postfix")]),
                          },
                          { default: Z(() => [oe(n(Yl))]), _: 1 },
                          8,
                          ["class"],
                        )),
                  ],
                  64,
                )),
          ],
          42,
          Ja,
        )
      );
    },
  }),
  el = Qa,
  _a = Pe({
    name: "ElCascaderMenu",
    __name: "menu",
    props: {
      nodes: { type: Array, required: !0 },
      index: { type: Number, required: !0 },
      virtualScroll: { type: Boolean, required: !1, default: !1 },
      itemSize: { type: Number, required: !1, default: 34 },
      height: { type: Number, required: !1, default: 204 },
    },
    setup(e, { expose: l }) {
      const a = e,
        u = Mt(),
        s = Ee("cascader-menu"),
        { t: f } = nl(),
        y = Xl();
      let b, g;
      const d = Rt(tt),
        o = V(),
        C = V(),
        M = v(() => !a.nodes.length),
        Y = v(() => !d.initialLoaded),
        T = v(() => `${y.value}-${a.index}`),
        $ = () => {
          var R, m, N, F;
          let h;
          if (d.expandingNode) {
            const { level: B, pathNodes: ue } = d.expandingNode;
            a.index < B
              ? (h = (R = ue[a.index]) == null ? void 0 : R.uid)
              : a.index === B &&
                d.checkedNodes.length > 0 &&
                (h =
                  (N =
                    (m = d.checkedNodes[0]) == null
                      ? void 0
                      : m.pathNodes[a.index]) == null
                    ? void 0
                    : N.uid);
          } else
            d.checkedNodes.length > 0 &&
              a.index < d.checkedNodes[0].pathNodes.length &&
              (h =
                (F = d.checkedNodes[0].pathNodes[a.index]) == null
                  ? void 0
                  : F.uid);
          return h !== void 0 ? a.nodes.findIndex((B) => B.uid === h) : -1;
        },
        ee = (h) =>
          h ? a.nodes.findIndex((R) => `${T.value}-${R.uid}` === h) : -1,
        X = (h) => {
          var m;
          const R = yt(h, 0, a.nodes.length - 1);
          (m = C.value) == null || m.scrollToItem(R);
        },
        _ = (h) => {
          if (!a.nodes.length) return;
          const R = yt(h, 0, a.nodes.length - 1);
          (X(R),
            be(() => {
              var N;
              const m =
                (N = u.vnode.el) == null
                  ? void 0
                  : N.querySelector(`#${T.value}-${a.nodes[R].uid}`);
              m && Fe(m);
            }));
        },
        J = (h) => {
          b = h.target;
        },
        I = (h) => {
          var R, m, N;
          if (!(!d.isHoverMenu || !b || !o.value))
            if (b.contains(h.target)) {
              q();
              const F = u.vnode.el,
                { left: B } = F.getBoundingClientRect(),
                { offsetWidth: ue, offsetHeight: se } = F,
                H = h.clientX - B,
                W = b.offsetTop,
                ie = W + b.offsetHeight,
                fe = a.virtualScroll
                  ? ((m = (R = C.value) == null ? void 0 : R.states) == null
                      ? void 0
                      : m.scrollOffset) || 0
                  : ((N = F.querySelector(`.${s.e("wrap")}`)) == null
                      ? void 0
                      : N.scrollTop) || 0;
              o.value.innerHTML = `
          <path style="pointer-events: auto;" fill="transparent" d="M${H} ${W} L${ue} ${fe} V${W} Z" />
          <path style="pointer-events: auto;" fill="transparent" d="M${H} ${ie} L${ue} ${se + fe} V${ie} Z" />
        `;
            } else g || (g = window.setTimeout(S, d.config.hoverThreshold));
        },
        q = () => {
          g && (clearTimeout(g), (g = void 0));
        },
        S = () => {
          o.value && ((o.value.innerHTML = ""), q());
        };
      return (
        l({
          getActiveNodeIndex: $,
          getNodeIndexById: ee,
          scrollToItem: X,
          focusNodeAt: _,
          virtualListRef: C,
          get $el() {
            return u.vnode.el;
          },
        }),
        (h, R) => {
          var m;
          return e.virtualScroll
            ? (x(),
              j(
                "div",
                {
                  key: T.value,
                  class: P(n(s).b()),
                  onMousemove: I,
                  onMouseleave: S,
                },
                [
                  oe(
                    n(bl),
                    {
                      ref_key: "virtualListRef",
                      ref: C,
                      height: e.height,
                      "item-size": e.itemSize,
                      data: e.nodes,
                      total: e.nodes.length,
                      "class-name": n(s).e("list"),
                      "inner-element": "ul",
                      "inner-props": {
                        role: "menu",
                        class: n(s).is("empty", M.value),
                      },
                    },
                    {
                      default: Z(({ data: N, index: F, style: B }) => [
                        (x(),
                        ae(
                          el,
                          {
                            key: N[F].uid,
                            node: N[F],
                            "menu-id": T.value,
                            style: gt(B),
                            onExpand: J,
                          },
                          null,
                          8,
                          ["node", "menu-id", "style"],
                        )),
                      ]),
                      _: 1,
                    },
                    8,
                    [
                      "height",
                      "item-size",
                      "data",
                      "total",
                      "class-name",
                      "inner-props",
                    ],
                  ),
                  Y.value
                    ? (x(),
                      j(
                        "div",
                        { key: 0, class: P(n(s).e("empty-text")) },
                        [
                          oe(
                            n(we),
                            { size: 14, class: P(n(s).is("loading")) },
                            { default: Z(() => [oe(n(pt))]), _: 1 },
                            8,
                            ["class"],
                          ),
                          Ye(" " + Se(n(f)("el.cascader.loading")), 1),
                        ],
                        2,
                      ))
                    : M.value
                      ? (x(),
                        j(
                          "div",
                          { key: 1, class: P(n(s).e("empty-text")) },
                          [
                            ge(h.$slots, "empty", {}, () => [
                              Ye(Se(n(f)("el.cascader.noData")), 1),
                            ]),
                          ],
                          2,
                        ))
                      : (m = n(d)) != null && m.isHoverMenu
                        ? (x(),
                          j(
                            xe,
                            { key: 2 },
                            [
                              le(" eslint-disable vue/html-self-closing "),
                              (x(),
                              j(
                                "svg",
                                {
                                  ref_key: "hoverZone",
                                  ref: o,
                                  class: P(n(s).e("hover-zone")),
                                },
                                null,
                                2,
                              )),
                            ],
                            2112,
                          ))
                        : le("v-if", !0),
                  le(" eslint-enable vue/html-self-closing "),
                ],
                34,
              ))
            : (x(),
              ae(
                n(mt),
                {
                  key: T.value,
                  tag: "ul",
                  role: "menu",
                  class: P(n(s).b()),
                  "wrap-class": n(s).e("wrap"),
                  "view-class": [n(s).e("list"), n(s).is("empty", M.value)],
                  onMousemove: I,
                  onMouseleave: S,
                },
                {
                  default: Z(() => {
                    var N;
                    return [
                      (x(!0),
                      j(
                        xe,
                        null,
                        Ke(
                          e.nodes,
                          (F) => (
                            x(),
                            ae(
                              el,
                              {
                                key: F.uid,
                                node: F,
                                "menu-id": T.value,
                                onExpand: J,
                              },
                              null,
                              8,
                              ["node", "menu-id"],
                            )
                          ),
                        ),
                        128,
                      )),
                      Y.value
                        ? (x(),
                          j(
                            "div",
                            { key: 0, class: P(n(s).e("empty-text")) },
                            [
                              oe(
                                n(we),
                                { size: 14, class: P(n(s).is("loading")) },
                                { default: Z(() => [oe(n(pt))]), _: 1 },
                                8,
                                ["class"],
                              ),
                              Ye(" " + Se(n(f)("el.cascader.loading")), 1),
                            ],
                            2,
                          ))
                        : M.value
                          ? (x(),
                            j(
                              "div",
                              { key: 1, class: P(n(s).e("empty-text")) },
                              [
                                ge(h.$slots, "empty", {}, () => [
                                  Ye(Se(n(f)("el.cascader.noData")), 1),
                                ]),
                              ],
                              2,
                            ))
                          : (N = n(d)) != null && N.isHoverMenu
                            ? (x(),
                              j(
                                xe,
                                { key: 2 },
                                [
                                  le(" eslint-disable vue/html-self-closing "),
                                  (x(),
                                  j(
                                    "svg",
                                    {
                                      ref_key: "hoverZone",
                                      ref: o,
                                      class: P(n(s).e("hover-zone")),
                                    },
                                    null,
                                    2,
                                  )),
                                ],
                                2112,
                              ))
                            : le("v-if", !0),
                      le(" eslint-enable vue/html-self-closing "),
                    ];
                  }),
                  _: 3,
                },
                8,
                ["class", "wrap-class", "view-class"],
              ));
        }
      );
    },
  }),
  es = _a;
let ts = 0;
const ls = (e) => {
  const l = [e];
  let { parent: a } = e;
  for (; a;) (l.unshift(a), (a = a.parent));
  return l;
};
var $t = class It {
  constructor(l, a, u, s = !1) {
    ((this.data = l),
      (this.config = a),
      (this.parent = u),
      (this.root = s),
      (this.uid = ts++),
      (this.checked = !1),
      (this.indeterminate = !1),
      (this.loading = !1));
    const { value: f, label: y, children: b } = a,
      g = l[b],
      d = ls(this);
    ((this.level = s ? 0 : u ? u.level + 1 : 1),
      (this.value = l[f]),
      (this.label = l[y]),
      (this.pathNodes = d),
      (this.pathValues = d.map((o) => o.value)),
      (this.pathLabels = d.map((o) => o.label)),
      (this.childrenData = g),
      (this.children = (g || []).map((o) => new It(o, a, this))),
      (this.loaded = !a.lazy || this.isLeaf || !bt(g)),
      (this.text = ""));
  }
  get isDisabled() {
    const { data: l, parent: a, config: u } = this,
      { disabled: s, checkStrictly: f } = u;
    return (
      (qt(s) ? s(l, this) : !!l[s]) || (!f && !!(a != null && a.isDisabled))
    );
  }
  get isLeaf() {
    const { data: l, config: a, childrenData: u, loaded: s } = this,
      { lazy: f, leaf: y } = a,
      b = qt(y) ? y(l, this) : l[y];
    return Jl(b) ? (f && !s ? !1 : !(ht(u) && u.length)) : !!b;
  }
  get valueByOption() {
    return this.config.emitPath ? this.pathValues : this.value;
  }
  appendChild(l) {
    const { childrenData: a, children: u } = this,
      s = new It(l, this.config, this);
    return (ht(a) ? a.push(l) : (this.childrenData = [l]), u.push(s), s);
  }
  calcText(l, a) {
    const u = l ? this.pathLabels.join(a) : this.label;
    return ((this.text = u), u);
  }
  broadcast(l) {
    this.children.forEach((a) => {
      var u;
      a && (a.broadcast(l), (u = a.onParentCheck) == null || u.call(a, l));
    });
  }
  emit() {
    var a;
    const { parent: l } = this;
    l && ((a = l.onChildCheck) == null || a.call(l), l.emit());
  }
  onParentCheck(l) {
    this.isDisabled || this.setCheckState(l);
  }
  onChildCheck() {
    const { children: l } = this,
      a = l.filter((s) => !s.isDisabled),
      u = a.length ? a.every((s) => s.checked) : !1;
    this.setCheckState(u);
  }
  setCheckState(l) {
    const a = this.children.length,
      u = this.children.reduce(
        (s, f) => s + (f.checked ? 1 : f.indeterminate ? 0.5 : 0),
        0,
      );
    ((this.checked =
      this.loaded &&
      this.children
        .filter((s) => !s.isDisabled)
        .every((s) => s.loaded && s.checked) &&
      l),
      (this.indeterminate = this.loaded && u !== a && u > 0));
  }
  doCheck(l) {
    if (this.checked === l) return;
    const { checkStrictly: a, multiple: u } = this.config;
    a || !u
      ? (this.checked = l)
      : (this.broadcast(l), this.setCheckState(l), this.emit());
  }
};
const Lt = (e, l) =>
  e.reduce(
    (a, u) => (
      u.isLeaf
        ? a.push(u)
        : (!l && a.push(u), (a = a.concat(Lt(u.children, l)))),
      a
    ),
    [],
  );
var tl = class {
  constructor(e, l) {
    this.config = l;
    const a = (e || []).map((u) => new $t(u, this.config));
    ((this.nodes = a),
      (this.allNodes = Lt(a, !1)),
      (this.leafNodes = Lt(a, !0)));
  }
  getNodes() {
    return this.nodes;
  }
  getFlattedNodes(e) {
    return e ? this.leafNodes : this.allNodes;
  }
  appendNode(e, l) {
    const a = l ? l.appendChild(e) : new $t(e, this.config);
    (l || this.nodes.push(a), this.appendAllNodesAndLeafNodes(a));
  }
  appendNodes(e, l) {
    e.length > 0
      ? e.forEach((a) => this.appendNode(a, l))
      : l && l.isLeaf && this.leafNodes.push(l);
  }
  appendAllNodesAndLeafNodes(e) {
    (this.allNodes.push(e),
      e.isLeaf && this.leafNodes.push(e),
      e.children &&
        e.children.forEach((l) => {
          this.appendAllNodesAndLeafNodes(l);
        }));
  }
  getNodeByValue(e, l = !1) {
    return Ql(e)
      ? null
      : this.getFlattedNodes(l).find(
          (a) => Be(a.value, e) || Be(a.pathValues, e),
        ) || null;
  }
  getSameNode(e) {
    return (
      (e &&
        this.getFlattedNodes(!1).find(
          ({ value: l, level: a }) => Be(e.value, l) && e.level === a,
        )) ||
      null
    );
  }
};
const rt = (e) => {
    if (!e) return 0;
    const l = e.id.split("-");
    return Number(l[l.length - 2]);
  },
  as = (e) => {
    if (!e) return;
    const l = e.querySelector("input");
    l ? l.click() : _l(e) && e.click();
  },
  ss = (e, l) => {
    const a = l.slice(0),
      u = a.map((f) => f.uid),
      s = e.reduce((f, y) => {
        const b = u.indexOf(y.uid);
        return (b > -1 && (f.push(y), a.splice(b, 1), u.splice(b, 1)), f);
      }, []);
    return (s.push(...a), s);
  };
var ns = Pe({
    name: "ElCascaderPanel",
    __name: "index",
    props: Ia,
    emits: La,
    setup(e, { expose: l, emit: a }) {
      const u = e,
        s = a;
      let f = !1;
      const y = Ee("cascader"),
        b = Ma(u),
        g = ol();
      let d;
      const o = V(!0),
        C = V(!1),
        M = V([]),
        Y = V(),
        T = V([]),
        $ = V(),
        ee = V([]),
        X = v(() => b.value.expandTrigger === "hover"),
        _ = v(() => u.renderLabel || g.default),
        J = v(() => u.virtualScroll),
        I = v(() => u.itemSize),
        q = v(() => u.height),
        S = () => {
          const { options: c } = u,
            k = b.value;
          ((f = !1),
            (d = new tl(c, k)),
            (T.value = [d.getNodes()]),
            k.lazy && bt(u.options)
              ? ((o.value = !1),
                h(void 0, (w) => {
                  (w && ((d = new tl(w, k)), (T.value = [d.getNodes()])),
                    (o.value = !0),
                    H(!1, !0));
                }))
              : H(!1, !0));
        },
        h = (c, k) => {
          const w = b.value;
          ((c = c || new $t({}, w, void 0, !0)), (c.loading = !0));
          const K = (z) => {
              const G = c,
                D = G.root ? null : G;
              ((G.loading = !1),
                (G.loaded = !0),
                (G.childrenData = G.childrenData || []),
                z && (d == null || d.appendNodes(z, D)),
                z && (k == null || k(z)),
                c.level === 0 && (C.value = !0));
            },
            L = () => {
              ((c.loading = !1),
                (c.loaded = !1),
                c.level === 0 && (o.value = !0));
            };
          w.lazyLoad(c, K, L);
        },
        R = (c, k) => {
          var z;
          const { level: w } = c,
            K = T.value.slice(0, w);
          let L;
          (c.isLeaf ? (L = c.pathNodes[w - 2]) : ((L = c), K.push(c.children)),
            ((z = $.value) == null ? void 0 : z.uid) !==
              (L == null ? void 0 : L.uid) &&
              (($.value = c),
              (T.value = K),
              !k &&
                s("expand-change", (c == null ? void 0 : c.pathValues) || [])));
        },
        m = (c, k, w = !0) => {
          const { checkStrictly: K, multiple: L } = b.value,
            z = ee.value[0];
          ((f = !0),
            !L && (z == null || z.doCheck(!1)),
            c.doCheck(k),
            se(),
            w && !L && !K && s("close"),
            !w && !L && N(c));
        },
        N = (c) => {
          c && ((c = c.parent), N(c), c && R(c));
        },
        F = (c) => (d == null ? void 0 : d.getFlattedNodes(c)),
        B = (c) => {
          var k;
          return (k = F(c)) == null
            ? void 0
            : k.filter(({ checked: w }) => w !== !1);
        },
        ue = () => {
          (ee.value.forEach((c) => c.doCheck(!1)),
            se(),
            (T.value = T.value.slice(0, 1)),
            ($.value = void 0),
            s("expand-change", []));
        },
        se = () => {
          const { checkStrictly: c, multiple: k } = b.value,
            w = ee.value,
            K = ss(w, B(!c)),
            L = K.map((z) => z.valueByOption);
          ((ee.value = K), (Y.value = k ? L : (L[0] ?? null)));
        },
        H = (c = !1, k = !1) => {
          const { modelValue: w } = u,
            { lazy: K, multiple: L, checkStrictly: z } = b.value,
            G = !z;
          if (!(!o.value || f || (!k && Be(w, Y.value))))
            if (K && !c) {
              const D = Wt(za(Kt(w)))
                .map((de) => (d == null ? void 0 : d.getNodeByValue(de)))
                .filter((de) => !!de && !de.loaded && !de.loading);
              D.length
                ? D.forEach((de) => {
                    h(de, () => H(!1, k));
                  })
                : H(!0, k);
            } else
              (W(
                Wt(
                  (L ? Kt(w) : [w]).map((D) =>
                    d == null ? void 0 : d.getNodeByValue(D, G),
                  ),
                ),
                k,
              ),
                (Y.value = il(w ?? void 0)));
        },
        W = (c, k = !0) => {
          const { checkStrictly: w } = b.value,
            K = ee.value,
            L = c.filter((D) => !!D && (w || D.isLeaf)),
            z = d == null ? void 0 : d.getSameNode($.value),
            G = (k && z) || L[0];
          (G ? G.pathNodes.forEach((D) => R(D, !0)) : ($.value = void 0),
            K.forEach((D) => D.doCheck(!1)),
            ut(L).forEach((D) => D.doCheck(!0)),
            (ee.value = L),
            be(ie));
        },
        ie = () => {
          Je &&
            M.value.forEach((c) => {
              var w, K;
              const k = c == null ? void 0 : c.$el;
              if (k)
                if (J.value) {
                  const L =
                    (w = c == null ? void 0 : c.getActiveNodeIndex) == null
                      ? void 0
                      : w.call(c);
                  L !== void 0 &&
                    L >= 0 &&
                    ((K = c == null ? void 0 : c.scrollToItem) == null ||
                      K.call(c, L));
                } else {
                  const L = k.querySelector(
                    `.${y.namespace.value}-scrollbar__wrap`,
                  );
                  let z = k.querySelector(`.${y.b("node")}.in-active-path`);
                  if (!z) {
                    const G = k.querySelectorAll(
                      `.${y.b("node")}.${y.is("active")}`,
                    );
                    z = G[G.length - 1];
                  }
                  ta(L, z);
                }
            });
        },
        fe = (c) => {
          var K, L;
          const k = c.target,
            w = St(c);
          switch (w) {
            case ce.up:
            case ce.down: {
              c.preventDefault();
              const z = w === ce.up ? -1 : 1;
              if (J.value) {
                const G = rt(k),
                  D = M.value[G];
                if (D) {
                  const de = D.getNodeIndexById(k.id);
                  if (de >= 0) {
                    const Le = T.value[G] ?? [],
                      Ce = Le.length;
                    let Ne = de + z;
                    for (; Ne >= 0 && Ne < Ce;) {
                      if (!Le[Ne].isDisabled) {
                        D.focusNodeAt(Ne);
                        return;
                      }
                      Ne += z;
                    }
                  }
                }
              }
              Fe(rl(k, z, `.${y.b("node")}[tabindex="-1"]`));
              break;
            }
            case ce.left: {
              c.preventDefault();
              const z =
                (K = M.value[rt(k) - 1]) == null
                  ? void 0
                  : K.$el.querySelector(
                      `.${y.b("node")}[aria-expanded="true"]`,
                    );
              Fe(z);
              break;
            }
            case ce.right: {
              c.preventDefault();
              const z =
                (L = M.value[rt(k) + 1]) == null
                  ? void 0
                  : L.$el.querySelector(`.${y.b("node")}[tabindex="-1"]`);
              Fe(z);
              break;
            }
            case ce.enter:
            case ce.numpadEnter:
              as(k);
              break;
          }
        };
      (la(
        tt,
        ut({
          config: b,
          expandingNode: $,
          checkedNodes: ee,
          isHoverMenu: X,
          initialLoaded: o,
          renderLabelFn: _,
          virtualScroll: J,
          itemSize: I,
          height: q,
          lazyLoad: h,
          expandNode: R,
          handleCheckChange: m,
        }),
      ),
        me(
          b,
          (c, k) => {
            Be(c, k) || S();
          },
          { immediate: !0 },
        ),
        me(() => u.options, S, { deep: !0 }),
        me(
          () => u.modelValue,
          () => {
            ((f = !1), H());
          },
          { deep: !0 },
        ),
        me(
          () => Y.value,
          (c) => {
            Be(c, u.modelValue) || (s(et, c), s(_e, c));
          },
        ));
      const Te = () => {
        C.value || !o.value || S();
      };
      return (
        ea(() => (M.value = [])),
        Ot(() => !bt(u.modelValue) && H()),
        l({
          menuList: M,
          menus: T,
          checkedNodes: ee,
          handleKeyDown: fe,
          handleCheckChange: m,
          getFlattedNodes: F,
          getCheckedNodes: B,
          clearCheckedNodes: ue,
          calculateCheckedValue: se,
          scrollToExpandingNode: ie,
          loadLazyRootNodes: Te,
        }),
        (c, k) => (
          x(),
          j(
            "div",
            {
              class: P([n(y).b("panel"), n(y).is("bordered", e.border)]),
              onKeydown: fe,
            },
            [
              (x(!0),
              j(
                xe,
                null,
                Ke(
                  T.value,
                  (w, K) => (
                    x(),
                    ae(
                      es,
                      {
                        key: K,
                        ref_for: !0,
                        ref: (L) => (M.value[K] = L),
                        index: K,
                        nodes: [...w],
                        "virtual-scroll": J.value,
                        "item-size": I.value,
                        height: q.value,
                      },
                      { empty: Z(() => [ge(c.$slots, "empty")]), _: 3 },
                      8,
                      [
                        "index",
                        "nodes",
                        "virtual-scroll",
                        "item-size",
                        "height",
                      ],
                    )
                  ),
                ),
                128,
              )),
            ],
            34,
          )
        )
      );
    },
  }),
  os = ns;
const is = cl(os),
  rs = Oe({
    ...ul,
    size: ra,
    placeholder: String,
    disabled: { type: Boolean, default: void 0 },
    clearable: Boolean,
    clearIcon: { type: ia, default: oa },
    filterable: Boolean,
    filterMethod: { type: ve(Function), default: (e, l) => e.text.includes(l) },
    separator: { type: String, default: " / " },
    showAllLevels: { type: Boolean, default: !0 },
    collapseTags: Boolean,
    maxCollapseTags: { type: Number, default: 1 },
    collapseTagsTooltip: Boolean,
    maxCollapseTagsTooltipHeight: { type: [String, Number] },
    debounce: { type: Number, default: 300 },
    beforeFilter: { type: ve(Function), default: () => !0 },
    placement: { type: ve(String), values: na, default: "bottom-start" },
    fallbackPlacements: {
      type: ve(Array),
      default: ["bottom-start", "bottom", "top-start", "top", "right", "left"],
    },
    popperClass: nt.popperClass,
    popperStyle: nt.popperStyle,
    teleported: nt.teleported,
    effect: { type: ve(String), default: "light" },
    tagType: { ...jt.type, default: "info" },
    tagEffect: { ...jt.effect, default: "light" },
    validateEvent: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !0 },
    showCheckedStrategy: {
      type: String,
      values: ["parent", "child"],
      default: "child",
    },
    checkOnClickNode: Boolean,
    showPrefix: { type: Boolean, default: !0 },
    fitInputWidth: { type: [Boolean, Number], default: !1 },
    ...sa,
  }),
  ll = (e) => !0,
  cs = {
    [et]: ll,
    [_e]: ll,
    focus: (e) => e instanceof FocusEvent,
    blur: (e) => e instanceof FocusEvent,
    clear: () => !0,
    visibleChange: (e) => aa(e),
    expandChange: (e) => !!e,
    removeTag: (e) => !!e,
  },
  us = ["placeholder"],
  ds = ["onClick"],
  fs = ["id", "data-suggestion-index", "onClick"],
  hs = 34;
var vs = Pe({
    name: "ElCascader",
    __name: "cascader",
    props: rs,
    emits: cs,
    setup(e, { expose: l, emit: a }) {
      const u = {
          modifiers: [
            {
              name: "arrowPosition",
              enabled: !0,
              phase: "main",
              fn: ({ state: t }) => {
                const { modifiersData: r, placement: i } = t;
                ["right", "left", "bottom", "top"].includes(i) ||
                  (r.arrow && (r.arrow.x = 35));
              },
              requires: ["arrow"],
            },
          ],
        },
        s = e,
        f = a,
        y = ca(),
        b = ol();
      let g = 0,
        d = 0;
      const o = Ee("cascader"),
        C = Ee("input"),
        M = { small: 7, default: 11, large: 15 },
        { t: Y } = nl(),
        { formItem: T } = ua(),
        $ = da(),
        { valueOnClear: ee } = fa(s),
        { isComposing: X, handleComposition: _ } = ka({
          afterComposition(t) {
            var i;
            const r = (i = t.target) == null ? void 0 : i.value;
            st(r);
          },
        }),
        J = V(),
        I = V(),
        q = V(),
        S = V(),
        h = V(),
        R = V(),
        m = V(),
        N = V(!1),
        F = V(!1),
        B = V(!1),
        ue = V(""),
        se = V(""),
        H = V([]),
        W = V([]),
        ie = V("100%"),
        fe = v(() => !!b["suggestion-item"]),
        Te = v(() => yt(W.value.length * s.itemSize, s.itemSize, s.height)),
        c = v(() =>
          s.props.multiple
            ? s.collapseTags
              ? H.value.slice(0, s.maxCollapseTags)
              : H.value
            : [],
        ),
        k = v(() =>
          s.props.multiple
            ? s.collapseTags
              ? H.value.slice(s.maxCollapseTags)
              : []
            : [],
        ),
        w = v(() => y.style),
        K = v(() => s.placeholder ?? Y("el.cascader.placeholder")),
        L = v(() => (se.value || H.value.length > 0 || X.value ? "" : K.value)),
        z = ha(),
        G = v(() => (z.value === "small" ? "small" : "default")),
        D = v(() => !!s.props.multiple),
        de = v(() => !s.filterable || D.value),
        Le = v(() => (D.value ? se.value : ue.value)),
        Ce = v(() => {
          var t;
          return ((t = h.value) == null ? void 0 : t.checkedNodes) || [];
        }),
        {
          wrapperRef: Ne,
          isFocused: p,
          handleBlur: O,
        } = va(q, {
          disabled: $,
          beforeBlur(t) {
            var r, i;
            return (
              ((r = J.value) == null ? void 0 : r.isFocusInsideContent(t)) ||
              ((i = I.value) == null ? void 0 : i.isFocusInsideContent(t))
            );
          },
          afterBlur() {
            var t;
            s.validateEvent &&
              ((t = T == null ? void 0 : T.validate) == null ||
                t.call(T, "blur").catch(ct));
          },
        }),
        E = v(() =>
          !s.clearable || $.value || B.value || (!F.value && !p.value)
            ? !1
            : !!Ce.value.length,
        ),
        Q = v(() => {
          const { showAllLevels: t, separator: r } = s,
            i = Ce.value;
          return i.length ? (D.value ? "" : i[0].calcText(t, r)) : "";
        }),
        U = v(() => (T == null ? void 0 : T.validateState) || ""),
        te = v({
          get() {
            return il(s.modelValue);
          },
          set(t) {
            const r = t ?? ee.value;
            (f(et, r),
              f(_e, r),
              s.validateEvent && (T == null || T.validate("change").catch(ct)));
          },
        }),
        ye = v(() => [o.b(), o.m(z.value), o.is("disabled", $.value), y.class]),
        ze = v(() => [
          C.e("icon"),
          "icon-arrow-down",
          o.is("reverse", N.value),
        ]),
        $e = v(() => o.is("focus", p.value)),
        He = v(() => {
          var t, r;
          return (r = (t = J.value) == null ? void 0 : t.popperRef) == null
            ? void 0
            : r.contentRef;
        }),
        Ge = (t) => {
          (p.value && O(new FocusEvent("blur", t)), pe(!1));
        },
        pe = (t) => {
          var r, i;
          $.value ||
            ((t = t ?? !N.value),
            t !== N.value &&
              ((N.value = t),
              (i = (r = q.value) == null ? void 0 : r.input) == null ||
                i.setAttribute("aria-expanded", `${t}`),
              t
                ? (qe(), h.value && be(h.value.scrollToExpandingNode))
                : s.filterable && at(),
              f("visibleChange", t)));
        },
        qe = () => {
          be(() => {
            var t;
            (t = J.value) == null || t.updatePopper();
          });
        },
        lt = () => {
          B.value = !1;
        },
        Sl = (t) => {
          const { showAllLevels: r, separator: i } = s;
          return {
            node: t,
            key: t.uid,
            text: t.calcText(r, i),
            hitState: !1,
            closable: !$.value && !t.isDisabled,
          };
        },
        Ue = (t) => {
          var i;
          const r = t.node;
          (r.doCheck(!1),
            (i = h.value) == null || i.calculateCheckedValue(),
            f("removeTag", r.valueByOption));
        },
        kl = () => {
          switch (s.showCheckedStrategy) {
            case "child":
              return Ce.value;
            case "parent": {
              const t = Dt(!1),
                r = t.map((i) => i.value);
              return t.filter((i) => !i.parent || !r.includes(i.parent.value));
            }
            default:
              return [];
          }
        },
        xl = () => {
          if (!D.value) return;
          const t = kl(),
            r = [];
          (t.forEach((i) => r.push(Sl(i))), (H.value = r));
        },
        Pt = () => {
          var ne, re;
          const { filterMethod: t, showAllLevels: r, separator: i } = s,
            A =
              (re =
                (ne = h.value) == null
                  ? void 0
                  : ne.getFlattedNodes(!s.props.checkStrictly)) == null
                ? void 0
                : re.filter((he) =>
                    he.isDisabled ? !1 : (he.calcText(r, i), t(he, Le.value)),
                  );
          (D.value &&
            H.value.forEach((he) => {
              he.hitState = !1;
            }),
            (B.value = !0),
            (W.value = A),
            be(() => {
              var he;
              (s.virtualScroll &&
                W.value.length > 0 &&
                ((he = m.value) == null || he.scrollToItem(0)),
                je());
            }),
            qe());
        },
        We = (t) => {
          const r = R.value;
          return t ? ((r == null ? void 0 : r.querySelector(t)) ?? void 0) : r;
        },
        Cl = () => {
          var r;
          let t;
          (B.value && R.value
            ? (t = We(`.${o.e("suggestion-item")}`))
            : (t =
                (r = h.value) == null
                  ? void 0
                  : r.$el.querySelector(`.${o.b("node")}[tabindex="-1"]`)),
            t &&
              (t.focus(),
              !B.value &&
                t.getAttribute("aria-haspopup") === "true" &&
                t.click()));
        },
        Nl = (t) => {
          const r = We();
          if (!r) return;
          const i = Ve(s.fitInputWidth) ? `${s.fitInputWidth}px` : `${t}px`,
            A = (re) => {
              s.fitInputWidth !== !1
                ? ((re.style.width = i), (re.style.minWidth = ""))
                : ((re.style.width = ""), (re.style.minWidth = i));
            };
          if ((A(r), s.virtualScroll)) {
            ie.value =
              s.fitInputWidth !== !1
                ? i
                : fe.value
                  ? `${t}px`
                  : `${Math.max(t, El())}px`;
            return;
          }
          const ne = We(`.${o.e("suggestion-list")}`);
          ne && A(ne);
        },
        wl = () => {
          var i;
          if (!b.prefix) return 0;
          const t =
            (i = q.value) == null
              ? void 0
              : i.$el.querySelector(`.${C.e("prefix")}`);
          if (!t) return 0;
          const r = t.getBoundingClientRect().width;
          return r <= 0 ? 0 : r + M[z.value || "default"];
        },
        je = () => {
          var A, ne;
          const t = (A = q.value) == null ? void 0 : A.input,
            r = (ne = q.value) == null ? void 0 : ne.$el;
          if (!Je || !t || !r) return;
          R.value && Nl(r.getBoundingClientRect().width);
          const i = S.value;
          if (i) {
            const re =
              H.value.length > 0
                ? `${Math.max(i.offsetHeight, g) - 2}px`
                : `${g}px`;
            ((t.style.height = re), (i.style.left = `${wl()}px`), qe());
          }
        },
        El = () => {
          if (fe.value || !W.value.length) return 0;
          const t = document.createElement("canvas").getContext("2d");
          if (!t) return 0;
          const r = We(`.${o.e("suggestion-item")}`);
          if (!r || !Je) return 0;
          const i = getComputedStyle(r),
            A =
              Number.parseFloat(i.paddingLeft) +
              Number.parseFloat(i.paddingRight);
          t.font = `bold ${i.fontSize} ${i.fontFamily}`;
          let ne = 0,
            re = !1;
          for (const he of W.value) {
            const Ze = he.text || "",
              Pl = t.measureText(Ze);
            ((ne = Math.max(ne, Pl.width)), he.checked && !re && (re = !0));
          }
          return ne + A + (re ? hs : 0);
        },
        Dt = (t) => {
          var r;
          return (r = h.value) == null ? void 0 : r.getCheckedNodes(t);
        },
        Tl = (t) => {
          (qe(), f("expandChange", t));
        },
        zl = (t) => {
          if (!X.value)
            switch (St(t)) {
              case ce.enter:
              case ce.numpadEnter:
                pe();
                break;
              case ce.down:
                (pe(!0), be(Cl), t.preventDefault());
                break;
              case ce.esc:
                N.value === !0 &&
                  (t.preventDefault(), t.stopPropagation(), pe(!1));
                break;
              case ce.tab:
                pe(!1);
                break;
            }
        },
        $l = () => {
          var t;
          ((t = h.value) == null || t.clearCheckedNodes(),
            !N.value && s.filterable && at(),
            pe(!1),
            f("clear"));
        },
        at = () => {
          const { value: t } = Q;
          ((ue.value = t), (se.value = t));
        },
        At = (t) => {
          var i, A;
          const { checked: r } = t;
          D.value
            ? (i = h.value) == null || i.handleCheckChange(t, !r, !1)
            : (!r && ((A = h.value) == null || A.handleCheckChange(t, !0, !1)),
              pe(!1));
        },
        Il = (t) => {
          var A;
          const r =
            (A = t.closest("[data-suggestion-index]")) == null
              ? void 0
              : A.dataset.suggestionIndex;
          if (!r) return -1;
          const i = Number.parseInt(r, 10);
          return Number.isNaN(i) || i < 0 || i >= W.value.length ? -1 : i;
        },
        Vt = (t) => {
          const r = t.target,
            i = St(t);
          switch (i) {
            case ce.up:
            case ce.down: {
              t.preventDefault();
              const A = i === ce.up ? -1 : 1;
              if (s.virtualScroll && m.value) {
                const ne = Il(r);
                if (ne >= 0) {
                  const re = W.value.length,
                    he = (ne + A + re) % re;
                  (m.value.scrollToItem(he),
                    be(() => {
                      const Ze = We(`#suggestion-${W.value[he].uid}`);
                      Ze && Fe(Ze);
                    }));
                  return;
                }
              }
              Fe(rl(r, A, `.${o.e("suggestion-item")}[tabindex="-1"]`));
              break;
            }
            case ce.enter:
            case ce.numpadEnter:
              r.click();
              break;
          }
        },
        Ll = () => {
          const t = H.value[H.value.length - 1];
          ((d = se.value ? 0 : d + 1),
            !(!t || !d || (s.collapseTags && H.value.length > 1)) &&
              (t.hitState ? Ue(t) : (t.hitState = !0)));
        },
        Ml = Ca(
          () => {
            const { value: t } = Le;
            if (!t) return;
            const r = s.beforeFilter(t);
            Ut(r) ? r.then(Pt).catch(() => {}) : r !== !1 ? Pt() : lt();
          },
          v(() => s.debounce),
        ),
        st = (t, r) => {
          if ((!N.value && pe(!0), !(r != null && r.isComposing)))
            if (t) Ml();
            else {
              const i = s.beforeFilter("");
              (Ut(i) && i.catch(() => {}), lt());
            }
        },
        Ft = (t) =>
          Number.parseFloat(xa(C.cssVarName("input-height"), t).value) - 2,
        Ol = () => {
          var t;
          (t = q.value) == null || t.focus();
        },
        Rl = () => {
          var t;
          (t = q.value) == null || t.blur();
        };
      return (
        me(B, qe),
        me([Ce, $, () => s.collapseTags, () => s.maxCollapseTags], xl),
        me(H, () => {
          be(() => je());
        }),
        me(z, async () => {
          await be();
          const t = q.value.input;
          ((g = Ft(t) || g), je());
        }),
        me(Q, at, { immediate: !0 }),
        me(
          () => N.value,
          (t) => {
            var r;
            t &&
              s.props.lazy &&
              s.props.lazyLoad &&
              ((r = h.value) == null || r.loadLazyRootNodes());
          },
        ),
        Ot(() => {
          const t = q.value.input,
            r = q.value.$el,
            i = Ft(t);
          ((g = t.offsetHeight || i), pa(r, je));
        }),
        l({
          getCheckedNodes: Dt,
          cascaderPanelRef: h,
          togglePopperVisible: pe,
          contentRef: He,
          presentText: Q,
          focus: Ol,
          blur: Rl,
        }),
        (t, r) => (
          x(),
          ae(
            n(Gt),
            {
              ref_key: "tooltipRef",
              ref: J,
              visible: N.value,
              teleported: e.teleported,
              "popper-class": [n(o).e("dropdown"), e.popperClass],
              "popper-style": e.popperStyle,
              "popper-options": u,
              "fallback-placements": e.fallbackPlacements,
              "stop-popper-mouse-event": !1,
              "gpu-acceleration": !1,
              placement: e.placement,
              transition: `${n(o).namespace.value}-zoom-in-top`,
              effect: e.effect,
              pure: "",
              persistent: e.persistent,
              onHide: lt,
            },
            {
              default: Z(() => [
                De(
                  (x(),
                  j(
                    "div",
                    {
                      ref_key: "wrapperRef",
                      ref: Ne,
                      class: P(ye.value),
                      style: gt(w.value),
                      onClick:
                        r[8] || (r[8] = () => pe(de.value ? void 0 : !0)),
                      onKeydown: zl,
                      onMouseenter: r[9] || (r[9] = (i) => (F.value = !0)),
                      onMouseleave: r[10] || (r[10] = (i) => (F.value = !1)),
                    },
                    [
                      oe(
                        n(ga),
                        {
                          ref_key: "inputRef",
                          ref: q,
                          modelValue: ue.value,
                          "onUpdate:modelValue":
                            r[1] || (r[1] = (i) => (ue.value = i)),
                          placeholder: L.value,
                          readonly: de.value,
                          disabled: n($),
                          "validate-event": !1,
                          size: n(z),
                          class: P($e.value),
                          tabindex:
                            D.value && e.filterable && !n($) ? -1 : void 0,
                          onCompositionstart: n(_),
                          onCompositionupdate: n(_),
                          onCompositionend: n(_),
                          onInput: st,
                        },
                        ma(
                          {
                            suffix: Z(() => [
                              E.value
                                ? (x(),
                                  ae(
                                    n(we),
                                    {
                                      key: "clear",
                                      class: P([
                                        n(C).e("icon"),
                                        "icon-circle-close",
                                      ]),
                                      onClick: Ie($l, ["stop"]),
                                    },
                                    {
                                      default: Z(() => [
                                        (x(), ae(dt(e.clearIcon))),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["class"],
                                  ))
                                : (x(),
                                  ae(
                                    n(we),
                                    {
                                      key: "arrow-down",
                                      class: P(ze.value),
                                      onClick:
                                        r[0] ||
                                        (r[0] = Ie((i) => pe(), ["stop"])),
                                    },
                                    { default: Z(() => [oe(n(ya))]), _: 1 },
                                    8,
                                    ["class"],
                                  )),
                            ]),
                            _: 2,
                          },
                          [
                            t.$slots.prefix
                              ? {
                                  name: "prefix",
                                  fn: Z(() => [ge(t.$slots, "prefix")]),
                                  key: "0",
                                }
                              : void 0,
                          ],
                        ),
                        1032,
                        [
                          "modelValue",
                          "placeholder",
                          "readonly",
                          "disabled",
                          "size",
                          "class",
                          "tabindex",
                          "onCompositionstart",
                          "onCompositionupdate",
                          "onCompositionend",
                        ],
                      ),
                      D.value
                        ? (x(),
                          j(
                            "div",
                            {
                              key: 0,
                              ref_key: "tagWrapper",
                              ref: S,
                              class: P([
                                n(o).e("tags"),
                                n(o).is("validate", !!U.value),
                              ]),
                            },
                            [
                              ge(
                                t.$slots,
                                "tag",
                                { data: H.value, deleteTag: Ue },
                                () => [
                                  (x(!0),
                                  j(
                                    xe,
                                    null,
                                    Ke(
                                      c.value,
                                      (i) => (
                                        x(),
                                        ae(
                                          n(ot),
                                          {
                                            key: i.key,
                                            type: e.tagType,
                                            size: G.value,
                                            effect: e.tagEffect,
                                            hit: i.hitState,
                                            closable: i.closable,
                                            "disable-transitions": "",
                                            onClose: (A) => Ue(i),
                                          },
                                          {
                                            default: Z(() => [
                                              ke("span", null, Se(i.text), 1),
                                            ]),
                                            _: 2,
                                          },
                                          1032,
                                          [
                                            "type",
                                            "size",
                                            "effect",
                                            "hit",
                                            "closable",
                                            "onClose",
                                          ],
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                              ),
                              e.collapseTags &&
                              H.value.length > e.maxCollapseTags
                                ? (x(),
                                  ae(
                                    n(Gt),
                                    {
                                      key: 0,
                                      ref_key: "tagTooltipRef",
                                      ref: I,
                                      disabled:
                                        N.value || !e.collapseTagsTooltip,
                                      "fallback-placements": [
                                        "bottom",
                                        "top",
                                        "right",
                                        "left",
                                      ],
                                      placement: "bottom",
                                      "popper-class": e.popperClass,
                                      "popper-style": e.popperStyle,
                                      effect: e.effect,
                                      persistent: e.persistent,
                                    },
                                    {
                                      default: Z(() => [
                                        oe(
                                          n(ot),
                                          {
                                            closable: !1,
                                            size: G.value,
                                            type: e.tagType,
                                            effect: e.tagEffect,
                                            "disable-transitions": "",
                                          },
                                          {
                                            default: Z(() => [
                                              ke(
                                                "span",
                                                {
                                                  class: P(n(o).e("tags-text")),
                                                },
                                                " + " +
                                                  Se(
                                                    H.value.length -
                                                      e.maxCollapseTags,
                                                  ),
                                                3,
                                              ),
                                            ]),
                                            _: 1,
                                          },
                                          8,
                                          ["size", "type", "effect"],
                                        ),
                                      ]),
                                      content: Z(() => [
                                        oe(
                                          n(mt),
                                          {
                                            "max-height":
                                              e.maxCollapseTagsTooltipHeight,
                                          },
                                          {
                                            default: Z(() => [
                                              ke(
                                                "div",
                                                {
                                                  class: P(
                                                    n(o).e("collapse-tags"),
                                                  ),
                                                },
                                                [
                                                  (x(!0),
                                                  j(
                                                    xe,
                                                    null,
                                                    Ke(
                                                      k.value,
                                                      (i, A) => (
                                                        x(),
                                                        j(
                                                          "div",
                                                          {
                                                            key: A,
                                                            class: P(
                                                              n(o).e(
                                                                "collapse-tag",
                                                              ),
                                                            ),
                                                          },
                                                          [
                                                            (x(),
                                                            ae(
                                                              n(ot),
                                                              {
                                                                key: i.key,
                                                                class:
                                                                  "in-tooltip",
                                                                type: e.tagType,
                                                                size: G.value,
                                                                effect:
                                                                  e.tagEffect,
                                                                hit: i.hitState,
                                                                closable:
                                                                  i.closable,
                                                                "disable-transitions":
                                                                  "",
                                                                onClose: (ne) =>
                                                                  Ue(i),
                                                              },
                                                              {
                                                                default: Z(
                                                                  () => [
                                                                    ke(
                                                                      "span",
                                                                      null,
                                                                      Se(
                                                                        i.text,
                                                                      ),
                                                                      1,
                                                                    ),
                                                                  ],
                                                                ),
                                                                _: 2,
                                                              },
                                                              1032,
                                                              [
                                                                "type",
                                                                "size",
                                                                "effect",
                                                                "hit",
                                                                "closable",
                                                                "onClose",
                                                              ],
                                                            )),
                                                          ],
                                                          2,
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                                ],
                                                2,
                                              ),
                                            ]),
                                            _: 1,
                                          },
                                          8,
                                          ["max-height"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    [
                                      "disabled",
                                      "popper-class",
                                      "popper-style",
                                      "effect",
                                      "persistent",
                                    ],
                                  ))
                                : le("v-if", !0),
                              e.filterable && !n($)
                                ? De(
                                    (x(),
                                    j(
                                      "input",
                                      {
                                        key: 1,
                                        "onUpdate:modelValue":
                                          r[2] ||
                                          (r[2] = (i) => (se.value = i)),
                                        type: "text",
                                        class: P(n(o).e("search-input")),
                                        placeholder: Q.value ? "" : K.value,
                                        onInput:
                                          r[3] ||
                                          (r[3] = (i) => st(se.value, i)),
                                        onClick:
                                          r[4] ||
                                          (r[4] = Ie((i) => pe(!0), ["stop"])),
                                        onKeydown: ba(Ll, ["delete"]),
                                        onCompositionstart:
                                          r[5] ||
                                          (r[5] = (...i) => n(_) && n(_)(...i)),
                                        onCompositionupdate:
                                          r[6] ||
                                          (r[6] = (...i) => n(_) && n(_)(...i)),
                                        onCompositionend:
                                          r[7] ||
                                          (r[7] = (...i) => n(_) && n(_)(...i)),
                                      },
                                      null,
                                      42,
                                      us,
                                    )),
                                    [[Sa, se.value]],
                                  )
                                : le("v-if", !0),
                            ],
                            2,
                          ))
                        : le("v-if", !0),
                    ],
                    38,
                  )),
                  [[n(Na), Ge, He.value]],
                ),
              ]),
              content: Z(() => [
                t.$slots.header
                  ? (x(),
                    j(
                      "div",
                      {
                        key: 0,
                        class: P(n(o).e("header")),
                        onClick: r[11] || (r[11] = Ie(() => {}, ["stop"])),
                      },
                      [ge(t.$slots, "header")],
                      2,
                    ))
                  : le("v-if", !0),
                De(
                  oe(
                    n(is),
                    {
                      ref_key: "cascaderPanelRef",
                      ref: h,
                      modelValue: te.value,
                      "onUpdate:modelValue":
                        r[12] || (r[12] = (i) => (te.value = i)),
                      options: e.options,
                      props: s.props,
                      border: !1,
                      "render-label": t.$slots.default,
                      "virtual-scroll": e.virtualScroll,
                      "item-size": e.itemSize,
                      height: e.height,
                      onExpandChange: Tl,
                      onClose:
                        r[13] || (r[13] = (i) => t.$nextTick(() => pe(!1))),
                    },
                    { empty: Z(() => [ge(t.$slots, "empty")]), _: 3 },
                    8,
                    [
                      "modelValue",
                      "options",
                      "props",
                      "render-label",
                      "virtual-scroll",
                      "item-size",
                      "height",
                    ],
                  ),
                  [[Xe, !B.value]],
                ),
                e.filterable
                  ? (x(),
                    j(
                      xe,
                      { key: 1 },
                      [
                        e.virtualScroll
                          ? De(
                              (x(),
                              j(
                                "div",
                                {
                                  key: 1,
                                  ref_key: "suggestionPanel",
                                  ref: R,
                                  class: P(n(o).e("suggestion-panel")),
                                  onKeydown: Vt,
                                },
                                [
                                  De(
                                    oe(
                                      n(bl),
                                      {
                                        ref_key: "suggestionVirtualListRef",
                                        ref: m,
                                        height: Te.value,
                                        "item-size": e.itemSize,
                                        data: W.value,
                                        total: W.value.length,
                                        "class-name": n(o).e("suggestion-list"),
                                        "inner-element": "ul",
                                        "inner-width": ie.value,
                                      },
                                      {
                                        default: Z(
                                          ({
                                            data: i,
                                            index: A,
                                            style: ne,
                                          }) => [
                                            (x(),
                                            j(
                                              "li",
                                              {
                                                id: `suggestion-${i[A].uid}`,
                                                key: i[A].uid,
                                                "data-suggestion-index": A,
                                                class: P([
                                                  n(o).e("suggestion-item"),
                                                  n(o).is(
                                                    "checked",
                                                    i[A].checked,
                                                  ),
                                                ]),
                                                tabindex: -1,
                                                style: gt(ne),
                                                onClick: (re) => At(i[A]),
                                              },
                                              [
                                                ge(
                                                  t.$slots,
                                                  "suggestion-item",
                                                  { item: i[A] },
                                                  () => [
                                                    ke(
                                                      "span",
                                                      null,
                                                      Se(i[A].text),
                                                      1,
                                                    ),
                                                    i[A].checked
                                                      ? (x(),
                                                        ae(
                                                          n(we),
                                                          { key: 0 },
                                                          {
                                                            default: Z(() => [
                                                              oe(n(vt)),
                                                            ]),
                                                            _: 1,
                                                          },
                                                        ))
                                                      : le("v-if", !0),
                                                  ],
                                                ),
                                              ],
                                              14,
                                              fs,
                                            )),
                                          ],
                                        ),
                                        _: 3,
                                      },
                                      8,
                                      [
                                        "height",
                                        "item-size",
                                        "data",
                                        "total",
                                        "class-name",
                                        "inner-width",
                                      ],
                                    ),
                                    [[Xe, W.value.length]],
                                  ),
                                  W.value.length
                                    ? le("v-if", !0)
                                    : ge(t.$slots, "empty", { key: 0 }, () => [
                                        ke(
                                          "ul",
                                          {
                                            class: P(n(o).e("suggestion-list")),
                                          },
                                          [
                                            ke(
                                              "li",
                                              {
                                                class: P(n(o).e("empty-text")),
                                              },
                                              Se(n(Y)("el.cascader.noMatch")),
                                              3,
                                            ),
                                          ],
                                          2,
                                        ),
                                      ]),
                                ],
                                34,
                              )),
                              [[Xe, B.value]],
                            )
                          : De(
                              (x(),
                              ae(
                                n(mt),
                                {
                                  key: 0,
                                  ref: (i) =>
                                    (R.value = i == null ? void 0 : i.$el),
                                  tag: "ul",
                                  class: P(n(o).e("suggestion-panel")),
                                  "wrap-class": n(o).e("suggestion-wrap"),
                                  "view-class": n(o).e("suggestion-list"),
                                  onKeydown: Vt,
                                },
                                {
                                  default: Z(() => [
                                    W.value.length
                                      ? (x(!0),
                                        j(
                                          xe,
                                          { key: 0 },
                                          Ke(
                                            W.value,
                                            (i) => (
                                              x(),
                                              j(
                                                "li",
                                                {
                                                  key: i.uid,
                                                  class: P([
                                                    n(o).e("suggestion-item"),
                                                    n(o).is(
                                                      "checked",
                                                      i.checked,
                                                    ),
                                                  ]),
                                                  tabindex: -1,
                                                  onClick: (A) => At(i),
                                                },
                                                [
                                                  ge(
                                                    t.$slots,
                                                    "suggestion-item",
                                                    { item: i },
                                                    () => [
                                                      ke(
                                                        "span",
                                                        null,
                                                        Se(i.text),
                                                        1,
                                                      ),
                                                      i.checked
                                                        ? (x(),
                                                          ae(
                                                            n(we),
                                                            { key: 0 },
                                                            {
                                                              default: Z(() => [
                                                                oe(n(vt)),
                                                              ]),
                                                              _: 1,
                                                            },
                                                          ))
                                                        : le("v-if", !0),
                                                    ],
                                                  ),
                                                ],
                                                10,
                                                ds,
                                              )
                                            ),
                                          ),
                                          128,
                                        ))
                                      : ge(
                                          t.$slots,
                                          "empty",
                                          { key: 1 },
                                          () => [
                                            ke(
                                              "li",
                                              {
                                                class: P(n(o).e("empty-text")),
                                              },
                                              Se(n(Y)("el.cascader.noMatch")),
                                              3,
                                            ),
                                          ],
                                        ),
                                  ]),
                                  _: 3,
                                },
                                8,
                                ["class", "wrap-class", "view-class"],
                              )),
                              [[Xe, B.value]],
                            ),
                      ],
                      64,
                    ))
                  : le("v-if", !0),
                t.$slots.footer
                  ? (x(),
                    j(
                      "div",
                      {
                        key: 2,
                        class: P(n(o).e("footer")),
                        onClick: r[14] || (r[14] = Ie(() => {}, ["stop"])),
                      },
                      [ge(t.$slots, "footer")],
                      2,
                    ))
                  : le("v-if", !0),
              ]),
              _: 3,
            },
            8,
            [
              "visible",
              "teleported",
              "popper-class",
              "popper-style",
              "fallback-placements",
              "placement",
              "transition",
              "effect",
              "persistent",
            ],
          )
        )
      );
    },
  }),
  ps = vs;
const ks = cl(ps);
export { ks as E };
