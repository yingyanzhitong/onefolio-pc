import {
  d as P,
  u as $,
  fN as ee,
  p as te,
  k as u,
  F as Q,
  f as o,
  e as d,
  b as m,
  j as B,
  z,
  c as E,
  bM as se,
  m as h,
  t as M,
  r as p,
  fO as O,
  fP as T,
  T as x,
  fQ as oe,
  am as ae,
  fR as le,
  a5 as ne,
  aa as re,
  af as ie,
  l as ue,
  bP as de,
  o as l,
  y as N,
  aE as ce,
  fc as me,
  X as pe,
  ag as fe,
  dH as Ae,
  fS as ge,
  n as ve,
} from "./index-H5P69xwE.js";
import { _ as we } from "./close-icon-BVPTKDeP.js";
import { _ as xe, a as be } from "./eye-CpsTT4yS.js";
const Ce =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADWSURBVEiJ7ZbBEYIwEEWzjgVgB5RAB9KBLVCKlmAJlmAFlKAdEDugg+dlGWMgOwGc8cK/ZLJZ/ks2mQTnZggogGLON7mmZ6Djo05j62BAOWEc98s1gFaNHqERUGkMoF1qXgezHJVCSzespk757AzGSduriPTxoMYuUe4swFCSp5HjtU1utgXIOSED4JVK2GeYJCUiHjhMlTAJ0NNSBiuoABMUjHsR8VZiw3o1oWe8B0dzqnn68rA2+SfaABtgA/wBcHfOJW/GTN3CjsSj+jwu/Vvo46v7DbfJ59X8mczyAAAAAElFTkSuQmCC",
  ke =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC4SURBVDiNrdNhDYMwEIbhL1OABBxsEiZhEioBCXOAhGUKNgfLFIAD5mAS3v2BpSlw7RG+X01Ln9ylnOQIUAE35nkBtccScF2A/qAX6wyMg6dFSVYrn2JM0klSZZz3XszK24M9M+e9w5KAYL2kpzJJOq7s3/eqarAuXcaLVQEEcE6BZhyJNCHz17cp9DA+ttLF1U/YlgyLg70btAFrZ61twAYgrCIRtvSKU7oiJMLqCPyO6wbIDfYsPxDGRdlkfyVeAAAAAElFTkSuQmCC",
  ye =
    new URL("../../brand/pianke-liuguang-128.png", import.meta.url).href,
  Ie = {
    class:
      "relative h-[100vh] w-full px-[84px] pb-[38px] pt-[100px] bg-[#121212]",
    id: "login-win",
  },
  _e = {
    key: 0,
    class: "absolute left-5 top-5 flex items-center gap-[7px] barIcon",
  },
  he = { class: "flex items-center justify-center mb-[20px] gap-[55px]" },
  De = { class: "relative flex flex-1 items-center" },
  Fe = { class: "absolute right-[15px]" },
  Be = { key: 0, class: "text-white select-none" },
  Ee = {
    key: 1,
    class:
      "flex items-center gap-[5px] text-[#666] select-none pointer-events-none",
  },
  Ne = { class: "driver-other-login" },
  Re = { class: "mt-[15px] flex items-center justify-between" },
  Le = { key: 0, class: "w-[12px] h-[12px] mr-[5px]", src: Ce },
  Ue = { key: 1, class: "w-[9px] h-[9px] mr-[5px]", src: ke },
  Ve = P({
    __name: "index",
    setup(Ke) {
      const D = p("darwin"),
        C = p(!1),
        k = p(!1),
        y = p(),
        f = [
          { name: "快捷登录", id: 1 },
          { name: "密码登录", id: 0 },
        ],
        g = p("main"),
        S = $(),
        j = ee(),
        F = p(!1),
        A = p(f[0].id),
        R = p(!0),
        a = p({ mobile: "", smCode: "", password: "" }),
        b = p(61),
        I = p(!1);
      let _ = null;
      const q = {
          mobile: [
            { required: !0, message: "请输入手机号", trigger: "change" },
          ],
          smCode: [
            { required: !0, message: "请输入验证码", trigger: "change" },
          ],
          password: [
            { required: !0, message: "请输入密码", trigger: "change" },
          ],
        },
        L = () => {
          F.value = !F.value;
        },
        U = () => {
          g.value = g.value === "main" ? "sub" : "main";
        },
        H = (t) => {
          var e;
          ((A.value = t), (e = y.value) == null || e.clearValidate());
        };
      async function Y() {
        var r;
        if (I.value) return;
        const { mobile: t } = a.value;
        if (!J()) return;
        const e = g.value === "main" ? 1 : 8;
        I.value = !0;
        try {
          (await ge({ mobile: t, type: e }), (I.value = !1), W());
        } catch (s) {
          ((I.value = !1),
            x({
              message:
                ((r = s.data) == null ? void 0 : r.msg) ||
                s.message ||
                "获取验证码失败",
            }));
        }
      }
      async function V(t) {
        t &&
          (await t.validate(async (e, r) => {
            var s;
            if (e) {
              C.value = !0;
              try {
                const n = {
                    loginType: A.value,
                    phone: a.value.mobile,
                    smsCode: a.value.smCode,
                    password: a.value.password,
                  },
                  {
                    data: v,
                    code: c,
                    msg: w,
                  } = g.value === "main" ? await O(n) : await T(n);
                K(v, c, w);
              } catch (n) {
                (console.log("登录失败", n),
                  (C.value = !1),
                  x({
                    message:
                      ((s = n.data) == null ? void 0 : s.msg) || "登录失败",
                  }));
              }
            }
          }));
      }
      const Z = async (t) => {
          t &&
            (await t.validate(async (e, r) => {
              if (e)
                try {
                  k.value = !0;
                  const s = {
                      loginType: A.value,
                      phone: a.value.mobile,
                      smsCode: a.value.smCode,
                      password: a.value.password,
                    },
                    {
                      data: n,
                      code: v,
                      msg: c,
                    } = g.value === "main" ? await O(s) : await T(s);
                  K(n, v, c);
                } catch (s) {
                  ((k.value = !1), x({ message: s.data.msg }));
                }
            }));
        },
        K = async (t, e, r) => {
          var s, n, v;
          try {
            if (e != 200) return x({ message: r });
            oe.saveAccount(t);
            const c = sessionStorage.getItem("ADDING_ACCOUNT_FROM_SWITCH");
            (j.resetSkeletonState(),
              ae().$reset(),
              t.staffInfo ? S.setStaffInfo(t.staffInfo) : S.setStaffInfo(null),
              localStorage.setItem(le, t.token),
              S.setUserInfo(t.userBaseInfo),
              await new Promise((w) => setTimeout(w, 500)),
              await ne.push("/"),
              (s = window.ipcRenderer) != null &&
                s.setLoginStatus &&
                (await window.ipcRenderer.setLoginStatus(!0, t.token)),
              await ((n = window.ipcRenderer) == null
                ? void 0
                : n.invoke("show-main-window")),
              (C.value = !1),
              (k.value = !1));
            try {
              await S.initConfig({ fallbackLogout: !1 });
            } catch (w) {
              console.warn(
                "[loginFun] initConfig 异常，已隔离不影响登录态:",
                w,
              );
            }
            c === "true" &&
              sessionStorage.removeItem("ADDING_ACCOUNT_FROM_SWITCH");
          } catch (c) {
            (console.log("登录失败", c),
              x({
                message: ((v = c.data) == null ? void 0 : v.msg) || "登录失败",
              }),
              (C.value = !1),
              (k.value = !1));
          }
        },
        X = () => {
          var t;
          (t = window.ipcRenderer) == null || t.invoke("window-close");
        };
      function J() {
        return a.value.mobile
          ? /^[1][3,4,5,6,7,8,9][0-9]{9}$/.test(a.value.mobile)
            ? !0
            : (x({ message: "手机号格式有误" }), !1)
          : (x({ message: "请输入手机号" }), !1);
      }
      const G = async (t) => {
        var e, r;
        switch (t) {
          case "hide":
            (e = window.ipcRenderer) == null || e.invoke("window-min");
            break;
          case "close":
            (r = window.ipcRenderer) == null || r.invoke("window-close");
            break;
        }
      };
      function W() {
        (_ && clearInterval(_),
          (b.value = 60),
          (_ = setInterval(() => {
            (b.value--,
              b.value == 0 && (clearInterval(_), (_ = null), (b.value = 61)));
          }, 1e3)));
      }
      let disposeWechat, wechatHost;
      const wechatRef = (element) => {
        if (element === wechatHost) return;
        disposeWechat?.();
        disposeWechat = undefined;
        wechatHost = element;
        if (element) {
          disposeWechat = window.__ONEFOLIO_WECHAT_MOUNT__(
            element,
            (result) => K(result, 200, "登录成功"),
            () => { R.value = true; },
          );
        }
      };
      return (
        te(async () => {
          var t;
          ((D.value = await ((t = window.ipcRenderer) == null
            ? void 0
            : t.invoke("platform"))),
            S.setPlatform(D.value));
        }),
        (t, e) => {
          const r = re,
            s = fe,
            n = pe,
            v = ie,
            c = ue,
            w = de;
          return (
            l(),
            u("div", Ie, [
              R.value
                ? (l(),
                  u(
                    Q,
                    { key: 0 },
                    [
                      D.value === "darwin"
                        ? (l(),
                          u("div", _e, [
                            o(
                              "div",
                              {
                                class:
                                  "w-[13px] h-[13px] bg-[#FF4443] rounded-[100%] flex items-center justify-center",
                                onClick: e[0] || (e[0] = (i) => G("close")),
                              },
                              [
                                d(
                                  r,
                                  {
                                    size: "10",
                                    class: "!hidden cursor-pointer",
                                  },
                                  { default: m(() => [d(N(ce))]), _: 1 },
                                ),
                              ],
                            ),
                            o(
                              "div",
                              {
                                class:
                                  "w-[13px] h-[13px] bg-[#FFBD00] rounded-[100%] flex items-center justify-center",
                                onClick: e[1] || (e[1] = (i) => G("hide")),
                              },
                              [
                                d(
                                  r,
                                  {
                                    size: "8",
                                    class: "!hidden cursor-pointer",
                                  },
                                  { default: m(() => [d(N(me))]), _: 1 },
                                ),
                              ],
                            ),
                          ]))
                        : B("", !0),
                      D.value === "win32"
                        ? (l(),
                          u("img", {
                            key: 1,
                            class:
                              "absolute right-5 top-5 h-[14px] w-[14px] cursor-pointer",
                            src: we,
                            alt: "",
                            onClick: X,
                          }))
                        : B("", !0),
                      e[14] ||
                        (e[14] = o(
                          "div",
                          {
                            class:
                              "login-brand w-[48px] h-[48px] m-auto mb-[43px] bg-[url('@img/base/logo.png')] bg-[size:100%] bg-no-repeat",
                          },
                          null,
                          -1,
                        )),
                      o("div", he, [
                        o(
                          "div",
                          {
                            class: z([
                              "relative cursor-pointer text-[16px] pb-2",
                              g.value === "main"
                                ? "font-medium text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#0067FF]"
                                : "text-[#666]",
                            ]),
                            onClick: U,
                          },
                          " 主账号 ",
                          2,
                        ),
                        o(
                          "div",
                          {
                            class: z([
                              "relative cursor-pointer text-[16px] pb-2",
                              g.value === "sub"
                                ? "font-medium text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#0067FF]"
                                : "text-[#666]",
                            ]),
                            onClick: U,
                          },
                          " 子账号 ",
                          2,
                        ),
                      ]),
                      o(
                        "div",
                        {
                          class: "mt-[45px]",
                          onKeydown:
                            e[7] || (e[7] = se((i) => V(y.value), ["enter"])),
                        },
                        [
                          d(
                            v,
                            {
                              model: a.value,
                              ref_key: "formRef",
                              ref: y,
                              "label-width": "0px",
                              rules: q,
                              size: "large",
                            },
                            {
                              default: m(() => [
                                d(
                                  n,
                                  {
                                    class:
                                      "reset-el-style onle-name !mb-[19px]",
                                    prop: "mobile",
                                  },
                                  {
                                    default: m(() => [
                                      d(
                                        s,
                                        {
                                          placeholder: "输入手机号",
                                          modelValue: a.value.mobile,
                                          "onUpdate:modelValue":
                                            e[2] ||
                                            (e[2] = (i) =>
                                              (a.value.mobile = i)),
                                          class: "!h-[48px]",
                                          maxlength: "20",
                                        },
                                        null,
                                        8,
                                        ["modelValue"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                A.value === f[0].id
                                  ? (l(),
                                    E(
                                      n,
                                      {
                                        key: 0,
                                        class: "reset-el-style !mb-[19px]",
                                        prop: "smCode",
                                      },
                                      {
                                        default: m(() => [
                                          o("div", De, [
                                            d(
                                              s,
                                              {
                                                placeholder: "输入验证码",
                                                modelValue: a.value.smCode,
                                                "onUpdate:modelValue":
                                                  e[3] ||
                                                  (e[3] = (i) =>
                                                    (a.value.smCode = i)),
                                                class: "flex-1 !h-[48px]",
                                              },
                                              null,
                                              8,
                                              ["modelValue"],
                                            ),
                                            o("div", Fe, [
                                              b.value <= 60
                                                ? (l(),
                                                  u(
                                                    "div",
                                                    Be,
                                                    "倒计时" + M(b.value),
                                                    1,
                                                  ))
                                                : I.value
                                                  ? (l(),
                                                    u("div", Ee, [
                                                      d(
                                                        r,
                                                        {
                                                          class:
                                                            "code-loading-icon",
                                                        },
                                                        {
                                                          default: m(() => [
                                                            d(N(Ae)),
                                                          ]),
                                                          _: 1,
                                                        },
                                                      ),
                                                      e[10] ||
                                                        (e[10] = h(
                                                          " 获取验证码 ",
                                                          -1,
                                                        )),
                                                    ]))
                                                  : (l(),
                                                    u(
                                                      "div",
                                                      {
                                                        key: 2,
                                                        class:
                                                          "cursor-pointer text-white select-none",
                                                        onClick: Y,
                                                      },
                                                      " 获取验证码 ",
                                                    )),
                                            ]),
                                          ]),
                                        ]),
                                        _: 1,
                                      },
                                    ))
                                  : B("", !0),
                                A.value === f[1].id
                                  ? (l(),
                                    E(
                                      n,
                                      {
                                        key: 1,
                                        class:
                                          "reset-el-style onle-name !mb-[19px]",
                                        prop: "password",
                                      },
                                      {
                                        default: m(() => [
                                          d(
                                            s,
                                            {
                                              placeholder: "输入密码",
                                              modelValue: a.value.password,
                                              "onUpdate:modelValue":
                                                e[4] ||
                                                (e[4] = (i) =>
                                                  (a.value.password = i)),
                                              type: F.value
                                                ? "text"
                                                : "password",
                                              class: "!h-[48px]",
                                            },
                                            {
                                              suffix: m(() => [
                                                F.value
                                                  ? (l(),
                                                    u("img", {
                                                      key: 1,
                                                      src: be,
                                                      class:
                                                        "w-[14px] cursor-pointer",
                                                      onClick: L,
                                                    }))
                                                  : (l(),
                                                    u("img", {
                                                      key: 0,
                                                      src: xe,
                                                      class:
                                                        "w-[14px] cursor-pointer",
                                                      onClick: L,
                                                    })),
                                              ]),
                                              _: 1,
                                            },
                                            8,
                                            ["modelValue", "type"],
                                          ),
                                        ]),
                                        _: 1,
                                      },
                                    ))
                                  : B("", !0),
                              ]),
                              _: 1,
                            },
                            8,
                            ["model"],
                          ),
                          A.value === f[0].id && g.value === "main"
                            ? (l(),
                              E(
                                c,
                                {
                                  key: 0,
                                  class:
                                    "w-full !h-[48px] !bg-[#0067FF] !border-[#0067FF] !text-[#fff] !rounded-[8px]",
                                  loading: k.value,
                                  onClick: e[5] || (e[5] = (i) => Z(y.value)),
                                },
                                {
                                  default: m(() => [
                                    ...(e[11] ||
                                      (e[11] = [h("登录/注册", -1)])),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["loading"],
                              ))
                            : (l(),
                              E(
                                c,
                                {
                                  key: 1,
                                  class:
                                    "w-full !h-[48px] !bg-[#0067FF] !border-[#0067FF] !text-[#fff] !rounded-[8px]",
                                  loading: C.value,
                                  onClick: e[6] || (e[6] = (i) => V(y.value)),
                                },
                                {
                                  default: m(() => [
                                    ...(e[12] || (e[12] = [h("登录", -1)])),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["loading"],
                              )),
                        ],
                        32,
                      ),
                      o("div", Ne, [
                        d(w, null, {
                          default: m(() => [
                            ...(e[13] || (e[13] = [h("其他登录", -1)])),
                          ]),
                          _: 1,
                        }),
                      ]),
                      o("div", Re, [
                        o(
                          "div",
                          {
                            class:
                              "text-[12px] text-white cursor-pointer text-center flex items-center justify-center",
                            onClick:
                              e[8] ||
                              (e[8] = (i) =>
                                H(A.value === f[0].id ? f[1].id : f[0].id)),
                          },
                          [
                            A.value === f[0].id
                              ? (l(), u("img", Le))
                              : (l(), u("img", Ue)),
                            h(
                              " " +
                                M(
                                  A.value === f[0].id
                                    ? "密码登录"
                                    : "验证码登录",
                                ),
                              1,
                            ),
                          ],
                        ),
                        o("button", {type: "button", class: "wechat-login-entry", onClick: () => {R.value = false;}}, "微信扫码登录"),
                      ]),
                      e[15] ||
                        (e[15] = o(
                          "div",
                          {
                            class:
                              "absolute bottom-[30px] w-full left-1/2 transform -translate-x-1/2 text-center text-xs text-[#666666]",
                          },
                          " 登录即代表你同意片刻留光用户协议和隐私政策 ",
                          -1,
                        )),
                    ],
                    64,
                  ))
                : (l(), o("div", {key: 1, ref: wechatRef}, null)),
            ])
          );
        }
      );
    },
  }),
  Me = ve(Ve, [["__scopeId", "data-v-250a3fdf"]]);
export { Me as default };
