import { d as n, o, k as a, f as e, t as r } from "./index-H5P69xwE.js";
const i = "" + new URL("noData-CiMkkJH0.png", import.meta.url).href,
  p = { class: "flex flex-col items-center justify-center p-6" },
  c = { class: "mt-4 text-[14px] text-[#999999]" },
  x = n({
    __name: "index",
    props: { text: { type: String, default: "暂无数据" } },
    setup(s) {
      return (l, t) => (
        o(),
        a("div", p, [
          t[0] ||
            (t[0] = e(
              "img",
              { src: i, alt: "空数据", class: "w-[60px]" },
              null,
              -1,
            )),
          e("span", c, r(s.text), 1),
        ])
      );
    },
  });
export { x as _ };
