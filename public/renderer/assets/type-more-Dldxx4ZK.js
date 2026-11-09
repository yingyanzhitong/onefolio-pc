import {
  d as g,
  u as d,
  o as h,
  k as w,
  f as k,
  bA as U,
  z as P,
  r as D,
  V as l,
  Q as o,
} from "./index-H5P69xwE.js";
import { c as V } from "./checkCapacity-Dfpk5eFm.js";
const B = ["accept", "multiple"],
  C = g({
    __name: "upload-img",
    props: {
      accept: {},
      multiple: { type: Boolean },
      maxSize: {},
      workPath: {},
      className: {},
      name: {},
    },
    emits: ["file-selected"],
    setup(a, { expose: r, emit: n }) {
      const A = d(),
        p = a,
        f = n,
        t = D(),
        m = async () => {
          var e;
          if ([l.UNOPEN, l.DATELINE].includes(A.vipInfo))
            switch (p.name) {
              case "档期备注图片":
                return (
                  await o("上传图片备注为VIP特权，请开通VIP后使用"),
                  Promise.reject(!1)
                );
              case "主页视频":
                return (
                  await o("上传视频为会员专属服务，请开通后使用"),
                  Promise.reject(!1)
                );
            }
          (await V(), (e = t.value) == null || e.click());
        },
        u = (e) => {
          var c;
          const s = e.target;
          if ((c = s.files) != null && c.length) {
            const I = Array.from(s.files);
            (f("file-selected", I), i());
          }
        },
        i = () => {
          t.value.value = "";
        };
      return (
        r({ clearInput: i }),
        (e, s) => (
          h(),
          w(
            "div",
            { class: P(a.className) },
            [
              k(
                "input",
                {
                  ref_key: "fileInput",
                  ref: t,
                  type: "file",
                  accept: a.accept.join(","),
                  multiple: a.multiple,
                  class: "hidden",
                  onChange: u,
                },
                null,
                40,
                B,
              ),
              U(e.$slots, "default", { triggerUpload: m }),
            ],
            2,
          )
        )
      );
    },
  }),
  J = "" + new URL("Upload-Picture-new-BRrIPniI.png", import.meta.url).href,
  y =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAoCAYAAAC4h3lxAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACkSURBVFiF7dlRDcIwFIXhf00FVMIkDAdIAAdzQKqAi4JJAAk4wAISkFAJPDQzsD3c3Ox8Cv6lfejJBjObgTswEksDagYWoDjHbFGAJdG/JKpvBk7ATLxTaMDbO0JEREREjmwws5GYo6YBjwx8iDcnV1PyLtgrA1f6qI94hap3hIiIiIgc2brILsR8Tr8y8ATOvi2b3RIweVfsUBJ91UT80fcD6h+XFxgPMV4kYAAAAABJRU5ErkJggg==";
export { y as T, J as U, C as _ };
