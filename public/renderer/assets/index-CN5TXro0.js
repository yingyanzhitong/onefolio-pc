import {
  dd as T,
  bt as R,
  dm as r,
  fm as d,
  fn as f,
  d as x,
  bz as U,
  o as v,
  c as $,
  b,
  bA as g,
  j as m,
  k as K,
  z as V,
  y as c,
  t as y,
  m as z,
  bI as D,
  J as I,
  P as s,
  r as L,
  dL as O,
  bJ as H,
  fo as J,
} from "./index-H5P69xwE.js";
const j = R({
    trigger: f.trigger,
    triggerKeys: f.triggerKeys,
    placement: d.placement,
    disabled: f.disabled,
    visible: r.visible,
    transition: r.transition,
    popperOptions: d.popperOptions,
    tabindex: d.tabindex,
    content: r.content,
    popperStyle: r.popperStyle,
    popperClass: r.popperClass,
    enterable: { ...r.enterable, default: !0 },
    effect: { ...r.effect, default: "light" },
    teleported: r.teleported,
    appendTo: r.appendTo,
    title: String,
    width: { type: [String, Number], default: 150 },
    offset: { type: Number, default: void 0 },
    showAfter: { type: Number, default: 0 },
    hideAfter: { type: Number, default: 200 },
    autoClose: { type: Number, default: 0 },
    showArrow: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !0 },
    "onUpdate:visible": { type: Function },
  }),
  F = {
    "update:visible": (e) => T(e),
    "before-enter": () => !0,
    "before-leave": () => !0,
    "after-enter": () => !0,
    "after-leave": () => !0,
  },
  q = "onUpdate:visible";
var G = x({
    name: "ElPopover",
    __name: "popover",
    props: j,
    emits: F,
    setup(e, { expose: a, emit: i }) {
      const o = e,
        n = i,
        w = s(() => o[q]),
        l = U("popover"),
        p = L(),
        E = s(() => {
          var t;
          return (t = c(p)) == null ? void 0 : t.popperRef;
        }),
        P = s(() => [{ width: O(o.width) }, o.popperStyle]),
        k = s(() => [l.b(), o.popperClass, { [l.m("plain")]: !!o.content }]),
        C = s(() => o.transition === `${l.namespace.value}-fade-in-linear`),
        u = () => {
          var t;
          (t = p.value) == null || t.hide();
        },
        S = () => {
          n("before-enter");
        },
        A = () => {
          n("before-leave");
        },
        B = () => {
          n("after-enter");
        },
        N = () => {
          (n("update:visible", !1), n("after-leave"));
        };
      return (
        a({ popperRef: E, hide: u }),
        (t, Y) => (
          v(),
          $(
            c(I),
            D({ ref_key: "tooltipRef", ref: p }, t.$attrs, {
              trigger: e.trigger,
              "trigger-keys": e.triggerKeys,
              placement: e.placement,
              disabled: e.disabled,
              visible: e.visible,
              transition: e.transition,
              "popper-options": e.popperOptions,
              tabindex: e.tabindex,
              content: e.content,
              offset: e.offset,
              "show-after": e.showAfter,
              "hide-after": e.hideAfter,
              "auto-close": e.autoClose,
              "show-arrow": e.showArrow,
              "aria-label": e.title,
              effect: e.effect,
              enterable: e.enterable,
              "popper-class": k.value,
              "popper-style": P.value,
              teleported: e.teleported,
              "append-to": e.appendTo,
              persistent: e.persistent,
              "gpu-acceleration": C.value,
              "onUpdate:visible": w.value,
              onBeforeShow: S,
              onBeforeHide: A,
              onShow: B,
              onHide: N,
            }),
            {
              content: b(() => [
                e.title
                  ? (v(),
                    K(
                      "div",
                      { key: 0, class: V(c(l).e("title")), role: "title" },
                      y(e.title),
                      3,
                    ))
                  : m("v-if", !0),
                g(t.$slots, "default", { hide: u }, () => [z(y(e.content), 1)]),
              ]),
              default: b(() => [
                t.$slots.reference
                  ? g(t.$slots, "reference", { key: 0 })
                  : m("v-if", !0),
              ]),
              _: 3,
            },
            16,
            [
              "trigger",
              "trigger-keys",
              "placement",
              "disabled",
              "visible",
              "transition",
              "popper-options",
              "tabindex",
              "content",
              "offset",
              "show-after",
              "hide-after",
              "auto-close",
              "show-arrow",
              "aria-label",
              "effect",
              "enterable",
              "popper-class",
              "popper-style",
              "teleported",
              "append-to",
              "persistent",
              "gpu-acceleration",
              "onUpdate:visible",
            ],
          )
        )
      );
    },
  }),
  M = G;
const h = (e, a) => {
  var o;
  const i = (o = a.arg || a.value) == null ? void 0 : o.popperRef;
  i && (i.triggerRef = e);
};
var Q = {
  mounted(e, a) {
    h(e, a);
  },
  updated(e, a) {
    h(e, a);
  },
};
const W = "popover",
  X = J(Q, W),
  _ = H(M, { directive: X });
export { _ as E };
