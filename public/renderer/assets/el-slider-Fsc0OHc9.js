import {
  bs as te,
  d4 as M,
  fI as ge,
  bq as ue,
  cZ as xe,
  bt as Ee,
  d5 as Le,
  bu as ee,
  dV as Ye,
  d as Be,
  by as Oe,
  bz as Me,
  H as ze,
  dY as Ue,
  dF as We,
  e2 as je,
  w as me,
  p as Ge,
  dv as De,
  o as P,
  k as H,
  s as Fe,
  y as t,
  bM as $e,
  z as J,
  bA as Ve,
  e as he,
  b as oe,
  c as re,
  dp as et,
  fc as tt,
  aa as Ae,
  j as de,
  dn as at,
  aT as lt,
  bF as nt,
  ag as rt,
  I as He,
  r as se,
  P as y,
  dr as Je,
  fV as ut,
  ds as _,
  e4 as we,
  bB as fe,
  de as Ze,
  bC as Te,
  da as pe,
  bJ as qe,
  bv as ye,
  dK as Qe,
  dD as Ne,
  ah as ke,
  dC as st,
  aR as it,
  cV as ot,
  dk as Re,
  fL as dt,
  dj as Ie,
  f as ce,
  t as ct,
  J as mt,
  al as ie,
  d3 as ft,
  dZ as vt,
  d8 as bt,
  F as Se,
  x as Ce,
} from "./index-H5P69xwE.js";
import { v as Ke } from "./index-Coii66PB.js";
const gt = Ee({
    id: { type: String, default: void 0 },
    step: { type: Number, default: 1 },
    stepStrictly: Boolean,
    max: { type: Number, default: Number.MAX_SAFE_INTEGER },
    min: { type: Number, default: Number.MIN_SAFE_INTEGER },
    modelValue: { type: [Number, null] },
    readonly: Boolean,
    disabled: { type: Boolean, default: void 0 },
    size: Le,
    controls: { type: Boolean, default: !0 },
    controlsPosition: { type: String, default: "", values: ["", "right"] },
    valueOnClear: {
      type: ee([String, Number, null]),
      validator: (e) => e === null || M(e) || ["min", "max"].includes(e),
      default: null,
    },
    name: String,
    placeholder: String,
    precision: {
      type: Number,
      validator: (e) => e >= 0 && e === Number.parseInt(`${e}`, 10),
    },
    validateEvent: { type: Boolean, default: !0 },
    ...Ye(["ariaLabel"]),
    inputmode: { type: ee(String), default: void 0 },
    align: { type: ee(String), default: "center" },
    disabledScientific: Boolean,
    formatter: { type: Function },
    parser: { type: Function },
    tabindex: { type: [String, Number], default: 0 },
  }),
  ht = {
    [xe]: (e, a) => a !== e,
    blur: (e) => e instanceof FocusEvent,
    focus: (e) => e instanceof FocusEvent,
    [ue]: (e) => M(e) || ge(e),
    [te]: (e) => M(e) || ge(e),
  },
  yt = ["aria-label"],
  Vt = ["aria-label"];
var pt = Be({
    name: "ElInputNumber",
    __name: "input-number",
    props: gt,
    emits: ht,
    setup(e, { expose: a, emit: v }) {
      const l = e,
        o = v,
        { t: s } = Oe(),
        i = Me("input-number"),
        p = se(),
        d = ze({ currentValue: l.modelValue, userInput: null }),
        { formItem: r } = Ue(),
        S = y(() => M(l.modelValue) && l.modelValue <= l.min),
        I = y(() => M(l.modelValue) && l.modelValue >= l.max),
        E = y(() => {
          const n = U(l.step);
          return pe(l.precision)
            ? Math.max(U(l.modelValue), n)
            : (n > l.precision &&
                fe(
                  "InputNumber",
                  "precision should not be less than the decimal places of step",
                ),
              l.precision);
        }),
        W = y(() => l.controls && l.controlsPosition === "right"),
        Z = We(),
        k = je(),
        A = y(() => {
          if (d.userInput !== null) return d.userInput;
          let n = d.currentValue;
          if (ge(n)) return "";
          if (M(n)) {
            if (Number.isNaN(n)) return "";
            pe(l.precision) || (n = n.toFixed(l.precision));
          }
          return n;
        }),
        L = (n, u) => {
          if ((pe(u) && (u = E.value), u === 0)) return Math.round(n);
          let m = String(n);
          const g = m.indexOf(".");
          if (g === -1 || !m.replace(".", "").split("")[g + u]) return n;
          const $ = m.length;
          return (
            m.charAt($ - 1) === "5" &&
              (m = `${m.slice(0, Math.max(0, $ - 1))}6`),
            Number.parseFloat(Number(m).toFixed(u))
          );
        },
        U = (n) => {
          if (ge(n)) return 0;
          const u = n.toString(),
            m = u.indexOf(".");
          let g = 0;
          return (m !== -1 && (g = u.length - m - 1), g);
        },
        R = (n, u = 1) =>
          M(n)
            ? n >= Number.MAX_SAFE_INTEGER && u === 1
              ? (fe(
                  "InputNumber",
                  "The value has reached the maximum safe integer limit.",
                ),
                n)
              : n <= Number.MIN_SAFE_INTEGER && u === -1
                ? (fe(
                    "InputNumber",
                    "The value has reached the minimum safe integer limit.",
                  ),
                  n)
                : L(n + l.step * u)
            : d.currentValue,
        q = (n) => {
          const u = Je(n),
            m = ut(n);
          if (l.disabledScientific && ["e", "E"].includes(m)) {
            n.preventDefault();
            return;
          }
          switch (u) {
            case _.up:
              (n.preventDefault(), B());
              break;
            case _.down:
              (n.preventDefault(), z());
              break;
          }
        },
        B = () => {
          l.readonly ||
            k.value ||
            I.value ||
            (N(R(Number(A.value) || 0)), o(ue, d.currentValue), G());
        },
        z = () => {
          l.readonly ||
            k.value ||
            S.value ||
            (N(R(Number(A.value) || 0, -1)), o(ue, d.currentValue), G());
        },
        j = (n, u) => {
          const {
            max: m,
            min: g,
            step: $,
            precision: X,
            stepStrictly: ne,
            valueOnClear: Y,
          } = l;
          m < g && Ze("InputNumber", "min should not be greater than max.");
          let w = n ? Number.parseFloat(String(n)) : Number(n);
          if (ge(n) || Number.isNaN(w)) return null;
          if (n === "") {
            if (Y === null) return null;
            w = Te(Y) ? { min: g, max: m }[Y] : Y;
          }
          return (
            ne &&
              ((w = L(Math.round(L(w / $)) * $, X)),
              w !== n && u && o("update:modelValue", w)),
            pe(X) || (w = L(w, X)),
            (w > m || w < g) &&
              ((w = w > m ? m : g), u && o("update:modelValue", w)),
            w
          );
        },
        N = (n, u = !0) => {
          var $;
          const m = d.currentValue,
            g = j(n);
          if (!u) {
            o(te, g);
            return;
          }
          ((d.userInput = null),
            !(m === g && n) &&
              (o(te, g),
              m !== g && o(xe, g, m),
              l.validateEvent &&
                (($ = r == null ? void 0 : r.validate) == null ||
                  $.call(r, "change").catch(we)),
              (d.currentValue = g)));
        },
        T = (n) => {
          d.userInput = n;
          let u = n === "" ? null : Number.parseFloat(n);
          (Number.isNaN(u) && (u = null), o(ue, u), N(u, !1));
        },
        ae = (n) => {
          const u = n !== "" ? Number.parseFloat(n) : "";
          (((M(u) && !Number.isNaN(u)) ||
            (l.formatter && Number.isNaN(u)) ||
            u === "") &&
            N(u),
            G(),
            (d.userInput = null));
        },
        b = () => {
          var n, u;
          (u = (n = p.value) == null ? void 0 : n.focus) == null || u.call(n);
        },
        V = () => {
          var n, u;
          (u = (n = p.value) == null ? void 0 : n.blur) == null || u.call(n);
        },
        C = (n) => {
          o("focus", n);
        },
        le = (n) => {
          var u, m, g;
          ((d.userInput = null),
            d.currentValue === null &&
              (u = p.value) != null &&
              u.input &&
              (p.value.input.value =
                ((m = l.formatter) == null ? void 0 : m.call(l, "")) ?? ""),
            o("blur", n),
            l.validateEvent &&
              ((g = r == null ? void 0 : r.validate) == null ||
                g.call(r, "blur").catch(we)));
        },
        G = () => {
          d.currentValue !== l.modelValue && (d.currentValue = l.modelValue);
        },
        D = (n) => {
          document.activeElement === n.target && n.preventDefault();
        };
      return (
        me(
          () => l.modelValue,
          (n, u) => {
            const m = j(n, !0);
            d.userInput === null && m !== u && (d.currentValue = m);
          },
          { immediate: !0 },
        ),
        me(
          () => l.precision,
          () => {
            d.currentValue = j(l.modelValue);
          },
        ),
        Ge(() => {
          var $;
          const { min: n, max: u, modelValue: m } = l,
            g = ($ = p.value) == null ? void 0 : $.input;
          if (
            (g.setAttribute("role", "spinbutton"),
            Number.isFinite(u)
              ? g.setAttribute("aria-valuemax", String(u))
              : g.removeAttribute("aria-valuemax"),
            Number.isFinite(n)
              ? g.setAttribute("aria-valuemin", String(n))
              : g.removeAttribute("aria-valuemin"),
            g.setAttribute(
              "aria-valuenow",
              d.currentValue || d.currentValue === 0
                ? String(d.currentValue)
                : "",
            ),
            g.setAttribute("aria-disabled", String(k.value)),
            !M(m) && m != null)
          ) {
            let X = Number(m);
            (Number.isNaN(X) && (X = null), o(te, X));
          }
          g.addEventListener("wheel", D, { passive: !1 });
        }),
        De(() => {
          var n, u;
          (u = (n = p.value) == null ? void 0 : n.input) == null ||
            u.setAttribute("aria-valuenow", `${d.currentValue ?? ""}`);
        }),
        a({ focus: b, blur: V }),
        (n, u) => (
          P(),
          H(
            "div",
            {
              class: J([
                t(i).b(),
                t(i).m(t(Z)),
                t(i).is("disabled", t(k)),
                t(i).is("without-controls", !e.controls),
                t(i).is("controls-right", W.value),
                t(i).is(e.align, !!e.align),
              ]),
              onDragstart: u[0] || (u[0] = He(() => {}, ["prevent"])),
            },
            [
              e.controls
                ? Fe(
                    (P(),
                    H(
                      "span",
                      {
                        key: 0,
                        role: "button",
                        "aria-label": t(s)("el.inputNumber.decrease"),
                        class: J([
                          t(i).e("decrease"),
                          t(i).is("disabled", S.value),
                        ]),
                        onKeydown: $e(z, ["enter"]),
                      },
                      [
                        Ve(n.$slots, "decrease-icon", {}, () => [
                          he(t(Ae), null, {
                            default: oe(() => [
                              W.value
                                ? (P(), re(t(et), { key: 0 }))
                                : (P(), re(t(tt), { key: 1 })),
                            ]),
                            _: 1,
                          }),
                        ]),
                      ],
                      42,
                      yt,
                    )),
                    [[t(Ke), z]],
                  )
                : de("v-if", !0),
              e.controls
                ? Fe(
                    (P(),
                    H(
                      "span",
                      {
                        key: 1,
                        role: "button",
                        "aria-label": t(s)("el.inputNumber.increase"),
                        class: J([
                          t(i).e("increase"),
                          t(i).is("disabled", I.value),
                        ]),
                        onKeydown: $e(B, ["enter"]),
                      },
                      [
                        Ve(n.$slots, "increase-icon", {}, () => [
                          he(t(Ae), null, {
                            default: oe(() => [
                              W.value
                                ? (P(), re(t(at), { key: 0 }))
                                : (P(), re(t(lt), { key: 1 })),
                            ]),
                            _: 1,
                          }),
                        ]),
                      ],
                      42,
                      Vt,
                    )),
                    [[t(Ke), B]],
                  )
                : de("v-if", !0),
              he(
                t(rt),
                {
                  id: e.id,
                  ref_key: "input",
                  ref: p,
                  type: e.formatter ? "text" : "number",
                  step: e.step,
                  "model-value": A.value,
                  placeholder: e.placeholder,
                  readonly: e.readonly,
                  disabled: t(k),
                  size: t(Z),
                  max: e.max,
                  min: e.min,
                  name: e.name,
                  "aria-label": e.ariaLabel,
                  "validate-event": !1,
                  inputmode: e.inputmode,
                  formatter: e.formatter,
                  parser: e.parser,
                  tabindex: e.tabindex,
                  onKeydown: q,
                  onBlur: le,
                  onFocus: C,
                  onInput: T,
                  onChange: ae,
                },
                nt({ _: 2 }, [
                  n.$slots.prefix
                    ? {
                        name: "prefix",
                        fn: oe(() => [Ve(n.$slots, "prefix")]),
                        key: "0",
                      }
                    : void 0,
                  n.$slots.suffix
                    ? {
                        name: "suffix",
                        fn: oe(() => [Ve(n.$slots, "suffix")]),
                        key: "1",
                      }
                    : void 0,
                ]),
                1032,
                [
                  "id",
                  "type",
                  "step",
                  "model-value",
                  "placeholder",
                  "readonly",
                  "disabled",
                  "size",
                  "max",
                  "min",
                  "name",
                  "aria-label",
                  "inputmode",
                  "formatter",
                  "parser",
                  "tabindex",
                ],
              ),
            ],
            34,
          )
        )
      );
    },
  }),
  St = pt;
const wt = qe(St),
  _e = Symbol("sliderContextKey"),
  Nt = Ee({
    modelValue: { type: ee([Number, Array]), default: 0 },
    id: { type: String, default: void 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: ee([Number, String]), default: 1 },
    showInput: Boolean,
    showInputControls: { type: Boolean, default: !0 },
    size: Le,
    inputSize: Le,
    showStops: Boolean,
    showTooltip: { type: Boolean, default: !0 },
    formatTooltip: { type: ee(Function), default: void 0 },
    disabled: { type: Boolean, default: void 0 },
    range: Boolean,
    vertical: Boolean,
    height: String,
    rangeStartLabel: { type: String, default: void 0 },
    rangeEndLabel: { type: String, default: void 0 },
    formatValueText: { type: ee(Function), default: void 0 },
    tooltipClass: { type: String, default: void 0 },
    placement: { type: String, values: Qe, default: "top" },
    marks: { type: ee(Object) },
    validateEvent: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !0 },
    ...Ye(["ariaLabel"]),
  }),
  Pe = (e) => M(e) || (ye(e) && e.every(M)),
  kt = { [te]: Pe, [ue]: Pe, [xe]: Pe },
  xt = (e, a, v) => {
    const l = se();
    return (
      Ge(async () => {
        (e.range
          ? (ye(e.modelValue)
              ? ((a.firstValue = Math.max(e.min, e.modelValue[0])),
                (a.secondValue = Math.min(e.max, e.modelValue[1])))
              : ((a.firstValue = e.min), (a.secondValue = e.max)),
            (a.oldValue = [a.firstValue, a.secondValue]))
          : (!M(e.modelValue) || Number.isNaN(e.modelValue)
              ? (a.firstValue = e.min)
              : (a.firstValue = Math.min(e.max, Math.max(e.min, e.modelValue))),
            (a.oldValue = a.firstValue)),
          Ne(window, "resize", v),
          await ke(),
          v());
      }),
      { sliderWrapper: l }
    );
  },
  Et = (e) => {
    const a = y(() =>
      e.marks
        ? Object.keys(e.marks)
            .map(Number.parseFloat)
            .sort((v, l) => v - l)
            .filter((v) => v <= e.max && v >= e.min)
            .map((v) => ({
              point: v,
              position: ((v - e.min) * 100) / (e.max - e.min),
              mark: e.marks[v],
            }))
        : [],
    );
    return (
      st(() => {
        if (
          (e.step === "mark" &&
            !e.marks &&
            fe("ElSlider", "marks prop must be provided when step is mark"),
          e.marks)
        ) {
          const v = Object.keys(e.marks),
            l = a.value.map((s) => s.point),
            o = v.filter((s) => {
              const i = Number.parseFloat(s);
              return Number.isNaN(i) || !l.includes(i);
            });
          o.length > 0 &&
            fe(
              "ElSlider",
              `Some marks keys are invalid (not a number or out of [min, max]): [${o.map((s) => `'${s}'`).join(", ")}] and will be ignored.`,
            );
        }
      }),
      a
    );
  },
  Bt = (e, a, v) => {
    const { formItem: l } = Ue(),
      o = it(),
      s = se(),
      i = se(),
      p = { firstButton: s, secondButton: i },
      d = je(),
      r = y(() => Math.min(a.firstValue, a.secondValue)),
      S = y(() => Math.max(a.firstValue, a.secondValue)),
      I = y(() =>
        e.range
          ? `${(100 * (S.value - r.value)) / (e.max - e.min)}%`
          : `${(100 * (a.firstValue - e.min)) / (e.max - e.min)}%`,
      ),
      E = y(() =>
        e.range ? `${(100 * (r.value - e.min)) / (e.max - e.min)}%` : "0%",
      ),
      W = y(() => (e.vertical ? { height: e.height } : {})),
      Z = y(() =>
        e.vertical
          ? { height: I.value, bottom: E.value }
          : { width: I.value, left: E.value },
      ),
      k = () => {
        o.value &&
          (a.sliderSize =
            o.value.getBoundingClientRect()[e.vertical ? "height" : "width"]);
      },
      A = (b) => {
        const V = e.min + (b * (e.max - e.min)) / 100;
        if (!e.range) return s;
        let C;
        return (
          Math.abs(r.value - V) < Math.abs(S.value - V)
            ? (C =
                a.firstValue < a.secondValue ? "firstButton" : "secondButton")
            : (C =
                a.firstValue > a.secondValue ? "firstButton" : "secondButton"),
          p[C]
        );
      },
      L = (b) => {
        const V = A(b);
        return (V.value.setPosition(b), V);
      },
      U = (b) => {
        ((a.firstValue = b ?? e.min),
          q(e.range ? [r.value, S.value] : (b ?? e.min)));
      },
      R = (b) => {
        ((a.secondValue = b), e.range && q([r.value, S.value]));
      },
      q = (b) => {
        (v(te, b), v(ue, b));
      },
      B = async () => {
        (await ke(), v(xe, e.range ? [r.value, S.value] : e.modelValue));
      },
      z = (b) => {
        var C, le, G, D;
        if (d.value || a.dragging) return;
        k();
        let V = 0;
        if (e.vertical) {
          const n =
            ((le = (C = b.touches) == null ? void 0 : C.item(0)) == null
              ? void 0
              : le.clientY) ?? b.clientY;
          V =
            ((o.value.getBoundingClientRect().bottom - n) / a.sliderSize) * 100;
        } else
          V =
            (((((D = (G = b.touches) == null ? void 0 : G.item(0)) == null
              ? void 0
              : D.clientX) ?? b.clientX) -
              o.value.getBoundingClientRect().left) /
              a.sliderSize) *
            100;
        if (!(V < 0 || V > 100)) return L(V);
      };
    return {
      elFormItem: l,
      slider: o,
      firstButton: s,
      secondButton: i,
      sliderDisabled: d,
      minValue: r,
      maxValue: S,
      runwayStyle: W,
      barStyle: Z,
      resetSize: k,
      setPosition: L,
      emitChange: B,
      onSliderWrapperPrevent: (b) => {
        var V, C;
        (((V = p.firstButton.value) != null && V.dragging) ||
          ((C = p.secondButton.value) != null && C.dragging)) &&
          b.preventDefault();
      },
      onSliderClick: (b) => {
        z(b) && B();
      },
      onSliderDown: async (b) => {
        const V = z(b);
        V && (await ke(), V.value.onButtonDown(b));
      },
      onSliderMarkerDown: (b) => {
        d.value || a.dragging || (L(b) && B());
      },
      setFirstValue: U,
      setSecondValue: R,
    };
  },
  Mt = (e, a, v, l) => ({
    stops: y(() => {
      if (!e.showStops || e.min > e.max) return [];
      if (e.step === "mark" || e.step === 0)
        return (e.step === 0 && fe("ElSlider", "step should not be 0."), []);
      const i = Math.ceil((e.max - e.min) / e.step),
        p = (100 * e.step) / (e.max - e.min),
        d = Array.from({ length: i - 1 }).map((r, S) => (S + 1) * p);
      return e.range
        ? d.filter(
            (r) =>
              r < (100 * (v.value - e.min)) / (e.max - e.min) ||
              r > (100 * (l.value - e.min)) / (e.max - e.min),
          )
        : d.filter((r) => r > (100 * (a.firstValue - e.min)) / (e.max - e.min));
    }),
    getStopStyle: (i) => (e.vertical ? { bottom: `${i}%` } : { left: `${i}%` }),
  }),
  Ct = (e, a, v, l, o, s) => {
    const i = (r) => {
        (o(te, r), o(ue, r));
      },
      p = () =>
        e.range
          ? ![v.value, l.value].every((r, S) => r === a.oldValue[S])
          : e.modelValue !== a.oldValue,
      d = () => {
        var S, I;
        e.min > e.max && Ze("Slider", "min should not be greater than max.");
        const r = e.modelValue;
        e.range && ye(r)
          ? r[1] < e.min
            ? i([e.min, e.min])
            : r[0] > e.max
              ? i([e.max, e.max])
              : r[0] < e.min
                ? i([e.min, r[1]])
                : r[1] > e.max
                  ? i([r[0], e.max])
                  : ((a.firstValue = r[0]),
                    (a.secondValue = r[1]),
                    p() &&
                      (e.validateEvent &&
                        ((S = s == null ? void 0 : s.validate) == null ||
                          S.call(s, "change").catch(we)),
                      (a.oldValue = r.slice())))
          : !e.range &&
            M(r) &&
            !Number.isNaN(r) &&
            (r < e.min
              ? i(e.min)
              : r > e.max
                ? i(e.max)
                : ((a.firstValue = r),
                  p() &&
                    (e.validateEvent &&
                      ((I = s == null ? void 0 : s.validate) == null ||
                        I.call(s, "change").catch(we)),
                    (a.oldValue = r))));
      };
    (d(),
      me(
        () => a.dragging,
        (r) => {
          r || d();
        },
      ),
      me(
        () => e.modelValue,
        (r, S) => {
          a.dragging ||
            (ye(r) &&
              ye(S) &&
              r.every((I, E) => I === S[E]) &&
              a.firstValue === r[0] &&
              a.secondValue === r[1]) ||
            d();
        },
        { deep: !0 },
      ),
      me(
        () => [e.min, e.max],
        () => {
          d();
        },
      ));
  },
  Pt = (e, a, v) => {
    const l = se(),
      o = se(!1),
      s = y(() => a.value instanceof Function);
    return {
      tooltip: l,
      tooltipVisible: o,
      formatValue: y(() => (s.value && a.value(e.modelValue)) || e.modelValue),
      displayTooltip: Re(() => {
        v.value && (o.value = !0);
      }, 50),
      hideTooltip: Re(() => {
        v.value && (o.value = !1);
      }, 50),
    };
  },
  Lt = (e, a, v) => {
    const {
        disabled: l,
        min: o,
        max: s,
        step: i,
        showTooltip: p,
        persistent: d,
        precision: r,
        sliderSize: S,
        formatTooltip: I,
        emitChange: E,
        resetSize: W,
        updateDragging: Z,
        markList: k,
      } = ot(_e),
      {
        tooltip: A,
        tooltipVisible: L,
        formatValue: U,
        displayTooltip: R,
        hideTooltip: q,
      } = Pt(e, I, p),
      B = se(),
      z = y(() => `${((e.modelValue - o.value) / (s.value - o.value)) * 100}%`),
      j = y(() => (e.vertical ? { bottom: z.value } : { left: z.value })),
      N = y(() => i.value === "mark" && k.value.length > 0),
      T = () => {
        ((a.hovering = !0), R());
      },
      ae = () => {
        ((a.hovering = !1), a.dragging || q());
      },
      b = (c) => {
        l.value ||
          (c.preventDefault(),
          X(c),
          window.addEventListener("mousemove", ne),
          window.addEventListener("touchmove", ne),
          window.addEventListener("mouseup", Y),
          window.addEventListener("touchend", Y),
          window.addEventListener("contextmenu", Y),
          B.value.focus());
      },
      V = (c) => {
        l.value ||
          ((a.newPosition =
            Number.parseFloat(z.value) + (c / (s.value - o.value)) * 100),
          w(a.newPosition),
          E());
      },
      C = (c) => {
        if (l.value || !k.value.length) return;
        const h = e.modelValue,
          x = Number.EPSILON,
          O = Math.abs(c);
        let f;
        if (c > 0) {
          const K = k.value.findIndex((F) => F.point > h + x);
          if (K !== -1) {
            const F = Math.min(K + O - 1, k.value.length - 1);
            f = k.value[F].point;
          }
        } else {
          let K = -1;
          for (let F = k.value.length - 1; F >= 0; F--)
            if (k.value[F].point < h - x) {
              K = F;
              break;
            }
          if (K !== -1) {
            const F = Math.max(K - (O - 1), 0);
            f = k.value[F].point;
          }
        }
        f !== void 0 &&
          f !== h &&
          (w(((f - o.value) / (s.value - o.value)) * 100), E());
      },
      le = () => {
        N.value ? C(-1) : M(i.value) && V(-i.value);
      },
      G = () => {
        N.value ? C(1) : M(i.value) && V(i.value);
      },
      D = () => {
        N.value ? C(-4) : M(i.value) && V(-i.value * 4);
      },
      n = () => {
        N.value ? C(4) : M(i.value) && V(i.value * 4);
      },
      u = () => {
        l.value || (w(0), E());
      },
      m = () => {
        l.value || (w(100), E());
      },
      g = (c) => {
        const h = Je(c);
        let x = !0;
        switch (h) {
          case _.left:
          case _.down:
            le();
            break;
          case _.right:
          case _.up:
            G();
            break;
          case _.home:
            u();
            break;
          case _.end:
            m();
            break;
          case _.pageDown:
            D();
            break;
          case _.pageUp:
            n();
            break;
          default:
            x = !1;
            break;
        }
        x && c.preventDefault();
      },
      $ = (c) => {
        let h, x;
        return (
          c.type.startsWith("touch")
            ? ((x = c.touches[0].clientY), (h = c.touches[0].clientX))
            : ((x = c.clientY), (h = c.clientX)),
          { clientX: h, clientY: x }
        );
      },
      X = (c) => {
        ((a.dragging = !0), (a.isClick = !0));
        const { clientX: h, clientY: x } = $(c);
        (e.vertical ? (a.startY = x) : (a.startX = h),
          (a.startPosition = Number.parseFloat(z.value)),
          (a.newPosition = a.startPosition));
      },
      ne = (c) => {
        if (a.dragging) {
          ((a.isClick = !1), R(), W());
          let h;
          const { clientX: x, clientY: O } = $(c);
          (e.vertical
            ? ((a.currentY = O),
              (h = ((a.startY - a.currentY) / S.value) * 100))
            : ((a.currentX = x),
              (h = ((a.currentX - a.startX) / S.value) * 100)),
            (a.newPosition = a.startPosition + h),
            w(a.newPosition));
        }
      },
      Y = () => {
        a.dragging &&
          (setTimeout(() => {
            ((a.dragging = !1),
              a.hovering || q(),
              a.isClick || w(a.newPosition),
              E());
          }, 0),
          window.removeEventListener("mousemove", ne),
          window.removeEventListener("touchmove", ne),
          window.removeEventListener("mouseup", Y),
          window.removeEventListener("touchend", Y),
          window.removeEventListener("contextmenu", Y));
      },
      w = async (c) => {
        if (c === null || Number.isNaN(+c)) return;
        c = dt(c, 0, 100);
        let h;
        if (i.value === "mark")
          k.value.length === 0
            ? (h = c <= 50 ? o.value : s.value)
            : (h = k.value.reduce((x, O) =>
                Math.abs(O.position - c) < Math.abs(x.position - c) ? O : x,
              ).point);
        else {
          const x = Math.floor((s.value - o.value) / i.value),
            O = ((x * i.value) / (s.value - o.value)) * 100,
            f = O + (100 - O) / 2;
          if (c < O) {
            const K = O / x,
              F = Math.round(c / K);
            h = o.value + F * i.value;
          } else c < f ? (h = o.value + x * i.value) : (h = s.value);
          h = Number.parseFloat(h.toFixed(r.value));
        }
        (h !== e.modelValue && v(te, h),
          !a.dragging &&
            e.modelValue !== a.oldValue &&
            (a.oldValue = e.modelValue),
          await ke(),
          a.dragging && R(),
          A.value.updatePopper());
      };
    return (
      me(
        () => a.dragging,
        (c) => {
          Z(c);
        },
      ),
      Ne(B, "touchstart", b, { passive: !1 }),
      {
        disabled: l,
        button: B,
        tooltip: A,
        tooltipVisible: L,
        showTooltip: p,
        persistent: d,
        wrapperStyle: j,
        formatValue: U,
        handleMouseEnter: T,
        handleMouseLeave: ae,
        onButtonDown: b,
        onKeyDown: g,
        setPosition: w,
      }
    );
  },
  Tt = Ee({
    modelValue: { type: Number, default: 0 },
    vertical: Boolean,
    tooltipClass: String,
    placement: { type: String, values: Qe, default: "top" },
  }),
  It = { [te]: (e) => M(e) },
  zt = ["tabindex"];
var Ft = Be({
    name: "ElSliderButton",
    __name: "button",
    props: Tt,
    emits: It,
    setup(e, { expose: a, emit: v }) {
      const l = e,
        o = v,
        s = Me("slider"),
        i = ze({
          hovering: !1,
          dragging: !1,
          isClick: !1,
          startX: 0,
          currentX: 0,
          startY: 0,
          currentY: 0,
          startPosition: 0,
          newPosition: 0,
          oldValue: l.modelValue,
        }),
        p = y(() => (I.value ? E.value : !1)),
        {
          disabled: d,
          button: r,
          tooltip: S,
          showTooltip: I,
          persistent: E,
          tooltipVisible: W,
          wrapperStyle: Z,
          formatValue: k,
          handleMouseEnter: A,
          handleMouseLeave: L,
          onButtonDown: U,
          onKeyDown: R,
          setPosition: q,
        } = Lt(l, i, o),
        { hovering: B, dragging: z } = Ie(i);
      return (
        a({
          onButtonDown: U,
          onKeyDown: R,
          setPosition: q,
          hovering: B,
          dragging: z,
        }),
        (j, N) => (
          P(),
          H(
            "div",
            {
              ref_key: "button",
              ref: r,
              class: J([
                t(s).e("button-wrapper"),
                { hover: t(B), dragging: t(z) },
              ]),
              style: ie(t(Z)),
              tabindex: t(d) ? void 0 : 0,
              onMouseenter: N[0] || (N[0] = (...T) => t(A) && t(A)(...T)),
              onMouseleave: N[1] || (N[1] = (...T) => t(L) && t(L)(...T)),
              onMousedown: N[2] || (N[2] = (...T) => t(U) && t(U)(...T)),
              onFocus: N[3] || (N[3] = (...T) => t(A) && t(A)(...T)),
              onBlur: N[4] || (N[4] = (...T) => t(L) && t(L)(...T)),
              onKeydown: N[5] || (N[5] = (...T) => t(R) && t(R)(...T)),
            },
            [
              he(
                t(mt),
                {
                  ref_key: "tooltip",
                  ref: S,
                  visible: t(W),
                  placement: j.placement,
                  "fallback-placements": ["top", "bottom", "right", "left"],
                  "stop-popper-mouse-event": !1,
                  "popper-class": j.tooltipClass,
                  disabled: !t(I),
                  persistent: p.value,
                },
                {
                  content: oe(() => [ce("span", null, ct(t(k)), 1)]),
                  default: oe(() => [
                    ce(
                      "div",
                      {
                        class: J([
                          t(s).e("button"),
                          { hover: t(B), dragging: t(z) },
                        ]),
                      },
                      null,
                      2,
                    ),
                  ]),
                  _: 1,
                },
                8,
                [
                  "visible",
                  "placement",
                  "popper-class",
                  "disabled",
                  "persistent",
                ],
              ),
            ],
            46,
            zt,
          )
        )
      );
    },
  }),
  Xe = Ft;
const $t = Ee({ mark: { type: ee([String, Object]), default: void 0 } });
var At = Be({
  name: "ElSliderMarker",
  props: $t,
  setup(e) {
    const a = Me("slider"),
      v = y(() => (Te(e.mark) ? e.mark : e.mark.label)),
      l = y(() => (Te(e.mark) ? void 0 : e.mark.style));
    return () =>
      ft("div", { class: a.e("marks-text"), style: l.value }, v.value);
  },
});
const Rt = ["id", "role", "aria-label", "aria-labelledby"],
  Kt = { key: 1 };
var Xt = Be({
    name: "ElSlider",
    __name: "slider",
    props: Nt,
    emits: kt,
    setup(e, { expose: a, emit: v }) {
      const l = e,
        o = v,
        s = Me("slider"),
        { t: i } = Oe(),
        p = ze({
          firstValue: 0,
          secondValue: 0,
          oldValue: 0,
          dragging: !1,
          sliderSize: 1,
        }),
        {
          elFormItem: d,
          slider: r,
          firstButton: S,
          secondButton: I,
          sliderDisabled: E,
          minValue: W,
          maxValue: Z,
          runwayStyle: k,
          barStyle: A,
          resetSize: L,
          emitChange: U,
          onSliderWrapperPrevent: R,
          onSliderClick: q,
          onSliderDown: B,
          onSliderMarkerDown: z,
          setFirstValue: j,
          setSecondValue: N,
        } = Bt(l, p, o),
        { stops: T, getStopStyle: ae } = Mt(l, p, W, Z),
        { inputId: b, isLabeledByFormItem: V } = vt(l, { formItemContext: d }),
        C = We(),
        le = y(() => l.inputSize || C.value),
        G = y(() => l.showInput && !l.range && l.step !== "mark"),
        D = y(
          () =>
            l.ariaLabel ||
            i("el.slider.defaultLabel", { min: l.min, max: l.max }),
        ),
        n = y(() =>
          l.range
            ? l.rangeStartLabel || i("el.slider.defaultRangeStartLabel")
            : D.value,
        ),
        u = y(() =>
          l.formatValueText ? l.formatValueText(c.value) : `${c.value}`,
        ),
        m = y(() => l.rangeEndLabel || i("el.slider.defaultRangeEndLabel")),
        g = y(() =>
          l.formatValueText ? l.formatValueText(h.value) : `${h.value}`,
        ),
        $ = y(() => [
          s.b(),
          s.m(C.value),
          s.is("vertical", l.vertical),
          { [s.m("with-input")]: G.value },
        ]),
        X = Et(l);
      Ct(l, p, W, Z, o, d);
      const ne = y(() => (M(l.step) ? l.step : 1)),
        Y = y(() => {
          const f = M(l.step) ? l.step : 1,
            K = [l.min, l.max, f].map((F) => {
              const ve = `${F}`.split(".")[1];
              return ve ? ve.length : 0;
            });
          return Math.max.apply(null, K);
        }),
        { sliderWrapper: w } = xt(l, p, L),
        { firstValue: c, secondValue: h, sliderSize: x } = Ie(p),
        O = (f) => {
          p.dragging = f;
        };
      return (
        Ne(w, "touchstart", R, { passive: !1 }),
        Ne(w, "touchmove", R, { passive: !1 }),
        bt(_e, {
          ...Ie(l),
          sliderSize: x,
          disabled: E,
          precision: Y,
          markList: X,
          emitChange: U,
          resetSize: L,
          updateDragging: O,
        }),
        a({ onSliderClick: q }),
        (f, K) => {
          var F, ve;
          return (
            P(),
            H(
              "div",
              {
                id: f.range ? t(b) : void 0,
                ref_key: "sliderWrapper",
                ref: w,
                class: J($.value),
                role: f.range ? "group" : void 0,
                "aria-label": f.range && !t(V) ? D.value : void 0,
                "aria-labelledby":
                  f.range && t(V)
                    ? (F = t(d)) == null
                      ? void 0
                      : F.labelId
                    : void 0,
              },
              [
                ce(
                  "div",
                  {
                    ref_key: "slider",
                    ref: r,
                    class: J([
                      t(s).e("runway"),
                      { "show-input": G.value },
                      t(s).is("disabled", t(E)),
                    ]),
                    style: ie(t(k)),
                    onMousedown: K[0] || (K[0] = (...Q) => t(B) && t(B)(...Q)),
                    onTouchstartPassive:
                      K[1] || (K[1] = (...Q) => t(B) && t(B)(...Q)),
                  },
                  [
                    ce(
                      "div",
                      { class: J(t(s).e("bar")), style: ie(t(A)) },
                      null,
                      6,
                    ),
                    he(
                      Xe,
                      {
                        id: f.range ? void 0 : t(b),
                        ref_key: "firstButton",
                        ref: S,
                        "model-value": t(c),
                        vertical: f.vertical,
                        "tooltip-class": f.tooltipClass,
                        placement: f.placement,
                        role: "slider",
                        "aria-label": f.range || !t(V) ? n.value : void 0,
                        "aria-labelledby":
                          !f.range && t(V)
                            ? (ve = t(d)) == null
                              ? void 0
                              : ve.labelId
                            : void 0,
                        "aria-valuemin": f.min,
                        "aria-valuemax": f.range ? t(h) : f.max,
                        "aria-valuenow": t(c),
                        "aria-valuetext": u.value,
                        "aria-orientation": f.vertical
                          ? "vertical"
                          : "horizontal",
                        "aria-disabled": t(E),
                        "onUpdate:modelValue": t(j),
                      },
                      null,
                      8,
                      [
                        "id",
                        "model-value",
                        "vertical",
                        "tooltip-class",
                        "placement",
                        "aria-label",
                        "aria-labelledby",
                        "aria-valuemin",
                        "aria-valuemax",
                        "aria-valuenow",
                        "aria-valuetext",
                        "aria-orientation",
                        "aria-disabled",
                        "onUpdate:modelValue",
                      ],
                    ),
                    f.range
                      ? (P(),
                        re(
                          Xe,
                          {
                            key: 0,
                            ref_key: "secondButton",
                            ref: I,
                            "model-value": t(h),
                            vertical: f.vertical,
                            "tooltip-class": f.tooltipClass,
                            placement: f.placement,
                            role: "slider",
                            "aria-label": m.value,
                            "aria-valuemin": t(c),
                            "aria-valuemax": f.max,
                            "aria-valuenow": t(h),
                            "aria-valuetext": g.value,
                            "aria-orientation": f.vertical
                              ? "vertical"
                              : "horizontal",
                            "aria-disabled": t(E),
                            "onUpdate:modelValue": t(N),
                          },
                          null,
                          8,
                          [
                            "model-value",
                            "vertical",
                            "tooltip-class",
                            "placement",
                            "aria-label",
                            "aria-valuemin",
                            "aria-valuemax",
                            "aria-valuenow",
                            "aria-valuetext",
                            "aria-orientation",
                            "aria-disabled",
                            "onUpdate:modelValue",
                          ],
                        ))
                      : de("v-if", !0),
                    f.showStops
                      ? (P(),
                        H("div", Kt, [
                          (P(!0),
                          H(
                            Se,
                            null,
                            Ce(
                              t(T),
                              (Q, be) => (
                                P(),
                                H(
                                  "div",
                                  {
                                    key: be,
                                    class: J(t(s).e("stop")),
                                    style: ie(t(ae)(Q)),
                                  },
                                  null,
                                  6,
                                )
                              ),
                            ),
                            128,
                          )),
                        ]))
                      : de("v-if", !0),
                    t(X).length > 0
                      ? (P(),
                        H(
                          Se,
                          { key: 2 },
                          [
                            ce("div", null, [
                              (P(!0),
                              H(
                                Se,
                                null,
                                Ce(
                                  t(X),
                                  (Q, be) => (
                                    P(),
                                    H(
                                      "div",
                                      {
                                        key: be,
                                        style: ie(t(ae)(Q.position)),
                                        class: J([
                                          t(s).e("stop"),
                                          t(s).e("marks-stop"),
                                        ]),
                                      },
                                      null,
                                      6,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ]),
                            ce(
                              "div",
                              { class: J(t(s).e("marks")) },
                              [
                                (P(!0),
                                H(
                                  Se,
                                  null,
                                  Ce(
                                    t(X),
                                    (Q, be) => (
                                      P(),
                                      re(
                                        t(At),
                                        {
                                          key: be,
                                          mark: Q.mark,
                                          style: ie(t(ae)(Q.position)),
                                          onMousedown: He(
                                            (Ot) => t(z)(Q.position),
                                            ["stop"],
                                          ),
                                        },
                                        null,
                                        8,
                                        ["mark", "style", "onMousedown"],
                                      )
                                    ),
                                  ),
                                  128,
                                )),
                              ],
                              2,
                            ),
                          ],
                          64,
                        ))
                      : de("v-if", !0),
                  ],
                  38,
                ),
                G.value
                  ? (P(),
                    re(
                      t(wt),
                      {
                        key: 0,
                        ref: "input",
                        "model-value": t(c),
                        class: J(t(s).e("input")),
                        step: ne.value,
                        disabled: t(E),
                        controls: f.showInputControls,
                        min: f.min,
                        max: f.max,
                        precision: Y.value,
                        size: le.value,
                        "onUpdate:modelValue": t(j),
                        onChange: t(U),
                      },
                      null,
                      8,
                      [
                        "model-value",
                        "class",
                        "step",
                        "disabled",
                        "controls",
                        "min",
                        "max",
                        "precision",
                        "size",
                        "onUpdate:modelValue",
                        "onChange",
                      ],
                    ))
                  : de("v-if", !0),
              ],
              10,
              Rt,
            )
          );
        }
      );
    },
  }),
  Yt = Xt;
const jt = qe(Yt);
export { jt as E };
