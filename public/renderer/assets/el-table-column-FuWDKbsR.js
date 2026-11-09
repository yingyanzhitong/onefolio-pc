import {
  cz as jt,
  cA as qt,
  cB as Hn,
  cC as zl,
  cD as $n,
  cE as _n,
  cF as In,
  cG as Fl,
  cH as Bn,
  cI as Kn,
  cJ as Mt,
  cK as Dn,
  cL as Vn,
  cM as jn,
  cN as qn,
  cO as fl,
  cP as Yn,
  cQ as Un,
  cR as Xn,
  cS as Gn,
  cT as Jn,
  bt as Ye,
  cU as yt,
  d as ye,
  by as ke,
  o as K,
  k as G,
  t as Ne,
  c as ce,
  b as Ae,
  aH as Pl,
  y as w,
  aa as st,
  P as H,
  cV as ze,
  cW as Wl,
  bu as Ct,
  cX as Al,
  bz as se,
  r as R,
  w as le,
  e as Ee,
  F as qe,
  x as wt,
  z as Y,
  cY as Qn,
  bv as de,
  f as ue,
  ag as Zn,
  cZ as ft,
  j as Me,
  c_ as ea,
  aV as hl,
  c$ as ta,
  bM as la,
  d0 as ge,
  d1 as na,
  d2 as aa,
  bB as Hl,
  d3 as I,
  d4 as pe,
  d5 as $l,
  d6 as Yt,
  d7 as sa,
  d8 as _l,
  bJ as Il,
  d9 as Ve,
  da as Te,
  db as Bl,
  dc as Kl,
  bC as Le,
  bD as Re,
  dd as Ke,
  de as ra,
  J as Dl,
  df as pl,
  dg as Vl,
  bw as St,
  dh as gl,
  di as jl,
  dj as oa,
  ah as Ge,
  dk as xt,
  aU as ia,
  dl as nt,
  dm as ua,
  dn as ca,
  dp as da,
  h as ql,
  dq as lt,
  dr as fa,
  ds as Ie,
  dt as ha,
  du as Be,
  bA as je,
  m as Ut,
  L as Yl,
  p as rt,
  dv as pa,
  q as Xt,
  dw as ht,
  dx as at,
  dy as ga,
  dz as Et,
  aB as Gt,
  H as va,
  dA as Tt,
  dB as ma,
  dC as kt,
  dD as vl,
  dE as ml,
  dF as ba,
  dG as Jt,
  s as Lt,
  al as tt,
  Y as bl,
  dH as ya,
  dI as Ca,
  dJ as wa,
} from "./index-H5P69xwE.js";
import { b as Sa, a as xa, E as Ea } from "./el-select-Dbs4rbt-.js";
import { b as Na, i as Ra } from "./zh-cn-ueG00ECS.js";
import { E as Ta, a as Nt } from "./index-Dh0xwAF8.js";
function La(e, t, l) {
  if (!jt(l)) return !1;
  var n = typeof t;
  return (n == "number" ? qt(l) && Hn(t, l.length) : n == "string" && t in l)
    ? zl(l[t], e)
    : !1;
}
function Oa(e) {
  return Na(function (t, l) {
    var n = -1,
      a = l.length,
      c = a > 1 ? l[a - 1] : void 0,
      d = a > 2 ? l[2] : void 0;
    for (
      c = e.length > 3 && typeof c == "function" ? (a--, c) : void 0,
        d && La(l[0], l[1], d) && ((c = a < 3 ? void 0 : c), (a = 1)),
        t = Object(t);
      ++n < a;
    ) {
      var s = l[n];
      s && e(t, s, n, c);
    }
    return t;
  });
}
function Ma(e) {
  return function (t, l, n) {
    for (var a = -1, c = Object(t), d = n(t), s = d.length; s--;) {
      var r = d[++a];
      if (l(c[r], r, c) === !1) break;
    }
    return t;
  };
}
var Ul = Ma();
function ka(e, t) {
  return e && Ul(e, t, $n);
}
function za(e, t) {
  return function (l, n) {
    if (l == null) return l;
    if (!qt(l)) return e(l, n);
    for (
      var a = l.length, c = -1, d = Object(l);
      ++c < a && n(d[c], c, d) !== !1;
    );
    return l;
  };
}
var Fa = za(ka);
function zt(e, t, l) {
  ((l !== void 0 && !zl(e[t], l)) || (l === void 0 && !(t in e))) &&
    _n(e, t, l);
}
function Ft(e, t) {
  if (!(t === "constructor" && typeof e[t] == "function") && t != "__proto__")
    return e[t];
}
function Pa(e) {
  return In(e, Fl(e));
}
function Wa(e, t, l, n, a, c, d) {
  var s = Ft(e, l),
    r = Ft(t, l),
    o = d.get(r);
  if (o) {
    zt(e, l, o);
    return;
  }
  var i = c ? c(s, r, l + "", e, t, d) : void 0,
    h = i === void 0;
  if (h) {
    var m = Mt(r),
      b = !m && Bn(r),
      v = !m && !b && Kn(r);
    ((i = r),
      m || b || v
        ? Mt(s)
          ? (i = s)
          : Ra(s)
            ? (i = Dn(s))
            : b
              ? ((h = !1), (i = Vn(r, !0)))
              : v
                ? ((h = !1), (i = jn(r, !0)))
                : (i = [])
        : qn(r) || fl(r)
          ? ((i = s), fl(s) ? (i = Pa(s)) : (!jt(s) || Yn(s)) && (i = Un(r)))
          : (h = !1));
  }
  (h && (d.set(r, i), a(i, r, n, c, d), d.delete(r)), zt(e, l, i));
}
function Xl(e, t, l, n, a) {
  e !== t &&
    Ul(
      t,
      function (c, d) {
        if ((a || (a = new Xn()), jt(c))) Wa(e, t, d, l, Xl, n, a);
        else {
          var s = n ? n(Ft(e, d), c, d + "", e, t, a) : void 0;
          (s === void 0 && (s = c), zt(e, d, s));
        }
      },
      Fl,
    );
}
function Aa(e, t) {
  var l = -1,
    n = qt(e) ? Array(e.length) : [];
  return (
    Fa(e, function (a, c, d) {
      n[++l] = t(a, c, d);
    }),
    n
  );
}
function Ha(e, t) {
  var l = Mt(e) ? Gn : Aa;
  return l(e, Sa(t));
}
function Gl(e, t) {
  return Jn(Ha(e, t), 1);
}
function Rt(e) {
  return e === null;
}
var Jl = Oa(function (e, t, l) {
    Xl(e, t, l);
  }),
  yl = !1,
  De,
  Pt,
  Wt,
  pt,
  gt,
  Ql,
  vt,
  At,
  Ht,
  $t,
  Zl,
  _t,
  It,
  en,
  tn;
function be() {
  if (!yl) {
    yl = !0;
    var e = navigator.userAgent,
      t =
        /(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(
          e,
        ),
      l = /(Mac OS X)|(Windows)|(Linux)/.exec(e);
    if (
      ((_t = /\b(iPhone|iP[ao]d)/.exec(e)),
      (It = /\b(iP[ao]d)/.exec(e)),
      ($t = /Android/i.exec(e)),
      (en = /FBAN\/\w+;/i.exec(e)),
      (tn = /Mobile/i.exec(e)),
      (Zl = !!/Win64/.exec(e)),
      t)
    ) {
      ((De = t[1] ? parseFloat(t[1]) : t[5] ? parseFloat(t[5]) : NaN),
        De &&
          document &&
          document.documentMode &&
          (De = document.documentMode));
      var n = /(?:Trident\/(\d+.\d+))/.exec(e);
      ((Ql = n ? parseFloat(n[1]) + 4 : De),
        (Pt = t[2] ? parseFloat(t[2]) : NaN),
        (Wt = t[3] ? parseFloat(t[3]) : NaN),
        (pt = t[4] ? parseFloat(t[4]) : NaN),
        pt
          ? ((t = /(?:Chrome\/(\d+\.\d+))/.exec(e)),
            (gt = t && t[1] ? parseFloat(t[1]) : NaN))
          : (gt = NaN));
    } else De = Pt = Wt = gt = pt = NaN;
    if (l) {
      if (l[1]) {
        var a = /(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(e);
        vt = a ? parseFloat(a[1].replace("_", ".")) : !0;
      } else vt = !1;
      ((At = !!l[2]), (Ht = !!l[3]));
    } else vt = At = Ht = !1;
  }
}
var Bt = {
    ie: function () {
      return be() || De;
    },
    ieCompatibilityMode: function () {
      return be() || Ql > De;
    },
    ie64: function () {
      return Bt.ie() && Zl;
    },
    firefox: function () {
      return be() || Pt;
    },
    opera: function () {
      return be() || Wt;
    },
    webkit: function () {
      return be() || pt;
    },
    safari: function () {
      return Bt.webkit();
    },
    chrome: function () {
      return be() || gt;
    },
    windows: function () {
      return be() || At;
    },
    osx: function () {
      return be() || vt;
    },
    linux: function () {
      return be() || Ht;
    },
    iphone: function () {
      return be() || _t;
    },
    mobile: function () {
      return be() || _t || It || $t || tn;
    },
    nativeApp: function () {
      return be() || en;
    },
    android: function () {
      return be() || $t;
    },
    ipad: function () {
      return be() || It;
    },
  },
  $a = Bt,
  _a = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  ),
  Ia = { canUseDOM: _a },
  ln = Ia,
  nn;
ln.canUseDOM &&
  (nn =
    document.implementation &&
    document.implementation.hasFeature &&
    document.implementation.hasFeature("", "") !== !0);
function Ba(e, t) {
  if (!ln.canUseDOM || (t && !("addEventListener" in document))) return !1;
  var l = "on" + e,
    n = l in document;
  if (!n) {
    var a = document.createElement("div");
    (a.setAttribute(l, "return;"), (n = typeof a[l] == "function"));
  }
  return (
    !n &&
      nn &&
      e === "wheel" &&
      (n = document.implementation.hasFeature("Events.wheel", "3.0")),
    n
  );
}
var Ka = Ba,
  Cl = 10,
  wl = 40,
  Sl = 800;
function an(e) {
  var t = 0,
    l = 0,
    n = 0,
    a = 0;
  return (
    "detail" in e && (l = e.detail),
    "wheelDelta" in e && (l = -e.wheelDelta / 120),
    "wheelDeltaY" in e && (l = -e.wheelDeltaY / 120),
    "wheelDeltaX" in e && (t = -e.wheelDeltaX / 120),
    "axis" in e && e.axis === e.HORIZONTAL_AXIS && ((t = l), (l = 0)),
    (n = t * Cl),
    (a = l * Cl),
    "deltaY" in e && (a = e.deltaY),
    "deltaX" in e && (n = e.deltaX),
    (n || a) &&
      e.deltaMode &&
      (e.deltaMode == 1 ? ((n *= wl), (a *= wl)) : ((n *= Sl), (a *= Sl))),
    n && !t && (t = n < 1 ? -1 : 1),
    a && !l && (l = a < 1 ? -1 : 1),
    { spinX: t, spinY: l, pixelX: n, pixelY: a }
  );
}
an.getEventType = function () {
  return $a.firefox() ? "DOMMouseScroll" : Ka("wheel") ? "wheel" : "mousewheel";
};
var Da = an;
/**
 * Checks if an event is supported in the current execution environment.
 *
 * NOTE: This will not work correctly for non-generic events such as `change`,
 * `reset`, `load`, `error`, and `select`.
 *
 * Borrows from Modernizr.
 *
 * @param {string} eventNameSuffix Event name, e.g. "click".
 * @param {?boolean} capture Check if the capture phase is supported.
 * @return {boolean} True if the event is supported.
 * @internal
 * @license Modernizr 3.0.0pre (Custom Build) | MIT
 */ const Kt = "_Mousewheel",
  xl = function (e, t) {
    if (e && e.addEventListener) {
      sn(e);
      const l = function (n) {
        const a = Da(n);
        t && Reflect.apply(t, this, [n, a]);
      };
      ((e[Kt] = { wheelHandler: l }),
        e.addEventListener("wheel", l, { passive: !0 }));
    }
  },
  sn = (e) => {
    var t;
    (t = e._Mousewheel) != null &&
      t.wheelHandler &&
      (e.removeEventListener("wheel", e[Kt].wheelHandler), (e[Kt] = null));
  },
  El = {
    beforeMount(e, t) {
      xl(e, t.value);
    },
    unmounted(e) {
      sn(e);
    },
    updated(e, t) {
      t.value !== t.oldValue && xl(e, t.value);
    },
  },
  rn = Symbol("elPaginationKey"),
  Va = Ye({
    disabled: Boolean,
    currentPage: { type: Number, default: 1 },
    prevText: { type: String },
    prevIcon: { type: yt },
  }),
  ja = { click: (e) => e instanceof MouseEvent },
  qa = ["disabled", "aria-label", "aria-disabled"],
  Ya = { key: 0 };
var Ua = ye({
    name: "ElPaginationPrev",
    __name: "prev",
    props: Va,
    emits: ja,
    setup(e) {
      const t = e,
        { t: l } = ke(),
        n = H(() => t.disabled || t.currentPage <= 1);
      return (a, c) => (
        K(),
        G(
          "button",
          {
            type: "button",
            class: "btn-prev",
            disabled: n.value,
            "aria-label": a.prevText || w(l)("el.pagination.prev"),
            "aria-disabled": n.value,
            onClick: c[0] || (c[0] = (d) => a.$emit("click", d)),
          },
          [
            a.prevText
              ? (K(), G("span", Ya, Ne(a.prevText), 1))
              : (K(),
                ce(
                  w(st),
                  { key: 1 },
                  { default: Ae(() => [(K(), ce(Pl(a.prevIcon)))]), _: 1 },
                )),
          ],
          8,
          qa,
        )
      );
    },
  }),
  Xa = Ua;
const Ga = Ye({
    disabled: Boolean,
    currentPage: { type: Number, default: 1 },
    pageCount: { type: Number, default: 50 },
    nextText: { type: String },
    nextIcon: { type: yt },
  }),
  Ja = ["disabled", "aria-label", "aria-disabled"],
  Qa = { key: 0 };
var Za = ye({
    name: "ElPaginationNext",
    __name: "next",
    props: Ga,
    emits: ["click"],
    setup(e) {
      const t = e,
        { t: l } = ke(),
        n = H(
          () =>
            t.disabled || t.currentPage === t.pageCount || t.pageCount === 0,
        );
      return (a, c) => (
        K(),
        G(
          "button",
          {
            type: "button",
            class: "btn-next",
            disabled: n.value,
            "aria-label": a.nextText || w(l)("el.pagination.next"),
            "aria-disabled": n.value,
            onClick: c[0] || (c[0] = (d) => a.$emit("click", d)),
          },
          [
            a.nextText
              ? (K(), G("span", Qa, Ne(a.nextText), 1))
              : (K(),
                ce(
                  w(st),
                  { key: 1 },
                  { default: Ae(() => [(K(), ce(Pl(a.nextIcon)))]), _: 1 },
                )),
          ],
          8,
          Ja,
        )
      );
    },
  }),
  es = Za;
const Qt = () => ze(rn, {}),
  ts = Ye({
    pageSize: { type: Number, required: !0 },
    pageSizes: {
      type: Ct(Array),
      default: () => Al([10, 20, 30, 40, 50, 100]),
    },
    popperClass: { type: String },
    popperStyle: { type: Ct([String, Object]) },
    disabled: Boolean,
    teleported: Boolean,
    size: { type: String, values: Wl },
    appendSizeTo: String,
  });
var ls = ye({
    name: "ElPaginationSizes",
    __name: "sizes",
    props: ts,
    emits: ["page-size-change"],
    setup(e, { emit: t }) {
      const l = e,
        n = t,
        { t: a } = ke(),
        c = se("pagination"),
        d = Qt(),
        s = R(l.pageSize);
      (le(
        () => l.pageSizes,
        (i, h) => {
          Qn(i, h) ||
            (de(i) &&
              n(
                "page-size-change",
                i.includes(l.pageSize) ? l.pageSize : l.pageSizes[0],
              ));
        },
      ),
        le(
          () => l.pageSize,
          (i) => {
            s.value = i;
          },
        ));
      const r = H(() => l.pageSizes);
      function o(i) {
        var h;
        i !== s.value &&
          ((s.value = i),
          (h = d.handleSizeChange) == null || h.call(d, Number(i)));
      }
      return (i, h) => (
        K(),
        G(
          "span",
          { class: Y(w(c).e("sizes")) },
          [
            Ee(
              w(Ea),
              {
                "model-value": s.value,
                disabled: i.disabled,
                "popper-class": i.popperClass,
                "popper-style": i.popperStyle,
                size: i.size,
                teleported: i.teleported,
                "validate-event": !1,
                "append-to": i.appendSizeTo,
                onChange: o,
              },
              {
                default: Ae(() => [
                  (K(!0),
                  G(
                    qe,
                    null,
                    wt(
                      r.value,
                      (m) => (
                        K(),
                        ce(
                          w(xa),
                          {
                            key: m,
                            value: m,
                            label: m + w(a)("el.pagination.pagesize"),
                          },
                          null,
                          8,
                          ["value", "label"],
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
                _: 1,
              },
              8,
              [
                "model-value",
                "disabled",
                "popper-class",
                "popper-style",
                "size",
                "teleported",
                "append-to",
              ],
            ),
          ],
          2,
        )
      );
    },
  }),
  ns = ls;
const as = Ye({ size: { type: String, values: Wl } }),
  ss = ["disabled"];
var rs = ye({
    name: "ElPaginationJumper",
    __name: "jumper",
    props: as,
    setup(e) {
      const { t } = ke(),
        l = se("pagination"),
        { pageCount: n, disabled: a, currentPage: c, changeEvent: d } = Qt(),
        s = R(),
        r = H(() => s.value ?? (c == null ? void 0 : c.value));
      function o(h) {
        s.value = h ? +h : "";
      }
      function i(h) {
        ((h = Math.trunc(+h)), d == null || d(h), (s.value = void 0));
      }
      return (h, m) => (
        K(),
        G(
          "span",
          { class: Y(w(l).e("jump")), disabled: w(a) },
          [
            ue(
              "span",
              { class: Y([w(l).e("goto")]) },
              Ne(w(t)("el.pagination.goto")),
              3,
            ),
            Ee(
              w(Zn),
              {
                size: h.size,
                class: Y([w(l).e("editor"), w(l).is("in-pagination")]),
                min: 1,
                max: w(n),
                disabled: w(a),
                "model-value": r.value,
                "validate-event": !1,
                "aria-label": w(t)("el.pagination.page"),
                type: "number",
                "onUpdate:modelValue": o,
                onChange: i,
              },
              null,
              8,
              ["size", "class", "max", "disabled", "model-value", "aria-label"],
            ),
            ue(
              "span",
              { class: Y([w(l).e("classifier")]) },
              Ne(w(t)("el.pagination.pageClassifier")),
              3,
            ),
          ],
          10,
          ss,
        )
      );
    },
  }),
  os = rs;
const is = Ye({ total: { type: Number, default: 1e3 } }),
  us = ["disabled"];
var cs = ye({
    name: "ElPaginationTotal",
    __name: "total",
    props: is,
    setup(e) {
      const { t } = ke(),
        l = se("pagination"),
        { disabled: n } = Qt();
      return (a, c) => (
        K(),
        G(
          "span",
          { class: Y(w(l).e("total")), disabled: w(n) },
          Ne(w(t)("el.pagination.total", { total: a.total })),
          11,
          us,
        )
      );
    },
  }),
  ds = cs;
const fs = Ye({
    currentPage: { type: Number, default: 1 },
    pageCount: { type: Number, required: !0 },
    pagerCount: { type: Number, default: 7 },
    disabled: Boolean,
  }),
  hs = ["aria-current", "aria-label", "tabindex"],
  ps = ["tabindex", "aria-label"],
  gs = ["aria-current", "aria-label", "tabindex"],
  vs = ["tabindex", "aria-label"],
  ms = ["aria-current", "aria-label", "tabindex"];
var bs = ye({
    name: "ElPaginationPager",
    __name: "pager",
    props: fs,
    emits: [ft],
    setup(e, { emit: t }) {
      const l = e,
        n = t,
        a = se("pager"),
        c = se("icon"),
        { t: d } = ke(),
        s = R(!1),
        r = R(!1),
        o = R(!1),
        i = R(!1),
        h = R(!1),
        m = R(!1),
        b = H(() => {
          const u = l.pagerCount,
            f = (u - 1) / 2,
            p = Number(l.currentPage),
            y = Number(l.pageCount);
          let x = !1,
            E = !1;
          y > u && (p > u - f && (x = !0), p < y - f && (E = !0));
          const k = [];
          if (x && !E) {
            const P = y - (u - 2);
            for (let B = P; B < y; B++) k.push(B);
          } else if (!x && E) for (let P = 2; P < u; P++) k.push(P);
          else if (x && E) {
            const P = Math.floor(u / 2) - 1;
            for (let B = p - P; B <= p + P; B++) k.push(B);
          } else for (let P = 2; P < y; P++) k.push(P);
          return k;
        }),
        v = H(() => [
          "more",
          "btn-quickprev",
          c.b(),
          a.is("disabled", l.disabled),
        ]),
        C = H(() => [
          "more",
          "btn-quicknext",
          c.b(),
          a.is("disabled", l.disabled),
        ]),
        S = H(() => (l.disabled ? -1 : 0));
      le(
        () => [l.pageCount, l.pagerCount, l.currentPage],
        ([u, f, p]) => {
          const y = (f - 1) / 2;
          let x = !1,
            E = !1;
          (u > f && ((x = p > f - y), (E = p < u - y)),
            o.value && (o.value = x),
            i.value && (i.value = E),
            (s.value = x),
            (r.value = E));
        },
        { immediate: !0 },
      );
      function O(u = !1) {
        l.disabled || (u ? (o.value = !0) : (i.value = !0));
      }
      function L(u = !1) {
        u ? (h.value = !0) : (m.value = !0);
      }
      function T(u) {
        const f = u.target;
        if (
          f.tagName.toLowerCase() === "li" &&
          Array.from(f.classList).includes("number")
        ) {
          const p = Number(f.textContent);
          p !== l.currentPage && n(ft, p);
        } else
          f.tagName.toLowerCase() === "li" &&
            Array.from(f.classList).includes("more") &&
            g(u);
      }
      function g(u) {
        const f = u.target;
        if (f.tagName.toLowerCase() === "ul" || l.disabled) return;
        let p = Number(f.textContent);
        const y = l.pageCount,
          x = l.currentPage,
          E = l.pagerCount - 2;
        (f.className.includes("more") &&
          (f.className.includes("quickprev")
            ? (p = x - E)
            : f.className.includes("quicknext") && (p = x + E)),
          Number.isNaN(+p) || (p < 1 && (p = 1), p > y && (p = y)),
          p !== x && n(ft, p));
      }
      return (u, f) => (
        K(),
        G(
          "ul",
          { class: Y(w(a).b()), onClick: g, onKeyup: la(T, ["enter"]) },
          [
            u.pageCount > 0
              ? (K(),
                G(
                  "li",
                  {
                    key: 0,
                    class: Y([
                      [
                        w(a).is("active", u.currentPage === 1),
                        w(a).is("disabled", u.disabled),
                      ],
                      "number",
                    ]),
                    "aria-current": u.currentPage === 1,
                    "aria-label": w(d)("el.pagination.currentPage", {
                      pager: 1,
                    }),
                    tabindex: S.value,
                  },
                  " 1 ",
                  10,
                  hs,
                ))
              : Me("v-if", !0),
            s.value
              ? (K(),
                G(
                  "li",
                  {
                    key: 1,
                    class: Y(v.value),
                    tabindex: S.value,
                    "aria-label": w(d)("el.pagination.prevPages", {
                      pager: u.pagerCount - 2,
                    }),
                    onMouseenter: f[0] || (f[0] = (p) => O(!0)),
                    onMouseleave: f[1] || (f[1] = (p) => (o.value = !1)),
                    onFocus: f[2] || (f[2] = (p) => L(!0)),
                    onBlur: f[3] || (f[3] = (p) => (h.value = !1)),
                  },
                  [
                    (o.value || h.value) && !u.disabled
                      ? (K(), ce(w(ea), { key: 0 }))
                      : (K(), ce(w(hl), { key: 1 })),
                  ],
                  42,
                  ps,
                ))
              : Me("v-if", !0),
            (K(!0),
            G(
              qe,
              null,
              wt(
                b.value,
                (p) => (
                  K(),
                  G(
                    "li",
                    {
                      key: p,
                      class: Y([
                        [
                          w(a).is("active", u.currentPage === p),
                          w(a).is("disabled", u.disabled),
                        ],
                        "number",
                      ]),
                      "aria-current": u.currentPage === p,
                      "aria-label": w(d)("el.pagination.currentPage", {
                        pager: p,
                      }),
                      tabindex: S.value,
                    },
                    Ne(p),
                    11,
                    gs,
                  )
                ),
              ),
              128,
            )),
            r.value
              ? (K(),
                G(
                  "li",
                  {
                    key: 2,
                    class: Y(C.value),
                    tabindex: S.value,
                    "aria-label": w(d)("el.pagination.nextPages", {
                      pager: u.pagerCount - 2,
                    }),
                    onMouseenter: f[4] || (f[4] = (p) => O()),
                    onMouseleave: f[5] || (f[5] = (p) => (i.value = !1)),
                    onFocus: f[6] || (f[6] = (p) => L()),
                    onBlur: f[7] || (f[7] = (p) => (m.value = !1)),
                  },
                  [
                    (i.value || m.value) && !u.disabled
                      ? (K(), ce(w(ta), { key: 0 }))
                      : (K(), ce(w(hl), { key: 1 })),
                  ],
                  42,
                  vs,
                ))
              : Me("v-if", !0),
            u.pageCount > 1
              ? (K(),
                G(
                  "li",
                  {
                    key: 3,
                    class: Y([
                      [
                        w(a).is("active", u.currentPage === u.pageCount),
                        w(a).is("disabled", u.disabled),
                      ],
                      "number",
                    ]),
                    "aria-current": u.currentPage === u.pageCount,
                    "aria-label": w(d)("el.pagination.currentPage", {
                      pager: u.pageCount,
                    }),
                    tabindex: S.value,
                  },
                  Ne(u.pageCount),
                  11,
                  ms,
                ))
              : Me("v-if", !0),
          ],
          34,
        )
      );
    },
  }),
  ys = bs;
const he = (e) => typeof e != "number",
  Cs = Ye({
    pageSize: Number,
    defaultPageSize: Number,
    total: Number,
    pageCount: Number,
    pagerCount: {
      type: Number,
      validator: (e) =>
        pe(e) && Math.trunc(e) === e && e > 4 && e < 22 && e % 2 === 1,
      default: 7,
    },
    currentPage: Number,
    defaultCurrentPage: Number,
    layout: {
      type: String,
      default: ["prev", "pager", "next", "jumper", "->", "total"].join(", "),
    },
    pageSizes: {
      type: Ct(Array),
      default: () => Al([10, 20, 30, 40, 50, 100]),
    },
    popperClass: { type: String, default: "" },
    popperStyle: { type: Ct([String, Object]) },
    prevText: { type: String, default: "" },
    prevIcon: { type: yt, default: () => sa },
    nextText: { type: String, default: "" },
    nextIcon: { type: yt, default: () => Yt },
    teleported: { type: Boolean, default: !0 },
    small: Boolean,
    size: $l,
    background: Boolean,
    disabled: Boolean,
    hideOnSinglePage: Boolean,
    appendSizeTo: String,
  }),
  ws = {
    "update:current-page": (e) => pe(e),
    "update:page-size": (e) => pe(e),
    "size-change": (e) => pe(e),
    change: (e, t) => pe(e) && pe(t),
    "current-change": (e) => pe(e),
    "prev-click": (e) => pe(e),
    "next-click": (e) => pe(e),
  },
  Nl = "ElPagination";
var Ss = ye({
  name: Nl,
  props: Cs,
  emits: ws,
  setup(e, { emit: t, slots: l }) {
    const { t: n } = ke(),
      a = se("pagination"),
      c = ge().vnode.props || {},
      d = na(),
      s = H(() => (e.small ? "small" : (e.size ?? d.value)));
    aa(
      {
        from: "small",
        replacement: "size",
        version: "3.0.0",
        scope: "el-pagination",
        ref: "https://element-plus.org/zh-CN/component/pagination.html",
      },
      H(() => !!e.small),
    );
    const r =
        "onUpdate:currentPage" in c ||
        "onUpdate:current-page" in c ||
        "onCurrentChange" in c,
      o =
        "onUpdate:pageSize" in c ||
        "onUpdate:page-size" in c ||
        "onSizeChange" in c,
      i = H(() => {
        if ((he(e.total) && he(e.pageCount)) || (!he(e.currentPage) && !r))
          return !1;
        if (e.layout.includes("sizes")) {
          if (he(e.pageCount)) {
            if (!he(e.total) && !he(e.pageSize) && !o) return !1;
          } else if (!o) return !1;
        }
        return !0;
      }),
      h = R(he(e.defaultPageSize) ? 10 : e.defaultPageSize),
      m = R(he(e.defaultCurrentPage) ? 1 : e.defaultCurrentPage),
      b = H({
        get() {
          return he(e.pageSize) ? h.value : e.pageSize;
        },
        set(u) {
          (he(e.pageSize) && (h.value = u),
            o && (t("update:page-size", u), t("size-change", u)));
        },
      }),
      v = H(() => {
        let u = 0;
        return (
          he(e.pageCount)
            ? he(e.total) || (u = Math.max(1, Math.ceil(e.total / b.value)))
            : (u = e.pageCount),
          u
        );
      }),
      C = H({
        get() {
          return he(e.currentPage) ? m.value : e.currentPage;
        },
        set(u) {
          let f = u;
          (u < 1 ? (f = 1) : u > v.value && (f = v.value),
            he(e.currentPage) && (m.value = f),
            r && (t("update:current-page", f), t("current-change", f)));
        },
      });
    (le(v, (u) => {
      C.value > u && (C.value = u);
    }),
      le(
        [C, b],
        (u) => {
          t(ft, ...u);
        },
        { flush: "post" },
      ));
    function S(u) {
      C.value = u;
    }
    function O(u) {
      b.value = u;
      const f = v.value;
      C.value > f && (C.value = f);
    }
    function L() {
      e.disabled || ((C.value -= 1), t("prev-click", C.value));
    }
    function T() {
      e.disabled || ((C.value += 1), t("next-click", C.value));
    }
    function g(u, f) {
      u &&
        (u.props || (u.props = {}),
        (u.props.class = [u.props.class, f].join(" ")));
    }
    return (
      _l(rn, {
        pageCount: v,
        disabled: H(() => e.disabled),
        currentPage: C,
        changeEvent: S,
        handleSizeChange: O,
      }),
      () => {
        var k;
        if (!i.value)
          return (Hl(Nl, n("el.pagination.deprecationWarning")), null);
        if (!e.layout || (e.hideOnSinglePage && v.value <= 1)) return null;
        const u = [],
          f = [],
          p = I("div", { class: a.e("rightwrapper") }, f),
          y = {
            prev: I(Xa, {
              disabled: e.disabled,
              currentPage: C.value,
              prevText: e.prevText,
              prevIcon: e.prevIcon,
              onClick: L,
            }),
            jumper: I(os, { size: s.value }),
            pager: I(ys, {
              currentPage: C.value,
              pageCount: v.value,
              pagerCount: e.pagerCount,
              onChange: S,
              disabled: e.disabled,
            }),
            next: I(es, {
              disabled: e.disabled,
              currentPage: C.value,
              pageCount: v.value,
              nextText: e.nextText,
              nextIcon: e.nextIcon,
              onClick: T,
            }),
            sizes: I(ns, {
              pageSize: b.value,
              pageSizes: e.pageSizes,
              popperClass: e.popperClass,
              popperStyle: e.popperStyle,
              disabled: e.disabled,
              teleported: e.teleported,
              size: s.value,
              appendSizeTo: e.appendSizeTo,
            }),
            slot:
              ((k = l == null ? void 0 : l.default) == null
                ? void 0
                : k.call(l)) ?? null,
            total: I(ds, { total: he(e.total) ? 0 : e.total }),
          },
          x = e.layout.split(",").map((P) => P.trim());
        let E = !1;
        return (
          x.forEach((P) => {
            if (P === "->") {
              E = !0;
              return;
            }
            E ? f.push(y[P]) : u.push(y[P]);
          }),
          g(u[0], a.is("first")),
          g(u[u.length - 1], a.is("last")),
          E &&
            f.length > 0 &&
            (g(f[0], a.is("first")),
            g(f[f.length - 1], a.is("last")),
            u.push(p)),
          I(
            "div",
            { class: [a.b(), a.is("background", e.background), a.m(s.value)] },
            u,
          )
        );
      }
    );
  },
});
const Wr = Il(Ss),
  xs = {
    data: { type: Array, default: () => [] },
    size: $l,
    width: [String, Number],
    height: [String, Number],
    maxHeight: [String, Number],
    fit: { type: Boolean, default: !0 },
    stripe: Boolean,
    border: Boolean,
    rowKey: [String, Function],
    showHeader: { type: Boolean, default: !0 },
    showSummary: Boolean,
    sumText: String,
    summaryMethod: Function,
    rowClassName: [String, Function],
    rowStyle: [Object, Function],
    cellClassName: [String, Function],
    cellStyle: [Object, Function],
    headerRowClassName: [String, Function],
    headerRowStyle: [Object, Function],
    headerCellClassName: [String, Function],
    headerCellStyle: [Object, Function],
    highlightCurrentRow: Boolean,
    currentRowKey: [String, Number],
    emptyText: String,
    expandRowKeys: Array,
    defaultExpandAll: Boolean,
    rowExpandable: { type: Function },
    defaultSort: Object,
    tooltipEffect: String,
    tooltipOptions: Object,
    spanMethod: Function,
    selectOnIndeterminate: { type: Boolean, default: !0 },
    indent: { type: Number, default: 16 },
    treeProps: {
      type: Object,
      default: () => ({
        hasChildren: "hasChildren",
        children: "children",
        checkStrictly: !1,
      }),
    },
    lazy: Boolean,
    load: Function,
    style: { type: [String, Object, Array, Boolean], default: () => ({}) },
    className: { type: String, default: "" },
    tableLayout: { type: String, default: "fixed" },
    scrollbarAlwaysOn: Boolean,
    flexible: Boolean,
    showOverflowTooltip: { type: [Boolean, Object], default: void 0 },
    tooltipFormatter: Function,
    appendFilterPanelTo: String,
    scrollbarTabindex: { type: [Number, String], default: void 0 },
    allowDragLastColumn: { type: Boolean, default: !0 },
    preserveExpandedContent: Boolean,
    nativeScrollbar: Boolean,
  };
let Es = 1,
  Ns = 1;
const Rs = (e) => `${e}-table_${Es++}`,
  Ts = (e) => `${e}_column_${Ns++}`,
  Ot = function (e) {
    var t;
    return (t = e.target) == null ? void 0 : t.closest("td");
  },
  Ls = function (e, t, l, n, a) {
    if (!t && !n && (!a || (de(a) && !a.length))) return e;
    Le(l) ? (l = l === "descending" ? -1 : 1) : (l = l && l < 0 ? -1 : 1);
    const c = n
        ? null
        : function (s, r) {
            return a
              ? Gl(jl(a), (o) => (Le(o) ? gl(s, o) : o(s, r, e)))
              : (t !== "$key" && St(s) && "$value" in s && (s = s.$value),
                [St(s) ? (t ? gl(s, t) : null) : s]);
          },
      d = function (s, r) {
        var o, i, h, m, b;
        if (n) return n(s.value, r.value);
        for (
          let v = 0, C = ((o = s.key) == null ? void 0 : o.length) ?? 0;
          v < C;
          v++
        ) {
          if (
            ((i = s.key) == null ? void 0 : i[v]) <
            ((h = r.key) == null ? void 0 : h[v])
          )
            return -1;
          if (
            ((m = s.key) == null ? void 0 : m[v]) >
            ((b = r.key) == null ? void 0 : b[v])
          )
            return 1;
        }
        return 0;
      };
    return e
      .map((s, r) => ({ value: s, index: r, key: c ? c(s, r) : null }))
      .sort((s, r) => {
        let o = d(s, r);
        return (o || (o = s.index - r.index), o * +l);
      })
      .map((s) => s.value);
  },
  on = function (e, t) {
    let l = null;
    return (
      e.columns.forEach((n) => {
        n.id === t && (l = n);
      }),
      l
    );
  },
  Os = function (e, t) {
    let l = null;
    for (let n = 0; n < e.columns.length; n++) {
      const a = e.columns[n];
      if (a.columnKey === t) {
        l = a;
        break;
      }
    }
    return (l || ra("ElTable", `No column matching with column-key: ${t}`), l);
  },
  Rl = function (e, t, l) {
    const n = (t.className || "").match(new RegExp(`${l}-table_[^\\s]+`, "gm"));
    return n ? on(e, n[0]) : null;
  },
  Q = (e, t) => {
    if (!e) throw new Error("Row is required when get row identity");
    if (Le(t)) {
      if (!t.includes(".")) return `${e[t]}`;
      const l = t.split(".");
      let n = e;
      for (const a of l) n = n[a];
      return `${n}`;
    } else if (Re(t)) return t.call(null, e);
    return "";
  },
  Xe = function (e, t, l = !1, n = "children") {
    const a = e || [],
      c = {};
    return (
      a.forEach((d, s) => {
        if (((c[Q(d, t)] = { row: d, index: s }), l)) {
          const r = d[n];
          de(r) && Object.assign(c, Xe(r, t, !0, n));
        }
      }),
      c
    );
  };
function Ms(e, t) {
  const l = {};
  let n;
  for (n in e) l[n] = e[n];
  for (n in t)
    if (Ve(t, n)) {
      const a = t[n];
      Te(a) || (l[n] = a);
    }
  return l;
}
function Zt(e) {
  return (
    e === "" ||
      Te(e) ||
      ((e = Number.parseInt(e, 10)), Number.isNaN(e) && (e = "")),
    e
  );
}
function un(e) {
  return (e === "" || Te(e) || ((e = Zt(e)), Number.isNaN(e) && (e = 80)), e);
}
function ks(e) {
  return pe(e)
    ? e
    : Le(e)
      ? /^\d+(?:px)?$/.test(e)
        ? Number.parseInt(e, 10)
        : e
      : null;
}
function zs(...e) {
  return e.length === 0
    ? (t) => t
    : e.length === 1
      ? e[0]
      : e.reduce(
          (t, l) =>
            (...n) =>
              t(l(...n)),
        );
}
function Ue(e, t, l, n, a, c, d) {
  let s = c ?? 0,
    r = !1;
  const i = (() => {
      if (!d) return e.indexOf(t);
      const C = Q(t, d);
      return e.findIndex((S) => Q(S, d) === C);
    })(),
    h = i !== -1,
    m = a == null ? void 0 : a.call(null, t, s),
    b = (C) => {
      (C === "add" ? e.push(t) : e.splice(i, 1), (r = !0));
    },
    v = (C) => {
      let S = 0;
      const O = (n == null ? void 0 : n.children) && C[n.children];
      return (
        O &&
          de(O) &&
          ((S += O.length),
          O.forEach((L) => {
            S += v(L);
          })),
        S
      );
    };
  return (
    (!a || m) &&
      (Ke(l)
        ? l && !h
          ? b("add")
          : !l && h && b("remove")
        : b(h ? "remove" : "add")),
    !(n != null && n.checkStrictly) &&
      n != null &&
      n.children &&
      de(t[n.children]) &&
      t[n.children].forEach((C) => {
        const S = Ue(e, C, l ?? !h, n, a, s + 1, d);
        ((s += v(C) + 1), S && (r = S));
      }),
    r
  );
}
function Fs(e, t, l = "children", n = "hasChildren", a = !1) {
  const c = (s) => !(de(s) && s.length);
  function d(s, r, o) {
    (t(s, r, o),
      r.forEach((i) => {
        if (i[n] && a) {
          t(i, null, o + 1);
          return;
        }
        const h = i[l];
        c(h) || d(i, h, o + 1);
      }));
  }
  e.forEach((s) => {
    if (s[n] && a) {
      t(s, null, 0);
      return;
    }
    const r = s[l];
    c(r) || d(s, r, 0);
  });
}
const Ps = (e, t, l, n) => {
  const a = Re(n == null ? void 0 : n.tooltipFormatter)
    ? n.tooltipFormatter({
        row: l,
        column: n,
        cellValue: Vl(l, n.property).value,
      })
    : void 0;
  return Bl(a)
    ? { slotContent: a, content: null, strategy: "fixed", ...e }
    : { slotContent: null, content: a ?? t, strategy: "fixed", ...e };
};
let X = null;
function Ws(e, t, l, n, a, c) {
  var b;
  const d = Ps(e, t, l, n),
    s = { ...d, slotContent: void 0 };
  if ((X == null ? void 0 : X.trigger) === a) {
    const v = (b = X.vm) == null ? void 0 : b.component;
    (Jl(v == null ? void 0 : v.props, s),
      v && d.slotContent && (v.slots.content = () => [d.slotContent]));
    return;
  }
  X == null || X();
  const r = c == null ? void 0 : c.refs.tableWrapper,
    o = r == null ? void 0 : r.dataset.prefix,
    i = Ee(
      Dl,
      {
        virtualTriggering: !0,
        virtualRef: a,
        appendTo: r,
        placement: "top",
        transition: "none",
        offset: 0,
        hideAfter: 0,
        ...s,
      },
      d.slotContent ? { content: () => d.slotContent } : void 0,
    );
  i.appContext = { ...c.appContext, ...c };
  const h = document.createElement("div");
  (pl(i, h), i.component.exposed.onOpen());
  const m = r == null ? void 0 : r.querySelector(`.${o}-scrollbar__wrap`);
  ((X = () => {
    var C, S;
    ((S = (C = i.component) == null ? void 0 : C.exposed) != null &&
      S.onClose &&
      i.component.exposed.onClose(),
      pl(null, h));
    const v = X;
    (m == null || m.removeEventListener("scroll", v),
      (v.trigger = void 0),
      (v.vm = void 0),
      (X = null));
  }),
    (X.trigger = a ?? void 0),
    (X.vm = i),
    m == null || m.addEventListener("scroll", X));
}
function cn(e) {
  return e.children ? Gl(e.children, cn) : [e];
}
function Tl(e, t) {
  return e + t.colSpan;
}
const dn = (e, t, l, n) => {
    let a = 0,
      c = e;
    const d = l.states.columns.value;
    if (n) {
      const r = cn(n[e]);
      ((a = d.slice(0, d.indexOf(r[0])).reduce(Tl, 0)),
        (c = a + r.reduce(Tl, 0) - 1));
    } else a = e;
    let s;
    switch (t) {
      case "left":
        c < l.states.fixedLeafColumnsLength.value && (s = "left");
        break;
      case "right":
        a >= d.length - l.states.rightFixedLeafColumnsLength.value &&
          (s = "right");
        break;
      default:
        c < l.states.fixedLeafColumnsLength.value
          ? (s = "left")
          : a >= d.length - l.states.rightFixedLeafColumnsLength.value &&
            (s = "right");
    }
    return s ? { direction: s, start: a, after: c } : {};
  },
  el = (e, t, l, n, a, c = 0) => {
    const d = [],
      { direction: s, start: r, after: o } = dn(t, l, n, a);
    if (s) {
      const i = s === "left";
      (d.push(`${e}-fixed-column--${s}`),
        i && o + c === n.states.fixedLeafColumnsLength.value - 1
          ? d.push("is-last-column")
          : !i &&
            r - c ===
              n.states.columns.value.length -
                n.states.rightFixedLeafColumnsLength.value &&
            d.push("is-first-column"));
    }
    return d;
  };
function Ll(e, t) {
  return (
    e +
    (Rt(t.realWidth) || Number.isNaN(t.realWidth)
      ? Number(t.width)
      : t.realWidth)
  );
}
const tl = (e, t, l, n) => {
    const { direction: a, start: c = 0, after: d = 0 } = dn(e, t, l, n);
    if (!a) return;
    const s = {},
      r = a === "left",
      o = l.states.columns.value;
    return (
      r
        ? (s.left = o.slice(0, c).reduce(Ll, 0))
        : (s.right = o
            .slice(d + 1)
            .reverse()
            .reduce(Ll, 0)),
      s
    );
  },
  Je = (e, t) => {
    e && (Number.isNaN(e[t]) || (e[t] = `${e[t]}px`));
  };
function fn(e) {
  return e.some((t) =>
    Bl(t) ? !(t.type === Kl || (t.type === qe && !fn(t.children))) : !0,
  )
    ? e
    : null;
}
function As(e) {
  const t = ge(),
    l = R(!1),
    n = R([]),
    a = (o, i) => {
      const h = t.store.states.rowExpandable.value;
      return (h == null ? void 0 : h(o, i)) ?? !0;
    };
  return {
    updateExpandRows: () => {
      const o = e.data.value || [],
        i = e.rowKey.value;
      if (l.value)
        n.value = t.store.states.rowExpandable.value ? o.filter(a) : o.slice();
      else if (i) {
        const h = Xe(n.value, i);
        n.value = o.filter((m, b) => !!h[Q(m, i)] && a(m, b));
      } else n.value = [];
    },
    toggleRowExpansion: (o, i) => {
      const h = (e.data.value || []).indexOf(o);
      (h > -1 && !a(o, h)) ||
        (Ue(n.value, o, i, void 0, void 0, void 0, e.rowKey.value) &&
          t.emit("expand-change", o, n.value.slice()));
    },
    setExpandRowKeys: (o) => {
      t.store.assertRowKey();
      const i = e.data.value || [],
        h = e.rowKey.value,
        m = Xe(i, h);
      n.value = o.reduce((b, v) => {
        const C = m[v];
        return (C && a(C.row, C.index) && b.push(C.row), b);
      }, []);
    },
    isRowExpanded: (o) => {
      const i = e.rowKey.value;
      return i ? !!Xe(n.value, i)[Q(o, i)] : n.value.includes(o);
    },
    states: { expandRows: n, defaultExpandAll: l },
  };
}
function Hs(e) {
  const t = ge(),
    l = R(null),
    n = R(null),
    a = (o) => {
      (t.store.assertRowKey(), (l.value = o), d(o));
    },
    c = () => {
      l.value = null;
    },
    d = (o) => {
      const { data: i, rowKey: h } = e,
        m = n.value;
      let b = null;
      (h.value && (b = (w(i) || []).find((v) => Q(v, h.value) === o) ?? null),
        (n.value = b ?? null),
        t.emit("current-change", n.value, m));
    };
  return {
    setCurrentRowKey: a,
    restoreCurrentRowKey: c,
    setCurrentRowByKey: d,
    updateCurrentRow: (o) => {
      const i = n.value;
      if (o && o !== i) {
        ((n.value = o), t.emit("current-change", n.value, i));
        return;
      }
      !o && i && ((n.value = null), t.emit("current-change", null, i));
    },
    updateCurrentRowData: () => {
      const o = e.rowKey.value,
        i = e.data.value || [],
        h = n.value;
      h && !i.includes(h)
        ? o
          ? d(Q(h, o))
          : ((n.value = null), t.emit("current-change", null, h))
        : l.value && (d(l.value), c());
    },
    states: { _currentRowKey: l, currentRow: n },
  };
}
function $s(e) {
  const t = R([]),
    l = R({}),
    n = R(16),
    a = R(!1),
    c = R({}),
    d = R("hasChildren"),
    s = R("children"),
    r = R(!1),
    o = ge(),
    i = H(() => (e.rowKey.value ? m(e.data.value || []) : {})),
    h = H(() => {
      const g = e.rowKey.value,
        u = Object.keys(c.value),
        f = {};
      return (
        u.length &&
          u.forEach((p) => {
            if (c.value[p].length) {
              const y = { children: [] };
              (c.value[p].forEach((x) => {
                const E = Q(x, g);
                (y.children.push(E),
                  x[d.value] && !f[E] && (f[E] = { children: [] }));
              }),
                (f[p] = y));
            }
          }),
        f
      );
    }),
    m = (g) => {
      const u = e.rowKey.value,
        f = {};
      return (
        Fs(
          g,
          (p, y, x) => {
            const E = Q(p, u);
            de(y)
              ? (f[E] = { children: y.map((k) => Q(k, u)), level: x })
              : a.value && (f[E] = { children: [], lazy: !0, level: x });
          },
          s.value,
          d.value,
          a.value,
        ),
        f
      );
    },
    b = (g = !1, u) => {
      var E, k;
      u ||
        (u = (E = o.store) == null ? void 0 : E.states.defaultExpandAll.value);
      const f = i.value,
        p = h.value,
        y = Object.keys(f),
        x = {};
      if (y.length) {
        const P = w(l),
          B = [],
          J = (M, D) => {
            if (g)
              return t.value
                ? u || t.value.includes(D)
                : !!(u || (M != null && M.expanded));
            {
              const $ = u || (t.value && t.value.includes(D));
              return !!((M != null && M.expanded) || $);
            }
          };
        y.forEach((M) => {
          const D = P[M],
            $ = { ...f[M] };
          if ((($.expanded = J(D, M)), $.lazy)) {
            const { loaded: z = !1, loading: q = !1 } = D || {};
            (($.loaded = !!z), ($.loading = !!q), B.push(M));
          }
          x[M] = $;
        });
        const F = Object.keys(p);
        a.value &&
          F.length &&
          B.length &&
          F.forEach((M) => {
            var z;
            const D = P[M],
              $ = p[M].children;
            if (B.includes(M)) {
              if (((z = x[M].children) == null ? void 0 : z.length) !== 0)
                throw new Error("[ElTable]children must be an empty array.");
              x[M].children = $;
            } else {
              const { loaded: q = !1, loading: ee = !1 } = D || {};
              x[M] = {
                lazy: !0,
                loaded: !!q,
                loading: !!ee,
                expanded: J(D, M),
                children: $,
                level: void 0,
              };
            }
          });
      }
      ((l.value = x), (k = o.store) == null || k.updateTableScrollY());
    };
  (le(
    () => t.value,
    () => {
      b(!0);
    },
    { deep: !0 },
  ),
    le(
      () => i.value,
      () => {
        b();
      },
    ),
    le(
      () => h.value,
      () => {
        b();
      },
    ));
  const v = (g) => {
      ((t.value = g), b());
    },
    C = (g) => a.value && g && "loaded" in g && !g.loaded,
    S = (g, u) => {
      o.store.assertRowKey();
      const f = e.rowKey.value,
        p = Q(g, f),
        y = p && l.value[p];
      if (p && y && "expanded" in y) {
        const x = y.expanded;
        ((u = Te(u) ? !y.expanded : u),
          (l.value[p].expanded = u),
          x !== u && o.emit("expand-change", g, u),
          u && C(y) && L(g, p, y),
          o.store.updateTableScrollY());
      }
    },
    O = (g) => {
      o.store.assertRowKey();
      const u = e.rowKey.value,
        f = Q(g, u),
        p = l.value[f];
      C(p) ? L(g, f, p) : S(g, void 0);
    },
    L = (g, u, f) => {
      const { load: p } = o.props;
      p &&
        !l.value[u].loaded &&
        ((l.value[u].loading = !0),
        p(g, f, (y) => {
          if (!de(y)) throw new TypeError("[ElTable] data must be an array");
          ((l.value[u].loading = !1),
            (l.value[u].loaded = !0),
            (l.value[u].expanded = !0),
            y.length && (c.value = { ...c.value, [u]: y }),
            o.emit("expand-change", g, !0));
        }));
    };
  return {
    loadData: L,
    loadOrToggle: O,
    toggleTreeExpansion: S,
    updateTreeExpandKeys: v,
    updateTreeData: b,
    updateKeyChildren: (g, u) => {
      const { lazy: f, rowKey: p } = o.props;
      if (f) {
        if (!p) throw new Error("[Table] rowKey is required in updateKeyChild");
        c.value[g] && (c.value = { ...c.value, [g]: u });
      }
    },
    normalize: m,
    states: {
      expandRowKeys: t,
      treeData: l,
      indent: n,
      lazy: a,
      lazyTreeNodeMap: c,
      lazyColumnIdentifier: d,
      childrenColumnName: s,
      checkStrictly: r,
    },
  };
}
const _s = (e, t) => {
    const l = t.sortingColumn;
    return !l || Le(l.sortable)
      ? e
      : Ls(e, t.sortProp, t.sortOrder, l.sortMethod, l.sortBy);
  },
  mt = (e) => {
    const t = [];
    return (
      e.forEach((l) => {
        l.children && l.children.length > 0
          ? t.push.apply(t, mt(l.children))
          : t.push(l);
      }),
      t
    );
  };
function Is() {
  var il;
  const e = ge(),
    { size: t } = oa((il = e.proxy) == null ? void 0 : il.$props),
    l = R(null),
    n = R([]),
    a = R([]),
    c = R(!1),
    d = R([]),
    s = R([]),
    r = R([]),
    o = R([]),
    i = R([]),
    h = R([]),
    m = R([]),
    b = R([]),
    v = [],
    C = R(0),
    S = R(0),
    O = R(0),
    L = R(!1),
    T = R([]),
    g = R({}),
    u = R(!1),
    f = R(!1),
    p = R(null),
    y = R(null),
    x = R({}),
    E = R(null),
    k = R(null),
    P = R(null),
    B = R(null),
    J = R(null);
  let F = [];
  const M = H(() => (l.value ? Xe(T.value, l.value) : void 0)),
    D = (N) => {
      var U;
      const { childrenColumnName: W, lazyTreeNodeMap: _ } = e.store.states,
        A = N[W.value] ?? [];
      if (!l.value) return A;
      const j = Q(N, l.value);
      return [...(((U = _.value) == null ? void 0 : U[j]) ?? []), ...A];
    };
  le(
    n,
    () => {
      var N;
      e.state &&
        (ee(!1),
        e.props.tableLayout === "auto" &&
          ((N = e.refs.tableHeaderRef) == null || N.updateFixedColumnStyle()));
    },
    { deep: !0 },
  );
  const $ = () => {
      if (!l.value) throw new Error("[ElTable] prop row-key is required");
    },
    z = (N) => {
      var W;
      (W = N.children) == null ||
        W.forEach((_) => {
          ((_.fixed = N.fixed), z(_));
        });
    },
    q = () => {
      (d.value.forEach((V) => {
        z(V);
      }),
        (o.value = d.value.filter((V) => [!0, "left"].includes(V.fixed))));
      const N = d.value.find((V) => V.type === "selection");
      let W;
      (N &&
        N.fixed !== "right" &&
        !o.value.includes(N) &&
        d.value.indexOf(N) === 0 &&
        o.value.length &&
        (o.value.unshift(N), (W = !0)),
        (i.value = d.value.filter((V) => V.fixed === "right")));
      const _ = d.value.filter(
        (V) => (W ? V.type !== "selection" : !0) && !V.fixed,
      );
      s.value = Array.from(o.value).concat(_).concat(i.value);
      const A = mt(_),
        j = mt(o.value),
        U = mt(i.value);
      ((C.value = A.length),
        (S.value = j.length),
        (O.value = U.length),
        (r.value = Array.from(j).concat(A).concat(U)),
        (c.value = o.value.length > 0 || i.value.length > 0));
    },
    ee = (N, W = !1) => {
      (N && q(), W ? e.state.doLayout() : e.state.debouncedUpdateLayout());
    },
    Z = (N) => (M.value ? !!M.value[Q(N, l.value)] : T.value.includes(N)),
    ae = H(() => {
      const N = new Map();
      if (!l.value || !p.value) return N;
      let W = 0;
      const _ = (A) => {
        de(A) &&
          A.forEach((j) => {
            const U = Q(j, l.value);
            (N.set(U, W), (W += 1));
            const V = D(j);
            V.length && _(V);
          });
      };
      return (_(n.value || []), N);
    }),
    te = (N = {}) => {
      const { emitChange: W = !0 } = N;
      if (ve.checkStrictly.value || !l.value) {
        ((g.value = {}), (F = []));
        return;
      }
      const _ = l.value,
        A = N.rowIndexMap ?? ae.value,
        j = p.value,
        U = new WeakMap(),
        V = (xe) => {
          const ie = U.get(xe);
          if (ie) return ie;
          const We = Q(xe, _);
          return (U.set(xe, We), We);
        },
        re = {},
        oe = [],
        ne = new Set(T.value.map((xe) => V(xe))),
        me = [];
      let Pe = !1;
      const An = (xe, ie, We) => {
          const $e = ne.has(ie);
          We && !$e
            ? (me.push(xe), ne.add(ie), (Pe = !0))
            : !We && $e && (ne.delete(ie), (Pe = !0));
        },
        ul = (xe) => {
          let ie = 0,
            We = 0;
          return de(xe)
            ? (xe.forEach(($e) => {
                const ut = V($e),
                  cl = D($e);
                let ct = 0,
                  dt = 0;
                if (cl.length) {
                  const et = ul(cl);
                  ((ct = et.selectedCount), (dt = et.selectableCount));
                }
                const dl = j ? j.call(null, $e, A.get(ut) ?? 0) : !0;
                if (dl && dt > 0) {
                  const et = ct === dt;
                  (!et && ct !== 0 && ((re[ut] = !0), oe.push($e)),
                    An($e, ut, et));
                }
                (dl && ((We += 1), ne.has(ut) && (ie += 1)),
                  (ie += ct),
                  (We += dt));
              }),
              { selectedCount: ie, selectableCount: We })
            : { selectedCount: ie, selectableCount: We };
        };
      if ((ul(n.value || []), Pe)) {
        const xe = T.value.filter((ie) => ne.has(V(ie)));
        (me.forEach((ie) => {
          ne.has(V(ie)) && xe.push(ie);
        }),
          (T.value = xe));
      }
      ((g.value = re),
        (F = oe),
        Pe && W && e.emit("selection-change", T.value ? T.value.slice() : []));
    },
    fe = () => {
      L.value = !1;
      const N = T.value;
      ((T.value = []),
        (g.value = {}),
        (F = []),
        N.length && e.emit("selection-change", []));
    },
    Ce = () => {
      var W, _;
      let N;
      if (l.value) {
        N = [];
        const A =
            (_ =
              (W = e == null ? void 0 : e.store) == null ? void 0 : W.states) ==
            null
              ? void 0
              : _.childrenColumnName.value,
          j = Xe(n.value, l.value, !0, A),
          { lazyTreeNodeMap: U } = e.store.states;
        U.value &&
          Object.entries(U.value).forEach(([V, re]) => {
            j[V] &&
              re.forEach((oe) => {
                const ne = Q(oe, l.value);
                j[ne] || (j[ne] = { row: oe, index: -1 });
              });
          });
        for (const V in M.value)
          Ve(M.value, V) && !j[V] && N.push(M.value[V].row);
      } else N = T.value.filter((A) => !n.value.includes(A));
      if (N.length) {
        const A = T.value.filter((j) => !N.includes(j));
        ((T.value = A),
          te({ emitChange: !1 }),
          e.emit("selection-change", [...A]));
      }
    },
    we = () => (T.value || []).slice(),
    Oe = () => F.slice(),
    He = (N, W, _) => {
      var ne;
      if (!l.value || ve.checkStrictly.value || !ve.lazy.value) return;
      const { lazyTreeNodeMap: A, childrenColumnName: j } = e.store.states,
        U = Q(N, l.value),
        V = ((ne = A.value) == null ? void 0 : ne[U]) ?? [],
        re = N[j.value] ?? [],
        oe = { children: j.value, checkStrictly: !1 };
      for (const me of V) {
        const Pe = _.get(Q(me, l.value)) ?? 0;
        (Ue(T.value, me, W, oe, p.value, Pe, l.value), He(me, W, _));
      }
      for (const me of re) He(me, W, _);
    },
    ot = (N, W, _ = !0, A = !1) => {
      var U, V, re, oe;
      const j = {
        children:
          (V =
            (U = e == null ? void 0 : e.store) == null ? void 0 : U.states) ==
          null
            ? void 0
            : V.childrenColumnName.value,
        checkStrictly:
          (oe =
            (re = e == null ? void 0 : e.store) == null ? void 0 : re.states) ==
          null
            ? void 0
            : oe.checkStrictly.value,
      };
      if (
        Ue(T.value, N, W, j, A ? void 0 : p.value, n.value.indexOf(N), l.value)
      ) {
        ve.lazy.value && !ve.checkStrictly.value
          ? (He(N, W ?? Z(N), ae.value),
            te({ emitChange: !1, rowIndexMap: ae.value }))
          : te({ emitChange: !1 });
        const ne = (T.value || []).slice();
        (_ && e.emit("select", ne, N), e.emit("selection-change", ne));
      }
    },
    it = () => {
      var re, oe;
      const N = f.value ? !L.value : !(L.value || T.value.length);
      L.value = N;
      let W = !1,
        _ = 0;
      const A =
          (oe =
            (re = e == null ? void 0 : e.store) == null ? void 0 : re.states) ==
          null
            ? void 0
            : oe.rowKey.value,
        { childrenColumnName: j } = e.store.states,
        U = { children: j.value, checkStrictly: !1 };
      n.value.forEach((ne, me) => {
        const Pe = me + _;
        (Ue(T.value, ne, N, U, p.value, Pe, A) && (W = !0),
          (_ += _e(Q(ne, A))));
      });
      const V = ae.value;
      if (ve.lazy.value && !ve.checkStrictly.value && A)
        for (const ne of Object.values(ve.lazyTreeNodeMap.value))
          for (const me of ne) {
            const Pe = V.get(Q(me, A)) ?? 0;
            (Ue(T.value, me, N, U, p.value, Pe, A) && (W = !0), He(me, N, V));
          }
      (te({ emitChange: !1, rowIndexMap: V }),
        W && e.emit("selection-change", T.value ? [...T.value] : []),
        e.emit("select-all", (T.value || []).slice()));
    },
    Qe = () => {
      var j;
      if (((j = n.value) == null ? void 0 : j.length) === 0) {
        L.value = !1;
        return;
      }
      let N = 0,
        W = 0;
      const _ = (U) => {
          for (const V of U) {
            const re = p.value && p.value.call(null, V, N);
            if (Z(V)) W++;
            else if (!p.value || re) return !1;
            N++;
            const oe = D(V);
            if (oe.length && !_(oe)) return !1;
          }
          return !0;
        },
        A = _(n.value || []);
      L.value = W === 0 ? !1 : A;
    },
    Se = (N) => {
      if (!l.value) return !1;
      const W = Q(N, l.value);
      return !!g.value[W];
    },
    _e = (N) => {
      var j;
      if (!e || !e.store) return 0;
      const { treeData: W } = e.store.states;
      let _ = 0;
      const A = (j = W.value[N]) == null ? void 0 : j.children;
      return (
        A &&
          ((_ += A.length),
          A.forEach((U) => {
            _ += _e(U);
          })),
        _
      );
    },
    Ze = (N, W) => {
      const _ = {};
      return (
        jl(N).forEach((A) => {
          ((x.value[A.id] = W), (_[A.columnKey || A.id] = W));
        }),
        _
      );
    },
    al = (N, W, _) => {
      (k.value && k.value !== N && (k.value.order = null),
        (k.value = N),
        (P.value = W),
        (B.value = _));
    },
    sl = () => {
      let N = w(a);
      (Object.keys(x.value).forEach((W) => {
        const _ = x.value[W];
        if (!_ || _.length === 0) return;
        const A = on({ columns: r.value }, W);
        A &&
          A.filterMethod &&
          (N = N.filter((j) =>
            _.some((U) => A.filterMethod.call(null, U, j, A)),
          ));
      }),
        (E.value = N));
    },
    rl = () => {
      n.value = _s(E.value ?? [], {
        sortingColumn: k.value,
        sortProp: P.value,
        sortOrder: B.value,
      });
    },
    bn = (N = void 0) => {
      ((N != null && N.filter) || sl(), rl());
    },
    yn = (N) => {
      const { tableHeaderRef: W } = e.refs;
      if (!W) return;
      const _ = Object.assign({}, W.filterPanels),
        A = Object.keys(_);
      if (A.length)
        if ((Le(N) && (N = [N]), de(N))) {
          const j = N.map((U) => Os({ columns: r.value }, U));
          (A.forEach((U) => {
            const V = j.find((re) => re.id === U);
            V && (V.filteredValue = []);
          }),
            e.store.commit("filterChange", {
              column: j,
              values: [],
              silent: !0,
              multi: !0,
            }));
        } else
          (A.forEach((j) => {
            const U = r.value.find((V) => V.id === j);
            U && (U.filteredValue = []);
          }),
            (x.value = {}),
            e.store.commit("filterChange", {
              column: {},
              values: [],
              silent: !0,
            }));
    },
    Cn = () => {
      k.value &&
        (al(null, null, null),
        e.store.commit("changeSortCondition", { silent: !0 }));
    },
    {
      setExpandRowKeys: wn,
      toggleRowExpansion: ol,
      updateExpandRows: Sn,
      states: xn,
      isRowExpanded: En,
    } = As({ data: n, rowKey: l }),
    {
      updateTreeExpandKeys: Nn,
      toggleTreeExpansion: Rn,
      updateTreeData: Tn,
      updateKeyChildren: Ln,
      loadOrToggle: On,
      states: ve,
    } = $s({ data: n, rowKey: l }),
    {
      updateCurrentRowData: Mn,
      updateCurrentRow: kn,
      setCurrentRowKey: zn,
      states: Fn,
    } = Hs({ data: n, rowKey: l }),
    Pn = (N) => {
      (wn(N), Nn(N));
    },
    Wn = (N, W) => {
      r.value.some(({ type: _ }) => _ === "expand") ? ol(N, W) : Rn(N, W);
    };
  return (
    le(
      () => ve.checkStrictly.value,
      (N) => {
        (N ? ((g.value = {}), (F = [])) : te({ emitChange: !1 }), Qe());
      },
    ),
    le(
      () => ve.lazyTreeNodeMap.value,
      () => {
        var A;
        if (!ve.lazy.value || ve.checkStrictly.value || !l.value) return;
        const N = ae.value,
          W = T.value.length;
        for (const j of Object.keys(ve.lazyTreeNodeMap.value))
          (A = M.value) != null && A[j] && He(M.value[j].row, !0, N);
        const _ = T.value.length !== W;
        (te({ emitChange: !_, rowIndexMap: N }),
          Qe(),
          _ && e.emit("selection-change", [...T.value]));
      },
    ),
    {
      assertRowKey: $,
      updateColumns: q,
      scheduleLayout: ee,
      isSelected: Z,
      clearSelection: fe,
      cleanSelection: Ce,
      getSelectionRows: we,
      getHalfSelectionRows: Oe,
      toggleRowSelection: ot,
      _toggleAllSelection: it,
      toggleAllSelection: null,
      updateAllSelected: Qe,
      updateSelectionByChildren: te,
      getRowIndeterminate: Se,
      updateFilters: Ze,
      updateCurrentRow: kn,
      updateSort: al,
      execFilter: sl,
      execSort: rl,
      execQuery: bn,
      clearFilter: yn,
      clearSort: Cn,
      toggleRowExpansion: ol,
      setExpandRowKeysAdapter: Pn,
      setCurrentRowKey: zn,
      toggleRowExpansionAdapter: Wn,
      isRowExpanded: En,
      updateExpandRows: Sn,
      updateCurrentRowData: Mn,
      loadOrToggle: On,
      updateTreeData: Tn,
      updateKeyChildren: Ln,
      states: {
        tableSize: t,
        rowKey: l,
        data: n,
        _data: a,
        isComplex: c,
        _columns: d,
        originColumns: s,
        columns: r,
        fixedColumns: o,
        rightFixedColumns: i,
        leafColumns: h,
        fixedLeafColumns: m,
        rightFixedLeafColumns: b,
        updateOrderFns: v,
        leafColumnsLength: C,
        fixedLeafColumnsLength: S,
        rightFixedLeafColumnsLength: O,
        isAllSelected: L,
        selection: T,
        selectionIndeterminate: g,
        reserveSelection: u,
        selectOnIndeterminate: f,
        selectable: p,
        rowExpandable: y,
        filters: x,
        filteredData: E,
        sortingColumn: k,
        sortProp: P,
        sortOrder: B,
        hoverRow: J,
        ...xn,
        ...ve,
        ...Fn,
      },
    }
  );
}
function Dt(e, t) {
  return e.map((l) => {
    var n;
    return l.id === t.id
      ? t
      : ((n = l.children) != null &&
          n.length &&
          (l.children = Dt(l.children, t)),
        l);
  });
}
function Vt(e) {
  (e.forEach((t) => {
    var l, n;
    ((t.no = (l = t.getColumnIndex) == null ? void 0 : l.call(t)),
      (n = t.children) != null && n.length && Vt(t.children));
  }),
    e.sort((t, l) => t.no - l.no));
}
function Bs() {
  const e = ge(),
    t = Is(),
    l = se("table"),
    { t: n } = ke();
  return {
    ns: l,
    t: n,
    ...t,
    mutations: {
      setData(s, r) {
        const o = w(s._data) !== r;
        ((s.data.value = r),
          (s._data.value = r),
          e.store.execQuery(),
          e.store.updateCurrentRowData(),
          e.store.updateExpandRows(),
          e.store.updateTreeData(e.store.states.defaultExpandAll.value),
          w(s.reserveSelection)
            ? e.store.assertRowKey()
            : o
              ? e.store.clearSelection()
              : e.store.cleanSelection(),
          e.store.updateSelectionByChildren({ emitChange: !1 }),
          e.store.updateAllSelected(),
          e.$ready && e.store.scheduleLayout());
      },
      insertColumn(s, r, o, i) {
        var b;
        const h = w(s._columns);
        let m = [];
        (o
          ? (o && !o.children && (o.children = []),
            (b = o.children) == null || b.push(r),
            (m = Dt(h, o)))
          : (h.push(r), (m = h)),
          Vt(m),
          (s._columns.value = m),
          s.updateOrderFns.push(i),
          r.type === "selection" &&
            ((s.selectable.value = r.selectable),
            (s.reserveSelection.value = r.reserveSelection)),
          e.$ready && (e.store.updateColumns(), e.store.scheduleLayout()));
      },
      updateColumnOrder(s, r) {
        var o;
        ((o = r.getColumnIndex) == null ? void 0 : o.call(r)) !== r.no &&
          (Vt(s._columns.value), e.$ready && e.store.updateColumns());
      },
      removeColumn(s, r, o, i) {
        var b;
        const h = w(s._columns) || [];
        if (o)
          ((b = o.children) == null ||
            b.splice(
              o.children.findIndex((v) => v.id === r.id),
              1,
            ),
            Ge(() => {
              var v;
              ((v = o.children) == null ? void 0 : v.length) === 0 &&
                delete o.children;
            }),
            (s._columns.value = Dt(h, o)));
        else {
          const v = h.indexOf(r);
          v > -1 && (h.splice(v, 1), (s._columns.value = h));
        }
        const m = s.updateOrderFns.indexOf(i);
        (m > -1 && s.updateOrderFns.splice(m, 1),
          e.$ready && (e.store.updateColumns(), e.store.scheduleLayout()));
      },
      sort(s, r) {
        const { prop: o, order: i, init: h } = r;
        if (o) {
          const m = w(s.columns).find((b) => b.property === o);
          m &&
            ((m.order = i),
            e.store.updateSort(m, o, i),
            e.store.commit("changeSortCondition", { init: h }));
        }
      },
      changeSortCondition(s, r) {
        const { sortingColumn: o, sortProp: i, sortOrder: h } = s,
          m = w(o),
          b = w(i),
          v = w(h);
        (Rt(v) && ((s.sortingColumn.value = null), (s.sortProp.value = null)),
          e.store.execQuery({ filter: !0 }),
          (!r || !(r.silent || r.init)) &&
            e.emit("sort-change", { column: m, prop: b, order: v }),
          e.store.updateTableScrollY());
      },
      filterChange(s, r) {
        const { column: o, values: i, silent: h } = r,
          m = e.store.updateFilters(o, i);
        (e.store.execQuery(),
          h || e.emit("filter-change", m),
          e.store.updateTableScrollY());
      },
      toggleAllSelection() {
        var s, r;
        (r = (s = e.store).toggleAllSelection) == null || r.call(s);
      },
      rowSelectedChanged(s, r) {
        (e.store.toggleRowSelection(r), e.store.updateAllSelected());
      },
      setHoverRow(s, r) {
        s.hoverRow.value = r;
      },
      setCurrentRow(s, r) {
        e.store.updateCurrentRow(r);
      },
    },
    commit: function (s, ...r) {
      const o = e.store.mutations;
      if (o[s]) o[s].apply(e, [e.store.states, ...r]);
      else throw new Error(`Action not found: ${s}`);
    },
    updateTableScrollY: function () {
      Ge(() => e.layout.updateScrollY.apply(e.layout));
    },
  };
}
const ll = {
  rowKey: "rowKey",
  defaultExpandAll: "defaultExpandAll",
  rowExpandable: "rowExpandable",
  selectOnIndeterminate: "selectOnIndeterminate",
  indent: "indent",
  lazy: "lazy",
  "treeProps.hasChildren": {
    key: "lazyColumnIdentifier",
    default: "hasChildren",
  },
  "treeProps.children": { key: "childrenColumnName", default: "children" },
  "treeProps.checkStrictly": { key: "checkStrictly", default: !1 },
};
function Ks(e, t) {
  if (!e) throw new Error("Table is required.");
  const l = Bs();
  return (
    (l.toggleAllSelection = xt(l._toggleAllSelection, 10)),
    Object.keys(ll).forEach((n) => {
      hn(pn(t, n), n, l);
    }),
    Ds(l, t),
    l
  );
}
function Ds(e, t) {
  Object.keys(ll).forEach((l) => {
    le(
      () => pn(t, l),
      (n) => {
        hn(n, l, e);
      },
    );
  });
}
function hn(e, t, l) {
  let n = e,
    a = ll[t];
  (St(a) && ((n = n || a.default), (a = a.key)), (l.states[a].value = n));
}
function pn(e, t) {
  if (t.includes(".")) {
    const l = t.split(".");
    let n = e;
    return (
      l.forEach((a) => {
        n = n[a];
      }),
      n
    );
  } else return e[t];
}
var Vs = class {
  constructor(e) {
    ((this.observers = []),
      (this.table = null),
      (this.store = null),
      (this.columns = []),
      (this.fit = !0),
      (this.showHeader = !0),
      (this.heightMap = {}),
      (this.height = R(null)),
      (this.scrollX = R(!1)),
      (this.scrollY = R(!1)),
      (this.bodyWidth = R(null)),
      (this.fixedWidth = R(null)),
      (this.rightFixedWidth = R(null)),
      (this.gutterWidth = 0));
    for (const t in e)
      Ve(e, t) && (ia(this[t]) ? (this[t].value = e[t]) : (this[t] = e[t]));
    if (!this.table) throw new Error("Table is required for Table Layout");
    if (!this.store) throw new Error("Store is required for Table Layout");
  }
  updateScrollY() {
    const e = this.height.value;
    if (Rt(e)) return !1;
    const t = this.table.refs.scrollBarRef;
    if (this.table.vnode.el && t != null && t.wrapRef) {
      let l = !0;
      const n = this.scrollY.value;
      return (
        (l = t.wrapRef.scrollHeight > t.wrapRef.clientHeight),
        (this.scrollY.value = l),
        n !== l
      );
    }
    return !1;
  }
  setHeight(e, t = "height") {
    if (!nt) return;
    const l = this.table.vnode.el;
    if (
      ((e = ks(e)),
      (this.height.value = Number(e)),
      (this.heightMap[t] = e),
      !l && (e || e === 0))
    ) {
      Ge(() => {
        this.heightMap[t] === e && this.setHeight(e, t);
      });
      return;
    }
    l && pe(e)
      ? ((l.style[t] = `${e}px`), this.updateElsHeight())
      : l && Le(e) && ((l.style[t] = e), this.updateElsHeight());
  }
  setMaxHeight(e) {
    this.setHeight(e, "max-height");
  }
  getFlattenColumns() {
    const e = [];
    return (
      this.table.store.states.columns.value.forEach((t) => {
        t.isColumnGroup ? e.push.apply(e, t.columns) : e.push(t);
      }),
      e
    );
  }
  updateElsHeight() {
    (this.updateScrollY(), this.notifyObservers("scrollable"));
  }
  headerDisplayNone(e) {
    if (!e) return !0;
    let t = e;
    for (; t.tagName !== "DIV";) {
      if (getComputedStyle(t).display === "none") return !0;
      t = t.parentElement;
    }
    return !1;
  }
  updateColumnsWidth() {
    var s;
    if (!nt) return;
    const e = this.fit,
      t = (s = this.table.vnode.el) == null ? void 0 : s.clientWidth;
    let l = 0;
    const n = this.getFlattenColumns(),
      a = n.filter((r) => !pe(r.width));
    if (
      (n.forEach((r) => {
        pe(r.width) && r.realWidth && (r.realWidth = null);
      }),
      a.length > 0 && e)
    ) {
      if (
        (n.forEach((r) => {
          l += Number(r.width || r.minWidth || 80);
        }),
        l <= t)
      ) {
        this.scrollX.value = !1;
        const r = t - l;
        if (a.length === 1) a[0].realWidth = Number(a[0].minWidth || 80) + r;
        else {
          const o = r / a.reduce((h, m) => h + Number(m.minWidth || 80), 0);
          let i = 0;
          (a.forEach((h, m) => {
            if (m === 0) return;
            const b = Math.floor(Number(h.minWidth || 80) * o);
            ((i += b), (h.realWidth = Number(h.minWidth || 80) + b));
          }),
            (a[0].realWidth = Number(a[0].minWidth || 80) + r - i));
        }
      } else
        ((this.scrollX.value = !0),
          a.forEach((r) => {
            r.realWidth = Number(r.minWidth);
          }));
      ((this.bodyWidth.value = Math.max(l, t)),
        (this.table.state.resizeState.value.width = this.bodyWidth.value));
    } else
      (n.forEach((r) => {
        (!r.width && !r.minWidth
          ? (r.realWidth = 80)
          : (r.realWidth = Number(r.width || r.minWidth)),
          (l += r.realWidth));
      }),
        (this.scrollX.value = l > t),
        (this.bodyWidth.value = l));
    const c = this.store.states.fixedColumns.value;
    if (c.length > 0) {
      let r = 0;
      (c.forEach((o) => {
        r += Number(o.realWidth || o.width);
      }),
        (this.fixedWidth.value = r));
    }
    const d = this.store.states.rightFixedColumns.value;
    if (d.length > 0) {
      let r = 0;
      (d.forEach((o) => {
        r += Number(o.realWidth || o.width);
      }),
        (this.rightFixedWidth.value = r));
    }
    this.notifyObservers("columns");
  }
  addObserver(e) {
    this.observers.push(e);
  }
  removeObserver(e) {
    const t = this.observers.indexOf(e);
    t !== -1 && this.observers.splice(t, 1);
  }
  notifyObservers(e) {
    this.observers.forEach((t) => {
      var l, n;
      switch (e) {
        case "columns":
          (l = t.state) == null || l.onColumnsChange(this);
          break;
        case "scrollable":
          (n = t.state) == null || n.onScrollableChange(this);
          break;
        default:
          throw new Error(`Table Layout don't have event ${e}.`);
      }
    });
  }
};
const Fe = Symbol("ElTable"),
  gn = (e) => {
    const t = [];
    return (
      e.forEach((l) => {
        l.children ? (t.push(l), t.push.apply(t, gn(l.children))) : t.push(l);
      }),
      t
    );
  },
  vn = (e) => {
    let t = 1;
    const l = (a, c) => {
      if (
        (c && ((a.level = c.level + 1), t < a.level && (t = a.level)),
        a.children)
      ) {
        let d = 0;
        (a.children.forEach((s) => {
          (l(s, a), (d += s.colSpan));
        }),
          (a.colSpan = d));
      } else a.colSpan = 1;
    };
    e.forEach((a) => {
      ((a.level = 1), l(a, void 0));
    });
    const n = [];
    for (let a = 0; a < t; a++) n.push([]);
    return (
      gn(e).forEach((a) => {
        (a.children
          ? ((a.rowSpan = 1), a.children.forEach((c) => (c.isSubColumn = !0)))
          : (a.rowSpan = t - a.level + 1),
          n[a.level - 1].push(a));
      }),
      n
    );
  };
function js(e) {
  const t = ze(Fe),
    l = H(() => vn(e.store.states.originColumns.value));
  return {
    isGroup: H(() => {
      const c = l.value.length > 1;
      return (c && t && (t.state.isGroup.value = !0), c);
    }),
    toggleAllSelection: (c) => {
      (c.stopPropagation(), t == null || t.store.commit("toggleAllSelection"));
    },
    columnRows: l,
  };
}
var qs = ye({
  name: "ElTableFilterPanel",
  components: {
    ElCheckbox: Nt,
    ElCheckboxGroup: Ta,
    ElScrollbar: ql,
    ElTooltip: Dl,
    ElIcon: st,
    ArrowDown: da,
    ArrowUp: ca,
  },
  props: {
    placement: { type: String, default: "bottom-start" },
    store: { type: Object },
    column: { type: Object },
    upDataColumn: { type: Function },
    appendTo: ua.appendTo,
  },
  setup(e) {
    const t = ge(),
      { t: l } = ke(),
      n = se("table-filter"),
      a = t == null ? void 0 : t.parent;
    e.column &&
      !a.filterPanels.value[e.column.id] &&
      (a.filterPanels.value[e.column.id] = t);
    const c = R(null),
      d = R(null),
      s = R(0),
      r = H(() => e.column && e.column.filters),
      o = H(() =>
        e.column && e.column.filterClassName
          ? `${n.b()} ${e.column.filterClassName}`
          : n.b(),
      ),
      i = H({
        get: () => {
          var p;
          return (((p = e.column) == null ? void 0 : p.filteredValue) || [])[0];
        },
        set: (p) => {
          h.value && (lt(p) ? h.value.splice(0, 1) : h.value.splice(0, 1, p));
        },
      }),
      h = H({
        get() {
          return e.column ? e.column.filteredValue || [] : [];
        },
        set(p) {
          var y;
          e.column &&
            ((y = e.upDataColumn) == null || y.call(e, "filteredValue", p));
        },
      }),
      m = H(() => (e.column ? e.column.filterMultiple : !0)),
      b = (p) => p.value === i.value,
      v = () => {
        var p;
        (p = c.value) == null || p.onClose();
      },
      C = () => {
        (L(h.value), v());
      },
      S = () => {
        ((h.value = []), L(h.value), v());
      },
      O = (p, y) => {
        ((i.value = p), (s.value = y), lt(p) ? L([]) : L(h.value), v());
      },
      L = (p) => {
        var y, x;
        ((y = e.store) == null ||
          y.commit("filterChange", { column: e.column, values: p }),
          (x = e.store) == null || x.updateAllSelected());
      },
      T = () => {
        var p, y;
        ((p = d.value) == null || p.focus(),
          !m.value && u(),
          e.column &&
            ((y = e.upDataColumn) == null || y.call(e, "filterOpened", !0)));
      },
      g = () => {
        var p;
        e.column &&
          ((p = e.upDataColumn) == null || p.call(e, "filterOpened", !1));
      },
      u = () => {
        if (lt(i)) {
          s.value = 0;
          return;
        }
        const p = (r.value || []).findIndex((y) => y.value === i.value);
        s.value = p >= 0 ? p + 1 : 0;
      };
    return {
      multiple: m,
      filterClassName: o,
      filteredValue: h,
      filterValue: i,
      filters: r,
      handleConfirm: C,
      handleReset: S,
      handleSelect: O,
      isPropAbsent: lt,
      isActive: b,
      t: l,
      ns: n,
      tooltipRef: c,
      rootRef: d,
      checkedIndex: s,
      handleShowTooltip: T,
      handleHideTooltip: g,
      handleKeydown: (p) => {
        var P, B;
        const y = fa(p),
          x = (r.value ? r.value.length : 0) + 1;
        let E = s.value,
          k = !0;
        switch (y) {
          case Ie.down:
          case Ie.right:
            E = (E + 1) % x;
            break;
          case Ie.up:
          case Ie.left:
            E = (E - 1 + x) % x;
            break;
          case Ie.tab:
            (v(), (k = !1));
            break;
          case Ie.enter:
          case Ie.space:
            if (E === 0) O(null, 0);
            else {
              const J = (r.value || [])[E - 1];
              J.value && O(J.value, E);
            }
            break;
          default:
            k = !1;
            break;
        }
        (k && p.preventDefault(),
          (s.value = E),
          (B =
            (P = d.value) == null
              ? void 0
              : P.querySelector(`.${n.e("list-item")}:nth-child(${E + 1})`)) ==
            null || B.focus());
      },
    };
  },
});
const Ys = ["disabled"],
  Us = ["tabindex", "aria-checked"],
  Xs = ["tabindex", "aria-checked", "onClick"],
  Gs = ["aria-label"];
function Js(e, t, l, n, a, c) {
  const d = Be("el-checkbox"),
    s = Be("el-checkbox-group"),
    r = Be("el-scrollbar"),
    o = Be("arrow-up"),
    i = Be("arrow-down"),
    h = Be("el-icon"),
    m = Be("el-tooltip");
  return (
    K(),
    ce(
      m,
      {
        ref: "tooltipRef",
        offset: 0,
        placement: e.placement,
        "show-arrow": !1,
        trigger: "click",
        role: "dialog",
        teleported: "",
        effect: "light",
        pure: "",
        loop: "",
        "popper-class": e.filterClassName,
        persistent: "",
        "append-to": e.appendTo,
        onShow: e.handleShowTooltip,
        onHide: e.handleHideTooltip,
      },
      {
        content: Ae(() => [
          e.multiple
            ? (K(),
              G(
                "div",
                {
                  key: 0,
                  ref: "rootRef",
                  tabindex: "-1",
                  class: Y(e.ns.e("multiple")),
                },
                [
                  ue(
                    "div",
                    { class: Y(e.ns.e("content")) },
                    [
                      Ee(
                        r,
                        { "wrap-class": e.ns.e("wrap") },
                        {
                          default: Ae(() => [
                            Ee(
                              s,
                              {
                                modelValue: e.filteredValue,
                                "onUpdate:modelValue":
                                  t[0] || (t[0] = (b) => (e.filteredValue = b)),
                                class: Y(e.ns.e("checkbox-group")),
                              },
                              {
                                default: Ae(() => [
                                  (K(!0),
                                  G(
                                    qe,
                                    null,
                                    wt(
                                      e.filters,
                                      (b) => (
                                        K(),
                                        ce(
                                          d,
                                          { key: b.value, value: b.value },
                                          {
                                            default: Ae(() => [
                                              Ut(Ne(b.text), 1),
                                            ]),
                                            _: 2,
                                          },
                                          1032,
                                          ["value"],
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ]),
                                _: 1,
                              },
                              8,
                              ["modelValue", "class"],
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["wrap-class"],
                      ),
                    ],
                    2,
                  ),
                  ue(
                    "div",
                    { class: Y(e.ns.e("bottom")) },
                    [
                      ue(
                        "button",
                        {
                          class: Y(
                            e.ns.is("disabled", e.filteredValue.length === 0),
                          ),
                          disabled: e.filteredValue.length === 0,
                          type: "button",
                          onClick:
                            t[1] ||
                            (t[1] = (...b) =>
                              e.handleConfirm && e.handleConfirm(...b)),
                        },
                        Ne(e.t("el.table.confirmFilter")),
                        11,
                        Ys,
                      ),
                      ue(
                        "button",
                        {
                          type: "button",
                          onClick:
                            t[2] ||
                            (t[2] = (...b) =>
                              e.handleReset && e.handleReset(...b)),
                        },
                        Ne(e.t("el.table.resetFilter")),
                        1,
                      ),
                    ],
                    2,
                  ),
                ],
                2,
              ))
            : (K(),
              G(
                "ul",
                {
                  key: 1,
                  ref: "rootRef",
                  tabindex: "-1",
                  role: "radiogroup",
                  class: Y(e.ns.e("list")),
                  onKeydown:
                    t[4] ||
                    (t[4] = (...b) => e.handleKeydown && e.handleKeydown(...b)),
                },
                [
                  ue(
                    "li",
                    {
                      role: "radio",
                      class: Y([
                        e.ns.e("list-item"),
                        e.ns.is("active", e.isPropAbsent(e.filterValue)),
                      ]),
                      tabindex: e.checkedIndex === 0 ? 0 : -1,
                      "aria-checked": e.isPropAbsent(e.filterValue),
                      onClick: t[3] || (t[3] = (b) => e.handleSelect(null, 0)),
                    },
                    Ne(e.t("el.table.clearFilter")),
                    11,
                    Us,
                  ),
                  (K(!0),
                  G(
                    qe,
                    null,
                    wt(
                      e.filters,
                      (b, v) => (
                        K(),
                        G(
                          "li",
                          {
                            key: b.value,
                            role: "radio",
                            class: Y([
                              e.ns.e("list-item"),
                              e.ns.is("active", e.isActive(b)),
                            ]),
                            tabindex: e.checkedIndex === v + 1 ? 0 : -1,
                            "aria-checked": e.isActive(b),
                            onClick: (C) => e.handleSelect(b.value, v + 1),
                          },
                          Ne(b.text),
                          11,
                          Xs,
                        )
                      ),
                    ),
                    128,
                  )),
                ],
                34,
              )),
        ]),
        default: Ae(() => {
          var b;
          return [
            ue(
              "button",
              {
                type: "button",
                class: Y(
                  `${e.ns.namespace.value}-table__column-filter-trigger`,
                ),
                "aria-label": e.t("el.table.filterLabel", {
                  column: ((b = e.column) == null ? void 0 : b.label) || "",
                }),
              },
              [
                Ee(h, null, {
                  default: Ae(() => [
                    je(e.$slots, "filter-icon", {}, () => {
                      var v;
                      return [
                        (v = e.column) != null && v.filterOpened
                          ? (K(), ce(o, { key: 0 }))
                          : (K(), ce(i, { key: 1 })),
                      ];
                    }),
                  ]),
                  _: 3,
                }),
              ],
              10,
              Gs,
            ),
          ];
        }),
        _: 3,
      },
      8,
      ["placement", "popper-class", "append-to", "onShow", "onHide"],
    )
  );
}
var Qs = ha(qs, [["render", Js]]);
function nl(e) {
  const t = ge();
  (Yl(() => {
    l.value.addObserver(t);
  }),
    rt(() => {
      (n(l.value), a(l.value));
    }),
    pa(() => {
      (n(l.value), a(l.value));
    }),
    Xt(() => {
      l.value.removeObserver(t);
    }));
  const l = H(() => {
      const c = e.layout;
      if (!c) throw new Error("Can not find table layout.");
      return c;
    }),
    n = (c) => {
      var o;
      const d =
        ((o = e.vnode.el) == null
          ? void 0
          : o.querySelectorAll("colgroup > col")) || [];
      if (!d.length) return;
      const s = c.getFlattenColumns(),
        r = {};
      s.forEach((i) => {
        r[i.id] = i;
      });
      for (let i = 0, h = d.length; i < h; i++) {
        const m = d[i],
          b = r[m.getAttribute("name")];
        b && m.setAttribute("width", b.realWidth || b.width);
      }
    },
    a = (c) => {
      var r, o;
      const d =
        ((r = e.vnode.el) == null
          ? void 0
          : r.querySelectorAll("colgroup > col[name=gutter]")) || [];
      for (let i = 0, h = d.length; i < h; i++)
        d[i].setAttribute("width", c.scrollY.value ? c.gutterWidth : "0");
      const s =
        ((o = e.vnode.el) == null ? void 0 : o.querySelectorAll("th.gutter")) ||
        [];
      for (let i = 0, h = s.length; i < h; i++) {
        const m = s[i];
        ((m.style.width = c.scrollY.value ? `${c.gutterWidth}px` : "0"),
          (m.style.display = c.scrollY.value ? "" : "none"));
      }
    };
  return { tableLayout: l.value, onColumnsChange: n, onScrollableChange: a };
}
function Zs(e, t) {
  const l = ge(),
    n = ze(Fe),
    a = (C) => {
      C.stopPropagation();
    },
    c = (C, S) => {
      (!S.filters && S.sortable
        ? v(C, S, !1)
        : S.filterable && !S.sortable && a(C),
        n == null || n.emit("header-click", S, C));
    },
    d = (C, S) => {
      n == null || n.emit("header-contextmenu", S, C);
    },
    s = R(null),
    r = R(!1),
    o = R(),
    i = (C, S) => {
      var O, L, T;
      if (
        nt &&
        !(S.children && S.children.length > 0) &&
        s.value &&
        e.border &&
        s.value.id === S.id
      ) {
        r.value = !0;
        const g = n;
        t("set-drag-visible", !0);
        const u =
            (O = g == null ? void 0 : g.vnode.el) == null
              ? void 0
              : O.getBoundingClientRect().left,
          f =
            (T = (L = l == null ? void 0 : l.vnode) == null ? void 0 : L.el) ==
            null
              ? void 0
              : T.querySelector(`th.${S.id}`),
          p = f.getBoundingClientRect(),
          y = p.left - u + 30;
        (Et(f, "noclick"),
          (o.value = {
            startMouseLeft: C.clientX,
            startLeft: p.right - u,
            startColumnLeft: p.left - u,
            tableLeft: u,
          }));
        const x = g == null ? void 0 : g.refs.resizeProxy;
        ((x.style.left = `${o.value.startLeft}px`),
          (document.onselectstart = function () {
            return !1;
          }),
          (document.ondragstart = function () {
            return !1;
          }));
        const E = (P) => {
            const B = P.clientX - o.value.startMouseLeft,
              J = o.value.startLeft + B;
            x.style.left = `${Math.max(y, J)}px`;
          },
          k = () => {
            if (r.value) {
              const { startColumnLeft: P, startLeft: B } = o.value;
              ((S.width = S.realWidth = Number.parseInt(x.style.left, 10) - P),
                g == null || g.emit("header-dragend", S.width, B - P, S, C),
                requestAnimationFrame(() => {
                  e.store.scheduleLayout(!1, !0);
                }),
                (document.body.style.cursor = ""),
                (r.value = !1),
                (s.value = null),
                (o.value = void 0),
                t("set-drag-visible", !1));
            }
            (document.removeEventListener("mousemove", E),
              document.removeEventListener("mouseup", k),
              (document.onselectstart = null),
              (document.ondragstart = null),
              setTimeout(() => {
                at(f, "noclick");
              }, 0));
          };
        (document.addEventListener("mousemove", E),
          document.addEventListener("mouseup", k));
      }
    },
    h = (C, S) => {
      var x;
      if (!e.border || (S.children && S.children.length > 0)) return;
      const O = C.target,
        L = ga(O) ? O.closest("th") : null;
      if (!L) return;
      const T = ht(L, "is-sortable");
      if (T) {
        const E = r.value ? "col-resize" : "";
        L.style.cursor = E;
        const k = L.querySelector(".caret-wrapper");
        k && (k.style.cursor = E);
      }
      if (!S.resizable || r.value) {
        s.value = null;
        return;
      }
      const g = L.getBoundingClientRect(),
        u = ((x = L.parentNode) == null ? void 0 : x.lastElementChild) === L,
        f = e.allowDragLastColumn || !u,
        p = g.width > 12 && g.right - C.clientX < 8 && f,
        y = p ? "col-resize" : "";
      ((document.body.style.cursor = y),
        (s.value = p ? S : null),
        T && (L.style.cursor = y));
    },
    m = () => {
      !nt || r.value || (document.body.style.cursor = "");
    },
    b = ({ order: C, sortOrders: S }) => {
      if (C === "") return S[0];
      const O = S.indexOf(C || null);
      return S[O > S.length - 2 ? 0 : O + 1];
    },
    v = (C, S, O) => {
      var x;
      C.stopPropagation();
      const L = S.order === O ? null : O || b(S),
        T = (x = C.target) == null ? void 0 : x.closest("th");
      if (T && ht(T, "noclick")) {
        at(T, "noclick");
        return;
      }
      if (!S.sortable) return;
      const g = C.currentTarget;
      if (
        ["ascending", "descending"].some(
          (E) => ht(g, E) && !S.sortOrders.includes(E),
        )
      )
        return;
      const u = e.store.states;
      let f = u.sortProp.value,
        p;
      const y = u.sortingColumn.value;
      ((y !== S || (y === S && Rt(y.order))) &&
        (y && (y.order = null),
        (u.sortingColumn.value = S),
        (f = S.property ?? null)),
        L ? (p = S.order = L) : (p = S.order = null),
        (u.sortProp.value = f),
        (u.sortOrder.value = p),
        n == null || n.store.commit("changeSortCondition"));
    };
  return {
    handleHeaderClick: c,
    handleHeaderContextMenu: d,
    handleMouseDown: i,
    handleMouseMove: h,
    handleMouseOut: m,
    handleSortClick: v,
    handleFilterClick: a,
  };
}
function er(e) {
  const t = ze(Fe),
    l = se("table");
  return {
    getHeaderRowStyle: (s) => {
      const r = t == null ? void 0 : t.props.headerRowStyle;
      return Re(r) ? r.call(null, { rowIndex: s }) : r;
    },
    getHeaderRowClass: (s) => {
      const r = [],
        o = t == null ? void 0 : t.props.headerRowClassName;
      return (
        Le(o) ? r.push(o) : Re(o) && r.push(o.call(null, { rowIndex: s })),
        r.join(" ")
      );
    },
    getHeaderCellStyle: (s, r, o, i) => {
      let h = (t == null ? void 0 : t.props.headerCellStyle) ?? {};
      Re(h) &&
        (h = h.call(null, { rowIndex: s, columnIndex: r, row: o, column: i }));
      const m = tl(r, i.fixed, e.store, o);
      return (Je(m, "left"), Je(m, "right"), Object.assign({}, h, m));
    },
    getHeaderCellClass: (s, r, o, i) => {
      const h = el(l.b(), r, i.fixed, e.store, o),
        m = [i.id, i.order, i.headerAlign, i.className, i.labelClassName, ...h];
      (i.children || m.push("is-leaf"), i.sortable && m.push("is-sortable"));
      const b = t == null ? void 0 : t.props.headerCellClassName;
      return (
        Le(b)
          ? m.push(b)
          : Re(b) &&
            m.push(
              b.call(null, { rowIndex: s, columnIndex: r, row: o, column: i }),
            ),
        m.push(l.e("cell")),
        m.filter((v) => !!v).join(" ")
      );
    },
  };
}
var Ol = ye({
  name: "ElTableHeader",
  components: { ElCheckbox: Nt },
  props: {
    fixed: { type: String, default: "" },
    store: { required: !0, type: Object },
    border: Boolean,
    defaultSort: { type: Object, default: () => ({ prop: "", order: "" }) },
    appendFilterPanelTo: { type: String },
    allowDragLastColumn: { type: Boolean },
  },
  setup(e, { emit: t }) {
    const l = ge(),
      n = ze(Fe),
      a = se("table"),
      c = R({}),
      { onColumnsChange: d, onScrollableChange: s } = nl(n),
      r = (n == null ? void 0 : n.props.tableLayout) === "auto",
      o = va(new Map()),
      i = R();
    let h;
    const m = () => {
      h = setTimeout(() => {
        o.size > 0 &&
          (o.forEach((P, B) => {
            const J = i.value.querySelector(`.${B.replace(/\s/g, ".")}`);
            J && (P.width = J.getBoundingClientRect().width || P.width);
          }),
          o.clear());
      });
    };
    (le(o, m),
      Gt(() => {
        h && (clearTimeout(h), (h = void 0));
      }),
      rt(async () => {
        (await Ge(), await Ge());
        const { prop: P, order: B } = e.defaultSort;
        (n == null || n.store.commit("sort", { prop: P, order: B, init: !0 }),
          m());
      }));
    const {
        handleHeaderClick: b,
        handleHeaderContextMenu: v,
        handleMouseDown: C,
        handleMouseMove: S,
        handleMouseOut: O,
        handleSortClick: L,
        handleFilterClick: T,
      } = Zs(e, t),
      {
        getHeaderRowStyle: g,
        getHeaderRowClass: u,
        getHeaderCellStyle: f,
        getHeaderCellClass: p,
      } = er(e),
      { isGroup: y, toggleAllSelection: x, columnRows: E } = js(e),
      { t: k } = ke();
    return (
      (l.state = { onColumnsChange: d, onScrollableChange: s }),
      (l.filterPanels = c),
      {
        ns: a,
        t: k,
        filterPanels: c,
        onColumnsChange: d,
        onScrollableChange: s,
        columnRows: E,
        getHeaderRowClass: u,
        getHeaderRowStyle: g,
        getHeaderCellClass: p,
        getHeaderCellStyle: f,
        handleHeaderClick: b,
        handleHeaderContextMenu: v,
        handleMouseDown: C,
        handleMouseMove: S,
        handleMouseOut: O,
        handleSortClick: L,
        handleFilterClick: T,
        isGroup: y,
        toggleAllSelection: x,
        saveIndexSelection: o,
        isTableLayoutAuto: r,
        theadRef: i,
        updateFixedColumnStyle: m,
      }
    );
  },
  render() {
    const {
      ns: e,
      t,
      isGroup: l,
      columnRows: n,
      getHeaderCellStyle: a,
      getHeaderCellClass: c,
      getHeaderRowClass: d,
      getHeaderRowStyle: s,
      handleHeaderClick: r,
      handleHeaderContextMenu: o,
      handleMouseDown: i,
      handleMouseMove: h,
      handleSortClick: m,
      handleMouseOut: b,
      store: v,
      $parent: C,
      saveIndexSelection: S,
      isTableLayoutAuto: O,
    } = this;
    let L = 1;
    return I(
      "thead",
      { ref: "theadRef", class: e.is("group", l) },
      n.map((T, g) =>
        I(
          "tr",
          { class: d(g), key: g, style: s(g) },
          T.map((u, f) => {
            u.rowSpan > L && (L = u.rowSpan);
            const p = c(g, f, T, u);
            return (
              O && u.fixed && S.set(p, u),
              I(
                "th",
                {
                  class: p,
                  colspan: u.colSpan,
                  key: `${u.id}-thead`,
                  rowspan: u.rowSpan,
                  scope: u.colSpan > 1 ? "colgroup" : "col",
                  ariaSort: u.sortable ? u.order : void 0,
                  style: a(g, f, T, u),
                  onClick: (y) => {
                    var x;
                    ((x = y.currentTarget) != null &&
                      x.classList.contains("noclick")) ||
                      r(y, u);
                  },
                  onContextmenu: (y) => o(y, u),
                  onMousedown: (y) => i(y, u),
                  onMousemove: (y) => h(y, u),
                  onMouseout: b,
                },
                [
                  I(
                    "div",
                    {
                      class: [
                        "cell",
                        u.filteredValue && u.filteredValue.length > 0
                          ? "highlight"
                          : "",
                      ],
                    },
                    [
                      u.renderHeader
                        ? u.renderHeader({
                            column: u,
                            $index: f,
                            store: v,
                            _self: C,
                          })
                        : u.label,
                      u.sortable &&
                        I(
                          "button",
                          {
                            type: "button",
                            class: "caret-wrapper",
                            "aria-label": t("el.table.sortLabel", {
                              column: u.label || "",
                            }),
                            onClick: (y) => m(y, u),
                          },
                          [
                            I("i", {
                              onClick: (y) => m(y, u, "ascending"),
                              class: "sort-caret ascending",
                            }),
                            I("i", {
                              onClick: (y) => m(y, u, "descending"),
                              class: "sort-caret descending",
                            }),
                          ],
                        ),
                      u.filterable &&
                        I(
                          Qs,
                          {
                            store: v,
                            placement: u.filterPlacement || "bottom-start",
                            appendTo:
                              C == null ? void 0 : C.appendFilterPanelTo,
                            column: u,
                            upDataColumn: (y, x) => {
                              u[y] = x;
                            },
                          },
                          {
                            "filter-icon": () =>
                              u.renderFilterIcon
                                ? u.renderFilterIcon({
                                    filterOpened: u.filterOpened,
                                  })
                                : null,
                          },
                        ),
                    ],
                  ),
                ],
              )
            );
          }),
        ),
      ),
    );
  },
});
function tr(e) {
  const t = ze(Fe),
    l = R(""),
    n = R(I("div")),
    a = (v, C, S) => {
      var u, f;
      const O = t,
        L = Ot(v);
      let T = null;
      const g =
        (u = O == null ? void 0 : O.vnode.el) == null
          ? void 0
          : u.dataset.prefix;
      (L &&
        ((T = Rl(
          {
            columns:
              ((f = e.store) == null ? void 0 : f.states.columns.value) ?? [],
          },
          L,
          g,
        )),
        T && (O == null || O.emit(`cell-${S}`, C, T, L, v))),
        O == null || O.emit(`row-${S}`, C, T, v));
    },
    c = (v, C) => {
      a(v, C, "dblclick");
    },
    d = (v, C) => {
      var S;
      ((S = e.store) == null || S.commit("setCurrentRow", C), a(v, C, "click"));
    },
    s = (v, C) => {
      a(v, C, "contextmenu");
    },
    r = xt((v) => {
      var C;
      (C = e.store) == null || C.commit("setHoverRow", v);
    }, 30),
    o = xt(() => {
      var v;
      (v = e.store) == null || v.commit("setHoverRow", null);
    }, 30),
    i = (v) => {
      const C = window.getComputedStyle(v, null);
      return {
        left: Number.parseInt(C.paddingLeft, 10) || 0,
        right: Number.parseInt(C.paddingRight, 10) || 0,
        top: Number.parseInt(C.paddingTop, 10) || 0,
        bottom: Number.parseInt(C.paddingBottom, 10) || 0,
      };
    },
    h = (v, C, S) => {
      var L;
      let O =
        (L = C == null ? void 0 : C.target) == null ? void 0 : L.parentNode;
      for (
        ;
        v > 1 &&
        ((O = O == null ? void 0 : O.nextSibling),
        !(!O || O.nodeName !== "TR"));
      )
        (S(O, "hover-row hover-fixed-row"), v--);
    };
  return {
    handleDoubleClick: c,
    handleClick: d,
    handleContextMenu: s,
    handleMouseEnter: r,
    handleMouseLeave: o,
    handleCellMouseEnter: (v, C, S) => {
      var D, $, z;
      if (!t) return;
      const O = t,
        L = Ot(v),
        T =
          (D = O == null ? void 0 : O.vnode.el) == null
            ? void 0
            : D.dataset.prefix;
      let g = null;
      if (L) {
        if (
          ((g = Rl(
            {
              columns:
                (($ = e.store) == null ? void 0 : $.states.columns.value) ?? [],
            },
            L,
            T,
          )),
          !g)
        )
          return;
        L.rowSpan > 1 && h(L.rowSpan, v, Et);
        const q = (O.hoverState = { cell: L, column: g, row: C });
        O == null || O.emit("cell-mouse-enter", q.row, q.column, q.cell, v);
      }
      if (!S) {
        (X == null ? void 0 : X.trigger) === L && (X == null || X());
        return;
      }
      const u = v.target.querySelector(".cell");
      if (!(
        ht(u, `${T}-tooltip`) &&
        u.childNodes.length &&
        (z = u.textContent) != null &&
        z.trim()
      ))
        return;
      const f = document.createRange();
      (f.setStart(u, 0), f.setEnd(u, u.childNodes.length));
      const { width: p, height: y } = f.getBoundingClientRect(),
        { width: x, height: E } = u.getBoundingClientRect(),
        { top: k, left: P, right: B, bottom: J } = i(u),
        F = P + B,
        M = k + J;
      Tt(p + F, x) || Tt(y + M, E) || Tt(u.scrollWidth, x)
        ? Ws(
            S,
            ((L == null ? void 0 : L.innerText) ||
              (L == null ? void 0 : L.textContent)) ??
              "",
            C,
            g,
            L,
            O,
          )
        : (X == null ? void 0 : X.trigger) === L && (X == null || X());
    },
    handleCellMouseLeave: (v) => {
      const C = Ot(v);
      if (!C) return;
      C.rowSpan > 1 && h(C.rowSpan, v, at);
      const S = t == null ? void 0 : t.hoverState;
      t == null ||
        t.emit(
          "cell-mouse-leave",
          S == null ? void 0 : S.row,
          S == null ? void 0 : S.column,
          S == null ? void 0 : S.cell,
          v,
        );
    },
    tooltipContent: l,
    tooltipTrigger: n,
  };
}
function lr(e) {
  const t = ze(Fe),
    l = se("table");
  return {
    getRowStyle: (o, i) => {
      const h = t == null ? void 0 : t.props.rowStyle;
      return Re(h) ? h.call(null, { row: o, rowIndex: i }) : h || null;
    },
    getRowClass: (o, i, h) => {
      var v;
      const m = [l.e("row")];
      (t != null &&
        t.props.highlightCurrentRow &&
        o === ((v = e.store) == null ? void 0 : v.states.currentRow.value) &&
        m.push("current-row"),
        e.stripe && h % 2 === 1 && m.push(l.em("row", "striped")));
      const b = t == null ? void 0 : t.props.rowClassName;
      return (
        Le(b)
          ? m.push(b)
          : Re(b) && m.push(b.call(null, { row: o, rowIndex: i })),
        m
      );
    },
    getCellStyle: (o, i, h, m) => {
      const b = t == null ? void 0 : t.props.cellStyle;
      let v = b ?? {};
      Re(b) &&
        (v = b.call(null, { rowIndex: o, columnIndex: i, row: h, column: m }));
      const C = tl(i, e == null ? void 0 : e.fixed, e.store);
      return (Je(C, "left"), Je(C, "right"), Object.assign({}, v, C));
    },
    getCellClass: (o, i, h, m, b) => {
      const v = el(l.b(), i, e == null ? void 0 : e.fixed, e.store, void 0, b),
        C = [m.id, m.align, m.className, ...v],
        S = t == null ? void 0 : t.props.cellClassName;
      return (
        Le(S)
          ? C.push(S)
          : Re(S) &&
            C.push(
              S.call(null, { rowIndex: o, columnIndex: i, row: h, column: m }),
            ),
        C.push(l.e("cell")),
        C.filter((O) => !!O).join(" ")
      );
    },
    getSpan: (o, i, h, m) => {
      let b = 1,
        v = 1;
      const C = t == null ? void 0 : t.props.spanMethod;
      if (Re(C)) {
        const S = C({ row: o, column: i, rowIndex: h, columnIndex: m });
        de(S)
          ? ((b = S[0]), (v = S[1]))
          : St(S) && ((b = S.rowspan), (v = S.colspan));
      }
      return { rowspan: b, colspan: v };
    },
    getColspanRealWidth: (o, i, h) => {
      if (i < 1) return o[h].realWidth;
      const m = o.map(({ realWidth: b, width: v }) => b || v).slice(h, h + i);
      return Number(m.reduce((b, v) => Number(b) + Number(v), -1));
    },
  };
}
const nr = ["colspan", "rowspan"];
var ar = ye({
    name: "TableTdWrapper",
    __name: "td-wrapper",
    props: {
      colspan: { type: Number, default: 1 },
      rowspan: { type: Number, default: 1 },
    },
    setup(e) {
      return (t, l) => (
        K(),
        G(
          "td",
          { colspan: e.colspan, rowspan: e.rowspan },
          [je(t.$slots, "default")],
          8,
          nr,
        )
      );
    },
  }),
  sr = ar;
function rr(e) {
  const t = ze(Fe),
    l = se("table"),
    {
      handleDoubleClick: n,
      handleClick: a,
      handleContextMenu: c,
      handleMouseEnter: d,
      handleMouseLeave: s,
      handleCellMouseEnter: r,
      handleCellMouseLeave: o,
      tooltipContent: i,
      tooltipTrigger: h,
    } = tr(e),
    {
      getRowStyle: m,
      getRowClass: b,
      getCellStyle: v,
      getCellClass: C,
      getSpan: S,
      getColspanRealWidth: O,
    } = lr(e);
  let L = -1;
  const T = H(() => {
      var y;
      return (y = e.store) == null
        ? void 0
        : y.states.columns.value.findIndex(({ type: x }) => x === "default");
    }),
    g = (y, x) => {
      var k;
      const E = (k = t == null ? void 0 : t.props) == null ? void 0 : k.rowKey;
      return E ? Q(y, E) : x;
    },
    u = (y, x, E, k = !1) => {
      const { tooltipEffect: P, tooltipOptions: B, store: J } = e,
        { indent: F, columns: M } = J.states,
        D = [];
      let $ = !0;
      return (
        E && (D.push(l.em("row", `level-${E.level}`)), ($ = !!E.display)),
        x === 0 && (L = -1),
        e.stripe && $ && L++,
        D.push(...b(y, x, L)),
        I(
          "tr",
          {
            style: [$ ? null : { display: "none" }, m(y, x)],
            class: D,
            key: g(y, x),
            onDblclick: (z) => n(z, y),
            onClick: (z) => a(z, y),
            onContextmenu: (z) => c(z, y),
            onMouseenter: () => d(x),
            onMouseleave: s,
          },
          M.value.map((z, q) => {
            const { rowspan: ee, colspan: Z } = S(y, z, x, q);
            if (!ee || !Z) return null;
            const ae = Object.assign({}, z);
            ae.realWidth = O(M.value, Z, q);
            const te = {
              store: J,
              _self: e.context || t,
              column: ae,
              row: y,
              $index: x,
              cellIndex: q,
              expanded: k,
            };
            q === T.value &&
              E &&
              ((te.treeNode = {
                indent: E.level && E.level * F.value,
                level: E.level,
              }),
              Ke(E.expanded) &&
                ((te.treeNode.expanded = E.expanded),
                "loading" in E && (te.treeNode.loading = E.loading),
                "noLazyChildren" in E &&
                  (te.treeNode.noLazyChildren = E.noLazyChildren)));
            const fe = `${g(y, x)},${q}`,
              Ce = ae.columnKey || ae.rawColumnKey || "",
              we =
                z.showOverflowTooltip &&
                Jl({ effect: P }, B, z.showOverflowTooltip);
            return I(
              sr,
              {
                style: v(x, q, y, z),
                class: C(x, q, y, z, Z - 1),
                key: `${Ce}${fe}`,
                rowspan: ee,
                colspan: Z,
                onMouseenter: (Oe) => r(Oe, y, we),
                onMouseleave: o,
              },
              { default: () => f(q, z, te) },
            );
          }),
        )
      );
    },
    f = (y, x, E) => x.renderCell(E);
  return {
    wrappedRowRender: (y, x) => {
      const E = e.store,
        { isRowExpanded: k, assertRowKey: P } = E,
        {
          treeData: B,
          lazyTreeNodeMap: J,
          childrenColumnName: F,
          rowKey: M,
        } = E.states,
        D = E.states.columns.value;
      if (D.some(({ type: $ }) => $ === "expand")) {
        const $ = k(y),
          z = u(y, x, void 0, $),
          q = t == null ? void 0 : t.renderExpanded;
        if (!q)
          return (
            console.error("[Element Error]renderExpanded is required."),
            z
          );
        const ee = [[z]];
        return (
          (t.props.preserveExpandedContent || $) &&
            ee[0].push(
              I(
                "tr",
                {
                  key: `expanded-row__${z.key}`,
                  style: { display: $ ? "" : "none" },
                },
                [
                  I(
                    "td",
                    {
                      colspan: D.length,
                      class: `${l.e("cell")} ${l.e("expanded-cell")}`,
                    },
                    [q({ row: y, $index: x, store: E, expanded: $ })],
                  ),
                ],
              ),
            ),
          ee
        );
      } else if (Object.keys(B.value).length) {
        P();
        const $ = Q(y, M.value);
        let z = B.value[$],
          q = null;
        z &&
          ((q = {
            expanded: z.expanded,
            level: z.level,
            display: !0,
            noLazyChildren: void 0,
            loading: void 0,
          }),
          Ke(z.lazy) &&
            (q &&
              Ke(z.loaded) &&
              z.loaded &&
              (q.noLazyChildren = !(z.children && z.children.length)),
            (q.loading = z.loading)));
        const ee = [u(y, x, q ?? void 0)];
        if (z) {
          let Z = 0;
          const ae = (te, fe) => {
            te &&
              te.length &&
              fe &&
              te.forEach((Ce) => {
                const we = {
                    display: fe.display && fe.expanded,
                    level: fe.level + 1,
                    expanded: !1,
                    noLazyChildren: !1,
                    loading: !1,
                  },
                  Oe = Q(Ce, M.value);
                if (lt(Oe))
                  throw new Error("For nested data item, row-key is required.");
                ((z = { ...B.value[Oe] }),
                  z &&
                    ((we.expanded = z.expanded),
                    (z.level = z.level || we.level),
                    (z.display = !!(z.expanded && we.display)),
                    Ke(z.lazy) &&
                      (Ke(z.loaded) &&
                        z.loaded &&
                        (we.noLazyChildren = !(
                          z.children && z.children.length
                        )),
                      (we.loading = z.loading))),
                  Z++,
                  ee.push(u(Ce, x + Z, we)),
                  z && ae(J.value[Oe] || Ce[F.value], z));
              });
          };
          ((z.display = !0), ae(J.value[$] || y[F.value], z));
        }
        return ee;
      } else return u(y, x, void 0);
    },
    tooltipContent: i,
    tooltipTrigger: h,
  };
}
const or = {
  store: { required: !0, type: Object },
  stripe: Boolean,
  tooltipEffect: String,
  tooltipOptions: { type: Object },
  context: { default: () => ({}), type: Object },
  rowClassName: [String, Function],
  rowStyle: [Object, Function],
  fixed: { type: String, default: "" },
  highlight: Boolean,
};
var ir = ye({
  name: "ElTableBody",
  props: or,
  setup(e) {
    var i;
    const t = ge(),
      l = ze(Fe),
      n = se("table"),
      { wrappedRowRender: a, tooltipContent: c, tooltipTrigger: d } = rr(e),
      { onColumnsChange: s, onScrollableChange: r } = nl(l),
      o = [];
    return (
      le((i = e.store) == null ? void 0 : i.states.hoverRow, (h, m) => {
        var O, L;
        const b = t == null ? void 0 : t.vnode.el,
          v = Array.from((b == null ? void 0 : b.children) || []).filter((T) =>
            T == null ? void 0 : T.classList.contains(`${n.e("row")}`),
          );
        let C = h;
        const S = (O = v[C]) == null ? void 0 : O.childNodes;
        if (S != null && S.length) {
          let T = 0;
          Array.from(S)
            .reduce((g, u, f) => {
              var p, y;
              return (
                ((p = S[f]) == null ? void 0 : p.colSpan) > 1 &&
                  (T = (y = S[f]) == null ? void 0 : y.colSpan),
                u.nodeName !== "TD" && T === 0 && g.push(f),
                T > 0 && T--,
                g
              );
            }, [])
            .forEach((g) => {
              var u;
              for (C = h; C > 0;) {
                const f = (u = v[C - 1]) == null ? void 0 : u.childNodes;
                if (f[g] && f[g].nodeName === "TD" && f[g].rowSpan > 1) {
                  (Et(f[g], "hover-cell"), o.push(f[g]));
                  break;
                }
                C--;
              }
            });
        } else (o.forEach((T) => at(T, "hover-cell")), (o.length = 0));
        !((L = e.store) != null && L.states.isComplex.value) ||
          !nt ||
          ma(() => {
            const T = v[m],
              g = v[h];
            (T &&
              !T.classList.contains("hover-fixed-row") &&
              at(T, "hover-row"),
              g && Et(g, "hover-row"));
          });
      }),
      Xt(() => {
        X == null || X();
      }),
      {
        ns: n,
        onColumnsChange: s,
        onScrollableChange: r,
        wrappedRowRender: a,
        tooltipContent: c,
        tooltipTrigger: d,
      }
    );
  },
  render() {
    const { wrappedRowRender: e, store: t } = this;
    return I("tbody", { tabIndex: -1 }, [
      ((t == null ? void 0 : t.states.data.value) || []).reduce(
        (l, n) => l.concat(e(n, l.length)),
        [],
      ),
    ]);
  },
});
function ur() {
  var t;
  const e = (t = ze(Fe)) == null ? void 0 : t.store;
  return {
    leftFixedLeafCount: H(
      () => (e == null ? void 0 : e.states.fixedLeafColumnsLength.value) ?? 0,
    ),
    rightFixedLeafCount: H(
      () => (e == null ? void 0 : e.states.rightFixedColumns.value.length) ?? 0,
    ),
    columnsCount: H(
      () => (e == null ? void 0 : e.states.columns.value.length) ?? 0,
    ),
    leftFixedCount: H(
      () => (e == null ? void 0 : e.states.fixedColumns.value.length) ?? 0,
    ),
    rightFixedCount: H(
      () => (e == null ? void 0 : e.states.rightFixedColumns.value.length) ?? 0,
    ),
    columns: H(() => (e == null ? void 0 : e.states.columns.value) ?? []),
  };
}
function cr(e) {
  const { columns: t } = ur(),
    l = se("table");
  return {
    getCellClasses: (c, d) => {
      const s = c[d],
        r = [
          l.e("cell"),
          s.id,
          s.align,
          s.labelClassName,
          ...el(l.b(), d, s.fixed, e.store),
        ];
      return (
        s.className && r.push(s.className),
        s.children || r.push(l.is("leaf")),
        r
      );
    },
    getCellStyles: (c, d) => {
      const s = tl(d, c.fixed, e.store);
      return (Je(s, "left"), Je(s, "right"), s);
    },
    columns: t,
  };
}
var Ml = ye({
  name: "ElTableFooter",
  props: {
    fixed: { type: String, default: "" },
    store: { required: !0, type: Object },
    summaryMethod: Function,
    sumText: String,
    border: Boolean,
    defaultSort: { type: Object, default: () => ({ prop: "", order: "" }) },
  },
  setup(e) {
    const t = ze(Fe),
      l = se("table"),
      { getCellClasses: n, getCellStyles: a, columns: c } = cr(e),
      { onScrollableChange: d, onColumnsChange: s } = nl(t);
    return {
      ns: l,
      onScrollableChange: d,
      onColumnsChange: s,
      getCellClasses: n,
      getCellStyles: a,
      columns: c,
    };
  },
  render() {
    const {
        columns: e,
        getCellStyles: t,
        getCellClasses: l,
        summaryMethod: n,
        sumText: a,
      } = this,
      c = this.store.states.data.value;
    let d = [];
    return (
      n
        ? (d = n({ columns: e, data: c }))
        : e.forEach((s, r) => {
            if (r === 0) {
              d[r] = a;
              return;
            }
            const o = c.map((b) => Number(b[s.property])),
              i = [];
            let h = !0;
            o.forEach((b) => {
              if (!Number.isNaN(+b)) {
                h = !1;
                const v = `${b}`.split(".")[1];
                i.push(v ? v.length : 0);
              }
            });
            const m = Math.max.apply(null, i);
            h
              ? (d[r] = "")
              : (d[r] = o.reduce((b, v) => {
                  const C = Number(v);
                  return Number.isNaN(+C)
                    ? b
                    : Number.parseFloat((b + v).toFixed(Math.min(m, 20)));
                }, 0));
          }),
      I(
        I("tfoot", [
          I("tr", {}, [
            ...e.map((s, r) =>
              I(
                "td",
                {
                  key: r,
                  colspan: s.colSpan,
                  rowspan: s.rowSpan,
                  class: l(e, r),
                  style: t(s, r),
                },
                [I("div", { class: ["cell", s.labelClassName] }, [d[r]])],
              ),
            ),
          ]),
        ]),
      )
    );
  },
});
function dr(e) {
  return {
    setCurrentRow: (m) => {
      e.commit("setCurrentRow", m);
    },
    getSelectionRows: () => e.getSelectionRows(),
    getHalfSelectionRows: () => e.getHalfSelectionRows(),
    toggleRowSelection: (m, b, v = !0) => {
      (e.toggleRowSelection(m, b, !1, v), e.updateAllSelected());
    },
    clearSelection: () => {
      e.clearSelection();
    },
    clearFilter: (m) => {
      e.clearFilter(m);
    },
    toggleAllSelection: () => {
      e.commit("toggleAllSelection");
    },
    toggleRowExpansion: (m, b) => {
      e.toggleRowExpansionAdapter(m, b);
    },
    clearSort: () => {
      e.clearSort();
    },
    sort: (m, b) => {
      e.commit("sort", { prop: m, order: b });
    },
    updateKeyChildren: (m, b) => {
      e.updateKeyChildren(m, b);
    },
  };
}
function fr(e, t, l, n) {
  const a = R(!1),
    c = R(null),
    d = R(!1),
    s = (F) => {
      d.value = F;
    },
    r = R({ width: null, height: null, headerHeight: null }),
    o = R(!1),
    i = { display: "inline-block", verticalAlign: "middle" },
    h = R(),
    m = R(0),
    b = R(0),
    v = R(0),
    C = R(0),
    S = R(0);
  (le(
    () => e.height,
    (F) => {
      t.setHeight(F ?? null);
    },
    { immediate: !0 },
  ),
    le(
      () => e.maxHeight,
      (F) => {
        t.setMaxHeight(F ?? null);
      },
      { immediate: !0 },
    ),
    le(
      () => [e.currentRowKey, l.states.rowKey],
      ([F, M]) => {
        !w(M) || !w(F) || l.setCurrentRowKey(`${F}`);
      },
      { immediate: !0 },
    ),
    le(
      () => e.data,
      (F) => {
        n.store.commit("setData", F);
      },
      { immediate: !0, deep: !0 },
    ),
    kt(() => {
      e.expandRowKeys && l.setExpandRowKeysAdapter(e.expandRowKeys);
    }));
  const O = () => {
      (n.store.commit("setHoverRow", null),
        n.hoverState && (n.hoverState = null));
    },
    L = (F, M) => {
      const { pixelX: D, pixelY: $ } = M;
      Math.abs(D) >= Math.abs($) &&
        (n.refs.bodyWrapper.scrollLeft += M.pixelX / 5);
    },
    T = H(
      () =>
        e.height ||
        e.maxHeight ||
        l.states.fixedColumns.value.length > 0 ||
        l.states.rightFixedColumns.value.length > 0,
    ),
    g = H(() => ({ width: t.bodyWidth.value ? `${t.bodyWidth.value}px` : "" })),
    u = () => {
      (T.value && t.updateElsHeight(),
        t.updateColumnsWidth(),
        !(typeof window > "u") && requestAnimationFrame(x));
    };
  rt(async () => {
    (await Ge(), l.updateColumns(), E(), requestAnimationFrame(u));
    const F = n.vnode.el,
      M = n.refs.headerWrapper;
    (e.flexible &&
      F &&
      F.parentElement &&
      (F.parentElement.style.minWidth = "0"),
      (r.value = {
        width: (h.value = F.offsetWidth),
        height: F.offsetHeight,
        headerHeight: e.showHeader && M ? M.offsetHeight : null,
      }),
      l.states.columns.value.forEach((D) => {
        D.filteredValue &&
          D.filteredValue.length &&
          n.store.commit("filterChange", {
            column: D,
            values: D.filteredValue,
            silent: !0,
          });
      }),
      (n.$ready = !0));
  });
  const f = (F, M) => {
      if (!F) return;
      const D = Array.from(F.classList).filter(
        ($) => !$.startsWith("is-scrolling-"),
      );
      (D.push(t.scrollX.value ? M : "is-scrolling-none"),
        (F.className = D.join(" ")));
    },
    p = (F) => {
      const { tableWrapper: M } = n.refs;
      f(M, F);
    },
    y = (F) => {
      const { tableWrapper: M } = n.refs;
      return !!(M && M.classList.contains(F));
    },
    x = function () {
      if (!n.refs.scrollBarRef) return;
      if (!t.scrollX.value) {
        const ee = "is-scrolling-none";
        y(ee) || p(ee);
        return;
      }
      const F = n.refs.scrollBarRef.wrapRef;
      if (!F) return;
      const { scrollLeft: M, offsetWidth: D, scrollWidth: $ } = F,
        { headerWrapper: z, footerWrapper: q } = n.refs;
      (z && (z.scrollLeft = M),
        q && (q.scrollLeft = M),
        M >= $ - D - 1
          ? p("is-scrolling-right")
          : p(M === 0 ? "is-scrolling-left" : "is-scrolling-middle"));
    },
    E = () => {
      n.refs.scrollBarRef &&
        (n.refs.scrollBarRef.wrapRef &&
          vl(n.refs.scrollBarRef.wrapRef, "scroll", x, { passive: !0 }),
        e.fit ? ml(n.vnode.el, k) : vl(window, "resize", k),
        ml(n.refs.tableInnerWrapper, () => {
          var F, M;
          (k(),
            (M = (F = n.refs) == null ? void 0 : F.scrollBarRef) == null ||
              M.update());
        }));
    },
    k = () => {
      var ae, te, fe, Ce;
      const F = n.vnode.el;
      if (!n.$ready || !F) return;
      let M = !1;
      const { width: D, height: $, headerHeight: z } = r.value,
        q = (h.value = F.offsetWidth);
      D !== q && (M = !0);
      const ee = F.offsetHeight;
      (e.height || T.value) && $ !== ee && (M = !0);
      const Z =
        e.tableLayout === "fixed"
          ? n.refs.headerWrapper
          : (ae = n.refs.tableHeaderRef) == null
            ? void 0
            : ae.$el;
      (e.showHeader && (Z == null ? void 0 : Z.offsetHeight) !== z && (M = !0),
        (m.value =
          ((te = n.refs.tableWrapper) == null ? void 0 : te.scrollHeight) || 0),
        (v.value = (Z == null ? void 0 : Z.scrollHeight) || 0),
        (C.value =
          ((fe = n.refs.footerWrapper) == null ? void 0 : fe.offsetHeight) ||
          0),
        (S.value =
          ((Ce = n.refs.appendWrapper) == null ? void 0 : Ce.offsetHeight) ||
          0),
        (b.value = m.value - v.value - C.value - S.value),
        M &&
          ((r.value = {
            width: q,
            height: ee,
            headerHeight:
              (e.showHeader && (Z == null ? void 0 : Z.offsetHeight)) || 0,
          }),
          u()));
    },
    P = ba(),
    B = H(() => {
      const { bodyWidth: F, scrollY: M, gutterWidth: D } = t;
      return F.value ? `${F.value - (M.value ? D : 0)}px` : "";
    }),
    J = H(() => (e.maxHeight ? "fixed" : e.tableLayout));
  return {
    isHidden: a,
    renderExpanded: c,
    setDragVisible: s,
    isGroup: o,
    handleMouseLeave: O,
    handleHeaderFooterMousewheel: L,
    tableSize: P,
    emptyBlockStyle: H(() => {
      if (e.data && e.data.length) return;
      let F = "100%";
      e.height && b.value && (F = `${b.value}px`);
      const M = h.value;
      return { width: M ? `${M}px` : "", height: F };
    }),
    resizeProxyVisible: d,
    bodyWidth: B,
    resizeState: r,
    doLayout: u,
    tableBodyStyles: g,
    tableLayout: J,
    scrollbarViewStyle: i,
    scrollbarStyle: H(() =>
      e.height
        ? { height: "100%" }
        : e.maxHeight
          ? Number.isNaN(Number(e.maxHeight))
            ? { maxHeight: `calc(${e.maxHeight} - ${v.value + C.value}px)` }
            : { maxHeight: `${+e.maxHeight - v.value - C.value}px` }
          : {},
    ),
  };
}
function hr(e) {
  let t;
  const l = () => {
    const n = e.vnode.el.querySelector(".hidden-columns"),
      a = { childList: !0, subtree: !0 },
      c = e.store.states.updateOrderFns;
    ((t = new MutationObserver(() => {
      c.forEach((d) => d());
    })),
      t.observe(n, a));
  };
  (rt(() => {
    l();
  }),
    Xt(() => {
      t == null || t.disconnect();
    }));
}
function bt(e) {
  const t = e.tableLayout === "auto";
  let l = e.columns || [];
  t && l.every(({ width: a }) => Te(a)) && (l = []);
  const n = (a) => {
    const c = { key: `${e.tableLayout}_${a.id}`, style: {}, name: void 0 };
    return (t ? (c.style = { width: `${a.width}px` }) : (c.name = a.id), c);
  };
  return I(
    "colgroup",
    {},
    l.map((a) => I("col", n(a))),
  );
}
bt.props = ["columns", "tableLayout"];
const pr = () => {
    const e = R(),
      t = (c, d) => {
        const s = e.value;
        s && s.scrollTo(c, d);
      },
      l = (c, d) => {
        const s = e.value;
        s && pe(d) && ["Top", "Left"].includes(c) && s[`setScroll${c}`](d);
      };
    return {
      scrollBarRef: e,
      scrollTo: t,
      setScrollTop: (c) => l("Top", c),
      setScrollLeft: (c) => l("Left", c),
    };
  },
  gr = ["data-prefix"],
  vr = { ref: "hiddenColumns", class: "hidden-columns" };
var mr = ye({
    name: "ElTable",
    __name: "table",
    props: xs,
    emits: [
      "select",
      "select-all",
      "selection-change",
      "cell-mouse-enter",
      "cell-mouse-leave",
      "cell-dblclick",
      "cell-contextmenu",
      "cell-click",
      "row-dblclick",
      "row-click",
      "row-contextmenu",
      "header-click",
      "header-contextmenu",
      "sort-change",
      "filter-change",
      "current-change",
      "header-dragend",
      "expand-change",
      "scroll",
    ],
    setup(e, { expose: t }) {
      const l = e,
        { t: n } = ke(),
        a = se("table"),
        c = Jt("table"),
        d = ge();
      _l(Fe, d);
      const s = Ks(d, l);
      d.store = s;
      const r = new Vs({
        store: d.store,
        table: d,
        fit: l.fit,
        showHeader: l.showHeader,
      });
      d.layout = r;
      const o = H(() => (s.states.data.value || []).length === 0),
        {
          setCurrentRow: i,
          getSelectionRows: h,
          getHalfSelectionRows: m,
          toggleRowSelection: b,
          clearSelection: v,
          clearFilter: C,
          toggleAllSelection: S,
          toggleRowExpansion: O,
          clearSort: L,
          sort: T,
          updateKeyChildren: g,
        } = dr(s),
        {
          isHidden: u,
          renderExpanded: f,
          setDragVisible: p,
          isGroup: y,
          handleMouseLeave: x,
          handleHeaderFooterMousewheel: E,
          tableSize: k,
          emptyBlockStyle: P,
          resizeProxyVisible: B,
          bodyWidth: J,
          resizeState: F,
          doLayout: M,
          tableBodyStyles: D,
          tableLayout: $,
          scrollbarViewStyle: z,
          scrollbarStyle: q,
        } = fr(l, r, s, d),
        {
          scrollBarRef: ee,
          scrollTo: Z,
          setScrollLeft: ae,
          setScrollTop: te,
        } = pr(),
        fe = xt(M, 50),
        Ce = Rs(a.namespace.value),
        we = d;
      ((d.tableId = Ce),
        (d.state = {
          isGroup: y,
          resizeState: F,
          doLayout: M,
          debouncedUpdateLayout: fe,
        }));
      const Oe = H(() => l.sumText ?? n("el.table.sumText")),
        He = H(() => l.emptyText ?? n("el.table.emptyText")),
        ot = H(() => {
          var Se;
          return (
            l.tooltipEffect ??
            ((Se = c.value) == null ? void 0 : Se.tooltipEffect)
          );
        }),
        it = H(() => {
          var Se;
          return (
            l.tooltipOptions ??
            ((Se = c.value) == null ? void 0 : Se.tooltipOptions)
          );
        }),
        Qe = H(() => vn(s.states.originColumns.value)[0]);
      return (
        hr(d),
        Gt(() => {
          fe.cancel();
        }),
        t({
          ns: a,
          layout: r,
          store: s,
          columns: Qe,
          handleHeaderFooterMousewheel: E,
          handleMouseLeave: x,
          tableId: Ce,
          tableSize: k,
          isHidden: u,
          isEmpty: o,
          renderExpanded: f,
          resizeProxyVisible: B,
          resizeState: F,
          isGroup: y,
          bodyWidth: J,
          tableBodyStyles: D,
          emptyBlockStyle: P,
          debouncedUpdateLayout: fe,
          setCurrentRow: i,
          getSelectionRows: h,
          getHalfSelectionRows: m,
          toggleRowSelection: b,
          clearSelection: v,
          clearFilter: C,
          toggleAllSelection: S,
          toggleRowExpansion: O,
          clearSort: L,
          doLayout: M,
          sort: T,
          updateKeyChildren: g,
          t: n,
          setDragVisible: p,
          context: we,
          computedSumText: Oe,
          computedEmptyText: He,
          computedTooltipEffect: ot,
          computedTooltipOptions: it,
          tableLayout: $,
          scrollbarViewStyle: z,
          scrollbarStyle: q,
          scrollBarRef: ee,
          scrollTo: Z,
          setScrollLeft: ae,
          setScrollTop: te,
          allowDragLastColumn: l.allowDragLastColumn,
        }),
        (Se, _e) => (
          K(),
          G(
            "div",
            {
              ref: "tableWrapper",
              class: Y([
                {
                  [w(a).m("fit")]: e.fit,
                  [w(a).m("striped")]: e.stripe,
                  [w(a).m("border")]: e.border || w(y),
                  [w(a).m("hidden")]: w(u),
                  [w(a).m("group")]: w(y),
                  [w(a).m("fluid-height")]: e.maxHeight,
                  [w(a).m("scrollable-x")]: w(r).scrollX.value,
                  [w(a).m("scrollable-y")]: w(r).scrollY.value,
                  [w(a).m("enable-row-hover")]: !w(s).states.isComplex.value,
                  [w(a).m("enable-row-transition")]:
                    (w(s).states.data.value || []).length !== 0 &&
                    (w(s).states.data.value || []).length < 100,
                  "has-footer": e.showSummary,
                },
                w(a).m(w(k)),
                e.className,
                w(a).b(),
                w(a).m(`layout-${w($)}`),
              ]),
              style: tt(e.style),
              "data-prefix": w(a).namespace.value,
              onMouseleave: _e[1] || (_e[1] = (...Ze) => w(x) && w(x)(...Ze)),
            },
            [
              ue(
                "div",
                { ref: "tableInnerWrapper", class: Y(w(a).e("inner-wrapper")) },
                [
                  ue("div", vr, [je(Se.$slots, "default")], 512),
                  e.showHeader && w($) === "fixed"
                    ? Lt(
                        (K(),
                        G(
                          "div",
                          {
                            key: 0,
                            ref: "headerWrapper",
                            class: Y(w(a).e("header-wrapper")),
                          },
                          [
                            ue(
                              "table",
                              {
                                ref: "tableHeader",
                                class: Y(w(a).e("header")),
                                style: tt(w(D)),
                                border: "0",
                                cellpadding: "0",
                                cellspacing: "0",
                              },
                              [
                                Ee(
                                  w(bt),
                                  {
                                    columns: w(s).states.columns.value,
                                    "table-layout": w($),
                                  },
                                  null,
                                  8,
                                  ["columns", "table-layout"],
                                ),
                                Ee(
                                  w(Ol),
                                  {
                                    ref: "tableHeaderRef",
                                    border: e.border,
                                    "default-sort": e.defaultSort,
                                    store: w(s),
                                    "append-filter-panel-to":
                                      e.appendFilterPanelTo,
                                    "allow-drag-last-column":
                                      e.allowDragLastColumn,
                                    onSetDragVisible: w(p),
                                  },
                                  null,
                                  8,
                                  [
                                    "border",
                                    "default-sort",
                                    "store",
                                    "append-filter-panel-to",
                                    "allow-drag-last-column",
                                    "onSetDragVisible",
                                  ],
                                ),
                              ],
                              6,
                            ),
                          ],
                          2,
                        )),
                        [[w(El), w(E)]],
                      )
                    : Me("v-if", !0),
                  ue(
                    "div",
                    { ref: "bodyWrapper", class: Y(w(a).e("body-wrapper")) },
                    [
                      Ee(
                        w(ql),
                        {
                          ref_key: "scrollBarRef",
                          ref: ee,
                          "view-style": w(z),
                          "wrap-style": w(q),
                          always: e.scrollbarAlwaysOn,
                          tabindex: e.scrollbarTabindex,
                          native: e.nativeScrollbar,
                          onScroll:
                            _e[0] || (_e[0] = (Ze) => Se.$emit("scroll", Ze)),
                        },
                        {
                          default: Ae(() => [
                            ue(
                              "table",
                              {
                                ref: "tableBody",
                                class: Y(w(a).e("body")),
                                cellspacing: "0",
                                cellpadding: "0",
                                border: "0",
                                style: tt({ width: w(J), tableLayout: w($) }),
                              },
                              [
                                Ee(
                                  w(bt),
                                  {
                                    columns: w(s).states.columns.value,
                                    "table-layout": w($),
                                  },
                                  null,
                                  8,
                                  ["columns", "table-layout"],
                                ),
                                e.showHeader && w($) === "auto"
                                  ? (K(),
                                    ce(
                                      w(Ol),
                                      {
                                        key: 0,
                                        ref: "tableHeaderRef",
                                        class: Y(w(a).e("body-header")),
                                        border: e.border,
                                        "default-sort": e.defaultSort,
                                        store: w(s),
                                        "append-filter-panel-to":
                                          e.appendFilterPanelTo,
                                        onSetDragVisible: w(p),
                                      },
                                      null,
                                      8,
                                      [
                                        "class",
                                        "border",
                                        "default-sort",
                                        "store",
                                        "append-filter-panel-to",
                                        "onSetDragVisible",
                                      ],
                                    ))
                                  : Me("v-if", !0),
                                Ee(
                                  w(ir),
                                  {
                                    context: w(we),
                                    highlight: e.highlightCurrentRow,
                                    "row-class-name": e.rowClassName,
                                    "tooltip-effect": ot.value,
                                    "tooltip-options": it.value,
                                    "row-style": e.rowStyle,
                                    store: w(s),
                                    stripe: e.stripe,
                                  },
                                  null,
                                  8,
                                  [
                                    "context",
                                    "highlight",
                                    "row-class-name",
                                    "tooltip-effect",
                                    "tooltip-options",
                                    "row-style",
                                    "store",
                                    "stripe",
                                  ],
                                ),
                                e.showSummary && w($) === "auto"
                                  ? (K(),
                                    ce(
                                      w(Ml),
                                      {
                                        key: 1,
                                        class: Y(w(a).e("body-footer")),
                                        border: e.border,
                                        "default-sort": e.defaultSort,
                                        store: w(s),
                                        "sum-text": Oe.value,
                                        "summary-method": e.summaryMethod,
                                      },
                                      null,
                                      8,
                                      [
                                        "class",
                                        "border",
                                        "default-sort",
                                        "store",
                                        "sum-text",
                                        "summary-method",
                                      ],
                                    ))
                                  : Me("v-if", !0),
                              ],
                              6,
                            ),
                            o.value
                              ? (K(),
                                G(
                                  "div",
                                  {
                                    key: 0,
                                    ref: "emptyBlock",
                                    style: tt(w(P)),
                                    class: Y(w(a).e("empty-block")),
                                  },
                                  [
                                    ue(
                                      "span",
                                      { class: Y(w(a).e("empty-text")) },
                                      [
                                        je(Se.$slots, "empty", {}, () => [
                                          Ut(Ne(He.value), 1),
                                        ]),
                                      ],
                                      2,
                                    ),
                                  ],
                                  6,
                                ))
                              : Me("v-if", !0),
                            Se.$slots.append
                              ? (K(),
                                G(
                                  "div",
                                  {
                                    key: 1,
                                    ref: "appendWrapper",
                                    class: Y(w(a).e("append-wrapper")),
                                  },
                                  [je(Se.$slots, "append")],
                                  2,
                                ))
                              : Me("v-if", !0),
                          ]),
                          _: 3,
                        },
                        8,
                        [
                          "view-style",
                          "wrap-style",
                          "always",
                          "tabindex",
                          "native",
                        ],
                      ),
                    ],
                    2,
                  ),
                  e.showSummary && w($) === "fixed"
                    ? Lt(
                        (K(),
                        G(
                          "div",
                          {
                            key: 1,
                            ref: "footerWrapper",
                            class: Y(w(a).e("footer-wrapper")),
                          },
                          [
                            ue(
                              "table",
                              {
                                class: Y(w(a).e("footer")),
                                cellspacing: "0",
                                cellpadding: "0",
                                border: "0",
                                style: tt(w(D)),
                              },
                              [
                                Ee(
                                  w(bt),
                                  {
                                    columns: w(s).states.columns.value,
                                    "table-layout": w($),
                                  },
                                  null,
                                  8,
                                  ["columns", "table-layout"],
                                ),
                                Ee(
                                  w(Ml),
                                  {
                                    border: e.border,
                                    "default-sort": e.defaultSort,
                                    store: w(s),
                                    "sum-text": Oe.value,
                                    "summary-method": e.summaryMethod,
                                  },
                                  null,
                                  8,
                                  [
                                    "border",
                                    "default-sort",
                                    "store",
                                    "sum-text",
                                    "summary-method",
                                  ],
                                ),
                              ],
                              6,
                            ),
                          ],
                          2,
                        )),
                        [
                          [bl, !o.value],
                          [w(El), w(E)],
                        ],
                      )
                    : Me("v-if", !0),
                  e.border || w(y)
                    ? (K(),
                      G(
                        "div",
                        { key: 2, class: Y(w(a).e("border-left-patch")) },
                        null,
                        2,
                      ))
                    : Me("v-if", !0),
                ],
                2,
              ),
              Lt(
                ue(
                  "div",
                  {
                    ref: "resizeProxy",
                    class: Y(w(a).e("column-resize-proxy")),
                  },
                  null,
                  2,
                ),
                [[bl, w(B)]],
              ),
            ],
            46,
            gr,
          )
        )
      );
    },
  }),
  br = mr;
const yr = {
    type: { type: String, default: "default" },
    label: String,
    className: String,
    labelClassName: String,
    property: String,
    prop: String,
    width: { type: [String, Number], default: "" },
    minWidth: { type: [String, Number], default: "" },
    renderHeader: Function,
    sortable: { type: [Boolean, String], default: !1 },
    sortMethod: Function,
    sortBy: [String, Function, Array],
    resizable: { type: Boolean, default: !0 },
    columnKey: String,
    align: String,
    headerAlign: String,
    showOverflowTooltip: { type: [Boolean, Object], default: void 0 },
    tooltipFormatter: Function,
    fixed: [Boolean, String],
    formatter: Function,
    selectable: Function,
    reserveSelection: Boolean,
    filterMethod: Function,
    filteredValue: Array,
    filters: Array,
    filterPlacement: String,
    filterMultiple: { type: Boolean, default: !0 },
    filterClassName: String,
    index: [Number, Function],
    sortOrders: {
      type: Array,
      default: () => ["ascending", "descending", null],
      validator: (e) =>
        e.every((t) => ["ascending", "descending", null].includes(t)),
    },
  },
  Cr = { selection: "table-column--selection", expand: "table__expand-column" },
  wr = {
    default: { order: "" },
    selection: { width: 48, minWidth: 48, realWidth: 48, order: "" },
    expand: { width: 48, minWidth: 48, realWidth: 48, order: "" },
    index: { width: 48, minWidth: 48, realWidth: 48, order: "" },
  },
  Sr = (e) => Cr[e] || "",
  xr = {
    selection: {
      renderHeader({ store: e }) {
        function t() {
          return e.states.data.value && e.states.data.value.length === 0;
        }
        return I(Nt, {
          disabled: t(),
          size: e.states.tableSize.value,
          indeterminate:
            e.states.selection.value.length > 0 &&
            !e.states.isAllSelected.value,
          "onUpdate:modelValue": e.toggleAllSelection ?? void 0,
          modelValue: e.states.isAllSelected.value,
          ariaLabel: e.t("el.table.selectAllLabel"),
        });
      },
      renderCell({ row: e, column: t, store: l, $index: n }) {
        return I(Nt, {
          disabled: t.selectable ? !t.selectable.call(null, e, n) : !1,
          size: l.states.tableSize.value,
          onChange: () => {
            l.commit("rowSelectedChanged", e);
          },
          onClick: (a) => a.stopPropagation(),
          modelValue: l.isSelected(e),
          indeterminate: l.getRowIndeterminate(e),
          ariaLabel: l.t("el.table.selectRowLabel"),
        });
      },
      sortable: !1,
      resizable: !1,
    },
    index: {
      renderHeader({ column: e }) {
        return e.label || "#";
      },
      renderCell({ column: e, $index: t }) {
        let l = t + 1;
        const n = e.index;
        return (pe(n) ? (l = t + n) : Re(n) && (l = n(t)), I("div", {}, [l]));
      },
      sortable: !1,
    },
    expand: {
      renderHeader({ column: e }) {
        return e.label || "";
      },
      renderCell({ column: e, row: t, store: l, expanded: n, $index: a }) {
        var o, i;
        const { ns: c } = l,
          d = [c.e("expand-icon")];
        !e.renderExpand && n && d.push(c.em("expand-icon", "expanded"));
        const s = function (h) {
            (h.stopPropagation(), l.toggleRowExpansion(t));
          },
          r =
            ((i = (o = l.states.rowExpandable).value) == null
              ? void 0
              : i.call(o, t, a)) ?? !0;
        return (
          r || d.push(c.is("disabled")),
          I(
            "button",
            {
              type: "button",
              disabled: !r,
              "aria-label": l.t(
                n ? "el.table.collapseRowLabel" : "el.table.expandRowLabel",
              ),
              "aria-expanded": n,
              class: d,
              onClick: s,
            },
            {
              default: () =>
                e.renderExpand
                  ? [e.renderExpand({ expanded: n, expandable: r })]
                  : [I(st, null, { default: () => [I(Yt)] })],
            },
          )
        );
      },
      sortable: !1,
      resizable: !1,
    },
  };
function Er({ row: e, column: t, $index: l }) {
  var c;
  const n = t.property,
    a = n && Vl(e, n).value;
  return t && t.formatter
    ? t.formatter(e, t, a, l)
    : ((c = a == null ? void 0 : a.toString) == null ? void 0 : c.call(a)) ||
        "";
}
function Nr({ row: e, treeNode: t, store: l }, n = !1) {
  const { ns: a } = l;
  if (!t) return n ? [I("span", { class: a.e("placeholder") })] : null;
  const c = [],
    d = function (s) {
      (s.stopPropagation(), !t.loading && l.loadOrToggle(e));
    };
  if (
    (t.indent &&
      c.push(
        I("span", {
          class: a.e("indent"),
          style: { "padding-left": `${t.indent}px` },
        }),
      ),
    Ke(t.expanded) && !t.noLazyChildren)
  ) {
    const s = [
      a.e("expand-icon"),
      t.expanded ? a.em("expand-icon", "expanded") : "",
    ];
    let r = Yt;
    (t.loading && (r = ya),
      c.push(
        I(
          "button",
          {
            type: "button",
            "aria-label": l.t(
              t.expanded
                ? "el.table.collapseRowLabel"
                : "el.table.expandRowLabel",
            ),
            "aria-expanded": t.expanded,
            class: s,
            onClick: d,
          },
          {
            default: () => [
              I(
                st,
                { class: a.is("loading", t.loading) },
                { default: () => [I(r)] },
              ),
            ],
          },
        ),
      ));
  } else c.push(I("span", { class: a.e("placeholder") }));
  return c;
}
function kl(e, t) {
  return e.reduce((l, n) => ((l[n] = n), l), t);
}
function Rr(e, t) {
  const l = ge();
  return {
    registerComplexWatchers: () => {
      const c = ["fixed"],
        d = { realWidth: "width", realMinWidth: "minWidth" },
        s = kl(c, d);
      Object.keys(s).forEach((r) => {
        const o = d[r];
        Ve(t, o) &&
          le(
            () => t[o],
            (i) => {
              let h = i;
              (o === "width" && r === "realWidth" && (h = Zt(i)),
                o === "minWidth" && r === "realMinWidth" && (h = un(i)),
                (l.columnConfig.value[o] = h),
                (l.columnConfig.value[r] = h));
              const m = o === "fixed";
              e.value.store.scheduleLayout(m);
            },
          );
      });
    },
    registerNormalWatchers: () => {
      const c = [
          "label",
          "filters",
          "filterMultiple",
          "filteredValue",
          "sortable",
          "index",
          "formatter",
          "className",
          "labelClassName",
          "filterClassName",
          "showOverflowTooltip",
          "tooltipFormatter",
          "resizable",
        ],
        d = ["showOverflowTooltip"],
        s = {
          property: "prop",
          align: "realAlign",
          headerAlign: "realHeaderAlign",
        },
        r = kl(c, s);
      (Object.keys(r).forEach((i) => {
        const h = s[i];
        Ve(t, h) &&
          le(
            () => t[h],
            (m) => {
              ((l.columnConfig.value[i] = m),
                (i === "filters" || i === "filterMethod") &&
                  (l.columnConfig.value.filterable = !!(
                    l.columnConfig.value.filters ||
                    l.columnConfig.value.filterMethod
                  )));
            },
          );
      }),
        d.forEach((i) => {
          Ve(e.value.props, i) &&
            le(
              () => e.value.props[i],
              (h) => {
                l.columnConfig.value.type !== "selection" &&
                  Te(t[i]) &&
                  (l.columnConfig.value[i] = h);
              },
            );
        }));
      const o = Jt("table");
      o.value &&
        Ve(o.value, "showOverflowTooltip") &&
        le(
          () => {
            var i;
            return (i = o.value) == null ? void 0 : i.showOverflowTooltip;
          },
          (i) => {
            l.columnConfig.value.type !== "selection" &&
              (!Te(t.showOverflowTooltip) ||
                !Te(e.value.props.showOverflowTooltip) ||
                (l.columnConfig.value.showOverflowTooltip = i));
          },
        );
    },
  };
}
function Tr(e, t, l) {
  const n = ge(),
    a = R(""),
    c = R(!1),
    d = R(),
    s = R(),
    r = se("table");
  (kt(() => {
    ((d.value = e.align ? `is-${e.align}` : null), d.value);
  }),
    kt(() => {
      ((s.value = e.headerAlign ? `is-${e.headerAlign}` : d.value), s.value);
    }));
  const o = H(() => {
      let g = n.vnode.vParent || n.parent;
      for (; g && !g.tableId && !g.columnId;) g = g.vnode.vParent || g.parent;
      return g;
    }),
    i = H(() => {
      const { store: g } = n.parent;
      if (!g) return !1;
      const { treeData: u } = g.states,
        f = u.value;
      return f && Object.keys(f).length > 0;
    }),
    h = R(Zt(e.width)),
    m = R(un(e.minWidth)),
    b = (g) => (
      h.value && (g.width = h.value),
      m.value && (g.minWidth = m.value),
      !h.value && m.value && (g.width = void 0),
      g.minWidth || (g.minWidth = 80),
      (g.realWidth = Number(Te(g.width) ? g.minWidth : g.width)),
      g
    ),
    v = (g) => {
      const u = g.type,
        f = xr[u] || {};
      Object.keys(f).forEach((y) => {
        const x = f[y];
        y !== "className" && !Te(x) && (g[y] = x);
      });
      const p = Sr(u);
      if (p) {
        const y = `${w(r.namespace)}-${p}`;
        g.className = g.className ? `${g.className} ${y}` : y;
      }
      return g;
    },
    C = (g) => {
      de(g) ? g.forEach((f) => u(f)) : u(g);
      function u(f) {
        var p;
        ((p = f == null ? void 0 : f.type) == null ? void 0 : p.name) ===
          "ElTableColumn" && (f.vParent = n);
      }
    };
  return {
    columnId: a,
    realAlign: d,
    isSubColumn: c,
    realHeaderAlign: s,
    columnOrTableParent: o,
    setColumnWidth: b,
    setColumnForcedProps: v,
    setColumnRenders: (g) => {
      (e.renderHeader
        ? Hl(
            "TableColumn",
            "Comparing to render-header, scoped-slot header is easier to use. We recommend users to use scoped-slot header.",
          )
        : g.type !== "selection" &&
          (g.renderHeader = (f) => {
            if ((n.columnConfig.value.label, t.header)) {
              const p = t.header(f);
              if (fn(p)) return I(qe, p);
            }
            return Ut(g.label);
          }),
        t["filter-icon"] &&
          (g.renderFilterIcon = (f) => je(t, "filter-icon", f)),
        t.expand && (g.renderExpand = (f) => je(t, "expand", f)));
      let u = g.renderCell;
      return (
        g.type === "expand"
          ? ((g.renderCell = (f) => I("div", { class: "cell" }, [u(f)])),
            (l.value.renderExpanded = (f) =>
              t.default ? t.default(f) : t.default))
          : ((u = u || Er),
            (g.renderCell = (f) => {
              let p = null;
              if (t.default) {
                const P = t.default(f);
                p = P.some((B) => B.type !== Kl) ? P : u(f);
              } else p = u(f);
              const { columns: y } = l.value.store.states,
                x = y.value.findIndex((P) => P.type === "default"),
                E = Nr(f, i.value && f.cellIndex === x),
                k = { class: "cell", style: {} };
              return (
                g.showOverflowTooltip &&
                  ((k.class = `${k.class} ${w(r.namespace)}-tooltip`),
                  (k.style = {
                    width: `${(f.column.realWidth || Number(f.column.width)) - 1}px`,
                  })),
                C(p),
                I("div", k, [E, p])
              );
            })),
        g
      );
    },
    getPropsData: (...g) =>
      g.reduce(
        (u, f) => (
          de(f) &&
            f.forEach((p) => {
              u[p] = e[p];
            }),
          u
        ),
        {},
      ),
    getColumnElIndex: (g, u) => Array.prototype.indexOf.call(g, u),
    updateColumnOrder: () => {
      l.value.store.commit("updateColumnOrder", n.columnConfig.value);
    },
  };
}
var Lr = ye({
    name: "ElTableColumn",
    __name: "index",
    props: yr,
    setup(e) {
      const t = e,
        l = Ca(),
        n = ge(),
        a = Jt("table"),
        c = R({}),
        d = H(() => {
          let f = n.parent;
          for (; f && !f.tableId;) f = f.parent;
          return f;
        }),
        { registerNormalWatchers: s, registerComplexWatchers: r } = Rr(d, t),
        {
          columnId: o,
          isSubColumn: i,
          realHeaderAlign: h,
          columnOrTableParent: m,
          setColumnWidth: b,
          setColumnForcedProps: v,
          setColumnRenders: C,
          getPropsData: S,
          getColumnElIndex: O,
          realAlign: L,
          updateColumnOrder: T,
        } = Tr(t, l, d),
        g = m.value;
      ((o.value = Ts("tableId" in g ? g.tableId : g.columnId)),
        Yl(() => {
          var P, B;
          i.value = d.value !== g;
          const f = t.type || "default",
            p = t.sortable === "" ? !0 : t.sortable,
            y =
              f === "selection"
                ? !1
                : Te(t.showOverflowTooltip)
                  ? (g.props.showOverflowTooltip ??
                    ((P = a.value) == null ? void 0 : P.showOverflowTooltip))
                  : t.showOverflowTooltip,
            x = Te(t.tooltipFormatter)
              ? (g.props.tooltipFormatter ??
                ((B = a.value) == null ? void 0 : B.tooltipFormatter))
              : t.tooltipFormatter,
            E = {
              ...wr[f],
              id: o.value,
              type: f,
              property: t.prop || t.property,
              align: L,
              headerAlign: h,
              showOverflowTooltip: y,
              tooltipFormatter: x,
              filterable: t.filters || t.filterMethod,
              filteredValue: [],
              filterPlacement: "",
              filterClassName: "",
              isColumnGroup: !1,
              isSubColumn: !1,
              filterOpened: !1,
              sortable: p,
              index: t.index,
              rawColumnKey: n.vnode.key,
            };
          let k = S(
            [
              "columnKey",
              "label",
              "className",
              "labelClassName",
              "type",
              "renderHeader",
              "formatter",
              "fixed",
              "resizable",
            ],
            ["sortMethod", "sortBy", "sortOrders"],
            ["selectable", "reserveSelection"],
            [
              "filterMethod",
              "filters",
              "filterMultiple",
              "filterOpened",
              "filteredValue",
              "filterPlacement",
              "filterClassName",
            ],
          );
          ((k = Ms(E, k)), (k = zs(C, b, v)(k)), (c.value = k), s(), r());
        }),
        rt(() => {
          var x, E;
          const f = m.value,
            p = i.value
              ? (x = f.vnode.el) == null
                ? void 0
                : x.children
              : (E = f.refs.hiddenColumns) == null
                ? void 0
                : E.children,
            y = () => O(p || [], n.vnode.el);
          ((c.value.getColumnIndex = y),
            y() > -1 &&
              d.value.store.commit(
                "insertColumn",
                c.value,
                i.value ? "columnConfig" in f && f.columnConfig.value : null,
                T,
              ));
        }),
        Gt(() => {
          const f = c.value.getColumnIndex;
          (f ? f() : -1) > -1 &&
            d.value.store.commit(
              "removeColumn",
              c.value,
              i.value ? "columnConfig" in g && g.columnConfig.value : null,
              T,
            );
        }),
        (n.columnId = o.value),
        (n.columnConfig = c));
      const u = () => {
        var f, p;
        try {
          const y =
              (f = l.default) == null
                ? void 0
                : f.call(l, { row: {}, column: {}, $index: -1 }),
            x = [];
          if (de(y))
            for (const E of y)
              ((p = E.type) == null ? void 0 : p.name) === "ElTableColumn" ||
              E.shapeFlag & 2
                ? x.push(E)
                : E.type === qe &&
                  de(E.children) &&
                  E.children.forEach((k) => {
                    (k == null ? void 0 : k.patchFlag) !== 1024 &&
                      !Le(k == null ? void 0 : k.children) &&
                      x.push(k);
                  });
          return I("div", x);
        } catch {
          return I("div", []);
        }
      };
      return (f, p) => (K(), ce(u));
    },
  }),
  Or = Lr,
  Mr = Or,
  mn = Mr;
const Ar = Il(br, { TableColumn: mn }),
  Hr = wa(mn);
export { Ar as E, Hr as a, Wr as b };
