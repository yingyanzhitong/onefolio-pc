import { C as r } from "./upload-CJtf3NzT.js";
import { C as m, T as p } from "./index-H5P69xwE.js";
async function S(i) {
  if (i)
    try {
      const { data: e } = await m();
      let c = await new window.__YINGJI_COS__();
      const s = i.split(".com/")[1];
      return new Promise((n, o) => {
        c.deleteObject(
          { Bucket: e.bucket, Region: e.region, Key: s },
          function (t, a) {
            t ? o(t) : n(a);
          },
        );
      });
    } catch {
      p({ message: "网络异常，请重试！" });
    }
}
async function f(i) {
  if (!i.length) return;
  const { data: e } = await m();
  let c = await new window.__YINGJI_COS__();
  const s = i.map((n) => (n == null ? void 0 : n.split(".com/")[1]) || "");
  return new Promise((n, o) => {
    c.deleteMultipleObject(
      {
        Bucket: e.bucket,
        Region: e.region,
        Objects: s.map((t) => ({ Key: t })),
      },
      function (t, a) {
        t ? o(t) : n(a);
      },
    );
  });
}
export { S as a, f as d };
