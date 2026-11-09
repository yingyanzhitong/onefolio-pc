import {
  d as U,
  p as j,
  q as D,
  o as a,
  c as b,
  b as n,
  e as x,
  E as V,
  f as s,
  g as M,
  t as w,
  h as J,
  i as O,
  j as u,
  k as m,
  l as P,
  m as R,
  _ as T,
  r as p,
  a as q,
  n as I,
} from "./index-H5P69xwE.js";
const $ = { class: "text-white" },
  z = { class: "text-[16px] text-white font-bold text-center mt-[25px]" },
  A = {
    style: {
      "max-height": "100px",
      width: "160px",
      margin: "0 auto",
      "margin-top": "20px",
      "margin-bottom": "21px",
    },
  },
  G = { class: "text-[14px] text-[#999] text-left whitespace-pre-wrap" },
  H = {
    key: 1,
    class: "text-[14px] text-[#999] text-center mt-[20px] mb-[76px]",
  },
  K = { key: 0, class: "mt-9 flex justify-center mb-[76px]" },
  L = { key: 1, class: "mt-9 flex justify-center mb-[64px]" },
  Q = U({
    __name: "businessUpdate",
    props: { visible: { type: Boolean }, updateContent: {} },
    emits: ["loadEnd", "close"],
    setup(l, { emit: C }) {
      const k = C,
        f = l,
        v = p(!1),
        e = p(0),
        r = p(!1),
        i = p(!1),
        o = window.ipcRenderer,
        y = async () => {
          if (!f.updateContent) {
            console.error("更新信息为空");
            return;
          }
          e.value = 1;
          const d = JSON.parse(JSON.stringify(f.updateContent)),
            t = await o.invoke("business:start-update", d);
          console.log("业务代码更新结果:", t);
        },
        c = () => {
          (e.value > 0 && e.value < 100 && o.send("business:cancel-update"),
            k("close"));
        },
        h = (d, t) => {
          if (
            (console.log("[BusinessUpdate] 收到进度:", t),
            t.phase === "downloading")
          )
            e.value = Math.round(t.percent || 0);
          else if (t.phase === "completed") ((r.value = !0), (e.value = 100));
          else if (t.phase === "error") {
            if (((e.value = 0), (r.value = !1), i.value)) return;
            ((i.value = !0),
              q
                .confirm({
                  title: "更新失败",
                  message: "更新失败，请稍后再试",
                  confirmButtonText: "确定",
                  showCancelButton: !0,
                })
                .then(() => {
                  ((i.value = !1), c());
                })
                .catch(() => {
                  ((i.value = !1), c());
                }));
          }
        },
        B = () => {
          ((v.value = !0), o.invoke("business:restart"));
        };
      return (
        j(() => {
          o.on("business:update-progress", h);
        }),
        D(() => {
          o.off("business:update-progress", h);
        }),
        (d, t) => {
          const E = J,
            N = O,
            S = P,
            F = V;
          return (
            a(),
            b(
              T,
              {
                visible: l.visible,
                "class-name": "w-[396px]",
                onClose: c,
                "show-close": e.value != 0 && e.value < 100,
              },
              {
                title: n(() => [
                  ...(t[0] ||
                    (t[0] = [
                      s(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white bg-[#202023]",
                        },
                        " 版本更新 ",
                        -1,
                      ),
                    ])),
                ]),
                default: n(() => [
                  x(
                    F,
                    {
                      class:
                        "bg-[#202023] rounded-b-[8px] pt-[35px] !pb-[0] pl-[100px] pr-[100px]",
                    },
                    {
                      default: n(() => {
                        var _;
                        return [
                          s("div", $, [
                            t[1] ||
                              (t[1] = s(
                                "img",
                                { class: "w-[60px] h-[60px] m-auto", src: M },
                                null,
                                -1,
                              )),
                            s(
                              "div",
                              z,
                              "片刻留光v" +
                                w(
                                  (_ = l.updateContent) == null
                                    ? void 0
                                    : _.version,
                                ),
                              1,
                            ),
                            s("div", A, [
                              x(
                                E,
                                {
                                  ref: "scrollRef",
                                  style: {
                                    height: "100px",
                                    backgroundColor: "transparent",
                                    borderColor: "transparent",
                                  },
                                },
                                {
                                  default: n(() => {
                                    var g;
                                    return [
                                      s(
                                        "pre",
                                        G,
                                        w(
                                          ((g = l.updateContent) == null
                                            ? void 0
                                            : g.releaseNotes) ||
                                            "优化系统性能，修复已知问题",
                                        ),
                                        1,
                                      ),
                                    ];
                                  }),
                                  _: 1,
                                },
                                512,
                              ),
                            ]),
                            e.value > 0 && e.value < 100
                              ? (a(),
                                b(
                                  N,
                                  {
                                    key: 0,
                                    percentage: e.value,
                                    class: "w-[200px] m-auto",
                                    "show-text": !1,
                                  },
                                  null,
                                  8,
                                  ["percentage"],
                                ))
                              : u("", !0),
                            e.value > 0 && e.value < 100
                              ? (a(), m("div", H, " 正在升级 "))
                              : u("", !0),
                          ]),
                          e.value === 0 && !r.value
                            ? (a(),
                              m("div", K, [
                                s(
                                  "div",
                                  {
                                    class:
                                      "h-8 w-20 cursor-pointer rounded bg-[#2C2C2C] text-center text-sm leading-8 text-white",
                                    onClick: c,
                                  },
                                  " 稍后更新 ",
                                ),
                                s(
                                  "div",
                                  {
                                    class:
                                      "ml-2 h-8 w-20 cursor-pointer rounded bg-[#0067FF] text-center text-sm leading-8 text-white",
                                    onClick: y,
                                  },
                                  " 立即更新 ",
                                ),
                              ]))
                            : u("", !0),
                          r.value
                            ? (a(),
                              m("div", L, [
                                x(
                                  S,
                                  {
                                    class:
                                      "!h-[50px] !w-[190px] !cursor-pointer !rounded !bg-[#0067FF] !border-[#0067FF] !text-sm !text-white flex items-center justify-center",
                                    onClick: B,
                                    loading: v.value,
                                  },
                                  {
                                    default: n(() => [
                                      ...(t[2] ||
                                        (t[2] = [R(" 立即重启 ", -1)])),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["loading"],
                                ),
                              ]))
                            : u("", !0),
                        ];
                      }),
                      _: 1,
                    },
                  ),
                ]),
                _: 1,
              },
              8,
              ["visible", "show-close"],
            )
          );
        }
      );
    },
  }),
  X = I(Q, [["__scopeId", "data-v-56620226"]]);
export { X as default };
