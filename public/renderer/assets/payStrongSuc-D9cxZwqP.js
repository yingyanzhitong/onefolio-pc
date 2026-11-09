import {
  d as r,
  u,
  o as b,
  c as _,
  b as o,
  e as x,
  E as y,
  f as e,
  t as a,
  l as v,
  m as w,
  _ as T,
} from "./index-H5P69xwE.js";
const B = { class: "text-center" },
  C = {
    class: "flex justify-between items-center text-[14px] m-auto mb-[8px]",
  },
  F = { class: "text-[#fff]" },
  S = {
    class: "flex justify-between items-center text-[14px] m-auto mb-[8px]",
  },
  g = { class: "text-[#fff]" },
  j = { class: "flex justify-between items-center text-[14px] m-auto" },
  k = { class: "text-[#fff]" },
  V = r({
    __name: "payStrongSuc",
    props: { visible: { type: Boolean }, payment: {} },
    emits: ["closeTips"],
    setup(s, { emit: m }) {
      u();
      const i = m,
        c = () => {
          i("closeTips");
        };
      return (E, t) => {
        const f = v,
          d = y;
        return (
          b(),
          _(
            T,
            {
              visible: s.visible,
              "class-name": "w-[436px]",
              onClose: t[0] || (t[0] = (n) => i("closeTips")),
              showTitle: !0,
              showClose: !0,
            },
            {
              default: o(() => [
                x(
                  d,
                  { class: "p-6 pt-9 pb-9 text-center" },
                  {
                    default: o(() => {
                      var n, l, p;
                      return [
                        e("div", B, [
                          t[4] ||
                            (t[4] = e(
                              "div",
                              {
                                class:
                                  "text-[20px] text-white font-bold mb-[26px]",
                              },
                              "购买成功",
                              -1,
                            )),
                          e("div", C, [
                            t[1] ||
                              (t[1] = e(
                                "span",
                                { class: "text-[#808080]" },
                                "实付金额",
                                -1,
                              )),
                            e(
                              "span",
                              F,
                              "￥" +
                                a((n = s.payment) == null ? void 0 : n.price),
                              1,
                            ),
                          ]),
                          e("div", S, [
                            t[2] ||
                              (t[2] = e(
                                "span",
                                { class: "text-[#808080]" },
                                "购买商品",
                                -1,
                              )),
                            e(
                              "span",
                              g,
                              a(
                                ((l = s.payment) == null ? void 0 : l.name) +
                                  s.payment.month,
                              ),
                              1,
                            ),
                          ]),
                          e("div", j, [
                            t[3] ||
                              (t[3] = e(
                                "span",
                                { class: "text-[#808080]" },
                                "到期时间",
                                -1,
                              )),
                            e(
                              "span",
                              k,
                              a((p = s.payment) == null ? void 0 : p.endTime),
                              1,
                            ),
                          ]),
                        ]),
                        x(
                          f,
                          {
                            class:
                              "!w-[170px] !h-[38px] !bg-[#0067FF] !border-[#0067FF] !text-[#fff] !rounded-[20px] mt-[27px]",
                            onClick: c,
                          },
                          {
                            default: o(() => [
                              ...(t[5] || (t[5] = [w("知道了", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                      ];
                    }),
                    _: 1,
                  },
                ),
              ]),
              _: 1,
            },
            8,
            ["visible"],
          )
        );
      };
    },
  });
export { V as default };
