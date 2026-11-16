import {
  bt as ot,
  bu as Q,
  bv as tt,
  d as rt,
  p as st,
  w as lt,
  aB as it,
  fE as ut,
  o as ct,
  k as ft,
  bA as gt,
  al as dt,
  aR as Z,
  P as d,
  r as et,
  da as pt,
  bJ as mt,
  u as ht,
  C as vt,
  D as xt,
  T as j,
} from "./index-H5P69xwE.js";
import { u as At, a as wt } from "./upload-CJtf3NzT.js";
const yt = ot({
  zIndex: { type: Number, default: 9 },
  rotate: { type: Number, default: -22 },
  width: Number,
  height: Number,
  image: String,
  content: { type: Q([String, Array]), default: "Element Plus" },
  font: { type: Q(Object) },
  gap: { type: Q(Array), default: () => [100, 100] },
  offset: { type: Q(Array) },
});
function bt(s) {
  return s.replace(/([A-Z])/g, "-$1").toLowerCase();
}
function kt(s) {
  return Object.keys(s)
    .map((o) => `${bt(o)}: ${s[o]};`)
    .join(" ");
}
function Tt() {
  return window.devicePixelRatio || 1;
}
const Wt = (s, o) => {
    let e = !1;
    return (
      s.removedNodes.length &&
        o &&
        (e = Array.from(s.removedNodes).includes(o)),
      s.type === "attributes" && s.target === o && (e = !0),
      e
    );
  },
  St = {
    left: [0, 0.5],
    start: [0, 0.5],
    center: [0.5, 0],
    right: [1, -0.5],
    end: [1, -0.5],
  };
function K(s, o, e = 1) {
  const n = document.createElement("canvas"),
    k = n.getContext("2d"),
    m = s * e,
    u = o * e;
  return (
    n.setAttribute("width", `${m}px`),
    n.setAttribute("height", `${u}px`),
    k.save(),
    [k, n, m, u]
  );
}
function Ct() {
  function s(o, e, n, k, m, u, l, h, W) {
    const [i, A, v, S] = K(k, m, n);
    let U = 0;
    if (o instanceof HTMLImageElement) i.drawImage(o, 0, 0, v, S);
    else {
      const {
          color: g,
          fontSize: x,
          fontStyle: G,
          fontWeight: B,
          fontFamily: q,
          textAlign: F,
          textBaseline: H,
        } = u,
        D = Number(x) * n;
      ((i.font = `${G} normal ${B} ${D}px/${m}px ${q}`),
        (i.fillStyle = g),
        (i.textAlign = F),
        (i.textBaseline = H));
      const b = tt(o) ? o : [o];
      if (H !== "top" && b[0]) {
        const J = i.measureText(b[0]);
        i.textBaseline = "top";
        const V = i.measureText(b[0]);
        U = J.actualBoundingBoxAscent - V.actualBoundingBoxAscent;
      }
      b == null ||
        b.forEach((J, V) => {
          const [at, nt] = St[F];
          i.fillText(J ?? "", v * at + W * nt, V * (D + u.fontGap * n));
        });
    }
    const C = (Math.PI / 180) * Number(e),
      X = Math.max(k, m),
      [_, $, c] = K(X, X, n);
    (_.translate(c / 2, c / 2),
      _.rotate(C),
      v > 0 && S > 0 && _.drawImage(A, -v / 2, -S / 2));
    function N(g, x) {
      return [
        g * Math.cos(C) - x * Math.sin(C),
        g * Math.sin(C) + x * Math.cos(C),
      ];
    }
    let O = 0,
      Y = 0,
      R = 0,
      P = 0;
    const T = v / 2,
      L = S / 2;
    [
      [0 - T, 0 - L],
      [0 + T, 0 - L],
      [0 + T, 0 + L],
      [0 - T, 0 + L],
    ].forEach(([g, x]) => {
      const [G, B] = N(g, x);
      ((O = Math.min(O, G)),
        (Y = Math.max(Y, G)),
        (R = Math.min(R, B)),
        (P = Math.max(P, B)));
    });
    const t = O + c / 2,
      r = R + c / 2,
      a = Y - O,
      p = P - R,
      M = l * n,
      w = h * n,
      z = (a + M) * 2,
      E = p + w,
      [I, f] = K(z, E);
    function y(g = 0, x = 0) {
      I.drawImage($, t, r, a, p, g, x + U, a, p);
    }
    return (
      y(),
      y(a + M, -p / 2 - w / 2),
      y(a + M, +p / 2 + w / 2),
      [f.toDataURL(), z / n, E / n]
    );
  }
  return s;
}
var Ot = rt({
    name: "ElWatermark",
    __name: "watermark",
    props: yt,
    setup(s) {
      const o = { position: "relative" },
        e = s,
        n = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.fontGap) ?? 3;
        }),
        k = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.color) ?? "rgba(0,0,0,.15)";
        }),
        m = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.fontSize) ?? 16;
        }),
        u = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.fontWeight) ?? "normal";
        }),
        l = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.fontStyle) ?? "normal";
        }),
        h = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.fontFamily) ?? "sans-serif";
        }),
        W = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.textAlign) ?? "center";
        }),
        i = d(() => {
          var t;
          return ((t = e.font) == null ? void 0 : t.textBaseline) ?? "hanging";
        }),
        A = d(() => e.gap[0]),
        v = d(() => e.gap[1]),
        S = d(() => A.value / 2),
        U = d(() => v.value / 2),
        C = d(() => {
          var t;
          return ((t = e.offset) == null ? void 0 : t[0]) ?? S.value;
        }),
        X = d(() => {
          var t;
          return ((t = e.offset) == null ? void 0 : t[1]) ?? U.value;
        }),
        _ = () => {
          const t = {
            zIndex: e.zIndex,
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            backgroundRepeat: "repeat",
          };
          let r = C.value - S.value,
            a = X.value - U.value;
          return (
            r > 0 &&
              ((t.left = `${r}px`), (t.width = `calc(100% - ${r}px)`), (r = 0)),
            a > 0 &&
              ((t.top = `${a}px`), (t.height = `calc(100% - ${a}px)`), (a = 0)),
            (t.backgroundPosition = `${r}px ${a}px`),
            t
          );
        },
        $ = Z(null),
        c = Z(),
        N = et(!1),
        O = () => {
          c.value && (c.value.remove(), (c.value = void 0));
        },
        Y = (t, r) => {
          var a;
          $.value &&
            c.value &&
            ((N.value = !0),
            c.value.setAttribute(
              "style",
              kt({
                ..._(),
                backgroundImage: `url('${window.__ONEFOLIO_IMAGE_URL__(t, 1000)}')`,
                backgroundSize: `${Math.floor(r)}px`,
              }),
            ),
            (a = $.value) == null || a.append(c.value),
            setTimeout(() => {
              N.value = !1;
            }));
        },
        R = (t) => {
          let r = 120,
            a = 64,
            p = 0;
          const { image: M, content: w, width: z, height: E, rotate: I } = e;
          if (!M && t.measureText) {
            t.font = `${Number(m.value)}px ${h.value}`;
            const f = tt(w) ? w : [w];
            let y = 0,
              g = 0;
            (f.forEach((G) => {
              const {
                  width: B,
                  fontBoundingBoxAscent: q,
                  fontBoundingBoxDescent: F,
                  actualBoundingBoxAscent: H,
                  actualBoundingBoxDescent: D,
                } = t.measureText(G),
                b = pt(q) ? H + D : q + F;
              (B > y && (y = Math.ceil(B)), b > g && (g = Math.ceil(b)));
            }),
              (r = y),
              (a = g * f.length + (f.length - 1) * n.value));
            const x = (Math.PI / 180) * Number(I);
            ((p = Math.ceil(Math.abs(Math.sin(x) * a) / 2)), (r += p));
          }
          return [z ?? r, E ?? a, p];
        },
        P = Ct(),
        T = () => {
          const t = document.createElement("canvas").getContext("2d"),
            r = e.image,
            a = e.content,
            p = e.rotate;
          if (t) {
            c.value || (c.value = document.createElement("div"));
            const M = Tt(),
              [w, z, E] = R(t),
              I = (f) => {
                const [y, g] = P(
                  f || "",
                  p,
                  M,
                  w,
                  z,
                  {
                    color: k.value,
                    fontSize: m.value,
                    fontStyle: l.value,
                    fontWeight: u.value,
                    fontFamily: h.value,
                    fontGap: n.value,
                    textAlign: W.value,
                    textBaseline: i.value,
                  },
                  A.value,
                  v.value,
                  E,
                );
                Y(y, g);
              };
            if (r) {
              const f = new Image();
              ((f.onload = () => {
                I(f);
              }),
                (f.onerror = () => {
                  I(a);
                }),
                (f.crossOrigin = "anonymous"),
                (f.referrerPolicy = "no-referrer"),
                (f.src = r));
            } else I(a);
          }
        };
      return (
        st(() => {
          T();
        }),
        lt(
          () => e,
          () => {
            T();
          },
          { deep: !0, flush: "post" },
        ),
        it(() => {
          O();
        }),
        ut(
          $,
          (t) => {
            N.value ||
              t.forEach((r) => {
                Wt(r, c.value) && (O(), T());
              });
          },
          { attributes: !0, subtree: !0, childList: !0 },
        ),
        (t, r) => (
          ct(),
          ft(
            "div",
            { ref_key: "containerRef", ref: $, style: dt([o]) },
            [gt(t.$slots, "default")],
            4,
          )
        )
      );
    },
  }),
  Mt = Ot;
const Rt = mt(Mt),
  zt =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGkAAABpCAIAAAC24JptAAABGUlEQVR4nO3XMQoCURQEQZWNBff+dxQ8gamJSSejUJUtL2s+C3M9z/Py4X5/fH6+Xk/Xb9fbhUq7TrtOu+74zd/wX1y9u067TrtOu+74zd/wX1y9u067TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu86usCsWtOu067Tr7Aq7YkG7TrtOu+4NQRWVTnYyiIEAAAAASUVORK5CYII=",
  It = window.__ONEFOLIO_SYSTEM_ASSET_URL__("default-watermark.png");
function Et(s) {
  const o = ht(),
    e = et(!1),
    n = async (u, l) => {
      const { data: h } = await vt(),
        W = { ...h, file: u, Key: `/${o.userInfo.id}/${s}/${xt(l || u.name)}` },
        { promise: i } = await At(W),
        A = await i,
        v = {
          fileUrl: A,
          size: Number((u.size / 1024).toFixed(2)),
          source: 17,
          userId: o.userInfo.id,
        };
      return (await wt(v), A);
    };
  return {
    uploadLoading: e,
    handleElectronImageSelect: async (u) => {
      try {
        const l = await window.ipcRenderer.invoke("open-watermark-dialog");
        if (!l) return;
        if (typeof l == "string") {
          j({ message: l });
          return;
        }
        const h = 2 * 1024 * 1024;
        if (l.size > h) {
          j({ message: "图片大小不能超过2M" });
          return;
        }
        e.value = !0;
        const W = await window.ipcRenderer.invoke("read-file-buffer", l.path),
          i = new File([W], l.name, { type: "image/png" }),
          A = await n(i, l.name);
        (u(A), j({ message: "上传成功" }));
      } catch (l) {
        j({ message: l || "上传失败" });
      } finally {
        e.value = !1;
      }
    },
    uploadWatermarkImage: n,
    uploadDefaultWatermarkImage: async () => {
      const asset = await fetch(It, { headers: { accept: "application/json" } });
      if (!asset.ok) throw new Error("默认水印加载失败，请重试");
      const response = asset.headers.get("content-type")?.includes("application/json")
        ? await fetch((await asset.json()).image) : asset;
      if (!response.ok) throw new Error("默认水印加载失败，请重试");
      const l = await response.blob(),
        h = new File([l], "default-watermark.png", { type: "image/png" });
      return await n(h, "default-watermark.png");
    },
  };
}
export { Rt as E, zt as W, It as d, Et as u };
