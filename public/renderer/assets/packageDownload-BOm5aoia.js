import {
  d as U,
  r as l,
  p as q,
  T as B,
  q as $,
  w as G,
  o as n,
  c as I,
  b as c,
  e as m,
  E as H,
  k as i,
  f as o,
  g as J,
  t as S,
  h as K,
  j as v,
  i as L,
  l as O,
  m as Q,
  _ as W,
  n as X,
} from "./index-H5P69xwE.js";
const Y = { key: 0, class: "text-white" },
  Z = { key: 1, class: "text-white" },
  ee = { class: "text-[16px] text-white font-bold text-center mt-[25px]" },
  ae = {
    key: 0,
    style: {
      "max-height": "100px",
      width: "160px",
      margin: "0 auto",
      "margin-top": "20px",
      "margin-bottom": "21px",
    },
  },
  oe = { class: "text-[14px] text-[#999] text-left whitespace-pre-wrap" },
  te = {
    key: 2,
    class: "text-[14px] text-[#999] text-center mt-[20px] mb-[76px]",
  },
  se = { key: 3, class: "mt-9 flex justify-center mb-[64px]" },
  le = U({
    __name: "packageDownload",
    props: { visible: { type: Boolean }, packageInfo: {} },
    emits: ["close", "download-complete"],
    setup(f, { emit: F }) {
      var R, D;
      const g = F,
        d = f,
        w = l(!1),
        a = l(0),
        r = l(0),
        x = l(0),
        s = l(!1),
        p = l(!0),
        u = l({
          version:
            ((R = d.packageInfo) == null ? void 0 : R.version) ||
            "架构适配版本",
          releaseNotes:
            ((D = d.packageInfo) == null ? void 0 : D.releaseNotes) ||
            "正在下载适配当前系统架构的安装包...",
        }),
        h = async () => {
          var t;
          ((s.value = !0), (a.value = 0), (r.value = 0));
          try {
            const e = await window.ipcRenderer.invoke(
              "start-package-download",
              {
                architecture:
                  ((t = d.packageInfo) == null ? void 0 : t.architecture) ||
                  "x64",
              },
            );
            e.success
              ? (console.log("安装包下载开始"), (p.value = !1))
              : (console.error("下载启动失败:", e.error), (s.value = !1));
          } catch (e) {
            (console.error("下载启动错误:", e),
              (s.value = !1),
              B({ message: "下载启动失败,请重试" }));
          }
        };
      q(() => {
        (window.ipcRenderer.on("package-download-progress", _),
          window.ipcRenderer.on("package-download-complete", k),
          window.ipcRenderer.on("package-download-error", y),
          window.ipcRenderer.on("package-update-info", M),
          window.ipcRenderer.on("package-download-started", () => {
            (console.log("下载已开始"), (p.value = !1));
          }),
          d.visible && h());
      });
      const V = () => {
          (window.ipcRenderer.send("cancel-package-download"),
            (s.value = !1),
            (a.value = 0),
            (r.value = 0),
            b());
        },
        j = () => {
          ((w.value = !0),
            window.ipcRenderer.send("install-downloaded-package"));
        },
        b = () => {
          (s.value && a.value < 100 && V(), g("close"));
        },
        _ = (t, e) => {
          ((a.value = Math.round(e.percent)),
            (r.value = e.transferred || 0),
            (x.value = e.total || 0));
        },
        k = (t, e) => {
          ((a.value = 100),
            (s.value = !1),
            (r.value = x.value),
            g("download-complete", e));
        },
        y = (t, e) => {
          (console.error("安装包下载错误:", e),
            (s.value = !1),
            B({ message: "安装包下载失败,请重试" }));
        },
        M = (t, e) => {
          e &&
            (u.value = {
              version: e.version || "架构适配版本",
              releaseNotes:
                e.releaseNotes || "正在下载适配当前系统架构的安装包...",
            });
        };
      return (
        $(() => {
          (window.ipcRenderer.off("package-download-progress", _),
            window.ipcRenderer.off("package-download-complete", k),
            window.ipcRenderer.off("package-download-error", y));
        }),
        G(
          () => d.visible,
          (t) => {
            t &&
              ((a.value = 0),
              (r.value = 0),
              (x.value = 0),
              (s.value = !1),
              (w.value = !1),
              (p.value = !0),
              h());
          },
        ),
        (t, e) => {
          const T = K,
            z = L,
            A = O,
            P = H;
          return (
            n(),
            I(
              W,
              {
                visible: f.visible,
                "class-name": "w-[396px]",
                onClose: b,
                "show-close": a.value != 0,
              },
              {
                title: c(() => [
                  ...(e[0] ||
                    (e[0] = [
                      o(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        " 安装包下载 ",
                        -1,
                      ),
                    ])),
                ]),
                default: c(() => [
                  m(
                    P,
                    {
                      class:
                        "bg-[#18181A] rounded-b-[8px] pt-[35px] !pb-[0] pl-[100px] pr-[100px]",
                    },
                    {
                      default: c(() => {
                        var N, C;
                        return [
                          p.value
                            ? (n(),
                              i("div", Y, [
                                ...(e[1] ||
                                  (e[1] = [
                                    o(
                                      "div",
                                      {
                                        class:
                                          "w-[60px] h-[60px] m-auto bg-[#2d2d2d] rounded-full animate-pulse",
                                      },
                                      null,
                                      -1,
                                    ),
                                    o(
                                      "div",
                                      {
                                        class:
                                          "w-[160px] h-[20px] bg-[#2d2d2d] rounded m-auto mt-[25px] animate-pulse",
                                      },
                                      null,
                                      -1,
                                    ),
                                    o(
                                      "div",
                                      {
                                        class:
                                          "max-h-[100px] w-[160px] m-auto mt-[20px] mb-[21px]",
                                      },
                                      [
                                        o("div", {
                                          class:
                                            "w-full h-[14px] bg-[#2d2d2d] rounded mb-[8px] animate-pulse",
                                        }),
                                        o("div", {
                                          class:
                                            "w-[90%] h-[14px] bg-[#2d2d2d] rounded mb-[8px] animate-pulse",
                                        }),
                                        o("div", {
                                          class:
                                            "w-[80%] h-[14px] bg-[#2d2d2d] rounded mb-[8px] animate-pulse",
                                        }),
                                        o("div", {
                                          class:
                                            "w-[70%] h-[14px] bg-[#2d2d2d] rounded animate-pulse",
                                        }),
                                      ],
                                      -1,
                                    ),
                                    o(
                                      "div",
                                      {
                                        class:
                                          "w-[200px] h-[6px] bg-[#2d2d2d] rounded m-auto animate-pulse",
                                      },
                                      null,
                                      -1,
                                    ),
                                    o(
                                      "div",
                                      {
                                        class:
                                          "w-[120px] h-[14px] bg-[#2d2d2d] rounded m-auto mt-[20px] mb-[76px] animate-pulse",
                                      },
                                      null,
                                      -1,
                                    ),
                                  ])),
                              ]))
                            : (n(),
                              i("div", Z, [
                                e[3] ||
                                  (e[3] = o(
                                    "img",
                                    {
                                      class: "w-[60px] h-[60px] m-auto",
                                      src: J,
                                    },
                                    null,
                                    -1,
                                  )),
                                o(
                                  "div",
                                  ee,
                                  "片刻留光v" +
                                    S(
                                      ((N = u.value) == null
                                        ? void 0
                                        : N.version) || "架构适配版本",
                                    ),
                                  1,
                                ),
                                (C = u.value) != null && C.releaseNotes
                                  ? (n(),
                                    i("div", ae, [
                                      m(
                                        T,
                                        {
                                          ref: "scrollRef",
                                          style: {
                                            height: "100px",
                                            backgroundColor: "transparent",
                                            borderColor: "transparent",
                                          },
                                        },
                                        {
                                          default: c(() => {
                                            var E;
                                            return [
                                              o(
                                                "pre",
                                                oe,
                                                S(
                                                  (E = u.value) == null
                                                    ? void 0
                                                    : E.releaseNotes,
                                                ),
                                                1,
                                              ),
                                            ];
                                          }),
                                          _: 1,
                                        },
                                        512,
                                      ),
                                    ]))
                                  : v("", !0),
                                a.value > 0 && a.value < 100
                                  ? (n(),
                                    I(
                                      z,
                                      {
                                        key: 1,
                                        percentage: a.value,
                                        class: "w-[200px] m-auto",
                                        "show-text": !1,
                                      },
                                      null,
                                      8,
                                      ["percentage"],
                                    ))
                                  : v("", !0),
                                a.value > 0 && a.value < 100
                                  ? (n(), i("div", te, " 正在下载安装包... "))
                                  : v("", !0),
                                a.value === 100
                                  ? (n(),
                                    i("div", se, [
                                      m(
                                        A,
                                        {
                                          class:
                                            "!h-[50px] !w-[190px] !cursor-pointer !rounded !bg-[#0067FF] !border-[#0067FF] !text-sm !text-white flex items-center justify-center",
                                          onClick: j,
                                          loading: w.value,
                                        },
                                        {
                                          default: c(() => [
                                            ...(e[2] ||
                                              (e[2] = [Q(" 立即安装 ", -1)])),
                                          ]),
                                          _: 1,
                                        },
                                        8,
                                        ["loading"],
                                      ),
                                    ]))
                                  : v("", !0),
                              ])),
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
  de = X(le, [["__scopeId", "data-v-6e26ff5a"]]);
export { de as default };
