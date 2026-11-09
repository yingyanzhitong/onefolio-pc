import {
  d as w,
  u as D,
  aL as I,
  k as _,
  f as s,
  e as p,
  y as n,
  t as i,
  b as P,
  m as l,
  j as y,
  l as E,
  i as N,
  o as g,
  P as d,
  V as m,
  T as V,
  n as k,
} from "./index-H5P69xwE.js";
import { R as B } from "./refreshButton-CVCCYqAN.js";
const C = { class: "p-[24px]" },
  L = { class: "flex items-center justify-between" },
  T = { class: "mt-[16px] p-[24px] rounded-[12px] bg-[#1B1B1C]" },
  G = { class: "mb-[23px] flex items-center justify-between" },
  j = { class: "text-[20px] font-bold text-white" },
  A = {
    class: "flex items-center text-[#8D8D8D] text-[14px] flex-1 mt-[12px]",
  },
  R = { class: "text-[#fff] flex items-center" },
  U = { class: "text-[#8D8D8D]" },
  F = { key: 0 },
  M = w({
    __name: "index",
    setup(O) {
      const o = D(),
        S = d(() => {
          var c, x, u, f;
          let t =
              ((x = (c = o.indexInfo) == null ? void 0 : c.strong) == null
                ? void 0
                : x.usedStorage) || 0,
            e =
              ((f = (u = o.indexInfo) == null ? void 0 : u.strong) == null
                ? void 0
                : f.usableStorage) || 0,
            a = Number(((t / e) * 100).toFixed(0));
          return a > 100 ? 100 : a;
        }),
        r = d(() => {
          var t;
          return ((t = o.indexInfo) == null ? void 0 : t.strong) || {};
        }),
        h = I(async () => {
          (o.getStrong(), await new Promise((t) => setTimeout(t, 1950)));
        }, 1950),
        b = d(() => {
          var t, e;
          return (e = (t = o.indexInfo) == null ? void 0 : t.strong) == null
            ? void 0
            : e.surplusStorage;
        }),
        v = () => {
          if ([m.UNOPEN, m.DATELINE].includes(o.vipInfo))
            return V({ message: "非VIP不支持扩容" });
          o.setShowStorageDialog(!0);
        };
      return (t, e) => {
        const a = E,
          c = N;
        return (
          g(),
          _("div", C, [
            s("div", L, [
              e[0] ||
                (e[0] = s(
                  "span",
                  { class: "text-[16px] text-white" },
                  "存储空间",
                  -1,
                )),
              p(
                B,
                {
                  text: "刷新",
                  "button-color": "#303030",
                  "button-class": "!w-[72px]",
                  "on-refresh": n(h),
                },
                null,
                8,
                ["on-refresh"],
              ),
            ]),
            s("div", T, [
              s("div", G, [
                s("div", j, "剩余空间：" + i(n(b)) + "G", 1),
                p(
                  a,
                  {
                    type: "primary",
                    class: "!w-[80px] !h-[28px] !text-[14px]",
                    onClick: v,
                  },
                  {
                    default: P(() => [
                      ...(e[1] || (e[1] = [l("扩容空间", -1)])),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              p(c, { percentage: n(S), "show-text": !1 }, null, 8, [
                "percentage",
              ]),
              s("div", A, [
                e[2] || (e[2] = l(" 已用： ", -1)),
                s("div", R, [
                  l(i(n(r).usedStorage) + "G", 1),
                  s("span", U, [
                    l("/" + i(n(r).baseStorage) + "G", 1),
                    n(r).servicePackStorage
                      ? (g(),
                        _(
                          "span",
                          F,
                          " + " + i(n(r).servicePackStorage) + "G（扩容）",
                          1,
                        ))
                      : y("", !0),
                  ]),
                ]),
              ]),
            ]),
          ])
        );
      };
    },
  }),
  H = k(M, [["__scopeId", "data-v-b62c22ca"]]);
export { H as default };
