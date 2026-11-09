import {
  d as c,
  u as l,
  k as m,
  c8 as u,
  e as f,
  b as x,
  l as d,
  o as w,
  m as _,
  T as r,
  V as o,
  Q as b,
} from "./index-H5P69xwE.js";
const E = "" + new URL("front-BRLhyVGb.png", import.meta.url).href,
  I = { class: "w-[350px] m-auto mt-[191px] text-center" },
  v = c({
    __name: "index",
    setup(V) {
      const s = l(),
        i = async () => {
          var t, e;
          switch (s.vipInfo) {
            case o.SELF:
            case o.SELFPRO:
            case o.UNOPEN:
            case o.DATELINE:
              await b(
                "大屏展示为专业版VIP功能，请升级后使用",
                "专业版会员特权",
              );
              break;
            default: {
              let a = (t = s.userInfo) == null ? void 0 : t.subDomainUrl;
              if (
                (a ||
                  (await s.initConfig(),
                  (a = (e = s.userInfo) == null ? void 0 : e.subDomainUrl)),
                !a)
              )
                return r({ message: "未获取到大屏地址" });
              const n = await window.ipcRenderer.invoke(
                "open-url",
                `https://${a}`,
              );
              (n != null && n.success) ||
                r({ message: "打开浏览器失败，请检查系统默认浏览器设置" });
            }
          }
        };
      return (p, t) => {
        const e = d;
        return (
          w(),
          m("div", I, [
            t[1] ||
              (t[1] = u(
                '<img class="w-[350px] m-auto" src="' +
                  E +
                  '" alt=""><div class="text-white text-center text-[20px] mt-[20px]"><span class="text-[#999999]">片刻留光</span><span class="font-bold">电脑展示系统<br>线下谈单</span><span class="text-[#999999]">轻松应对</span></div>',
                2,
              )),
            f(
              e,
              {
                class:
                  "w-[200px] h-[38px] !mt-[30px] !bg-[#303030] !border-[#303030] !text-[#fff] !rounded-[4px]",
                onClick: i,
              },
              {
                default: x(() => [...(t[0] || (t[0] = [_("打开网址", -1)]))]),
                _: 1,
              },
            ),
          ])
        );
      };
    },
  });
export { v as default };
