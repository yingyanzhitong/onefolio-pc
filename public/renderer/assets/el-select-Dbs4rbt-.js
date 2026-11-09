import {
  cR as Ol,
  fs as It,
  cz as wl,
  cD as Cl,
  ft as Vt,
  fu as Rt,
  dh as W,
  fv as El,
  fw as Tl,
  ez as Il,
  cJ as Vl,
  dE as ee,
  aR as Rl,
  P as f,
  r as M,
  fx as _n,
  bv as K,
  db as Me,
  dc as ea,
  bB as ta,
  d9 as la,
  fy as na,
  F as pe,
  w as Q,
  cY as te,
  fz as mt,
  cZ as Dt,
  bs as ce,
  bt as kt,
  dW as Dl,
  dm as yt,
  dK as kl,
  dp as Ml,
  cU as St,
  dX as $l,
  d5 as Ll,
  dV as Pl,
  bu as H,
  cV as Pe,
  de as Nl,
  bw as Y,
  d0 as Be,
  di as X,
  fA as Bl,
  d as me,
  bz as be,
  fB as Mt,
  dj as qe,
  aB as $t,
  ah as j,
  y as Ue,
  H as ge,
  fC as Fl,
  dt as Fe,
  s as Ne,
  Y as Ye,
  o as g,
  k as D,
  bA as F,
  f as N,
  t as q,
  bI as $e,
  I as ne,
  fD as Lt,
  d8 as Pt,
  p as Ze,
  fE as zl,
  z as S,
  j as A,
  al as Le,
  by as Al,
  dI as Wl,
  dY as Kl,
  dZ as Hl,
  e1 as Gl,
  e2 as Ul,
  d$ as Ql,
  e4 as Ot,
  dF as Jl,
  dl as jl,
  d4 as ql,
  dC as Yl,
  bD as fe,
  da as De,
  fF as Zl,
  fG as Xl,
  dU as xl,
  dr as wt,
  ds as G,
  fH as _l,
  fI as en,
  fJ as tn,
  fK as ln,
  fL as nn,
  bC as an,
  aa as sn,
  J as on,
  h as rn,
  du as Z,
  fM as un,
  e as _,
  b as z,
  c as U,
  x as ke,
  m as Ct,
  aH as Qe,
  bJ as dn,
  dJ as Nt,
} from "./index-H5P69xwE.js";
import { t as Et, C as pn, E as cn } from "./index-BcpYX-RA.js";
function fn(e, n, s, o) {
  for (var u = e.length, p = s + (o ? 1 : -1); o ? p-- : ++p < u;)
    if (n(e[p], p, e)) return p;
  return -1;
}
var vn = 1,
  bn = 2;
function gn(e, n, s, o) {
  var u = s.length,
    p = u;
  if (e == null) return !p;
  for (e = Object(e); u--;) {
    var c = s[u];
    if (c[2] ? c[1] !== e[c[0]] : !(c[0] in e)) return !1;
  }
  for (; ++u < p;) {
    c = s[u];
    var l = c[0],
      w = e[l],
      v = c[1];
    if (c[2]) {
      if (w === void 0 && !(l in e)) return !1;
    } else {
      var b = new Ol(),
        T;
      if (!(T === void 0 ? It(v, w, vn | bn, o, b) : T)) return !1;
    }
  }
  return !0;
}
function Bt(e) {
  return e === e && !wl(e);
}
function hn(e) {
  for (var n = Cl(e), s = n.length; s--;) {
    var o = n[s],
      u = e[o];
    n[s] = [o, u, Bt(u)];
  }
  return n;
}
function Ft(e, n) {
  return function (s) {
    return s == null ? !1 : s[e] === n && (n !== void 0 || e in Object(s));
  };
}
function mn(e) {
  var n = hn(e);
  return n.length == 1 && n[0][2]
    ? Ft(n[0][0], n[0][1])
    : function (s) {
        return s === e || gn(s, e, n);
      };
}
var yn = 1,
  Sn = 2;
function On(e, n) {
  return Vt(e) && Bt(n)
    ? Ft(Rt(e), n)
    : function (s) {
        var o = W(s, e);
        return o === void 0 && o === n ? El(s, e) : It(n, o, yn | Sn);
      };
}
function wn(e) {
  return function (n) {
    return n == null ? void 0 : n[e];
  };
}
function Cn(e) {
  return function (n) {
    return Tl(n, e);
  };
}
function En(e) {
  return Vt(e) ? wn(Rt(e)) : Cn(e);
}
function Tn(e) {
  return typeof e == "function"
    ? e
    : e == null
      ? Il
      : typeof e == "object"
        ? Vl(e)
          ? On(e[0], e[1])
          : mn(e)
        : En(e);
}
function In(e, n, s) {
  var o = e == null ? 0 : e.length;
  if (!o) return -1;
  var u = o - 1;
  return fn(e, Tn(n), u, !0);
}
function Vn() {
  const e = Rl(),
    n = M(0),
    s = f(() => ({ minWidth: `${Math.max(n.value, 11)}px` }));
  return (
    ee(e, () => {
      var u;
      n.value =
        ((u = e.value) == null ? void 0 : u.getBoundingClientRect().width) ?? 0;
    }),
    { calculatorRef: e, calculatorWidth: n, inputStyle: s }
  );
}
const Rn = (e = "") =>
  e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
const ve = (e) => {
    const n = K(e) ? e : [e],
      s = [];
    return (
      n.forEach((o) => {
        var u;
        K(o)
          ? s.push(...ve(o))
          : Me(o) && (u = o.component) != null && u.subTree
            ? s.push(o, ...ve(o.component.subTree))
            : Me(o) && K(o.children)
              ? s.push(...ve(o.children))
              : Me(o) && o.shapeFlag === 2
                ? s.push(...ve(o.type()))
                : s.push(o);
      }),
      s
    );
  },
  zt = Symbol("ElSelectGroup"),
  ze = Symbol("ElSelect"),
  Je = {
    label: "label",
    value: "value",
    disabled: "disabled",
    options: "options",
  };
function Dn(e) {
  const n = M({ ...Je, ...e.props });
  let s = { ...e.props };
  return (
    Q(
      () => e.props,
      (l) => {
        te(l, s) || ((n.value = { ...Je, ...l }), (s = { ...l }));
      },
      { deep: !0 },
    ),
    {
      aliasProps: n,
      getLabel: (l) => W(l, n.value.label),
      getValue: (l) => W(l, n.value.value),
      getDisabled: (l) => W(l, n.value.disabled),
      getOptions: (l) => W(l, n.value.options),
    }
  );
}
const kn = kt({
    name: String,
    id: String,
    modelValue: {
      type: H([Array, String, Number, Boolean, Object]),
      default: void 0,
    },
    autocomplete: { type: String, default: "off" },
    automaticDropdown: Boolean,
    size: Ll,
    effect: { type: H(String), default: "light" },
    disabled: { type: Boolean, default: void 0 },
    clearable: Boolean,
    filterable: Boolean,
    allowCreate: Boolean,
    loading: Boolean,
    popperClass: { type: String, default: "" },
    popperStyle: { type: H([String, Object]) },
    popperOptions: { type: H(Object), default: () => ({}) },
    remote: Boolean,
    debounce: { type: Number, default: 300 },
    loadingText: String,
    noMatchText: String,
    noDataText: String,
    remoteMethod: { type: H(Function) },
    filterMethod: { type: H(Function) },
    multiple: Boolean,
    multipleLimit: { type: Number, default: 0 },
    placeholder: { type: String },
    defaultFirstOption: Boolean,
    reserveKeyword: { type: Boolean, default: !0 },
    valueKey: { type: String, default: "value" },
    collapseTags: Boolean,
    collapseTagsTooltip: Boolean,
    tagTooltip: { type: H(Object), default: () => ({}) },
    maxCollapseTags: { type: Number, default: 1 },
    teleported: yt.teleported,
    persistent: { type: Boolean, default: !0 },
    clearIcon: { type: St, default: $l },
    fitInputWidth: Boolean,
    suffixIcon: { type: St, default: Ml },
    tagType: { ...Et.type, default: "info" },
    tagEffect: { ...Et.effect, default: "light" },
    validateEvent: { type: Boolean, default: !0 },
    remoteShowSuffix: Boolean,
    showArrow: { type: Boolean, default: !0 },
    offset: { type: Number, default: 12 },
    placement: { type: H(String), values: kl, default: "bottom-start" },
    fallbackPlacements: {
      type: H(Array),
      default: ["bottom-start", "top-start", "right", "left"],
    },
    tabindex: { type: [String, Number], default: 0 },
    appendTo: yt.appendTo,
    options: { type: H(Array) },
    props: { type: H(Object), default: () => Je },
    ...Dl,
    ...Pl(["ariaLabel"]),
  }),
  Mn = {
    [ce]: (e) => !0,
    [Dt]: (e) => !0,
    "popup-scroll": mt.scroll,
    "end-reached": mt["end-reached"],
    "remove-tag": (e) => !0,
    "visible-change": (e) => !0,
    focus: (e) => e instanceof FocusEvent,
    blur: (e) => e instanceof FocusEvent,
    clear: () => !0,
  },
  je = "ElOption",
  $n = kt({
    value: { type: [String, Number, Boolean, Object], required: !0 },
    label: { type: [String, Number] },
    created: Boolean,
    disabled: Boolean,
  });
function Ln(e, n) {
  const s = Pe(ze);
  s || Nl(je, "usage: <el-select><el-option /></el-select/>");
  const o = Pe(zt, { disabled: !1 }),
    u = f(() => b(X(s.props.modelValue), e.value)),
    p = f(() => {
      if (s.props.multiple) {
        const m = X(s.props.modelValue ?? []);
        return (
          !u.value &&
          m.length >= s.props.multipleLimit &&
          s.props.multipleLimit > 0
        );
      } else return !1;
    }),
    c = f(() => e.label ?? (Y(e.value) ? "" : e.value)),
    l = f(() => e.value || e.label || ""),
    w = f(() => e.disabled || n.groupDisabled || p.value),
    v = Be(),
    b = (m = [], E) => {
      if (Y(e.value)) {
        const O = s.props.valueKey;
        return m && m.some((h) => Bl(W(h, O)) === W(E, O));
      } else return m && m.includes(E);
    },
    T = () => {
      w.value || (s.states.hoveringIndex = s.optionsArray.indexOf(v.proxy));
    },
    C = (m) => {
      n.visible = new RegExp(Rn(m), "i").test(String(c.value)) || e.created;
    };
  return (
    Q(
      () => c.value,
      () => {
        !e.created && !s.props.remote && s.setSelected();
      },
    ),
    Q(
      () => e.value,
      (m, E) => {
        const { remote: O, valueKey: h } = s.props;
        if (
          ((O ? m !== E : !te(m, E)) &&
            (s.onOptionDestroy(E, v.proxy), s.onOptionCreate(v.proxy)),
          !e.created && !O)
        ) {
          if (h && Y(m) && Y(E) && m[h] === E[h]) return;
          s.setSelected();
        }
      },
    ),
    Q(
      () => o.disabled,
      () => {
        n.groupDisabled = o.disabled;
      },
      { immediate: !0 },
    ),
    {
      select: s,
      currentLabel: c,
      currentValue: l,
      itemSelected: u,
      isDisabled: w,
      hoverItem: T,
      updateOption: C,
    }
  );
}
var Pn = me({
  name: je,
  componentName: je,
  props: $n,
  setup(e) {
    const n = be("select"),
      s = Mt(),
      o = f(() => [
        n.be("dropdown", "item"),
        n.is("disabled", Ue(w)),
        n.is("selected", Ue(l)),
        n.is("hovering", Ue(m)),
      ]),
      u = ge({ index: -1, groupDisabled: !1, visible: !0, hover: !1 }),
      p = "mousemove",
      {
        currentLabel: c,
        itemSelected: l,
        isDisabled: w,
        select: v,
        hoverItem: b,
        updateOption: T,
      } = Ln(e, u),
      { visible: C, hover: m } = qe(u),
      E = Be().proxy;
    (v.onOptionCreate(E),
      $t(() => {
        const k = E.value;
        (j(() => {
          const { selected: d } = v.states,
            r = d.some((I) => I.value === E.value);
          v.states.cachedOptions.get(k) === E &&
            !r &&
            v.states.cachedOptions.delete(k);
        }),
          v.onOptionDestroy(k, E));
      }));
    function O() {
      w.value || v.handleOptionSelect(E);
    }
    return {
      ns: n,
      id: s,
      containerKls: o,
      currentLabel: c,
      itemSelected: l,
      isDisabled: w,
      select: v,
      visible: C,
      hover: m,
      states: u,
      mouseMoveEventName: p,
      hoverItem: b,
      handleMousedown: (k) => {
        let d = k.target;
        const r = k.currentTarget;
        for (; d && d !== r;) {
          if (Fl(d)) return;
          d = d.parentElement;
        }
        k.preventDefault();
      },
      updateOption: T,
      selectOptionClick: O,
    };
  },
});
const Nn = ["id", "aria-disabled", "aria-selected"];
function Bn(e, n, s, o, u, p) {
  return Ne(
    (g(),
    D(
      "li",
      $e(
        {
          id: e.id,
          class: e.containerKls,
          role: "option",
          "aria-disabled": e.isDisabled || void 0,
          "aria-selected": e.itemSelected,
        },
        {
          [Lt(e.mouseMoveEventName)]:
            n[0] || (n[0] = (...c) => e.hoverItem && e.hoverItem(...c)),
        },
        {
          onMousedown:
            n[1] ||
            (n[1] = (...c) => e.handleMousedown && e.handleMousedown(...c)),
          onClick:
            n[2] ||
            (n[2] = ne(
              (...c) => e.selectOptionClick && e.selectOptionClick(...c),
              ["stop"],
            )),
        },
      ),
      [
        F(e.$slots, "default", {}, () => [
          N("span", null, q(e.currentLabel), 1),
        ]),
      ],
      16,
      Nn,
    )),
    [[Ye, e.visible]],
  );
}
var Xe = Fe(Pn, [["render", Bn]]),
  Fn = me({
    name: "ElOptionGroup",
    componentName: "ElOptionGroup",
    props: { label: String, disabled: Boolean },
    setup(e) {
      const n = be("select"),
        s = M(),
        o = Be(),
        u = M([]);
      Pt(zt, ge({ ...qe(e) }));
      const p = f(() => u.value.some((v) => v.visible === !0)),
        c = (v) => {
          var b;
          return (
            v.type.name === "ElOption" &&
            !!((b = v.component) != null && b.proxy)
          );
        },
        l = (v) => {
          const b = X(v),
            T = [];
          return (
            b.forEach((C) => {
              var m;
              Me(C) &&
                (c(C)
                  ? T.push(C.component.proxy)
                  : K(C.children) && C.children.length
                    ? T.push(...l(C.children))
                    : (m = C.component) != null &&
                      m.subTree &&
                      T.push(...l(C.component.subTree)));
            }),
            T
          );
        },
        w = () => {
          u.value = l(o.subTree);
        };
      return (
        Ze(() => {
          w();
        }),
        zl(s, w, { attributes: !0, subtree: !0, childList: !0 }),
        { groupRef: s, visible: p, ns: n }
      );
    },
  });
function zn(e, n, s, o, u, p) {
  return Ne(
    (g(),
    D(
      "ul",
      { ref: "groupRef", class: S(e.ns.be("group", "wrap")) },
      [
        N("li", { class: S(e.ns.be("group", "title")) }, q(e.label), 3),
        N("li", null, [
          N("ul", { class: S(e.ns.b("group")) }, [F(e.$slots, "default")], 2),
        ]),
      ],
      2,
    )),
    [[Ye, e.visible]],
  );
}
var xe = Fe(Fn, [["render", zn]]),
  An = me({
    name: "ElSelectDropdown",
    componentName: "ElSelectDropdown",
    setup() {
      const e = Pe(ze),
        n = be("select"),
        s = f(() => e.props.popperClass),
        o = f(() => e.props.multiple),
        u = f(() => e.props.fitInputWidth),
        p = M("");
      function c() {
        var w;
        const l = (w = e.selectRef) == null ? void 0 : w.offsetWidth;
        l ? (p.value = `${l - 2}px`) : (p.value = "");
      }
      return (
        Ze(() => {
          (c(), ee(e.selectRef, c));
        }),
        {
          ns: n,
          minWidth: p,
          popperClass: s,
          isMultiple: o,
          isFitInputWidth: u,
        }
      );
    },
  });
function Wn(e, n, s, o, u, p) {
  return (
    g(),
    D(
      "div",
      {
        class: S([
          e.ns.b("dropdown"),
          e.ns.is("multiple", e.isMultiple),
          e.popperClass,
        ]),
        style: Le({ [e.isFitInputWidth ? "width" : "minWidth"]: e.minWidth }),
      },
      [
        e.$slots.header
          ? (g(),
            D(
              "div",
              { key: 0, class: S(e.ns.be("dropdown", "header")) },
              [F(e.$slots, "header")],
              2,
            ))
          : A("v-if", !0),
        F(e.$slots, "default"),
        e.$slots.footer
          ? (g(),
            D(
              "div",
              { key: 1, class: S(e.ns.be("dropdown", "footer")) },
              [F(e.$slots, "footer")],
              2,
            ))
          : A("v-if", !0),
      ],
      6,
    )
  );
}
var Kn = Fe(An, [["render", Wn]]);
const Hn = (e, n) => {
  const { t: s } = Al(),
    o = Wl(),
    u = Mt(),
    p = be("select"),
    c = be("input"),
    l = ge({
      inputValue: "",
      options: new Map(),
      cachedOptions: new Map(),
      optionValues: [],
      selected: [],
      selectionWidth: 0,
      collapseItemWidth: 0,
      selectedLabel: "",
      hoveringIndex: -1,
      previousQuery: null,
      inputHovering: !1,
      menuVisibleOnFocus: !1,
      isBeforeHide: !1,
    }),
    w = M(),
    v = M(),
    b = M(),
    T = M(),
    C = M(),
    m = M(),
    E = M(),
    O = M(),
    h = M(),
    k = M(),
    d = M(),
    r = M(!1),
    I = M(),
    J = M(!1),
    { form: $, formItem: B } = Kl(),
    { inputId: ye } = Hl(e, { formItemContext: B }),
    { valueOnClear: Se, isEmptyValue: Oe } = Gl(e),
    {
      isComposing: le,
      handleCompositionStart: we,
      handleCompositionUpdate: L,
      handleCompositionEnd: ae,
    } = Xl({ afterComposition: (t) => it(t) }),
    se = Ul(),
    {
      wrapperRef: _e,
      isFocused: Ae,
      handleBlur: At,
    } = Ql(C, {
      disabled: se,
      afterFocus() {
        e.automaticDropdown &&
          !r.value &&
          ((r.value = !0), (l.menuVisibleOnFocus = !0));
      },
      beforeBlur(t) {
        var a, i;
        return (
          ((a = b.value) == null ? void 0 : a.isFocusInsideContent(t)) ||
          ((i = T.value) == null ? void 0 : i.isFocusInsideContent(t))
        );
      },
      afterBlur() {
        var t;
        ((r.value = !1),
          (l.menuVisibleOnFocus = !1),
          e.validateEvent &&
            ((t = B == null ? void 0 : B.validate) == null ||
              t.call(B, "blur").catch(Ot)));
      },
    }),
    We = f(() =>
      K(e.modelValue) ? e.modelValue.length > 0 : !Oe(e.modelValue),
    ),
    Wt = f(() => ($ == null ? void 0 : $.statusIcon) ?? !1),
    Kt = f(
      () =>
        e.clearable && !se.value && We.value && (Ae.value || l.inputHovering),
    ),
    et = f(() =>
      e.remote && e.filterable && !e.remoteShowSuffix ? "" : e.suffixIcon,
    ),
    Ht = f(() => p.is("reverse", !!(et.value && r.value))),
    Ke = f(() => (B == null ? void 0 : B.validateState) || ""),
    Gt = f(() => Ke.value && _l[Ke.value]),
    Ut = f(() => (e.remote ? e.debounce : 0)),
    Qt = f(() => e.remote && !l.inputValue && l.options.size === 0),
    Jt = f(() =>
      e.loading
        ? e.loadingText || s("el.select.loading")
        : e.filterable && l.inputValue && l.options.size > 0 && oe.value === 0
          ? e.noMatchText || s("el.select.noMatch")
          : l.options.size === 0
            ? e.noDataText || s("el.select.noData")
            : null,
    ),
    oe = f(() => P.value.filter((t) => t.visible).length),
    P = f(() => {
      const t = Array.from(l.options.values()),
        a = [];
      return (
        l.optionValues.forEach((i) => {
          const y = t.findIndex((V) => V.value === i);
          y > -1 && a.push(t[y]);
        }),
        a.length >= t.length ? a : t
      );
    }),
    jt = f(() => Array.from(l.cachedOptions.values())),
    qt = f(() => {
      const t = P.value
        .filter((a) => !a.created)
        .some((a) => a.currentLabel === l.inputValue);
      return e.filterable && e.allowCreate && l.inputValue !== "" && !t;
    }),
    tt = () => {
      (e.filterable && fe(e.filterMethod)) ||
        (e.filterable && e.remote && fe(e.remoteMethod)) ||
        P.value.forEach((t) => {
          var a;
          (a = t.updateOption) == null || a.call(t, l.inputValue);
        });
    },
    lt = Jl(),
    Yt = f(() => (["small"].includes(lt.value) ? "small" : "default")),
    nt = f({
      get() {
        return (
          r.value &&
          (e.loading || !Qt.value || (e.remote && !!o.empty)) &&
          (!J.value || !xl(l.previousQuery) || l.options.size > 0)
        );
      },
      set(t) {
        r.value = t;
      },
    }),
    Zt = f(() => {
      if (e.multiple && !De(e.modelValue))
        return X(e.modelValue).length === 0 && !l.inputValue;
      const t = K(e.modelValue) ? e.modelValue[0] : e.modelValue;
      return e.filterable || De(t) ? !l.inputValue : !0;
    }),
    Xt = f(() => {
      const t = e.placeholder ?? s("el.select.placeholder");
      return e.multiple || !We.value ? t : l.selectedLabel;
    }),
    xt = "mouseenter";
  (Q(
    () => e.modelValue,
    (t, a) => {
      (e.multiple &&
        e.filterable &&
        !e.reserveKeyword &&
        ((l.inputValue = ""), Ce("")),
        Ee(),
        !te(t, a) &&
          e.validateEvent &&
          (B == null || B.validate("change").catch(Ot)));
    },
    { flush: "post", deep: !0 },
  ),
    Q(
      () => r.value,
      (t) => {
        t
          ? Ce(l.inputValue)
          : ((l.inputValue = ""),
            (l.previousQuery = null),
            (l.isBeforeHide = !0),
            (l.menuVisibleOnFocus = !1));
      },
    ),
    Q(
      () => l.options.entries(),
      () => {
        jl &&
          (Ee(),
          e.defaultFirstOption &&
            (e.filterable || e.remote) &&
            oe.value &&
            at());
      },
      { flush: "post" },
    ),
    Q([() => l.hoveringIndex, P], ([t]) => {
      (ql(t) && t > -1 ? (I.value = P.value[t] || {}) : (I.value = {}),
        P.value.forEach((a) => {
          a.hover = I.value === a;
        }));
    }),
    Yl(() => {
      l.isBeforeHide || tt();
    }));
  const Ce = (t) => {
      l.previousQuery === t ||
        le.value ||
        ((l.previousQuery = t),
        e.filterable && fe(e.filterMethod)
          ? e.filterMethod(t)
          : e.filterable && e.remote && fe(e.remoteMethod) && e.remoteMethod(t),
        e.defaultFirstOption && (e.filterable || e.remote) && oe.value
          ? j(at)
          : j(_t));
    },
    at = () => {
      const t = P.value.filter(
          (y) => y.visible && !y.disabled && !y.states.groupDisabled,
        ),
        a = t.find((y) => y.created),
        i = t[0];
      l.hoveringIndex = ct(
        P.value.map((y) => y.value),
        a || i,
      );
    },
    Ee = () => {
      if (e.multiple) l.selectedLabel = "";
      else {
        const a = He(K(e.modelValue) ? e.modelValue[0] : e.modelValue);
        ((l.selectedLabel = a.currentLabel), (l.selected = [a]));
        return;
      }
      const t = [];
      (De(e.modelValue) ||
        X(e.modelValue).forEach((a) => {
          t.push(He(a));
        }),
        (l.selected = t));
    },
    He = (t) => {
      let a;
      const i = Zl(t);
      for (let V = l.cachedOptions.size - 1; V >= 0; V--) {
        const R = jt.value[V];
        if (i ? W(R.value, e.valueKey) === W(t, e.valueKey) : R.value === t) {
          a = {
            index: P.value.filter((x) => !x.created).indexOf(R),
            value: t,
            currentLabel: R.currentLabel,
            get isDisabled() {
              return R.isDisabled;
            },
          };
          break;
        }
      }
      if (a) return a;
      const y = l.selected.find((V) =>
        i ? W(V.value, e.valueKey) === W(t, e.valueKey) : V.value === t,
      );
      return {
        index: -1,
        value: t,
        currentLabel: i ? t.label : y ? y.currentLabel : (t ?? ""),
      };
    },
    _t = () => {
      const t = l.selected.length;
      if (t > 0) {
        const a = l.selected[t - 1];
        l.hoveringIndex = P.value.findIndex((i) => Ie(a) === Ie(i));
      } else l.hoveringIndex = -1;
    },
    el = () => {
      l.selectionWidth = Number.parseFloat(
        window.getComputedStyle(v.value).width,
      );
    },
    tl = () => {
      l.collapseItemWidth = k.value.getBoundingClientRect().width;
    },
    Ge = () => {
      var t, a;
      (a = (t = b.value) == null ? void 0 : t.updatePopper) == null ||
        a.call(t);
    },
    st = () => {
      var t, a;
      (a = (t = T.value) == null ? void 0 : t.updatePopper) == null ||
        a.call(t);
    },
    ot = () => {
      (l.inputValue.length > 0 && !r.value && (r.value = !0), Ce(l.inputValue));
    },
    it = (t) => {
      if (((l.inputValue = t.target.value), e.remote)) ((J.value = !0), rt());
      else return ot();
    },
    rt = ln(() => {
      (ot(), (J.value = !1));
    }, Ut),
    ie = (t) => {
      te(e.modelValue, t) || n(Dt, t);
    },
    ll = (t) =>
      In(t, (a) => {
        const i = l.cachedOptions.get(a);
        return (
          !(i != null && i.disabled) && !(i != null && i.states.groupDisabled)
        );
      }),
    ut = (t) => {
      const a = wt(t);
      if (e.multiple && a !== G.delete && t.target.value.length <= 0) {
        const i = X(e.modelValue).slice(),
          y = ll(i);
        if (y < 0) return;
        const V = i[y];
        (i.splice(y, 1), n(ce, i), ie(i), n("remove-tag", V));
      }
    },
    nl = (t, a) => {
      const i = l.selected.indexOf(a);
      if (i > -1 && !se.value) {
        const y = X(e.modelValue).slice();
        (y.splice(i, 1), n(ce, y), ie(y), n("remove-tag", a.value));
      }
      (t.stopPropagation(), Te());
    },
    dt = (t) => {
      t.stopPropagation();
      const a = e.multiple ? [] : Se.value;
      if (e.multiple)
        for (const i of l.selected) i.isDisabled && a.push(i.value);
      (n(ce, a),
        ie(a),
        (l.hoveringIndex = -1),
        (r.value = !1),
        n("clear"),
        Te());
    },
    pt = (t) => {
      if (e.multiple) {
        const a = X(e.modelValue ?? []).slice(),
          i = ct(a, t);
        (i > -1
          ? a.splice(i, 1)
          : (e.multipleLimit <= 0 || a.length < e.multipleLimit) &&
            a.push(t.value),
          n(ce, a),
          ie(a),
          t.created && Ce(""),
          e.filterable &&
            (t.created || !e.reserveKeyword) &&
            (l.inputValue = ""));
      } else
        (!te(e.modelValue, t.value) && n("update:modelValue", t.value),
          ie(t.value),
          (r.value = !1));
      (Te(),
        !r.value &&
          j(() => {
            re(t);
          }));
    },
    ct = (t, a) =>
      De(a)
        ? -1
        : Y(a.value)
          ? t.findIndex((i) => te(W(i, e.valueKey), Ie(a)))
          : t.indexOf(a.value),
    re = (t) => {
      var y, V, R, x, ht;
      const a = K(t) ? t[t.length - 1] : t;
      let i = null;
      if (!en(a == null ? void 0 : a.value)) {
        const de = P.value.filter((Sl) => Sl.value === a.value);
        de.length > 0 && (i = de[0].$el);
      }
      if (b.value && i) {
        const de =
          (x =
            (R =
              (V = (y = b.value) == null ? void 0 : y.popperRef) == null
                ? void 0
                : V.contentRef) == null
              ? void 0
              : R.querySelector) == null
            ? void 0
            : x.call(R, `.${p.be("dropdown", "wrap")}`);
        de && tn(de, i);
      }
      (ht = d.value) == null || ht.handleScroll();
    },
    al = (t) => {
      (l.options.set(t.value, t), l.cachedOptions.set(t.value, t));
    },
    sl = (t, a) => {
      l.options.get(t) === a && l.options.delete(t);
    },
    ol = f(() => {
      var t, a;
      return (a = (t = b.value) == null ? void 0 : t.popperRef) == null
        ? void 0
        : a.contentRef;
    }),
    il = () => {
      ((l.isBeforeHide = !1),
        j(() => {
          var t;
          ((t = d.value) == null || t.update(), re(l.selected));
        }));
    },
    Te = () => {
      var t;
      (t = C.value) == null || t.focus();
    },
    rl = () => {
      var t;
      if (r.value) {
        ((r.value = !1),
          j(() => {
            var a;
            return (a = C.value) == null ? void 0 : a.blur();
          }));
        return;
      }
      (t = C.value) == null || t.blur();
    },
    ul = (t) => {
      dt(t);
    },
    dl = (t) => {
      if (((r.value = !1), Ae.value)) {
        const a = new FocusEvent("blur", t);
        j(() => At(a));
      }
    },
    ft = () => {
      l.inputValue.length > 0 ? (l.inputValue = "") : (r.value = !1);
    },
    vt = (t) => {
      var a;
      se.value ||
        (e.filterable &&
          r.value &&
          t &&
          !((a = E.value) != null && a.contains(t.target))) ||
        (l.menuVisibleOnFocus
          ? (l.menuVisibleOnFocus = !1)
          : (r.value = !r.value));
    },
    bt = () => {
      if (!r.value) vt();
      else {
        const t = P.value[l.hoveringIndex];
        t && !t.isDisabled && pt(t);
      }
    },
    Ie = (t) => (Y(t.value) ? W(t.value, e.valueKey) : t.value),
    pl = f(() => P.value.filter((t) => t.visible).every((t) => t.isDisabled)),
    cl = f(() =>
      e.multiple
        ? e.collapseTags
          ? l.selected.slice(0, e.maxCollapseTags)
          : l.selected
        : [],
    ),
    fl = f(() =>
      e.multiple
        ? e.collapseTags
          ? l.selected.slice(e.maxCollapseTags)
          : []
        : [],
    ),
    Ve = (t) => {
      if (!r.value) {
        r.value = !0;
        return;
      }
      if (!(l.options.size === 0 || oe.value === 0 || le.value) && !pl.value) {
        t === "next"
          ? (l.hoveringIndex++,
            l.hoveringIndex === l.options.size && (l.hoveringIndex = 0))
          : t === "prev" &&
            (l.hoveringIndex--,
            l.hoveringIndex < 0 && (l.hoveringIndex = l.options.size - 1));
        const a = P.value[l.hoveringIndex];
        ((a.isDisabled || !a.visible) && Ve(t), j(() => re(I.value)));
      }
    },
    gt = (t, a, i, y) => {
      for (let V = a; V >= 0 && V < y; V += i) {
        const R = t[V];
        if (!(R != null && R.isDisabled) && R != null && R.visible) return V;
      }
      return null;
    },
    Re = (t, a) => {
      const i = l.options.size;
      if (i === 0) return;
      const y = nn(t, 0, i - 1),
        V = P.value,
        R = a === "up" ? -1 : 1,
        x = gt(V, y, R, i) ?? gt(V, y - R, -R, i);
      x != null && ((l.hoveringIndex = x), j(() => re(I.value)));
    },
    vl = (t) => {
      const a = wt(t);
      let i = !0;
      switch (a) {
        case G.up:
          Ve("prev");
          break;
        case G.down:
          Ve("next");
          break;
        case G.enter:
        case G.numpadEnter:
          le.value || bt();
          break;
        case G.esc:
          ft();
          break;
        case G.backspace:
          ((i = !1), ut(t));
          return;
        case G.home:
          if (!r.value) return;
          Re(0, "down");
          break;
        case G.end:
          if (!r.value) return;
          Re(l.options.size - 1, "up");
          break;
        case G.pageUp:
          if (!r.value) return;
          Re(l.hoveringIndex - 10, "up");
          break;
        case G.pageDown:
          if (!r.value) return;
          Re(l.hoveringIndex + 10, "down");
          break;
        default:
          i = !1;
          break;
      }
      i && (t.preventDefault(), t.stopPropagation());
    },
    bl = () => {
      if (!v.value) return 0;
      const t = window.getComputedStyle(v.value);
      return Number.parseFloat(t.gap || "6px");
    },
    gl = f(() => {
      const t = bl(),
        a = e.filterable ? t + 11 : 0;
      return {
        maxWidth: `${k.value && e.maxCollapseTags === 1 ? l.selectionWidth - l.collapseItemWidth - t - a : l.selectionWidth - a}px`,
      };
    }),
    hl = f(() => ({ maxWidth: `${l.selectionWidth}px` })),
    ml = (t) => {
      n("popup-scroll", t);
    },
    yl = (t) => {
      n("end-reached", t);
    };
  (ee(v, el), ee(_e, Ge), ee(h, st), ee(k, tl));
  let ue;
  return (
    Q(
      () => nt.value,
      (t) => {
        (t ? (ue = ee(O, Ge).stop) : (ue == null || ue(), (ue = void 0)),
          n("visible-change", t));
      },
    ),
    Ze(() => {
      Ee();
    }),
    {
      inputId: ye,
      contentId: u,
      nsSelect: p,
      nsInput: c,
      states: l,
      isFocused: Ae,
      expanded: r,
      optionsArray: P,
      hoverOption: I,
      selectSize: lt,
      filteredOptionsCount: oe,
      updateTooltip: Ge,
      updateTagTooltip: st,
      debouncedOnInputChange: rt,
      onInput: it,
      deletePrevTag: ut,
      deleteTag: nl,
      deleteSelected: dt,
      handleOptionSelect: pt,
      scrollToOption: re,
      hasModelValue: We,
      shouldShowPlaceholder: Zt,
      currentPlaceholder: Xt,
      mouseEnterEventName: xt,
      needStatusIcon: Wt,
      showClearBtn: Kt,
      iconComponent: et,
      iconReverse: Ht,
      validateState: Ke,
      validateIcon: Gt,
      showNewOption: qt,
      updateOptions: tt,
      collapseTagSize: Yt,
      setSelected: Ee,
      selectDisabled: se,
      emptyText: Jt,
      handleCompositionStart: we,
      handleCompositionUpdate: L,
      handleCompositionEnd: ae,
      handleKeydown: vl,
      onOptionCreate: al,
      onOptionDestroy: sl,
      handleMenuEnter: il,
      focus: Te,
      blur: rl,
      handleClearClick: ul,
      handleClickOutside: dl,
      handleEsc: ft,
      toggleMenu: vt,
      selectOption: bt,
      getValueKey: Ie,
      navigateOptions: Ve,
      dropdownMenuVisible: nt,
      showTagList: cl,
      collapseTagList: fl,
      popupScroll: ml,
      getOption: He,
      endReached: yl,
      tagStyle: gl,
      collapseTagStyle: hl,
      popperRef: ol,
      inputRef: C,
      tooltipRef: b,
      tagTooltipRef: T,
      prefixRef: m,
      suffixRef: E,
      selectRef: w,
      wrapperRef: _e,
      selectionRef: v,
      scrollbarRef: d,
      menuRef: O,
      tagMenuRef: h,
      collapseItemRef: k,
    }
  );
};
var Gn = me({
  name: "ElOptions",
  setup(e, { slots: n }) {
    const s = Pe(ze);
    let o = [];
    return () => {
      var l, w;
      const u = (l = n.default) == null ? void 0 : l.call(n),
        p = [];
      function c(v) {
        K(v) &&
          v.forEach((b) => {
            var C, m, E, O;
            const T =
              (C = (b == null ? void 0 : b.type) || {}) == null
                ? void 0
                : C.name;
            T === "ElOptionGroup"
              ? c(
                  !an(b.children) &&
                    !K(b.children) &&
                    fe((m = b.children) == null ? void 0 : m.default)
                    ? (E = b.children) == null
                      ? void 0
                      : E.default()
                    : b.children,
                )
              : T === "ElOption"
                ? p.push((O = b.props) == null ? void 0 : O.value)
                : K(b.children) && c(b.children);
          });
      }
      return (
        u.length && c((w = u[0]) == null ? void 0 : w.children),
        te(p, o) || ((o = p), s && (s.states.optionValues = p)),
        u
      );
    };
  },
});
const Tt = "ElSelect",
  he = new WeakMap(),
  Un =
    (e) =>
    (...n) => {
      var u, p;
      const s = n[0];
      if (
        !s ||
        (s.includes('Slot "default" invoked outside of the render function') &&
          (u = n[2]) != null &&
          u.includes("ElTreeSelect"))
      )
        return;
      const o = (p = he.get(e)) == null ? void 0 : p.originalWarnHandler;
      if (o) {
        o(...n);
        return;
      }
      console.warn(...n);
    },
  Qn = (e) => {
    let n = he.get(e);
    return (
      n ||
        ((n = {
          originalWarnHandler: e.config.warnHandler,
          handler: Un(e),
          count: 0,
        }),
        he.set(e, n)),
      n
    );
  };
var Jn = me({
  name: Tt,
  componentName: Tt,
  components: {
    ElSelectMenu: Kn,
    ElOption: Xe,
    ElOptions: Gn,
    ElOptionGroup: xe,
    ElTag: cn,
    ElScrollbar: rn,
    ElTooltip: on,
    ElIcon: sn,
  },
  directives: { ClickOutside: pn },
  props: kn,
  emits: Mn,
  setup(e, { emit: n, slots: s }) {
    const o = Be(),
      u = Qn(o.appContext);
    ((u.count += 1), (o.appContext.config.warnHandler = u.handler));
    const p = f(() => {
        const { modelValue: d, multiple: r } = e,
          I = r ? [] : void 0;
        return K(d) ? (r ? d : I) : r ? I : d;
      }),
      c = ge({ ...qe(e), modelValue: p }),
      l = Hn(c, n),
      { calculatorRef: w, inputStyle: v } = Vn(),
      { getLabel: b, getValue: T, getOptions: C, getDisabled: m } = Dn(e),
      E = (d) => ({ label: b(d), value: T(d), disabled: m(d) }),
      O = (d) =>
        d.reduce(
          (r, I) => (
            r.push(I),
            I.children && I.children.length > 0 && r.push(...O(I.children)),
            r
          ),
          [],
        ),
      h = (d) => {
        ve(d || []).forEach((r) => {
          var I;
          if (
            Y(r) &&
            (r.type.name === "ElOption" || r.type.name === "ElTree")
          ) {
            const J = r.type.name;
            if (J === "ElTree")
              O(((I = r.props) == null ? void 0 : I.data) || []).forEach(
                ($) => {
                  (($.currentLabel = $.label ?? (Y($.value) ? "" : $.value)),
                    l.onOptionCreate($));
                },
              );
            else if (J === "ElOption") {
              const $ = { ...r.props };
              (($.currentLabel = $.label ?? (Y($.value) ? "" : $.value)),
                l.onOptionCreate($));
            }
          }
        });
      };
    (Q(
      () => {
        var d;
        return [
          e.persistent ||
          l.expanded.value ||
          !s.default ||
          (d = s.default) == null
            ? void 0
            : d.call(s),
          p.value,
        ];
      },
      () => {
        var d;
        e.persistent ||
          l.expanded.value ||
          (s.default &&
            (l.states.options.clear(),
            h((d = s.default) == null ? void 0 : d.call(s))));
      },
      { immediate: !0 },
    ),
      Pt(
        ze,
        ge({
          props: c,
          states: l.states,
          selectRef: l.selectRef,
          optionsArray: l.optionsArray,
          setSelected: l.setSelected,
          handleOptionSelect: l.handleOptionSelect,
          onOptionCreate: l.onOptionCreate,
          onOptionDestroy: l.onOptionDestroy,
        }),
      ));
    const k = f(() =>
      e.multiple
        ? l.states.selected.map((d) => d.currentLabel)
        : l.states.selectedLabel,
    );
    return (
      $t(() => {
        const d = he.get(o.appContext);
        d &&
          ((d.count -= 1),
          d.count <= 0 &&
            ((o.appContext.config.warnHandler = d.originalWarnHandler),
            he.delete(o.appContext)));
      }),
      {
        ...l,
        modelValue: p,
        selectedLabel: k,
        calculatorRef: w,
        inputStyle: v,
        getLabel: b,
        getValue: T,
        getOptions: C,
        getDisabled: m,
        getOptionProps: E,
      }
    );
  },
});
const jn = [
    "id",
    "value",
    "name",
    "disabled",
    "autocomplete",
    "tabindex",
    "readonly",
    "aria-activedescendant",
    "aria-controls",
    "aria-expanded",
    "aria-label",
  ],
  qn = ["textContent"],
  Yn = { key: 1 };
function Zn(e, n, s, o, u, p) {
  const c = Z("el-tag"),
    l = Z("el-tooltip"),
    w = Z("el-icon"),
    v = Z("el-option"),
    b = Z("el-option-group"),
    T = Z("el-options"),
    C = Z("el-scrollbar"),
    m = Z("el-select-menu"),
    E = un("click-outside");
  return Ne(
    (g(),
    D(
      "div",
      $e(
        {
          ref: "selectRef",
          class: [e.nsSelect.b(), e.nsSelect.m(e.selectSize)],
        },
        {
          [Lt(e.mouseEnterEventName)]:
            n[11] || (n[11] = (O) => (e.states.inputHovering = !0)),
        },
        {
          onMouseleave: n[12] || (n[12] = (O) => (e.states.inputHovering = !1)),
        },
      ),
      [
        _(
          l,
          {
            ref: "tooltipRef",
            visible: e.dropdownMenuVisible,
            placement: e.placement,
            teleported: e.teleported,
            "popper-class": [e.nsSelect.e("popper"), e.popperClass],
            "popper-style": e.popperStyle,
            "popper-options": e.popperOptions,
            "fallback-placements": e.fallbackPlacements,
            effect: e.effect,
            pure: "",
            trigger: "click",
            transition: `${e.nsSelect.namespace.value}-zoom-in-top`,
            "stop-popper-mouse-event": !1,
            "gpu-acceleration": !1,
            persistent: e.persistent,
            "append-to": e.appendTo,
            "show-arrow": e.showArrow,
            offset: e.offset,
            onBeforeShow: e.handleMenuEnter,
            onHide: n[10] || (n[10] = (O) => (e.states.isBeforeHide = !1)),
          },
          {
            default: z(() => {
              var O;
              return [
                N(
                  "div",
                  {
                    ref: "wrapperRef",
                    class: S([
                      e.nsSelect.e("wrapper"),
                      e.nsSelect.is("focused", e.isFocused),
                      e.nsSelect.is("hovering", e.states.inputHovering),
                      e.nsSelect.is("filterable", e.filterable),
                      e.nsSelect.is("disabled", e.selectDisabled),
                    ]),
                    onClick:
                      n[7] ||
                      (n[7] = ne(
                        (...h) => e.toggleMenu && e.toggleMenu(...h),
                        ["prevent"],
                      )),
                  },
                  [
                    e.$slots.prefix
                      ? (g(),
                        D(
                          "div",
                          {
                            key: 0,
                            ref: "prefixRef",
                            class: S(e.nsSelect.e("prefix")),
                          },
                          [F(e.$slots, "prefix")],
                          2,
                        ))
                      : A("v-if", !0),
                    N(
                      "div",
                      {
                        ref: "selectionRef",
                        class: S([
                          e.nsSelect.e("selection"),
                          e.nsSelect.is(
                            "near",
                            e.multiple &&
                              !e.$slots.prefix &&
                              !!e.states.selected.length,
                          ),
                        ]),
                      },
                      [
                        e.multiple
                          ? F(
                              e.$slots,
                              "tag",
                              {
                                key: 0,
                                data: e.states.selected,
                                deleteTag: e.deleteTag,
                                selectDisabled: e.selectDisabled,
                              },
                              () => {
                                var h, k, d, r, I, J, $, B, ye, Se, Oe, le, we;
                                return [
                                  (g(!0),
                                  D(
                                    pe,
                                    null,
                                    ke(
                                      e.showTagList,
                                      (L) => (
                                        g(),
                                        D(
                                          "div",
                                          {
                                            key: e.getValueKey(L),
                                            class: S(
                                              e.nsSelect.e("selected-item"),
                                            ),
                                          },
                                          [
                                            _(
                                              c,
                                              {
                                                closable:
                                                  !e.selectDisabled &&
                                                  !L.isDisabled,
                                                size: e.collapseTagSize,
                                                type: e.tagType,
                                                effect: e.tagEffect,
                                                "disable-transitions": "",
                                                style: Le(e.tagStyle),
                                                onClose: (ae) =>
                                                  e.deleteTag(ae, L),
                                              },
                                              {
                                                default: z(() => [
                                                  N(
                                                    "span",
                                                    {
                                                      class: S(
                                                        e.nsSelect.e(
                                                          "tags-text",
                                                        ),
                                                      ),
                                                    },
                                                    [
                                                      F(
                                                        e.$slots,
                                                        "label",
                                                        {
                                                          index: L.index,
                                                          label: L.currentLabel,
                                                          value: L.value,
                                                        },
                                                        () => [
                                                          Ct(
                                                            q(L.currentLabel),
                                                            1,
                                                          ),
                                                        ],
                                                      ),
                                                    ],
                                                    2,
                                                  ),
                                                ]),
                                                _: 2,
                                              },
                                              1032,
                                              [
                                                "closable",
                                                "size",
                                                "type",
                                                "effect",
                                                "style",
                                                "onClose",
                                              ],
                                            ),
                                          ],
                                          2,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                  e.collapseTags &&
                                  e.states.selected.length > e.maxCollapseTags
                                    ? (g(),
                                      U(
                                        l,
                                        {
                                          key: 0,
                                          ref: "tagTooltipRef",
                                          disabled:
                                            e.dropdownMenuVisible ||
                                            !e.collapseTagsTooltip,
                                          "fallback-placements": ((h =
                                            e.tagTooltip) == null
                                            ? void 0
                                            : h.fallbackPlacements) ?? [
                                            "bottom",
                                            "top",
                                            "right",
                                            "left",
                                          ],
                                          effect:
                                            ((k = e.tagTooltip) == null
                                              ? void 0
                                              : k.effect) ?? e.effect,
                                          placement:
                                            ((d = e.tagTooltip) == null
                                              ? void 0
                                              : d.placement) ?? "bottom",
                                          "popper-class":
                                            ((r = e.tagTooltip) == null
                                              ? void 0
                                              : r.popperClass) ?? e.popperClass,
                                          "popper-style":
                                            ((I = e.tagTooltip) == null
                                              ? void 0
                                              : I.popperStyle) ?? e.popperStyle,
                                          teleported:
                                            ((J = e.tagTooltip) == null
                                              ? void 0
                                              : J.teleported) ?? e.teleported,
                                          "append-to":
                                            (($ = e.tagTooltip) == null
                                              ? void 0
                                              : $.appendTo) ?? e.appendTo,
                                          "popper-options":
                                            ((B = e.tagTooltip) == null
                                              ? void 0
                                              : B.popperOptions) ??
                                            e.popperOptions,
                                          transition:
                                            (ye = e.tagTooltip) == null
                                              ? void 0
                                              : ye.transition,
                                          "show-after":
                                            (Se = e.tagTooltip) == null
                                              ? void 0
                                              : Se.showAfter,
                                          "hide-after":
                                            (Oe = e.tagTooltip) == null
                                              ? void 0
                                              : Oe.hideAfter,
                                          "auto-close":
                                            (le = e.tagTooltip) == null
                                              ? void 0
                                              : le.autoClose,
                                          offset:
                                            (we = e.tagTooltip) == null
                                              ? void 0
                                              : we.offset,
                                        },
                                        {
                                          default: z(() => [
                                            N(
                                              "div",
                                              {
                                                ref: "collapseItemRef",
                                                class: S(
                                                  e.nsSelect.e("selected-item"),
                                                ),
                                              },
                                              [
                                                _(
                                                  c,
                                                  {
                                                    closable: !1,
                                                    size: e.collapseTagSize,
                                                    type: e.tagType,
                                                    effect: e.tagEffect,
                                                    "disable-transitions": "",
                                                    style: Le(
                                                      e.collapseTagStyle,
                                                    ),
                                                  },
                                                  {
                                                    default: z(() => [
                                                      N(
                                                        "span",
                                                        {
                                                          class: S(
                                                            e.nsSelect.e(
                                                              "tags-text",
                                                            ),
                                                          ),
                                                        },
                                                        " + " +
                                                          q(
                                                            e.states.selected
                                                              .length -
                                                              e.maxCollapseTags,
                                                          ),
                                                        3,
                                                      ),
                                                    ]),
                                                    _: 1,
                                                  },
                                                  8,
                                                  [
                                                    "size",
                                                    "type",
                                                    "effect",
                                                    "style",
                                                  ],
                                                ),
                                              ],
                                              2,
                                            ),
                                          ]),
                                          content: z(() => [
                                            N(
                                              "div",
                                              {
                                                ref: "tagMenuRef",
                                                class: S(
                                                  e.nsSelect.e("selection"),
                                                ),
                                              },
                                              [
                                                (g(!0),
                                                D(
                                                  pe,
                                                  null,
                                                  ke(
                                                    e.collapseTagList,
                                                    (L) => (
                                                      g(),
                                                      D(
                                                        "div",
                                                        {
                                                          key: e.getValueKey(L),
                                                          class: S(
                                                            e.nsSelect.e(
                                                              "selected-item",
                                                            ),
                                                          ),
                                                        },
                                                        [
                                                          _(
                                                            c,
                                                            {
                                                              class:
                                                                "in-tooltip",
                                                              closable:
                                                                !e.selectDisabled &&
                                                                !L.isDisabled,
                                                              size: e.collapseTagSize,
                                                              type: e.tagType,
                                                              effect:
                                                                e.tagEffect,
                                                              "disable-transitions":
                                                                "",
                                                              onClose: (ae) =>
                                                                e.deleteTag(
                                                                  ae,
                                                                  L,
                                                                ),
                                                            },
                                                            {
                                                              default: z(() => [
                                                                N(
                                                                  "span",
                                                                  {
                                                                    class: S(
                                                                      e.nsSelect.e(
                                                                        "tags-text",
                                                                      ),
                                                                    ),
                                                                  },
                                                                  [
                                                                    F(
                                                                      e.$slots,
                                                                      "label",
                                                                      {
                                                                        index:
                                                                          L.index,
                                                                        label:
                                                                          L.currentLabel,
                                                                        value:
                                                                          L.value,
                                                                      },
                                                                      () => [
                                                                        Ct(
                                                                          q(
                                                                            L.currentLabel,
                                                                          ),
                                                                          1,
                                                                        ),
                                                                      ],
                                                                    ),
                                                                  ],
                                                                  2,
                                                                ),
                                                              ]),
                                                              _: 2,
                                                            },
                                                            1032,
                                                            [
                                                              "closable",
                                                              "size",
                                                              "type",
                                                              "effect",
                                                              "onClose",
                                                            ],
                                                          ),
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
                                          _: 3,
                                        },
                                        8,
                                        [
                                          "disabled",
                                          "fallback-placements",
                                          "effect",
                                          "placement",
                                          "popper-class",
                                          "popper-style",
                                          "teleported",
                                          "append-to",
                                          "popper-options",
                                          "transition",
                                          "show-after",
                                          "hide-after",
                                          "auto-close",
                                          "offset",
                                        ],
                                      ))
                                    : A("v-if", !0),
                                ];
                              },
                            )
                          : A("v-if", !0),
                        N(
                          "div",
                          {
                            class: S([
                              e.nsSelect.e("selected-item"),
                              e.nsSelect.e("input-wrapper"),
                              e.nsSelect.is(
                                "hidden",
                                !e.filterable ||
                                  e.selectDisabled ||
                                  (e.multiple &&
                                    !e.states.inputValue &&
                                    !e.isFocused),
                              ),
                            ]),
                          },
                          [
                            N(
                              "input",
                              {
                                id: e.inputId,
                                ref: "inputRef",
                                value: e.states.inputValue,
                                type: "text",
                                name: e.name,
                                class: S([
                                  e.nsSelect.e("input"),
                                  e.nsSelect.is(e.selectSize),
                                ]),
                                disabled: e.selectDisabled,
                                autocomplete: e.autocomplete,
                                style: Le(e.inputStyle),
                                tabindex: e.tabindex,
                                role: "combobox",
                                readonly: !e.filterable,
                                spellcheck: "false",
                                "aria-activedescendant":
                                  ((O = e.hoverOption) == null
                                    ? void 0
                                    : O.id) || "",
                                "aria-controls": e.contentId,
                                "aria-expanded": e.dropdownMenuVisible,
                                "aria-label": e.ariaLabel,
                                "aria-autocomplete": "none",
                                "aria-haspopup": "listbox",
                                onKeydown:
                                  n[0] ||
                                  (n[0] = (...h) =>
                                    e.handleKeydown && e.handleKeydown(...h)),
                                onCompositionstart:
                                  n[1] ||
                                  (n[1] = (...h) =>
                                    e.handleCompositionStart &&
                                    e.handleCompositionStart(...h)),
                                onCompositionupdate:
                                  n[2] ||
                                  (n[2] = (...h) =>
                                    e.handleCompositionUpdate &&
                                    e.handleCompositionUpdate(...h)),
                                onCompositionend:
                                  n[3] ||
                                  (n[3] = (...h) =>
                                    e.handleCompositionEnd &&
                                    e.handleCompositionEnd(...h)),
                                onInput:
                                  n[4] ||
                                  (n[4] = (...h) =>
                                    e.onInput && e.onInput(...h)),
                                onChange:
                                  n[5] || (n[5] = ne(() => {}, ["stop"])),
                                onClick:
                                  n[6] ||
                                  (n[6] = ne(
                                    (...h) =>
                                      e.toggleMenu && e.toggleMenu(...h),
                                    ["stop"],
                                  )),
                              },
                              null,
                              46,
                              jn,
                            ),
                            e.filterable
                              ? (g(),
                                D(
                                  "span",
                                  {
                                    key: 0,
                                    ref: "calculatorRef",
                                    "aria-hidden": "true",
                                    class: S(e.nsSelect.e("input-calculator")),
                                    textContent: q(e.states.inputValue),
                                  },
                                  null,
                                  10,
                                  qn,
                                ))
                              : A("v-if", !0),
                          ],
                          2,
                        ),
                        e.shouldShowPlaceholder
                          ? (g(),
                            D(
                              "div",
                              {
                                key: 1,
                                class: S([
                                  e.nsSelect.e("selected-item"),
                                  e.nsSelect.e("placeholder"),
                                  e.nsSelect.is(
                                    "transparent",
                                    !e.hasModelValue ||
                                      (e.expanded && !e.states.inputValue),
                                  ),
                                ]),
                              },
                              [
                                e.hasModelValue
                                  ? F(
                                      e.$slots,
                                      "label",
                                      {
                                        key: 0,
                                        index: e.getOption(e.modelValue).index,
                                        label: e.currentPlaceholder,
                                        value: e.modelValue,
                                      },
                                      () => [
                                        N(
                                          "span",
                                          null,
                                          q(e.currentPlaceholder),
                                          1,
                                        ),
                                      ],
                                    )
                                  : (g(),
                                    D("span", Yn, q(e.currentPlaceholder), 1)),
                              ],
                              2,
                            ))
                          : A("v-if", !0),
                      ],
                      2,
                    ),
                    N(
                      "div",
                      { ref: "suffixRef", class: S(e.nsSelect.e("suffix")) },
                      [
                        e.iconComponent && !e.showClearBtn
                          ? (g(),
                            U(
                              w,
                              {
                                key: 0,
                                class: S([
                                  e.nsSelect.e("caret"),
                                  e.nsSelect.e("icon"),
                                  e.iconReverse,
                                ]),
                              },
                              {
                                default: z(() => [
                                  (g(), U(Qe(e.iconComponent))),
                                ]),
                                _: 1,
                              },
                              8,
                              ["class"],
                            ))
                          : A("v-if", !0),
                        e.showClearBtn && e.clearIcon
                          ? (g(),
                            U(
                              w,
                              {
                                key: 1,
                                class: S([
                                  e.nsSelect.e("caret"),
                                  e.nsSelect.e("icon"),
                                  e.nsSelect.e("clear"),
                                ]),
                                onClick: e.handleClearClick,
                              },
                              {
                                default: z(() => [(g(), U(Qe(e.clearIcon)))]),
                                _: 1,
                              },
                              8,
                              ["class", "onClick"],
                            ))
                          : A("v-if", !0),
                        e.validateState && e.validateIcon && e.needStatusIcon
                          ? (g(),
                            U(
                              w,
                              {
                                key: 2,
                                class: S([
                                  e.nsInput.e("icon"),
                                  e.nsInput.e("validateIcon"),
                                  e.nsInput.is(
                                    "loading",
                                    e.validateState === "validating",
                                  ),
                                ]),
                              },
                              {
                                default: z(() => [
                                  (g(), U(Qe(e.validateIcon))),
                                ]),
                                _: 1,
                              },
                              8,
                              ["class"],
                            ))
                          : A("v-if", !0),
                      ],
                      2,
                    ),
                  ],
                  2,
                ),
              ];
            }),
            content: z(() => [
              _(
                m,
                { ref: "menuRef" },
                {
                  default: z(() => [
                    e.$slots.header
                      ? (g(),
                        D(
                          "div",
                          {
                            key: 0,
                            class: S(e.nsSelect.be("dropdown", "header")),
                            onClick: n[8] || (n[8] = ne(() => {}, ["stop"])),
                          },
                          [F(e.$slots, "header")],
                          2,
                        ))
                      : A("v-if", !0),
                    Ne(
                      _(
                        C,
                        {
                          id: e.contentId,
                          ref: "scrollbarRef",
                          tag: "ul",
                          "wrap-class": e.nsSelect.be("dropdown", "wrap"),
                          "view-class": e.nsSelect.be("dropdown", "list"),
                          class: S([
                            e.nsSelect.is(
                              "empty",
                              e.filteredOptionsCount === 0,
                            ),
                          ]),
                          role: "listbox",
                          "aria-label": e.ariaLabel,
                          "aria-orientation": "vertical",
                          onScroll: e.popupScroll,
                          onEndReached: e.endReached,
                        },
                        {
                          default: z(() => [
                            e.showNewOption
                              ? (g(),
                                U(
                                  v,
                                  {
                                    key: 0,
                                    value: e.states.inputValue,
                                    created: !0,
                                  },
                                  null,
                                  8,
                                  ["value"],
                                ))
                              : A("v-if", !0),
                            _(T, null, {
                              default: z(() => [
                                F(e.$slots, "default", {}, () => [
                                  (g(!0),
                                  D(
                                    pe,
                                    null,
                                    ke(e.options, (O, h) => {
                                      var k;
                                      return (
                                        g(),
                                        D(
                                          pe,
                                          { key: h },
                                          [
                                            (k = e.getOptions(O)) != null &&
                                            k.length
                                              ? (g(),
                                                U(
                                                  b,
                                                  {
                                                    key: 0,
                                                    label: e.getLabel(O),
                                                    disabled: e.getDisabled(O),
                                                  },
                                                  {
                                                    default: z(() => [
                                                      (g(!0),
                                                      D(
                                                        pe,
                                                        null,
                                                        ke(
                                                          e.getOptions(O),
                                                          (d) => (
                                                            g(),
                                                            U(
                                                              v,
                                                              $e(
                                                                {
                                                                  key: e.getValue(
                                                                    d,
                                                                  ),
                                                                },
                                                                { ref_for: !0 },
                                                                e.getOptionProps(
                                                                  d,
                                                                ),
                                                              ),
                                                              null,
                                                              16,
                                                            )
                                                          ),
                                                        ),
                                                        128,
                                                      )),
                                                    ]),
                                                    _: 2,
                                                  },
                                                  1032,
                                                  ["label", "disabled"],
                                                ))
                                              : (g(),
                                                U(
                                                  v,
                                                  $e(
                                                    { key: 1, ref_for: !0 },
                                                    e.getOptionProps(O),
                                                  ),
                                                  null,
                                                  16,
                                                )),
                                          ],
                                          64,
                                        )
                                      );
                                    }),
                                    128,
                                  )),
                                ]),
                              ]),
                              _: 3,
                            }),
                          ]),
                          _: 3,
                        },
                        8,
                        [
                          "id",
                          "wrap-class",
                          "view-class",
                          "class",
                          "aria-label",
                          "onScroll",
                          "onEndReached",
                        ],
                      ),
                      [[Ye, e.states.options.size > 0 && !e.loading]],
                    ),
                    e.$slots.loading && e.loading
                      ? (g(),
                        D(
                          "div",
                          {
                            key: 1,
                            class: S(e.nsSelect.be("dropdown", "loading")),
                          },
                          [F(e.$slots, "loading")],
                          2,
                        ))
                      : e.loading || e.filteredOptionsCount === 0
                        ? (g(),
                          D(
                            "div",
                            {
                              key: 2,
                              class: S(e.nsSelect.be("dropdown", "empty")),
                            },
                            [
                              F(e.$slots, "empty", {}, () => [
                                N("span", null, q(e.emptyText), 1),
                              ]),
                            ],
                            2,
                          ))
                        : A("v-if", !0),
                    e.$slots.footer
                      ? (g(),
                        D(
                          "div",
                          {
                            key: 3,
                            class: S(e.nsSelect.be("dropdown", "footer")),
                            onClick: n[9] || (n[9] = ne(() => {}, ["stop"])),
                          },
                          [F(e.$slots, "footer")],
                          2,
                        ))
                      : A("v-if", !0),
                  ]),
                  _: 3,
                },
                512,
              ),
            ]),
            _: 3,
          },
          8,
          [
            "visible",
            "placement",
            "teleported",
            "popper-class",
            "popper-style",
            "popper-options",
            "fallback-placements",
            "effect",
            "transition",
            "persistent",
            "append-to",
            "show-arrow",
            "offset",
            "onBeforeShow",
          ],
        ),
      ],
      16,
    )),
    [[E, e.handleClickOutside, e.popperRef]],
  );
}
var Xn = Fe(Jn, [["render", Zn]]);
const sa = dn(Xn, { Option: Xe, OptionGroup: xe }),
  oa = Nt(Xe);
Nt(xe);
export { sa as E, oa as a, Tn as b, fn as c, ve as f };
