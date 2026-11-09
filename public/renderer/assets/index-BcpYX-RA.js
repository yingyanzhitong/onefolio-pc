import {
  bv as V,
  dy as F,
  dl as I,
  bt as N,
  cW as L,
  d as P,
  dF as w,
  by as $,
  bz as A,
  o as y,
  k as v,
  f as C,
  bA as B,
  z as m,
  y as o,
  I as T,
  e as h,
  b as E,
  aE as S,
  aa as z,
  j as _,
  al as M,
  c as D,
  ae as R,
  P as j,
  bJ as J,
} from "./index-H5P69xwE.js";
const u = new Map();
if (I) {
  let e;
  (document.addEventListener("mousedown", (t) => (e = t)),
    document.addEventListener("mouseup", (t) => {
      if (e) {
        for (const n of u.values())
          for (const { documentHandler: l } of n) l(t, e);
        e = void 0;
      }
    }));
}
function x(e, t) {
  let n = [];
  return (
    V(t.arg) ? (n = t.arg) : F(t.arg) && n.push(t.arg),
    function (l, c) {
      const r = t.instance.popperRef,
        a = l.target,
        d = c == null ? void 0 : c.target,
        g = !t || !t.instance,
        b = !a || !d,
        k = e.contains(a) || e.contains(d),
        s = e === a,
        p =
          (n.length && n.some((i) => (i == null ? void 0 : i.contains(a)))) ||
          (n.length && n.includes(d)),
        f = r && (r.contains(a) || r.contains(d));
      g || b || k || s || p || f || t.value(l, c);
    }
  );
}
const X = {
    beforeMount(e, t) {
      (u.has(e) || u.set(e, []),
        u.get(e).push({ documentHandler: x(e, t), bindingFn: t.value }));
    },
    updated(e, t) {
      u.has(e) || u.set(e, []);
      const n = u.get(e),
        l = n.findIndex((r) => r.bindingFn === t.oldValue),
        c = { documentHandler: x(e, t), bindingFn: t.value };
      l >= 0 ? n.splice(l, 1, c) : n.push(c);
    },
    unmounted(e) {
      u.delete(e);
    },
  },
  K = N({
    type: {
      type: String,
      values: ["primary", "success", "info", "warning", "danger"],
      default: "primary",
    },
    closable: Boolean,
    disableTransitions: Boolean,
    hit: Boolean,
    color: String,
    size: { type: String, values: L },
    effect: {
      type: String,
      values: ["dark", "light", "plain"],
      default: "light",
    },
    round: Boolean,
  }),
  O = {
    close: (e) => e instanceof MouseEvent,
    click: (e) => e instanceof MouseEvent,
  },
  U = ["aria-label"],
  W = ["aria-label"];
var q = P({
    name: "ElTag",
    __name: "tag",
    props: K,
    emits: O,
    setup(e, { emit: t }) {
      const n = e,
        l = t,
        c = w(),
        { t: r } = $(),
        a = A("tag"),
        d = j(() => {
          const { type: s, hit: p, effect: f, closable: i, round: H } = n;
          return [
            a.b(),
            a.is("closable", i),
            a.m(s || "primary"),
            a.m(c.value),
            a.m(f),
            a.is("hit", p),
            a.is("round", H),
          ];
        }),
        g = (s) => {
          l("close", s);
        },
        b = (s) => {
          l("click", s);
        },
        k = (s) => {
          var p, f, i;
          (i =
            (f =
              (p = s == null ? void 0 : s.component) == null
                ? void 0
                : p.subTree) == null
              ? void 0
              : f.component) != null &&
            i.bum &&
            (s.component.subTree.component.bum = null);
        };
      return (s, p) =>
        e.disableTransitions
          ? (y(),
            v(
              "span",
              {
                key: 0,
                class: m(d.value),
                style: M({ backgroundColor: e.color }),
                onClick: b,
              },
              [
                C(
                  "span",
                  { class: m(o(a).e("content")) },
                  [B(s.$slots, "default")],
                  2,
                ),
                e.closable
                  ? (y(),
                    v(
                      "button",
                      {
                        key: 0,
                        "aria-label": o(r)("el.tag.close"),
                        class: m(o(a).e("close")),
                        type: "button",
                        onClick: T(g, ["stop"]),
                      },
                      [h(o(z), null, { default: E(() => [h(o(S))]), _: 1 })],
                      10,
                      U,
                    ))
                  : _("v-if", !0),
              ],
              6,
            ))
          : (y(),
            D(
              R,
              {
                key: 1,
                name: `${o(a).namespace.value}-zoom-in-center`,
                appear: "",
                onVnodeMounted: k,
              },
              {
                default: E(() => [
                  C(
                    "span",
                    {
                      class: m(d.value),
                      style: M({ backgroundColor: e.color }),
                      onClick: b,
                    },
                    [
                      C(
                        "span",
                        { class: m(o(a).e("content")) },
                        [B(s.$slots, "default")],
                        2,
                      ),
                      e.closable
                        ? (y(),
                          v(
                            "button",
                            {
                              key: 0,
                              "aria-label": o(r)("el.tag.close"),
                              class: m(o(a).e("close")),
                              type: "button",
                              onClick: T(g, ["stop"]),
                            },
                            [
                              h(o(z), null, {
                                default: E(() => [h(o(S))]),
                                _: 1,
                              }),
                            ],
                            10,
                            W,
                          ))
                        : _("v-if", !0),
                    ],
                    6,
                  ),
                ]),
                _: 3,
              },
              8,
              ["name"],
            ));
    },
  }),
  G = q;
const Y = J(G);
export { X as C, Y as E, K as t };
