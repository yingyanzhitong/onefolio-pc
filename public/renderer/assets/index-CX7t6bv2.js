import {
  d as A,
  u as V,
  w as D,
  a as R,
  o as n,
  c as _,
  b as l,
  e as m,
  E as q,
  f as o,
  g as P,
  t as h,
  h as T,
  i as U,
  j as i,
  k as f,
  l as I,
  m as g,
  _ as M,
  r as d,
  n as $,
} from "./index-H5P69xwE.js";
const z = { class: "text-white" },
  G = { class: "text-[16px] text-white font-bold text-center mt-[25px]" },
  H = { class: "h-[100px] w-[160px] m-auto mt-[20px] mb-[21px]" },
  J = { class: "text-[14px] text-[#999] text-left whitespace-pre-wrap" },
  K = {
    key: 1,
    class: "text-[14px] text-[#999] text-center mt-[20px] mb-[76px]",
  },
  L = { key: 0, class: "mt-9 flex justify-center mb-[76px]" },
  O = { key: 1, class: "mt-9 flex justify-center mb-[64px]" },
  Q = A({
    __name: "index",
    props: { visible: { type: Boolean }, updateContent: {} },
    emits: ["loadEnd", "close"],
    setup(u, { emit: b }) {
      V();
      const k = b,
        p = d(!1),
        t = d(0),
        x = d(""),
        r = d(!1),
        C = (e) =>
          e
            ? Array.isArray(e)
              ? e.join(`
`)
              : e
            : "",
        a = window.ipcRenderer,
        y = async () => {
          const e = await a.send("download-updates");
          console.log("下载安装包", e);
        };
      D(
        () => t.value,
        (e) => {
          e && (p.value = !1);
        },
        { deep: !0 },
      );
      const c = () => {
        k("close");
      };
      (a.on("download-progress", (e, s) => {
        t.value = s.percent;
      }),
        a.on("download-complete", (e, s) => {
          ((t.value = 100), (x.value = s.downloadedFile || ""));
        }),
        a.on("update-error", (e, s) => {
          (console.error("[AppUpdate] 下载失败:", s),
            (t.value = 0),
            !r.value &&
              ((r.value = !0),
              R.confirm({
                title: "更新失败",
                message: "更新失败，请稍后再试",
                confirmButtonText: "确定",
                showCancelButton: !0,
              })
                .then(() => {
                  ((r.value = !1), c());
                })
                .catch(() => {
                  ((r.value = !1), c());
                })));
        }));
      const F = () => {
          ((p.value = !0),
            x.value
              ? a.send("open-downloaded-package", x.value)
              : a.send("update-install"));
        },
        B = async () => {
          const e = await a.invoke(
            "open-url",
            "https://work.weixin.qq.com/kfid/kfca2291b74c814dfef",
          );
          e.success || console.error("打开客服页面失败:", e.error);
        };
      return (e, s) => {
        const E = T,
          N = U,
          S = I,
          j = q;
        return (
          n(),
          _(
            M,
            {
              visible: u.visible,
              "class-name": "w-[396px]",
              onClose: c,
              "show-close": t.value != 0,
            },
            {
              title: l(() => [
                o(
                  "div",
                  {
                    class:
                      "flex h-full w-full items-center pl-6 text-base text-white",
                  },
                  [
                    s[0] || (s[0] = g(" 版本更新", -1)),
                    o(
                      "span",
                      {
                        class:
                          "text-xs text-[#00A8FF] cursor-pointer hover:underline ml-1 mt-[4px]",
                        onClick: B,
                      },
                      "遇到问题？",
                    ),
                  ],
                ),
              ]),
              default: l(() => [
                m(
                  j,
                  {
                    class:
                      "bg-[#18181A] rounded-b-[8px] pt-[35px] !pb-[0] pl-[100px] pr-[100px]",
                  },
                  {
                    default: l(() => {
                      var v;
                      return [
                        o("div", z, [
                          s[1] ||
                            (s[1] = o(
                              "img",
                              { class: "w-[60px] h-[60px] m-auto", src: P },
                              null,
                              -1,
                            )),
                          o(
                            "div",
                            G,
                            "片刻留光v" +
                              h(
                                (v = u.updateContent) == null
                                  ? void 0
                                  : v.version,
                              ),
                            1,
                          ),
                          o("div", H, [
                            m(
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
                                default: l(() => {
                                  var w;
                                  return [
                                    o(
                                      "pre",
                                      J,
                                      h(
                                        C(
                                          (w = u.updateContent) == null
                                            ? void 0
                                            : w.releaseNotes,
                                        ),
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
                          t.value > 0 && t.value < 100
                            ? (n(),
                              _(
                                N,
                                {
                                  key: 0,
                                  percentage: t.value,
                                  class: "w-[200px] m-auto",
                                  "show-text": !1,
                                },
                                null,
                                8,
                                ["percentage"],
                              ))
                            : i("", !0),
                          t.value > 0 && t.value < 100
                            ? (n(), f("div", K, " 正在升级 "))
                            : i("", !0),
                        ]),
                        t.value === 0
                          ? (n(),
                            f("div", L, [
                              o(
                                "div",
                                {
                                  class:
                                    "h-8 w-20 cursor-pointer rounded bg-[#2C2C2C] text-center text-sm leading-8 text-white",
                                  onClick: c,
                                },
                                " 稍后更新 ",
                              ),
                              o(
                                "div",
                                {
                                  class:
                                    "ml-2 h-8 w-20 cursor-pointer rounded bg-[#0067FF] text-center text-sm leading-8 text-white",
                                  onClick: y,
                                },
                                " 立即更新 ",
                              ),
                            ]))
                          : i("", !0),
                        t.value === 100
                          ? (n(),
                            f("div", O, [
                              m(
                                S,
                                {
                                  class:
                                    "!h-[50px] !w-[190px] !cursor-pointer !rounded !bg-[#0067FF] !border-[#0067FF] !text-sm !text-white flex items-center justify-center",
                                  onClick: F,
                                  loading: p.value,
                                },
                                {
                                  default: l(() => [
                                    ...(s[2] || (s[2] = [g(" 立即重启 ", -1)])),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["loading"],
                              ),
                            ]))
                          : i("", !0),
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
      };
    },
  }),
  X = $(Q, [["__scopeId", "data-v-a5897567"]]);
export { X as default };
