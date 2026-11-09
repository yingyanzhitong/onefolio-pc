import {
  fw as oe,
  gb as $,
  fu as A,
  cN as le,
  gc as se,
  cS as ne,
  cF as re,
  gd as ie,
  ge as ue,
  cZ as N,
  bC as L,
  d4 as x,
  dd as h,
  bs as T,
  bt as R,
  d5 as G,
  dV as de,
  bu as z,
  cV as ce,
  dF as fe,
  P as m,
  e2 as be,
  d2 as ve,
  dq as D,
  r as I,
  d as k,
  bz as w,
  o as B,
  k as V,
  f as S,
  s as K,
  gf as M,
  y as a,
  I as C,
  z as y,
  aU as U,
  bA as F,
  m as q,
  t as H,
  ah as Y,
  al as pe,
  fB as me,
  dY as ge,
  dZ as ye,
  p as _e,
  d8 as Ee,
  H as Se,
  dj as Be,
  w as Pe,
  cY as Ve,
  e4 as Ce,
  F as Re,
  x as Ie,
  c as Ne,
  bI as ke,
  aH as we,
  dJ as j,
  bJ as Fe,
} from "./index-H5P69xwE.js";
function Oe(e, l, o) {
  var s = -1,
    t = e.length;
  (l < 0 && (l = -l > t ? 0 : t + l),
    (o = o > t ? t : o),
    o < 0 && (o += t),
    (t = l > o ? 0 : (o - l) >>> 0),
    (l >>>= 0));
  for (var r = Array(t); ++s < t;) r[s] = e[s + l];
  return r;
}
function Ae(e) {
  var l = e == null ? 0 : e.length;
  return l ? e[l - 1] : void 0;
}
function Le(e, l) {
  return l.length < 2 ? e : oe(e, Oe(l, 0, -1));
}
var xe = Object.prototype,
  he = xe.hasOwnProperty;
function ze(e, l) {
  l = $(l, e);
  var o = -1,
    s = l.length;
  if (!s) return !0;
  for (; ++o < s;) {
    var t = A(l[o]);
    if (
      (t === "__proto__" && !he.call(e, "__proto__")) ||
      ((t === "constructor" || t === "prototype") && o < s - 1)
    )
      return !1;
  }
  var r = Le(e, l);
  return r == null || delete r[A(Ae(l))];
}
function De(e) {
  return le(e) ? void 0 : e;
}
var $e = 1,
  Te = 2,
  Ge = 4,
  Ke = se(function (e, l) {
    var o = {};
    if (e == null) return o;
    var s = !1;
    ((l = ne(l, function (r) {
      return ((r = $(r, e)), s || (s = r.length > 1), r);
    })),
      re(e, ie(e), o),
      s && (o = ue(o, $e | Te | Ge, De)));
    for (var t = l.length; t--;) ze(o, l[t]);
    return o;
  });
const J = R({
    modelValue: { type: [String, Number, Boolean], default: void 0 },
    size: G,
    disabled: { type: Boolean, default: void 0 },
    label: { type: [String, Number, Boolean], default: void 0 },
    value: { type: [String, Number, Boolean], default: void 0 },
    name: { type: String, default: void 0 },
  }),
  Me = R({ ...J, border: Boolean }),
  Z = { [T]: (e) => L(e) || x(e) || h(e), [N]: (e) => L(e) || x(e) || h(e) },
  Q = Symbol("radioGroupKey"),
  Ue = R({ ...J }),
  W = { label: "label", value: "value", disabled: "disabled" },
  qe = R({
    id: { type: String, default: void 0 },
    size: G,
    disabled: { type: Boolean, default: void 0 },
    modelValue: { type: [String, Number, Boolean], default: void 0 },
    fill: { type: String, default: "" },
    textColor: { type: String, default: "" },
    name: { type: String, default: void 0 },
    validateEvent: { type: Boolean, default: !0 },
    options: { type: z(Array) },
    props: { type: z(Object), default: () => W },
    type: { type: String, values: ["radio", "button"], default: "radio" },
    ...de(["ariaLabel"]),
  }),
  He = Z,
  X = (e, l) => {
    const o = I(),
      s = ce(Q, void 0),
      t = m(() => !!s),
      r = m(() => (D(e.value) ? e.label : e.value)),
      g = m({
        get() {
          return t.value ? s.modelValue : e.modelValue;
        },
        set(p) {
          (t.value ? s.changeEvent(p) : l && l("update:modelValue", p),
            (o.value.checked = e.modelValue === r.value));
        },
      }),
      i = fe(m(() => (s == null ? void 0 : s.size))),
      n = be(m(() => (s == null ? void 0 : s.disabled))),
      b = I(!1),
      f = m(() => (n.value || (t.value && g.value !== r.value) ? -1 : 0));
    return (
      ve(
        {
          from: "label act as value",
          replacement: "value",
          version: "3.0.0",
          scope: "el-radio",
          ref: "https://element-plus.org/en-US/component/radio.html",
        },
        m(() => t.value && D(e.value)),
      ),
      {
        radioRef: o,
        isGroup: t,
        radioGroup: s,
        focus: b,
        size: i,
        disabled: n,
        tabIndex: f,
        modelValue: g,
        actualValue: r,
      }
    );
  },
  Ye = ["value", "name", "disabled", "checked"];
var je = k({
    name: "ElRadio",
    __name: "radio",
    props: Me,
    emits: Z,
    setup(e, { emit: l }) {
      const o = e,
        s = l,
        t = w("radio"),
        {
          radioRef: r,
          radioGroup: g,
          focus: i,
          size: n,
          disabled: b,
          modelValue: f,
          actualValue: p,
        } = X(o, s);
      function c() {
        Y(() => s(N, f.value));
      }
      return (_, d) => {
        var u;
        return (
          B(),
          V(
            "label",
            {
              class: y([
                a(t).b(),
                a(t).is("disabled", a(b)),
                a(t).is("focus", a(i)),
                a(t).is("bordered", e.border),
                a(t).is("checked", a(f) === a(p)),
                a(t).m(a(n)),
              ]),
            },
            [
              S(
                "span",
                {
                  class: y([
                    a(t).e("input"),
                    a(t).is("disabled", a(b)),
                    a(t).is("checked", a(f) === a(p)),
                  ]),
                },
                [
                  K(
                    S(
                      "input",
                      {
                        ref_key: "radioRef",
                        ref: r,
                        "onUpdate:modelValue":
                          d[0] || (d[0] = (v) => (U(f) ? (f.value = v) : null)),
                        class: y(a(t).e("original")),
                        value: a(p),
                        name: e.name || ((u = a(g)) == null ? void 0 : u.name),
                        disabled: a(b),
                        checked: a(f) === a(p),
                        type: "radio",
                        onFocus: d[1] || (d[1] = (v) => (i.value = !0)),
                        onBlur: d[2] || (d[2] = (v) => (i.value = !1)),
                        onChange: c,
                        onClick: d[3] || (d[3] = C(() => {}, ["stop"])),
                      },
                      null,
                      42,
                      Ye,
                    ),
                    [[M, a(f)]],
                  ),
                  S("span", { class: y(a(t).e("inner")) }, null, 2),
                ],
                2,
              ),
              S(
                "span",
                {
                  class: y(a(t).e("label")),
                  onKeydown: d[4] || (d[4] = C(() => {}, ["stop"])),
                },
                [F(_.$slots, "default", {}, () => [q(H(e.label), 1)])],
                34,
              ),
            ],
            2,
          )
        );
      };
    },
  }),
  ee = je;
const Je = ["value", "name", "disabled"];
var Ze = k({
    name: "ElRadioButton",
    __name: "radio-button",
    props: Ue,
    setup(e) {
      const l = e,
        o = w("radio"),
        {
          radioRef: s,
          focus: t,
          size: r,
          disabled: g,
          modelValue: i,
          radioGroup: n,
          actualValue: b,
        } = X(l),
        f = m(() => ({
          backgroundColor: (n == null ? void 0 : n.fill) || "",
          borderColor: (n == null ? void 0 : n.fill) || "",
          boxShadow: n != null && n.fill ? `-1px 0 0 0 ${n.fill}` : "",
          color: (n == null ? void 0 : n.textColor) || "",
        }));
      return (p, c) => {
        var _;
        return (
          B(),
          V(
            "label",
            {
              class: y([
                a(o).b("button"),
                a(o).is("active", a(i) === a(b)),
                a(o).is("disabled", a(g)),
                a(o).is("focus", a(t)),
                a(o).bm("button", a(r)),
              ]),
            },
            [
              K(
                S(
                  "input",
                  {
                    ref_key: "radioRef",
                    ref: s,
                    "onUpdate:modelValue":
                      c[0] || (c[0] = (d) => (U(i) ? (i.value = d) : null)),
                    class: y(a(o).be("button", "original-radio")),
                    value: a(b),
                    type: "radio",
                    name: e.name || ((_ = a(n)) == null ? void 0 : _.name),
                    disabled: a(g),
                    onFocus: c[1] || (c[1] = (d) => (t.value = !0)),
                    onBlur: c[2] || (c[2] = (d) => (t.value = !1)),
                    onClick: c[3] || (c[3] = C(() => {}, ["stop"])),
                  },
                  null,
                  42,
                  Je,
                ),
                [[M, a(i)]],
              ),
              S(
                "span",
                {
                  class: y(a(o).be("button", "inner")),
                  style: pe(a(i) === a(b) ? f.value : {}),
                  onKeydown: c[4] || (c[4] = C(() => {}, ["stop"])),
                },
                [F(p.$slots, "default", {}, () => [q(H(e.label), 1)])],
                38,
              ),
            ],
            2,
          )
        );
      };
    },
  }),
  O = Ze;
const Qe = ["id", "aria-label", "aria-labelledby"];
var We = k({
    name: "ElRadioGroup",
    __name: "radio-group",
    props: qe,
    emits: He,
    setup(e, { emit: l }) {
      const o = e,
        s = l,
        t = w("radio"),
        r = me(),
        g = I(),
        { formItem: i } = ge(),
        { inputId: n, isLabeledByFormItem: b } = ye(o, { formItemContext: i }),
        f = (u) => {
          (s(T, u), Y(() => s(N, u)));
        };
      _e(() => {
        const u = g.value.querySelectorAll("[type=radio]"),
          v = u[0];
        !Array.from(u).some((E) => E.checked) && v && (v.tabIndex = 0);
      });
      const p = m(() => o.name || r.value),
        c = m(() => ({ ...W, ...o.props })),
        _ = (u) => {
          const { label: v, value: E, disabled: P } = c.value,
            te = { label: u[v], value: u[E], disabled: u[P] };
          return { ...Ke(u, [v, E, P]), ...te };
        },
        d = m(() => (o.type === "button" ? O : ee));
      return (
        Ee(Q, Se({ ...Be(o), changeEvent: f, name: p })),
        Pe(
          () => o.modelValue,
          (u, v) => {
            o.validateEvent &&
              !Ve(u, v) &&
              (i == null || i.validate("change").catch(Ce));
          },
        ),
        (u, v) => (
          B(),
          V(
            "div",
            {
              id: a(n),
              ref_key: "radioGroupRef",
              ref: g,
              class: y(a(t).b("group")),
              role: "radiogroup",
              "aria-label": a(b) ? void 0 : e.ariaLabel || "radio-group",
              "aria-labelledby": a(b) ? a(i).labelId : void 0,
            },
            [
              F(u.$slots, "default", {}, () => [
                (B(!0),
                V(
                  Re,
                  null,
                  Ie(
                    e.options,
                    (E, P) => (
                      B(),
                      Ne(
                        we(d.value),
                        ke({ key: P }, { ref_for: !0 }, _(E)),
                        null,
                        16,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
            ],
            10,
            Qe,
          )
        )
      );
    },
  }),
  ae = We;
const ea = Fe(ee, { RadioButton: O, RadioGroup: ae }),
  aa = j(ae);
j(O);
export { aa as E, ea as a, Ke as o };
