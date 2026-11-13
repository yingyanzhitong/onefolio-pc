import {
  d as V,
  T as H,
  k as c,
  f as o,
  m as y,
  al as b,
  y as a,
  c as F,
  b as u,
  F as I,
  g as R,
  t as C,
  e as r,
  j as m,
  r as l,
  eG as q,
  h as z,
  i as D,
  l as P,
  o as p,
  eH as $,
  n as G,
} from "./index-H5P69xwE.js";
/* empty css                    */ const L = {
    class: "h-[100vh] flex flex-col",
  },
  U = { class: "text-white text-center" },
  J = { class: "h-[41px] w-[200px] m-auto mt-[20px] mb-[72px]" },
  K = { class: "text-[16px] text-white font-bold text-center mt-[25px]" },
  M = { class: "h-[100px] w-[160px] m-auto mt-[20px] mb-[21px]" },
  O = { class: "text-[14px] text-[#999] text-left whitespace-pre-wrap" },
  Q = { key: 1, class: "text-[14px] text-[#999] text-center mt-[20px]" },
  W = { key: 0, class: "mt-9 flex justify-center" },
  X = V({
    __name: "index",
    emits: ["loadEnd", "close"],
    setup(Y, { emit: Z }) {
      const d = l({}),
        _ = l(!0),
        i = l(0),
        f = l(!1),
        v = l(48),
        h = l(410),
        x = l(""),
        w = l(!1),
        E = (t) =>
          t
            ? Array.isArray(t)
              ? t.join(`
`)
              : t
            : "",
        n = window.ipcRenderer;
      (n.invoke("get-update-window-size").then((t) => {
        t && (h.value = t.height - v.value);
      }),
        n.on("download-progress", (t, e, s) => {
          e.percent && s === "beforeStartup" && (i.value = e.percent);
        }),
        n.on("update-error", (t, e, s) => {
          w.value ||
            ((w.value = !0),
            H({ message: "更新失败，应用即将启动", duration: 3e3 }),
            console.log("[Update] 更新失败:", e, s),
            setTimeout(() => {
              n.send("skip-update");
            }, 3e3));
        }),
        n.on("before-update-info", (t, e) => {
          ((_.value = !1), (d.value = e));
        }),
        n.on("download-complete", (t, e) => {
          ((i.value = 100), (x.value = e.downloadedFile || ""));
        }));
      const S = () => {
          ((f.value = !0),
            x.value
              ? n.send("open-downloaded-package", x.value)
              : n.send("update-install"));
        },
        B = async () => {
          await n.invoke(
            "open-url",
            "https://work.weixin.qq.com/kfid/kfca2291b74c814dfef",
          );
        };
      return (t, e) => {
        if (document.documentElement.dataset.runtime === "browser") return r(window.__ONEFOLIO_UI__.UpdateScreen);
        var g;
        const s = $,
          N = q,
          j = z,
          A = D,
          T = P;
        return (
          p(),
          c("div", L, [
            o(
              "div",
              {
                class: "flex w-full text-base text-white shrink-0 bg-[#202023]",
                style: b({ height: `${a(v)}px` }),
              },
              [
                o("div", { class: "flex items-center pl-6 p-4" }, [
                  e[0] || (e[0] = y("版本更新", -1)),
                  o(
                    "span",
                    {
                      class:
                        "text-xs text-[#00A8FF] cursor-pointer hover:underline ml-1 mt-[4px]",
                      onClick: B,
                    },
                    "遇到问题？",
                  ),
                ]),
              ],
              4,
            ),
            o(
              "div",
              {
                class:
                  "bg-[#18181A] rounded-b-[8px] pt-[35px] pb-[52px] pl-[100px] pr-[100px] flex-1 overflow-auto",
                style: b({ height: `${a(h)}px` }),
              },
              [
                o("div", U, [
                  a(_)
                    ? (p(),
                      F(
                        N,
                        { key: 0, animated: !0 },
                        {
                          template: u(() => [
                            r(s, {
                              variant: "image",
                              class:
                                "!w-[60px] !h-[60px] m-auto !rounded-[10px]",
                            }),
                            r(s, {
                              variant: "textz",
                              class: "!w-[110px] !h-[20px] m-auto mt-[25px]",
                            }),
                            o("div", J, [
                              r(s, {
                                variant: "text",
                                style: { width: "70%" },
                              }),
                              r(s, {
                                variant: "text",
                                style: { width: "70%" },
                              }),
                              r(s, {
                                variant: "text",
                                style: { width: "70%" },
                              }),
                            ]),
                            r(s, {
                              variant: "text",
                              style: { width: "100%" },
                              class: "w-[200px] !h-[10px] m-auto",
                            }),
                            r(s, {
                              variant: "text",
                              style: { width: "30%" },
                              class:
                                "text-[14px] text-[#999] text-center mt-[10px]",
                            }),
                          ]),
                          _: 1,
                        },
                      ))
                    : (p(),
                      c(
                        I,
                        { key: 1 },
                        [
                          e[1] ||
                            (e[1] = o(
                              "img",
                              { class: "w-[60px] h-[60px] m-auto", src: R },
                              null,
                              -1,
                            )),
                          o(
                            "div",
                            K,
                            "片刻留光v" +
                              C((g = a(d)) == null ? void 0 : g.version),
                            1,
                          ),
                          o("div", M, [
                            r(
                              j,
                              {
                                ref: "scrollRef",
                                style: {
                                  height: "100px",
                                  backgroundColor: "transparent",
                                  borderColor: "transparent",
                                },
                              },
                              {
                                default: u(() => {
                                  var k;
                                  return [
                                    o(
                                      "pre",
                                      O,
                                      C(
                                        E(
                                          (k = a(d)) == null
                                            ? void 0
                                            : k.releaseNotes,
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
                          a(i) < 100
                            ? (p(),
                              F(
                                A,
                                {
                                  key: 0,
                                  percentage: a(i),
                                  class: "w-[200px] m-auto",
                                  "show-text": !1,
                                },
                                null,
                                8,
                                ["percentage"],
                              ))
                            : m("", !0),
                          a(i) < 100
                            ? (p(), c("div", Q, " 正在更新 "))
                            : m("", !0),
                        ],
                        64,
                      )),
                ]),
                a(i) === 100
                  ? (p(),
                    c("div", W, [
                      r(
                        T,
                        {
                          class:
                            "!h-[50px] !w-[190px] !cursor-pointer !rounded !bg-[#0067FF] !border-[#0067FF] !text-sm !text-white flex items-center justify-center",
                          onClick: S,
                          loading: a(f),
                        },
                        {
                          default: u(() => [
                            ...(e[2] || (e[2] = [y(" 开始使用 ", -1)])),
                          ]),
                          _: 1,
                        },
                        8,
                        ["loading"],
                      ),
                    ]))
                  : m("", !0),
              ],
              4,
            ),
          ])
        );
      };
    },
  }),
  se = G(X, [["__scopeId", "data-v-920db653"]]);
export { se as default };
