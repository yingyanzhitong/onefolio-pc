import {
  d as N,
  T as S,
  k as r,
  f as s,
  c as I,
  b as v,
  F as b,
  g as T,
  t as g,
  e as t,
  j as m,
  r as a,
  eG as D,
  h as V,
  i as j,
  l as A,
  o as n,
  eH as R,
  m as H,
  n as J,
} from "./index-H5P69xwE.js";
/* empty css                    */ const O = {
    class: "h-screen flex flex-col overflow-hidden",
  },
  G = {
    class:
      "flex-1 bg-[#18181A] rounded-b-[8px] flex items-center justify-center overflow-hidden",
  },
  L = { class: "text-white text-center" },
  P = { class: "h-[41px] w-[200px] m-auto mt-[20px] mb-[72px]" },
  q = { class: "text-[16px] text-white font-bold text-center mt-[25px]" },
  z = { class: "h-[100px] w-[160px] m-auto mt-[20px] mb-[21px]" },
  K = { class: "text-[14px] text-[#999] text-left whitespace-pre-wrap" },
  M = { key: 0, class: "text-[14px] text-[#999] text-center mt-[20px]" },
  Q = { key: 1, class: "mt-9 flex justify-center" },
  W = N({
    __name: "index",
    setup(X) {
      const i = a({}),
        c = a(!0),
        x = a(0),
        k = a(!1),
        p = a(!1),
        u = a(!1),
        _ = a(!1),
        f = a(!1),
        l = window.ipcRenderer;
      (l.on("business:update-progress", (d, e) => {
        if (
          (console.log("[BusinessUpdate] 收到进度:", e),
          e.error === "AUTH_FAILED")
        ) {
          if (
            (console.error("[BusinessUpdate] 更新失败:", e.message, e.error),
            f.value)
          )
            return;
          ((f.value = !0),
            S({ message: "更新失败，应用即将启动", duration: 3e3 }),
            setTimeout(() => {
              l.invoke("business:skip-update");
            }, 3e3));
          return;
        }
        e.percent !== void 0 &&
          ((x.value = e.percent),
          e.percent >= 0 && e.percent < 100
            ? ((p.value = !0), (u.value = !1), (c.value = !1))
            : e.percent === 100 &&
              ((p.value = !1),
              (u.value = !0),
              (c.value = !1),
              console.log("[BusinessUpdate] 下载完成，等待用户点击重启按钮")));
      }),
        l.on("business:update-info", (d, e) => {
          ((i.value = e),
            (k.value = (e == null ? void 0 : e.forceUpdate) ?? !1),
            (c.value = !1),
            y());
        }));
      const y = () => {
          p.value = !0;
          const d = JSON.parse(JSON.stringify(i.value));
          l.invoke("business:start-update", d);
        },
        B = () => {
          (console.log("[BusinessUpdate] 用户点击立即重启按钮"),
            (_.value = !0),
            l.invoke("business:restart"));
        };
      return (d, e) => {
        if (document.documentElement.dataset.runtime === "browser") return t(window.__ONEFOLIO_UI__.UpdateScreen);
        var h;
        const o = R,
          U = D,
          E = V,
          F = j,
          C = A;
        return (
          n(),
          r("div", O, [
            e[2] ||
              (e[2] = s(
                "div",
                {
                  class:
                    "flex-none flex items-center pl-6 p-4 text-base text-white",
                },
                " 版本更新 ",
                -1,
              )),
            s("div", G, [
              s("div", L, [
                c.value
                  ? (n(),
                    I(
                      U,
                      { key: 0, animated: !0 },
                      {
                        template: v(() => [
                          t(o, {
                            variant: "image",
                            class: "!w-[60px] !h-[60px] m-auto !rounded-[10px]",
                          }),
                          t(o, {
                            variant: "text",
                            class: "!w-[110px] !h-[20px] m-auto mt-[25px]",
                          }),
                          s("div", P, [
                            t(o, { variant: "text", style: { width: "70%" } }),
                            t(o, { variant: "text", style: { width: "70%" } }),
                            t(o, { variant: "text", style: { width: "70%" } }),
                          ]),
                          t(o, {
                            variant: "text",
                            style: { width: "100%" },
                            class: "w-[200px] !h-[10px] m-auto",
                          }),
                          t(o, {
                            variant: "text",
                            style: { width: "30%" },
                            class:
                              "text-[14px] text-[#999] text-center mt-[10px]",
                          }),
                        ]),
                        _: 1,
                      },
                    ))
                  : (n(),
                    r(
                      b,
                      { key: 1 },
                      [
                        e[1] ||
                          (e[1] = s(
                            "img",
                            { class: "w-[60px] h-[60px] m-auto", src: T },
                            null,
                            -1,
                          )),
                        s(
                          "div",
                          q,
                          "片刻留光v" +
                            g((h = i.value) == null ? void 0 : h.version),
                          1,
                        ),
                        s("div", z, [
                          t(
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
                              default: v(() => {
                                var w;
                                return [
                                  s(
                                    "pre",
                                    K,
                                    g(
                                      (w = i.value) == null
                                        ? void 0
                                        : w.releaseNotes,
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
                        p.value || u.value
                          ? (n(),
                            r(
                              b,
                              { key: 0 },
                              [
                                t(
                                  F,
                                  {
                                    percentage: x.value,
                                    class: "w-[200px] m-auto",
                                    "show-text": !1,
                                  },
                                  null,
                                  8,
                                  ["percentage"],
                                ),
                                x.value != 100
                                  ? (n(), r("div", M, " 正在更新 "))
                                  : m("", !0),
                              ],
                              64,
                            ))
                          : m("", !0),
                        u.value
                          ? (n(),
                            r("div", Q, [
                              t(
                                C,
                                {
                                  class:
                                    "!h-[40px] !w-[120px] !cursor-pointer !rounded !bg-[#0067FF] !border-[#0067FF] !text-sm !text-white",
                                  onClick: B,
                                  loading: _.value,
                                },
                                {
                                  default: v(() => [
                                    ...(e[0] || (e[0] = [H(" 立即重启 ", -1)])),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["loading"],
                              ),
                            ]))
                          : m("", !0),
                      ],
                      64,
                    )),
              ]),
            ]),
          ])
        );
      };
    },
  }),
  $ = J(W, [["__scopeId", "data-v-82b6eee3"]]);
export { $ as default };
