import {
  bq as B,
  dd as S,
  bC as C,
  d4 as P,
  cZ as A,
  bs as $,
  bt as W,
  cU as V,
  g3 as Y,
  dV as Q,
  bu as X,
  d as p,
  dY as _,
  dF as ee,
  bz as ae,
  dZ as te,
  e2 as ie,
  P as r,
  r as ne,
  w as M,
  bB as K,
  e4 as ce,
  p as le,
  o as a,
  k as v,
  f as x,
  bM as se,
  y as i,
  z as d,
  bA as y,
  c as o,
  b as f,
  aH as k,
  aa as h,
  j as s,
  t as T,
  e as oe,
  dH as ue,
  al as ve,
  I as de,
  aR as re,
  dL as fe,
  ah as he,
  g4 as L,
  de as be,
  bJ as me,
} from "./index-H5P69xwE.js";
const ye = W({
    modelValue: { type: [Boolean, String, Number], default: !1 },
    disabled: { type: Boolean, default: void 0 },
    loading: Boolean,
    size: { type: String, validator: Y },
    width: { type: [String, Number], default: "" },
    inlinePrompt: Boolean,
    inactiveActionIcon: { type: V },
    activeActionIcon: { type: V },
    activeIcon: { type: V },
    inactiveIcon: { type: V },
    activeText: { type: String, default: "" },
    inactiveText: { type: String, default: "" },
    activeValue: { type: [Boolean, String, Number], default: !0 },
    inactiveValue: { type: [Boolean, String, Number], default: !1 },
    name: { type: String, default: "" },
    validateEvent: { type: Boolean, default: !0 },
    beforeChange: { type: X(Function) },
    id: String,
    tabindex: { type: [String, Number] },
    ...Q(["ariaLabel"]),
  }),
  ke = {
    [$]: (e) => S(e) || C(e) || P(e),
    [A]: (e) => S(e) || C(e) || P(e),
    [B]: (e) => S(e) || C(e) || P(e),
  },
  ge = [
    "id",
    "aria-checked",
    "aria-disabled",
    "aria-label",
    "name",
    "true-value",
    "false-value",
    "disabled",
    "tabindex",
  ],
  Ie = ["aria-hidden"],
  we = { key: 1 },
  Ve = { key: 1 },
  Te = ["aria-hidden"],
  E = "ElSwitch";
var Ee = p({
    name: E,
    __name: "switch",
    props: ye,
    emits: ke,
    setup(e, { expose: O, emit: U }) {
      const c = e,
        b = U,
        { formItem: m } = _(),
        H = ee(),
        n = ae("switch"),
        { inputId: R } = te(c, { formItemContext: m }),
        I = ie(
          r(() => {
            if (c.loading) return !0;
          }),
        ),
        z = ne(c.modelValue !== !1),
        g = re(),
        Z = r(() => [
          n.b(),
          n.m(H.value),
          n.is("disabled", I.value),
          n.is("checked", l.value),
        ]),
        j = r(() => [
          n.e("label"),
          n.em("label", "left"),
          n.is("active", !l.value),
        ]),
        q = r(() => [
          n.e("label"),
          n.em("label", "right"),
          n.is("active", l.value),
        ]),
        G = r(() => ({ width: fe(c.width) }));
      M(
        () => c.modelValue,
        () => {
          z.value = !0;
        },
      );
      const D = r(() => (z.value ? c.modelValue : !1)),
        l = r(() => D.value === c.activeValue);
      ([c.activeValue, c.inactiveValue].includes(D.value) ||
        (K(E, "model-value must be active-value or inactive-value"),
        b($, c.inactiveValue),
        b(A, c.inactiveValue),
        b(B, c.inactiveValue)),
        M(l, (t) => {
          var u;
          ((g.value.checked = t),
            c.validateEvent &&
              ((u = m == null ? void 0 : m.validate) == null ||
                u.call(m, "change").catch(ce)));
        }));
      const w = () => {
          const t = l.value ? c.inactiveValue : c.activeValue;
          (b($, t),
            b(A, t),
            b(B, t),
            he(() => {
              g.value.checked = l.value;
            }));
        },
        F = () => {
          if (I.value) return;
          const { beforeChange: t } = c;
          if (!t) {
            w();
            return;
          }
          const u = t();
          ([L(u), S(u)].includes(!0) ||
            be(
              E,
              "beforeChange must return type `Promise<boolean>` or `boolean`",
            ),
            L(u)
              ? u
                  .then((N) => {
                    N && w();
                  })
                  .catch((N) => {
                    K(E, `some error occurred: ${N}`);
                  })
              : u && w());
        },
        J = () => {
          var t, u;
          (u = (t = g.value) == null ? void 0 : t.focus) == null || u.call(t);
        };
      return (
        le(() => {
          g.value.checked = l.value;
        }),
        O({ focus: J, checked: l }),
        (t, u) => (
          a(),
          v(
            "div",
            { class: d(Z.value), onClick: de(F, ["prevent"]) },
            [
              x(
                "input",
                {
                  id: i(R),
                  ref_key: "input",
                  ref: g,
                  class: d(i(n).e("input")),
                  type: "checkbox",
                  role: "switch",
                  "aria-checked": l.value,
                  "aria-disabled": i(I),
                  "aria-label": e.ariaLabel,
                  name: e.name,
                  "true-value": e.activeValue,
                  "false-value": e.inactiveValue,
                  disabled: i(I),
                  tabindex: e.tabindex,
                  onChange: w,
                  onKeydown: se(F, ["enter"]),
                },
                null,
                42,
                ge,
              ),
              !e.inlinePrompt &&
              (e.inactiveIcon || e.inactiveText || t.$slots.inactive)
                ? (a(),
                  v(
                    "span",
                    { key: 0, class: d(j.value) },
                    [
                      y(t.$slots, "inactive", {}, () => [
                        e.inactiveIcon
                          ? (a(),
                            o(
                              i(h),
                              { key: 0 },
                              {
                                default: f(() => [(a(), o(k(e.inactiveIcon)))]),
                                _: 1,
                              },
                            ))
                          : s("v-if", !0),
                        !e.inactiveIcon && e.inactiveText
                          ? (a(),
                            v(
                              "span",
                              { key: 1, "aria-hidden": l.value },
                              T(e.inactiveText),
                              9,
                              Ie,
                            ))
                          : s("v-if", !0),
                      ]),
                    ],
                    2,
                  ))
                : s("v-if", !0),
              x(
                "span",
                { class: d(i(n).e("core")), style: ve(G.value) },
                [
                  e.inlinePrompt
                    ? (a(),
                      v(
                        "div",
                        { key: 0, class: d(i(n).e("inner")) },
                        [
                          l.value
                            ? (a(),
                              v(
                                "div",
                                { key: 1, class: d(i(n).e("inner-wrapper")) },
                                [
                                  y(t.$slots, "active", {}, () => [
                                    e.activeIcon
                                      ? (a(),
                                        o(
                                          i(h),
                                          { key: 0 },
                                          {
                                            default: f(() => [
                                              (a(), o(k(e.activeIcon))),
                                            ]),
                                            _: 1,
                                          },
                                        ))
                                      : s("v-if", !0),
                                    !e.activeIcon && e.activeText
                                      ? (a(), v("span", Ve, T(e.activeText), 1))
                                      : s("v-if", !0),
                                  ]),
                                ],
                                2,
                              ))
                            : (a(),
                              v(
                                "div",
                                { key: 0, class: d(i(n).e("inner-wrapper")) },
                                [
                                  y(t.$slots, "inactive", {}, () => [
                                    e.inactiveIcon
                                      ? (a(),
                                        o(
                                          i(h),
                                          { key: 0 },
                                          {
                                            default: f(() => [
                                              (a(), o(k(e.inactiveIcon))),
                                            ]),
                                            _: 1,
                                          },
                                        ))
                                      : s("v-if", !0),
                                    !e.inactiveIcon && e.inactiveText
                                      ? (a(),
                                        v("span", we, T(e.inactiveText), 1))
                                      : s("v-if", !0),
                                  ]),
                                ],
                                2,
                              )),
                        ],
                        2,
                      ))
                    : s("v-if", !0),
                  x(
                    "div",
                    { class: d(i(n).e("action")) },
                    [
                      e.loading
                        ? (a(),
                          o(
                            i(h),
                            { key: 0, class: d(i(n).is("loading")) },
                            { default: f(() => [oe(i(ue))]), _: 1 },
                            8,
                            ["class"],
                          ))
                        : l.value
                          ? y(t.$slots, "active-action", { key: 1 }, () => [
                              e.activeActionIcon
                                ? (a(),
                                  o(
                                    i(h),
                                    { key: 0 },
                                    {
                                      default: f(() => [
                                        (a(), o(k(e.activeActionIcon))),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : s("v-if", !0),
                            ])
                          : l.value
                            ? s("v-if", !0)
                            : y(t.$slots, "inactive-action", { key: 2 }, () => [
                                e.inactiveActionIcon
                                  ? (a(),
                                    o(
                                      i(h),
                                      { key: 0 },
                                      {
                                        default: f(() => [
                                          (a(), o(k(e.inactiveActionIcon))),
                                        ]),
                                        _: 1,
                                      },
                                    ))
                                  : s("v-if", !0),
                              ]),
                    ],
                    2,
                  ),
                ],
                6,
              ),
              !e.inlinePrompt &&
              (e.activeIcon || e.activeText || t.$slots.active)
                ? (a(),
                  v(
                    "span",
                    { key: 1, class: d(q.value) },
                    [
                      y(t.$slots, "active", {}, () => [
                        e.activeIcon
                          ? (a(),
                            o(
                              i(h),
                              { key: 0 },
                              {
                                default: f(() => [(a(), o(k(e.activeIcon)))]),
                                _: 1,
                              },
                            ))
                          : s("v-if", !0),
                        !e.activeIcon && e.activeText
                          ? (a(),
                            v(
                              "span",
                              { key: 1, "aria-hidden": !l.value },
                              T(e.activeText),
                              9,
                              Te,
                            ))
                          : s("v-if", !0),
                      ]),
                    ],
                    2,
                  ))
                : s("v-if", !0),
            ],
            2,
          )
        )
      );
    },
  }),
  Se = Ee;
const Ce = me(Se);
export { Ce as E };
