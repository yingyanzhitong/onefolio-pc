import {
  r as u,
  d as h,
  c as _,
  b as a,
  z as o,
  l as d,
  o as m,
  e as n,
  y as r,
  fp as p,
  m as b,
  t as x,
  aa as C,
  T as y,
  n as g,
} from "./index-H5P69xwE.js";
function R() {
  const e = u(!1);
  return {
    isLoading: e,
    refresh: async (s) => {
      e.value = !0;
      try {
        await s();
      } finally {
        e.value = !1;
      }
    },
  };
}
const B = h({
    __name: "refreshButton",
    props: {
      text: {},
      buttonColor: {},
      buttonClass: {},
      onRefresh: { type: Function },
    },
    setup(e) {
      const t = e,
        { isLoading: s, refresh: c } = R(),
        l = async () => {
          (await c(t.onRefresh), y({ message: "刷新成功" }));
        };
      return (k, v) => {
        const f = C,
          i = d;
        return (
          m(),
          _(
            i,
            { color: e.buttonColor, class: o(e.buttonClass), onClick: l },
            {
              default: a(() => [
                n(
                  f,
                  { class: o(["mr-[5px]", { "rotating-icon": r(s) }]) },
                  { default: a(() => [n(r(p))]), _: 1 },
                  8,
                  ["class"],
                ),
                b(" " + x(e.text), 1),
              ]),
              _: 1,
            },
            8,
            ["color", "class"],
          )
        );
      };
    },
  }),
  T = g(B, [["__scopeId", "data-v-acbb101e"]]);
export { T as R };
