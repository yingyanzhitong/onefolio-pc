import {
  d as se,
  r as x,
  c as b,
  _ as pe,
  b as n,
  o as d,
  f as s,
  e as i,
  X as Ce,
  ag as Ae,
  y as t,
  m as w,
  t as W,
  H as et,
  T as F,
  af as Ue,
  l as ce,
  cl as De,
  u as tt,
  U as lt,
  w as Z,
  aL as at,
  p as Ve,
  k as y,
  F as H,
  j as C,
  I as de,
  aU as he,
  x as Q,
  z as te,
  s as le,
  Y as ae,
  f9 as Te,
  fa as Ie,
  J as st,
  al as K,
  bM as _e,
  aa as me,
  fg as ot,
  aT as nt,
  P as z,
  f7 as rt,
  fh as it,
  fi as ut,
  cn as dt,
  fj as pt,
  n as Pe,
  h as ct,
  ac as mt,
  aV as ft,
  a8 as vt,
  a9 as wt,
  ah as xt,
  fk as gt,
  a as yt,
  fl as kt,
  K as bt,
  aB as ht,
  cr as _t,
  f4 as St,
  bA as Ct,
} from "./index-H5P69xwE.js";
import { _ as At } from "./edit-CcSTqXIJ.js";
import { _ as Ut } from "./del-DowMvQZh.js";
import { E as Dt, a as Vt } from "./el-select-Dbs4rbt-.js";
import { E as Tt, a as It } from "./el-radio-B8vcGEdN.js";
import { E as Pt } from "./el-slider-Fsc0OHc9.js";
import { E as zt } from "./el-switch-CzX65GcR.js";
import { u as Ft, E as Et, W as $t } from "./useWatermarkUpload-BzVHlI6e.js";
/* empty css                       */ import { _ as Lt } from "./tip-9gc3PT0m.js";
import { l as Rt } from "./vue-draggable-plus-BfExMZG1.js";
import { _ as jt } from "./index.vue_vue_type_script_setup_true_lang-D3nRnbON.js";
import { E as Wt } from "./index-BcpYX-RA.js";
import { E as Bt } from "./index-CN5TXro0.js";
const Mt =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAoCAYAAACIC2hQAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJYSURBVFiFzVjRkZswFFylAjoIqcCU4BKuBJXgDsJV4FwFzFWQEi4dYFcAqQB3sPngaSwLSQijGHbm5nTW077V6gk/DsgIkiXJTn7KnNxZQbLhHc3WerwgWZAc+Ihya10TkKw5xb5cddwcpEazuvotBwmAE4BCxh8APq25n5lyrIPHzcK6/fupVac268Dn29aqz01rbj+uhtwMzG/jasxNK2Z7V+fcDMQ97apaIKwEUAKoAHwHoDE+km4AfiilbpF1nfXRLwBXWXdRSvWLhcrxVSKoBHCwxpOjFbwrpepYEnFSB6ZvAHoAFxlfzfhhE3I0X5x+T6eg89WmR6hbq6kYSLYkT4rkEHHL3nEvuzXjS+i4I4IL3MvnIHnNCcY3TPLs7KIlqUkeU9zKBXG9ktyto6kxQY0zoV8l0CNYe0VaAa6zegci61Cg21Pq3Ym0FrhiTy8Q6eaMi1y98JUisxG8Msf/FJud20OoM4hcdnEWEJ9zkjqbP6esSX25+2uN+8XKprgEuINIFXoIJHkWfYB7HWh992bkNPjKxQneW8BuPjqZ02x+SImfPXqOHbrpov4kxBdM67p6+V2QrOaCU2rUJgkWPsc2rQbQAujkZscEX63x+naS5Mmqp7dAjKa/gx9Cgkm+ZX2O8rFXLRcIdP8+OWsra/53DqGToo8IbDiWQMFpf0tZoy0egzaHUOOOeUUJCvSsLTl9eyDHl8kjcz32JFEMXoEenqOIi2H25scSuM2D7chi4hnB3ouaSux2Th3J49OEccH1GsKS939167UCPfymTru5E/oHMeq9Qlf73uUAAAAASUVORK5CYII=",
  Ot = { class: "flex h-full w-full items-center pl-6 text-base text-white" },
  Ht = { class: "bg-[#17181A] p-6 rounded-b-[8px]" },
  qt = { class: "mt-9 flex justify-end" },
  Kt = se({
    __name: "editTag",
    props: { visible: { type: Boolean }, tagData: {} },
    emits: ["close", "addTag"],
    setup(U, { emit: X }) {
      const M = U,
        A = X,
        S = x(!1),
        _ = x(),
        E = () => {
          A("close");
        },
        I = et({
          name: [
            { required: !0, message: "请输入标签名称", trigger: "change" },
          ],
        }),
        $ = x({ name: M.tagData || "" }),
        q = async (L) => {
          L &&
            (await L.validate(async (h, B) => {
              if (h)
                try {
                  ((S.value = !0),
                    A("close"),
                    A("addTag", $.value.name),
                    (S.value = !1));
                } catch (o) {
                  ((S.value = !1), F({ message: o.data.msg }));
                }
            }));
        };
      return (L, h) => {
        const B = Ae,
          o = Ce,
          T = Ue,
          g = ce;
        return (
          d(),
          b(
            pe,
            { visible: U.visible, "class-name": "w-[400px]", onClose: E },
            {
              title: n(() => [
                s("div", Ot, [
                  s("span", null, W(U.tagData ? "编辑标签" : "新建标签"), 1),
                ]),
              ]),
              default: n(() => [
                s("div", Ht, [
                  i(
                    T,
                    {
                      model: t($),
                      ref_key: "formRef",
                      ref: _,
                      "label-width": "100px",
                      rules: t(I),
                      "hide-required-asterisk": "",
                      "label-position": "top",
                    },
                    {
                      default: n(() => [
                        i(
                          o,
                          { class: "reset-el-style", prop: "name" },
                          {
                            default: n(() => [
                              i(
                                B,
                                {
                                  placeholder: "输入标签名称",
                                  modelValue: t($).name,
                                  "onUpdate:modelValue":
                                    h[0] || (h[0] = (u) => (t($).name = u)),
                                  maxlength: "5",
                                  "show-word-limit": "",
                                },
                                null,
                                8,
                                ["modelValue"],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    ["model", "rules"],
                  ),
                  s("div", qt, [
                    i(
                      g,
                      {
                        class:
                          "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px]",
                        onClick: E,
                      },
                      {
                        default: n(() => [
                          ...(h[2] || (h[2] = [w("取消", -1)])),
                        ]),
                        _: 1,
                      },
                    ),
                    i(
                      g,
                      {
                        type: "primary",
                        class:
                          "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[64px]",
                        onClick: h[1] || (h[1] = (u) => q(t(_))),
                        loading: t(S),
                      },
                      {
                        default: n(() => [
                          ...(h[3] || (h[3] = [w("保存", -1)])),
                        ]),
                        _: 1,
                      },
                      8,
                      ["loading"],
                    ),
                  ]),
                ]),
              ]),
              _: 1,
            },
            8,
            ["visible"],
          )
        );
      };
    },
  }),
  Xt = {
    key: 0,
    class: "flex h-full w-full items-center pl-6 text-base text-white",
  },
  Jt = {
    key: 1,
    class: "flex h-full w-full items-center pl-6 text-base text-white",
  },
  Nt = { class: "bg-[#17181A] p-20 pt-5 pb-0 rounded-b-[8px] h-[500px]" },
  Qt = { class: "tabs" },
  Yt = { class: "tabs-bar" },
  Gt = { class: "panel" },
  Zt = { class: "panel" },
  el = { class: "panel" },
  tl = { class: "flex" },
  ll = { key: 0 },
  al = { key: 1, class: "text-[12px] text-[#808080]" },
  sl = { class: "flex" },
  ol = { class: "text-[12px] text-[#808080] flex items-center" },
  nl = { class: "watermark-main" },
  rl = ["src"],
  il = ["src"],
  ul = { class: "flex" },
  dl = { class: "upload-wrapper relative inline-block" },
  pl = { key: 0, class: "mt-[20px] w-[270px]" },
  cl = { class: "slider-row" },
  ml = { class: "slider-value" },
  fl = { class: "slider-row" },
  vl = { class: "slider-value" },
  wl = { class: "panel" },
  xl = { class: "flex" },
  gl = { class: "flex" },
  yl = { class: "flex gap-[10px] flex-wrap" },
  kl = {
    class: "flex justify-end pl-6 pr-6 pb-4 pt-5 bg-[#17181A] rounded-b-[8px]",
  },
  Se = "https://image.toshow.cc/config/xcx/default-water-maker.png",
  bl = se({
    __name: "editSetting",
    props: { visible: { type: Boolean }, openType: {}, tabIndex: {} },
    emits: ["close", "refresh"],
    setup(U, { expose: X, emit: M }) {
      const A = De(),
        S = U,
        _ = x(!1),
        E = M,
        I = tt(),
        $ = x(),
        q = x(),
        L = x(!1),
        h = x(!1),
        B = x(""),
        o = x({
          name: "",
          optionalTotal: 10,
          addPhotoAmount: 10,
          allowDownloadJx: 0,
          allowDownloadDp: 0,
          netDiskUrl: "",
          passwordAccessSwitch: 1,
          screenshotSwitch: 1,
          labelSwitch: 0,
          noteSwitch: 0,
          password: "",
          labelContent: "",
          createBy: I.userInfo.id,
        }),
        T = x(""),
        g = x(),
        u = z(() => A.presetList),
        v = x(["入册", "精修"]),
        k = x(),
        D = x(""),
        {
          uploadLoading: oe,
          handleElectronImageSelect: ne,
          uploadDefaultWatermarkImage: re,
        } = Ft(lt.selectWatermark),
        l = x({
          watermarkSwitch: 0,
          watermarkType: 1,
          watermarkContent: "片刻留光",
          imageUrl: "",
          transparency: 50,
          fontsize: 50,
        }),
        Y = x({
          watermarkContent: [
            { required: !1, message: "请输入水印内容", trigger: "change" },
          ],
        }),
        P = (a, e) => {
          const m = l.value,
            c = a == null ? void 0 : a.watermarkContent;
          (typeof c == "string" && c.startsWith("http")
            ? ((m.watermarkContent = c),
              (m.watermarkType = 2),
              (m.imageUrl = c))
            : ((m.watermarkContent = c || "片刻留光"),
              (m.watermarkType = 1),
              (m.imageUrl = "")),
            (m.watermarkSwitch = (a == null ? void 0 : a.watermarkSwitch) ?? 0),
            (m.transparency = (a == null ? void 0 : a.transparency) ?? 50),
            (m.fontsize = (a == null ? void 0 : a.fontsize) ?? 50));
        },
        ze = (a) => {
          (a.preventDefault(), a.stopPropagation());
        },
        R = x(2),
        ee = (a) => {
          R.value = a;
        };
      Z(
        () => S.tabIndex,
        (a) => {
          a != null && (R.value = a);
        },
        { deep: !0, immediate: !0 },
      );
      const Fe = z(() => {
          const a = l.value.transparency / 100,
            e = fe.value;
          return { color: `rgba(255, 255, 255, ${a})`, fontSize: `${e}px` };
        }),
        fe = z(() => {
          const m = 8 + (l.value.fontsize / 100) * 12;
          return Math.round(m);
        }),
        ie = z(() => {
          const m = 20 + (l.value.fontsize / 100) * 60;
          return Math.round(m);
        }),
        ue = z(() =>
          l.value.watermarkType !== 2 ? "" : l.value.imageUrl || Se,
        ),
        Ee = z(() => {
          const a = ie.value,
            e = l.value.transparency / 100,
            m = {
              width: `${a}px`,
              height: `${a}px`,
              objectFit: "contain",
              opacity: e,
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 10,
            };
          switch (l.value.watermarkSwitch) {
            case 1:
              return {
                ...m,
                position: "absolute",
                right: "10px",
                bottom: "10px",
                objectPosition: "bottom center",
              };
            case 2:
              return {
                ...m,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              };
            default:
              return m;
          }
        }),
        $e = z(() => {
          const a = l.value.transparency / 100,
            e = fe.value;
          return {
            color: `rgba(255, 255, 255, ${a})`,
            fontSize: `${e}px`,
            pointerEvents: "none",
            userSelect: "none",
            whiteSpace: "nowrap",
          };
        }),
        Le = z(() => {
          const a = ie.value;
          return {
            width: `${a}px`,
            height: `${a}px`,
            objectFit: "contain",
            transform: "rotate(45deg)",
            pointerEvents: "none",
            userSelect: "none",
          };
        }),
        Re = z(() => {
          const a = ie.value,
            e = 20,
            m = 10,
            c = 110,
            f = 110,
            p = a * Math.sqrt(2),
            V = p + e,
            j = p + m,
            J = [];
          for (let G = -p; G < f + p; G += j)
            for (let O = -p; O < c + p; O += V)
              J.push({
                style: {
                  position: "absolute",
                  left: `${O}px`,
                  top: `${G}px`,
                  width: `${a}px`,
                  height: `${a}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                },
              });
          return J;
        });
      Z(
        () => l.value.watermarkType,
        (a, e) => {
          a === 1 && e === 2
            ? (l.value.imageUrl && (D.value = l.value.imageUrl),
              (l.value.imageUrl = ""),
              (!l.value.watermarkContent ||
                l.value.watermarkContent.startsWith("http")) &&
                (l.value.watermarkContent = "片刻留光"))
            : a === 2 &&
              e === 1 &&
              D.value &&
              ((l.value.imageUrl = D.value),
              (l.value.watermarkContent = D.value));
        },
      );
      const je = (a) => {
          const e = /(https?:\/\/pan\.baidu\.com\/s\/\S+)/,
            m = /(?:提取码|密码|pwd)[:：]\s*(\w{4})/i,
            c = /pwd=(\w{4})/i,
            f = a.match(e),
            p = a.match(m),
            V = a.match(c);
          let j = f ? f[0] : null,
            J = p ? p[1] : V ? V[1] : null;
          j &&
            (J
              ? j.includes("?pwd")
                ? (o.value.netDiskUrl = j)
                : (o.value.netDiskUrl = `${j}?pwd=${J}`)
              : (o.value.netDiskUrl = j));
        },
        We = () => {
          if (v.value.length >= 5) return F({ message: "最多创建5个标记" });
          ((h.value = !0), (k.value = void 0));
        },
        Be = (a, e) => {
          ((h.value = !0), (B.value = a), (k.value = e));
        },
        Me = (a) => {
          v.value = v.value.filter((e) => e !== a);
        },
        Oe = (a) => {
          if (v.value.includes(a)) return F({ message: "标签已存在" });
          k.value !== void 0
            ? ((v.value[k.value] = a), (k.value = void 0))
            : v.value.push(a);
        },
        He = () => {
          ((h.value = !1), (B.value = ""));
        };
      (Z(
        () => l.value.watermarkSwitch,
        (a) => {
          a === 0
            ? (Y.value.watermarkContent[0].required = !1)
            : (Y.value.watermarkContent[0].required =
                l.value.watermarkType === 1);
        },
        { immediate: !0, deep: !0 },
      ),
        Z(
          () => l.value.watermarkType,
          (a) => {
            l.value.watermarkSwitch !== 0 &&
              (Y.value.watermarkContent[0].required = a === 1);
          },
        ));
      const qe = z(() => {
          var a;
          return (
            l.value.watermarkSwitch !== 0 &&
            (((a = l.value.watermarkContent) == null ? void 0 : a.trim()) ||
              l.value.imageUrl)
          );
        }),
        Ke = z(() => ({
          position: "relative",
          width: "110px",
          height: "110px",
          borderRadius: "4px",
          backgroundImage: `url(${window.__ONEFOLIO_IMAGE_URL__($t, 1000)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        })),
        Xe = z(() => {
          const e = {
            color: `rgba(255, 255, 255, ${l.value.transparency / 100})`,
            fontSize: "14px",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 10,
          };
          switch (l.value.watermarkSwitch) {
            case 1:
              return {
                ...e,
                position: "absolute",
                right: "10px",
                bottom: "10px",
              };
            case 2:
              return {
                ...e,
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "100%",
                textAlign: "center",
                transform: "translate(-50%, -50%)",
              };
            case 3:
              return {
                ...e,
                position: "absolute",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "flex-start",
              };
            default:
              return { display: "none" };
          }
        }),
        ve = at(async () => {
          o.value.password = Math.random().toString().slice(2, 6);
        }, 1e3),
        Je = (a) => {
          (a === 0 && !o.value.password && ve(),
            a === 1 && (o.value.password = ""));
        },
        Ne = () => {
          var a;
          ((L.value = !0), (a = g.value) == null || a.blur());
        },
        we = () => {
          (E("close"), xe());
        },
        Qe = async (a) => {
          a &&
            (await a.validate(async (e, m) => {
              if (e) {
                _.value = !0;
                let c = { ...o.value, ...l.value };
                if (
                  (l.value.watermarkType === 2 &&
                    ((c.watermarkContent =
                      l.value.imageUrl || l.value.watermarkContent),
                    (c.imageUrl = l.value.imageUrl)),
                  c.labelSwitch === 1 && v.value.length === 0)
                ) {
                  ((R.value = 3),
                    (_.value = !1),
                    F({ message: "至少新建一个标签" }));
                  return;
                }
                if (S.openType !== "项目设置" && o.value.name === "") {
                  ((_.value = !1), F({ message: "请输入预设名称" }));
                  return;
                }
                if (c.allowDownloadDp === 1) {
                  if (c.netDiskUrl) {
                    if (!pt(c.netDiskUrl)) {
                      ((R.value = 1),
                        (_.value = !1),
                        F({ message: "请输入正确的百度网盘链接" }));
                      return;
                    }
                    if (c.netDiskUrl.includes("?pwd")) {
                      const V = c.netDiskUrl.split("?pwd")[1];
                      c.extractedCode = V.split("=")[1];
                    }
                  }
                } else ((c.netDiskUrl = ""), (c.extractedCode = ""));
                c.labelContent = v.value.join(";");
                let f = !1;
                if (
                  l.value.watermarkType === 2 &&
                  !l.value.imageUrl &&
                  l.value.watermarkContent !== Se
                )
                  try {
                    const p = await re();
                    ((l.value.imageUrl = p),
                      (l.value.watermarkContent = p),
                      (c.imageUrl = p),
                      (c.watermarkContent = p));
                  } catch {
                    (F({ message: "默认水印图片上传失败" }),
                      (_.value = !1),
                      (f = !0));
                  }
                if (f) return;
                try {
                  let p = "";
                  (S.openType === "项目设置"
                    ? ((p = "修改成功"),
                      (c.selectPhotoPresetId = T.value),
                      delete c.selectPhotoDetails,
                      await rt(c))
                    : o.value.id !== void 0
                      ? ((p = "修改成功"), await it(c))
                      : ((p = "新增成功"), await ut(c)),
                    F({
                      message: p,
                      onClose: async () => {
                        if ((E("close"), S.openType === "项目设置")) {
                          const { data: V } = await dt({
                            id: A.projectInfo.id,
                          });
                          A.setProjectInfo(V);
                        } else A.getPresetList();
                        _.value = !1;
                      },
                    }));
                } catch (p) {
                  (console.log(p), (_.value = !1), F({ message: p.data.msg }));
                }
              }
            }));
        },
        xe = () => {
          o.value = { name: "" };
        },
        Ye = (a) => {
          var e;
          ((o.value = { ...a }),
            P(a),
            (l.value.transparency = a.transparency || 0),
            (l.value.fontsize = a.fontsize || 0),
            (v.value = a.labelContent
              ? ((e = a.labelContent) == null ? void 0 : e.split(";")) || []
              : []),
            l.value.imageUrl && (D.value = l.value.imageUrl));
        },
        Ge = (a) => {
          var e, m, c;
          if (A.projectInfo.selectPhotoPresetId === a) {
            const f = A.projectInfo;
            ((o.value = { ...f }),
              P(f),
              (l.value.transparency = f.transparency || 0),
              (l.value.fontsize = f.fontsize || 0),
              (v.value =
                ((e = f.labelContent) == null ? void 0 : e.split(";")) || []));
          } else {
            const f = A.presetList.find((p) => p.id === a);
            S.openType === "项目设置"
              ? ((o.value.addPhotoAmount = f.addPhotoAmount),
                (o.value.optionalTotal = f.optionalTotal),
                (o.value.password = f.password),
                (o.value.passwordAccessSwitch = f.passwordAccessSwitch),
                (o.value.screenshotSwitch = f.screenshotSwitch),
                (o.value.netDiskUrl = f.netDiskUrl),
                (o.value.allowDownloadJx = f.allowDownloadJx),
                (o.value.allowDownloadDp = f.allowDownloadDp),
                P(f),
                (l.value.transparency = f.transparency || 0),
                (l.value.fontsize = f.fontsize || 0),
                (o.value.noteSwitch = f.noteSwitch || 0),
                (o.value.labelSwitch = f.labelSwitch || 0),
                (o.value.labelContent = f.labelContent || ""),
                (v.value =
                  ((m = f.labelContent) == null ? void 0 : m.split(";")) || []))
              : ((o.value = { ...f }),
                P(f),
                (l.value.transparency = f.transparency || 0),
                (l.value.fontsize = f.fontsize || 0),
                (v.value =
                  ((c = f.labelContent) == null ? void 0 : c.split(";")) ||
                  []));
          }
          l.value.imageUrl && (D.value = l.value.imageUrl);
        };
      return (
        Ve(() => {
          var a, e;
          if (S.openType === "项目设置") {
            T.value =
              ((a = A.projectInfo) == null ? void 0 : a.selectPhotoPresetId) ||
              "";
            const m = A.projectInfo;
            if (!m) return;
            ((o.value = { ...m }),
              P(m),
              m.transparency && (l.value.transparency = m.transparency),
              m.fontsize && (l.value.fontsize = m.fontsize),
              (v.value =
                ((e = m.labelContent) == null ? void 0 : e.split(";")) || []),
              l.value.imageUrl && (D.value = l.value.imageUrl));
          }
        }),
        X({ form: o, edit: Ye, reset: xe }),
        (a, e) => {
          const m = Vt,
            c = ce,
            f = Dt,
            p = Ce,
            V = Ae,
            j = zt,
            J = st,
            G = Et,
            O = It,
            ge = Tt,
            ye = Ue,
            ke = Pt,
            be = me;
          return (
            d(),
            y(
              H,
              null,
              [
                i(
                  pe,
                  {
                    visible: U.visible,
                    "class-name": "w-[668px]",
                    onClose: we,
                  },
                  {
                    title: n(() => [
                      U.openType === "项目设置"
                        ? (d(),
                          y("div", Xt, [
                            ...(e[27] ||
                              (e[27] = [
                                w(" 项目设置", -1),
                                s(
                                  "span",
                                  {
                                    class:
                                      "relative top-[2px] left-[4px] text-[#808080] text-[12px]",
                                  },
                                  "(修改不影响已有项目设置)",
                                  -1,
                                ),
                              ])),
                          ]))
                        : (d(),
                          y("div", Jt, [
                            s(
                              "span",
                              null,
                              W(t(o).id != null ? "编辑预设" : "项目预设"),
                              1,
                            ),
                          ])),
                    ]),
                    default: n(() => [
                      s("div", Nt, [
                        i(
                          ye,
                          {
                            model: t(o),
                            ref_key: "formRef",
                            ref: $,
                            "label-width": "82px",
                            "hide-required-asterisk": "",
                            onSubmit:
                              e[24] || (e[24] = de(() => {}, ["prevent"])),
                          },
                          {
                            default: n(() => [
                              U.openType === "项目设置"
                                ? (d(),
                                  b(
                                    p,
                                    {
                                      key: 0,
                                      label: "所选预设：",
                                      class: "reset-el-style onle-name",
                                    },
                                    {
                                      default: n(() => [
                                        i(
                                          f,
                                          {
                                            class:
                                              "search-select reset-el-style",
                                            modelValue: t(T),
                                            "onUpdate:modelValue":
                                              e[0] ||
                                              (e[0] = (r) =>
                                                he(T) ? (T.value = r) : null),
                                            placeholder: "选择预设",
                                            ref_key: "searchSelect",
                                            ref: g,
                                            onChange: Ge,
                                          },
                                          {
                                            footer: n(() => [
                                              i(
                                                c,
                                                {
                                                  text: "",
                                                  bg: "",
                                                  size: "small",
                                                  onClick: Ne,
                                                },
                                                {
                                                  default: n(() => [
                                                    ...(e[28] ||
                                                      (e[28] = [
                                                        w(" 编辑项目预设 ", -1),
                                                      ])),
                                                  ]),
                                                  _: 1,
                                                },
                                              ),
                                            ]),
                                            default: n(() => [
                                              (d(!0),
                                              y(
                                                H,
                                                null,
                                                Q(
                                                  t(u),
                                                  (r) => (
                                                    d(),
                                                    b(
                                                      m,
                                                      {
                                                        label: r.name,
                                                        value: r.id,
                                                        key: r.id,
                                                      },
                                                      null,
                                                      8,
                                                      ["label", "value"],
                                                    )
                                                  ),
                                                ),
                                                128,
                                              )),
                                            ]),
                                            _: 1,
                                          },
                                          8,
                                          ["modelValue"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : (d(),
                                  b(
                                    p,
                                    {
                                      key: 1,
                                      label: "预设名称：",
                                      class: "reset-el-style onle-name",
                                      prop: "name",
                                    },
                                    {
                                      default: n(() => [
                                        i(
                                          V,
                                          {
                                            placeholder: "输入预设名称",
                                            modelValue: t(o).name,
                                            "onUpdate:modelValue":
                                              e[1] ||
                                              (e[1] = (r) => (t(o).name = r)),
                                            modelModifiers: { trim: !0 },
                                            maxlength: "10",
                                            "show-word-limit": "",
                                          },
                                          null,
                                          8,
                                          ["modelValue"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  )),
                              s("div", Qt, [
                                s("div", Yt, [
                                  s(
                                    "span",
                                    {
                                      class: te({ current: t(R) === 0 }),
                                      onClick: e[2] || (e[2] = (r) => ee(0)),
                                    },
                                    "选片设置",
                                    2,
                                  ),
                                  s(
                                    "span",
                                    {
                                      class: te({ current: t(R) === 1 }),
                                      onClick: e[3] || (e[3] = (r) => ee(1)),
                                    },
                                    "下载设置",
                                    2,
                                  ),
                                  s(
                                    "span",
                                    {
                                      class: te({ current: t(R) === 3 }),
                                      onClick: e[4] || (e[4] = (r) => ee(3)),
                                    },
                                    "备注标签",
                                    2,
                                  ),
                                  s(
                                    "span",
                                    {
                                      class: te({ current: t(R) === 2 }),
                                      onClick: e[5] || (e[5] = (r) => ee(2)),
                                    },
                                    "版权保护",
                                    2,
                                  ),
                                ]),
                                le(
                                  s(
                                    "div",
                                    Gt,
                                    [
                                      i(
                                        p,
                                        {
                                          label: "可选张数：",
                                          class: "reset-el-style",
                                          prop: "optionalTotal",
                                        },
                                        {
                                          default: n(() => [
                                            i(
                                              V,
                                              {
                                                placeholder: "输入免费可选张数",
                                                type: "number",
                                                modelValue: t(o).optionalTotal,
                                                "onUpdate:modelValue":
                                                  e[6] ||
                                                  (e[6] = (r) =>
                                                    (t(o).optionalTotal = r)),
                                                oninput: (r) =>
                                                  (r.target.value =
                                                    r.target.value.slice(0, 8)),
                                              },
                                              {
                                                append: n(() => [
                                                  ...(e[29] ||
                                                    (e[29] = [w("张", -1)])),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["modelValue", "oninput"],
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      i(
                                        p,
                                        {
                                          label: "加片收费：",
                                          class: "reset-el-style",
                                          prop: "addPhotoAmount",
                                        },
                                        {
                                          default: n(() => [
                                            i(
                                              V,
                                              {
                                                placeholder: "输入超出加片费用",
                                                type: "number",
                                                modelValue: t(o).addPhotoAmount,
                                                "onUpdate:modelValue":
                                                  e[7] ||
                                                  (e[7] = (r) =>
                                                    (t(o).addPhotoAmount = r)),
                                                oninput: (r) =>
                                                  (r.target.value =
                                                    r.target.value.slice(0, 8)),
                                              },
                                              {
                                                append: n(() => [
                                                  ...(e[30] ||
                                                    (e[30] = [w("元/张", -1)])),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["modelValue", "oninput"],
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                    ],
                                    512,
                                  ),
                                  [[ae, t(R) === 0]],
                                ),
                                le(
                                  s(
                                    "div",
                                    Zt,
                                    [
                                      i(
                                        p,
                                        {
                                          label: "精修下载：",
                                          class:
                                            "reset-el-style placeholder-style",
                                        },
                                        {
                                          default: n(() => [
                                            i(
                                              f,
                                              {
                                                modelValue:
                                                  t(o).allowDownloadJx,
                                                "onUpdate:modelValue":
                                                  e[8] ||
                                                  (e[8] = (r) =>
                                                    (t(o).allowDownloadJx = r)),
                                              },
                                              {
                                                default: n(() => [
                                                  (d(!0),
                                                  y(
                                                    H,
                                                    null,
                                                    Q(
                                                      t(Te),
                                                      (r) => (
                                                        d(),
                                                        b(
                                                          m,
                                                          {
                                                            label: r.name,
                                                            value: r.value,
                                                            key: r.name,
                                                          },
                                                          null,
                                                          8,
                                                          ["label", "value"],
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["modelValue"],
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      i(
                                        p,
                                        {
                                          label: "底片下载：",
                                          class:
                                            "reset-el-style placeholder-style",
                                        },
                                        {
                                          default: n(() => [
                                            i(
                                              f,
                                              {
                                                modelValue:
                                                  t(o).allowDownloadDp,
                                                "onUpdate:modelValue":
                                                  e[9] ||
                                                  (e[9] = (r) =>
                                                    (t(o).allowDownloadDp = r)),
                                              },
                                              {
                                                default: n(() => [
                                                  (d(!0),
                                                  y(
                                                    H,
                                                    null,
                                                    Q(
                                                      t(Ie),
                                                      (r) => (
                                                        d(),
                                                        b(
                                                          m,
                                                          {
                                                            label: r.name,
                                                            value: r.value,
                                                            key: r.name,
                                                          },
                                                          null,
                                                          8,
                                                          ["label", "value"],
                                                        )
                                                      ),
                                                    ),
                                                    128,
                                                  )),
                                                ]),
                                                _: 1,
                                              },
                                              8,
                                              ["modelValue"],
                                            ),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      U.openType === "项目设置" &&
                                      t(o).allowDownloadDp === 1
                                        ? (d(),
                                          b(
                                            p,
                                            {
                                              key: 0,
                                              label: "网盘链接：",
                                              class: "reset-el-style btMargin",
                                              prop: "netDiskUrl",
                                            },
                                            {
                                              default: n(() => [
                                                i(
                                                  V,
                                                  {
                                                    type: "textarea",
                                                    modelValue: t(o).netDiskUrl,
                                                    "onUpdate:modelValue":
                                                      e[10] ||
                                                      (e[10] = (r) =>
                                                        (t(o).netDiskUrl = r)),
                                                    modelModifiers: {
                                                      trim: !0,
                                                    },
                                                    maxlength: "200",
                                                    "show-word-limit": "",
                                                    placeholder:
                                                      "上传底片至网盘，粘贴并识别网盘分享链接",
                                                    onInput: je,
                                                  },
                                                  null,
                                                  8,
                                                  ["modelValue"],
                                                ),
                                                e[31] ||
                                                  (e[31] = s(
                                                    "div",
                                                    {
                                                      class:
                                                        "text-[#808080] text-[12px] h-[20px] leading-[20px] mt-[10px]",
                                                    },
                                                    "使用网盘下载可极大程度降低存储占用，节约成本；",
                                                    -1,
                                                  )),
                                                e[32] ||
                                                  (e[32] = s(
                                                    "div",
                                                    {
                                                      class:
                                                        "text-[#808080] text-[12px] h-[20px] leading-[20px]",
                                                    },
                                                    " 且客户可跳转网盘中，直接下载或转存全部底片",
                                                    -1,
                                                  )),
                                              ]),
                                              _: 1,
                                            },
                                          ))
                                        : C("", !0),
                                    ],
                                    512,
                                  ),
                                  [[ae, t(R) === 1]],
                                ),
                                le(
                                  s(
                                    "div",
                                    el,
                                    [
                                      i(
                                        p,
                                        {
                                          label: "密码访问：",
                                          class: "reset-el-style",
                                          prop: "passwordAccessSwitch",
                                        },
                                        {
                                          default: n(() => [
                                            s("div", tl, [
                                              i(
                                                j,
                                                {
                                                  modelValue:
                                                    t(o).passwordAccessSwitch,
                                                  "onUpdate:modelValue":
                                                    e[11] ||
                                                    (e[11] = (r) =>
                                                      (t(
                                                        o,
                                                      ).passwordAccessSwitch =
                                                        r)),
                                                  "inline-prompt": "",
                                                  "active-text": "开",
                                                  "inactive-text": "关",
                                                  style: {
                                                    "--el-switch-on-color":
                                                      "#0067FF",
                                                    "--el-switch-off-color":
                                                      "#808080",
                                                  },
                                                  class: "mr-[20px]",
                                                  "active-value": 0,
                                                  "inactive-value": 1,
                                                  onChange: Je,
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              U.openType === "项目设置"
                                                ? (d(),
                                                  y("div", ll, [
                                                    t(o)
                                                      .passwordAccessSwitch ===
                                                    0
                                                      ? (d(),
                                                        b(
                                                          V,
                                                          {
                                                            key: 0,
                                                            modelValue:
                                                              t(o).password,
                                                            "onUpdate:modelValue":
                                                              e[12] ||
                                                              (e[12] = (r) =>
                                                                (t(o).password =
                                                                  r)),
                                                            placeholder:
                                                              "系统随机生成，无法修改",
                                                            readonly: "",
                                                            maxlength: "18",
                                                          },
                                                          {
                                                            append: n(() => [
                                                              i(
                                                                c,
                                                                {
                                                                  class:
                                                                    "!relative !right-[4px] !w-[68px] !rounded-0 !bg-[#0e0a0a] !h-[24px] !text-[12px] !flex !items-center",
                                                                  onClick:
                                                                    t(ve),
                                                                },
                                                                {
                                                                  default: n(
                                                                    () => [
                                                                      ...(e[33] ||
                                                                        (e[33] =
                                                                          [
                                                                            w(
                                                                              "随机生成",
                                                                              -1,
                                                                            ),
                                                                          ])),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                                8,
                                                                ["onClick"],
                                                              ),
                                                            ]),
                                                            _: 1,
                                                          },
                                                          8,
                                                          ["modelValue"],
                                                        ))
                                                      : C("", !0),
                                                    e[34] ||
                                                      (e[34] = s(
                                                        "div",
                                                        {
                                                          class:
                                                            "text-[12px] text-[#808080]",
                                                        },
                                                        "开启后，客户需要输入正确密码才可以查看",
                                                        -1,
                                                      )),
                                                  ]))
                                                : C("", !0),
                                              U.openType === "编辑预设"
                                                ? (d(),
                                                  y(
                                                    "div",
                                                    al,
                                                    "开启后，创建项目时默认一个随机密码",
                                                  ))
                                                : C("", !0),
                                            ]),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      i(
                                        p,
                                        {
                                          label: "截图/录屏保护：",
                                          "label-width": "120px",
                                          class: "reset-el-style",
                                          prop: "screenshotSwitch",
                                        },
                                        {
                                          default: n(() => [
                                            s("div", sl, [
                                              i(
                                                j,
                                                {
                                                  modelValue:
                                                    t(o).screenshotSwitch,
                                                  "onUpdate:modelValue":
                                                    e[13] ||
                                                    (e[13] = (r) =>
                                                      (t(o).screenshotSwitch =
                                                        r)),
                                                  "inline-prompt": "",
                                                  "active-text": "开",
                                                  "inactive-text": "关",
                                                  style: {
                                                    "--el-switch-on-color":
                                                      "#0067FF",
                                                    "--el-switch-off-color":
                                                      "#808080",
                                                  },
                                                  class: "mr-[20px]",
                                                  "active-value": 0,
                                                  "inactive-value": 1,
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              s("div", ol, [
                                                e[37] ||
                                                  (e[37] = w(
                                                    "开启后，客户违规截图/录屏会触发截图保护程序 ",
                                                    -1,
                                                  )),
                                                i(
                                                  J,
                                                  {
                                                    effect: "dark",
                                                    placement: "top",
                                                    "hide-after": 0,
                                                    enterable: !0,
                                                  },
                                                  {
                                                    content: n(() => [
                                                      ...(e[35] ||
                                                        (e[35] = [
                                                          s(
                                                            "div",
                                                            {
                                                              class: "p-[10px]",
                                                              style: {
                                                                "max-width":
                                                                  "520px",
                                                              },
                                                            },
                                                            [
                                                              s(
                                                                "div",
                                                                {
                                                                  class:
                                                                    "font-bold mb-1",
                                                                },
                                                                "安卓与苹果截图保护存在差异：",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class: "mb-1",
                                                                },
                                                                "·使用Android手机时：",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class:
                                                                    "ml-3 mb-2",
                                                                },
                                                                "截图：无法截图，小程序会提示：被截图的页面为隐私页面且不允许截图。",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class:
                                                                    "ml-3 mb-2",
                                                                },
                                                                "录屏：可以录屏，但录的视频始终为黑屏，不会呈现任何内容。",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class: "mb-1",
                                                                },
                                                                "·使用iOS手机时：",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class: "ml-3",
                                                                },
                                                                "截图：第一次截图会弹框警告，再次出现截图行为时，项目将被锁定且无法继续选片及其他任何操作(工作室可后台进行解锁)",
                                                              ),
                                                              s(
                                                                "div",
                                                                {
                                                                  class: "ml-3",
                                                                },
                                                                "录屏：与截图表现一致。",
                                                              ),
                                                            ],
                                                            -1,
                                                          ),
                                                        ])),
                                                    ]),
                                                    default: n(() => [
                                                      e[36] ||
                                                        (e[36] = s(
                                                          "img",
                                                          {
                                                            src: Lt,
                                                            class:
                                                              "w-[14px] h-[14px] ml-[5px]",
                                                          },
                                                          null,
                                                          -1,
                                                        )),
                                                    ]),
                                                    _: 1,
                                                  },
                                                ),
                                              ]),
                                            ]),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      s("div", nl, [
                                        s(
                                          "div",
                                          {
                                            class: "preview-area",
                                            style: K(t(Ke)),
                                          },
                                          [
                                            t(l).watermarkType === 2 &&
                                            t(l).watermarkSwitch !== 0 &&
                                            t(ue)
                                              ? (d(),
                                                y(
                                                  H,
                                                  { key: 0 },
                                                  [
                                                    t(l).watermarkSwitch === 3
                                                      ? (d(),
                                                        y(
                                                          "div",
                                                          {
                                                            key: 0,
                                                            class:
                                                              "tiled-watermark-container",
                                                            style: K({
                                                              opacity:
                                                                t(l)
                                                                  .transparency /
                                                                100,
                                                            }),
                                                          },
                                                          [
                                                            (d(!0),
                                                            y(
                                                              H,
                                                              null,
                                                              Q(
                                                                t(Re),
                                                                (r, N) => (
                                                                  d(),
                                                                  y(
                                                                    "div",
                                                                    {
                                                                      key: N,
                                                                      class:
                                                                        "tiled-watermark-item",
                                                                      style: K(
                                                                        r.style,
                                                                      ),
                                                                    },
                                                                    [
                                                                      s(
                                                                        "img",
                                                                        {
                                                                          src: t(
                                                                            ue,
                                                                          ),
                                                                          style:
                                                                            K(
                                                                              t(
                                                                                Le,
                                                                              ),
                                                                            ),
                                                                        },
                                                                        null,
                                                                        12,
                                                                        rl,
                                                                      ),
                                                                    ],
                                                                    4,
                                                                  )
                                                                ),
                                                              ),
                                                              128,
                                                            )),
                                                          ],
                                                          4,
                                                        ))
                                                      : (d(),
                                                        y(
                                                          "img",
                                                          {
                                                            key: 1,
                                                            src: t(ue),
                                                            style: K(t(Ee)),
                                                          },
                                                          null,
                                                          12,
                                                          il,
                                                        )),
                                                  ],
                                                  64,
                                                ))
                                              : t(qe)
                                                ? (d(),
                                                  y(
                                                    "div",
                                                    {
                                                      key: 1,
                                                      class: "watermark",
                                                      style: K(t(Xe)),
                                                    },
                                                    [
                                                      t(l).watermarkSwitch === 3
                                                        ? (d(),
                                                          b(
                                                            G,
                                                            {
                                                              key: 0,
                                                              content:
                                                                t(l)
                                                                  .watermarkContent,
                                                              font: t(Fe),
                                                              zIndex: "10",
                                                              gap: [10, 20],
                                                              rotate: "45",
                                                              alpha:
                                                                t(l)
                                                                  .transparency /
                                                                100,
                                                            },
                                                            {
                                                              default: n(() => [
                                                                ...(e[38] ||
                                                                  (e[38] = [
                                                                    s(
                                                                      "div",
                                                                      {
                                                                        style: {
                                                                          height:
                                                                            "110px",
                                                                          width:
                                                                            "110px",
                                                                        },
                                                                      },
                                                                      null,
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                            8,
                                                            [
                                                              "content",
                                                              "font",
                                                              "alpha",
                                                            ],
                                                          ))
                                                        : (d(),
                                                          y(
                                                            "span",
                                                            {
                                                              key: 1,
                                                              style: K(t($e)),
                                                            },
                                                            W(
                                                              t(l)
                                                                .watermarkContent,
                                                            ),
                                                            5,
                                                          )),
                                                    ],
                                                    4,
                                                  ))
                                                : C("", !0),
                                          ],
                                          4,
                                        ),
                                        i(
                                          ye,
                                          {
                                            model: t(l),
                                            "label-width": "90px",
                                            ref_key: "waterFormRef",
                                            ref: q,
                                            rules: t(Y),
                                          },
                                          {
                                            default: n(() => [
                                              i(
                                                p,
                                                {
                                                  label: "水印分布：",
                                                  class: "label-style",
                                                },
                                                {
                                                  default: n(() => [
                                                    i(
                                                      ge,
                                                      {
                                                        modelValue:
                                                          t(l).watermarkSwitch,
                                                        "onUpdate:modelValue":
                                                          e[14] ||
                                                          (e[14] = (r) =>
                                                            (t(
                                                              l,
                                                            ).watermarkSwitch =
                                                              r)),
                                                      },
                                                      {
                                                        default: n(() => [
                                                          i(
                                                            O,
                                                            { value: 0 },
                                                            {
                                                              default: n(() => [
                                                                ...(e[39] ||
                                                                  (e[39] = [
                                                                    w("无", -1),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                          ),
                                                          i(
                                                            O,
                                                            { value: 1 },
                                                            {
                                                              default: n(() => [
                                                                ...(e[40] ||
                                                                  (e[40] = [
                                                                    w(
                                                                      "右下",
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                          ),
                                                          i(
                                                            O,
                                                            { value: 2 },
                                                            {
                                                              default: n(() => [
                                                                ...(e[41] ||
                                                                  (e[41] = [
                                                                    w(
                                                                      "居中",
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                          ),
                                                          i(
                                                            O,
                                                            { value: 3 },
                                                            {
                                                              default: n(() => [
                                                                ...(e[42] ||
                                                                  (e[42] = [
                                                                    w(
                                                                      "平铺",
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                          ),
                                                        ]),
                                                        _: 1,
                                                      },
                                                      8,
                                                      ["modelValue"],
                                                    ),
                                                  ]),
                                                  _: 1,
                                                },
                                              ),
                                              t(l).watermarkSwitch !== 0
                                                ? (d(),
                                                  b(
                                                    p,
                                                    {
                                                      key: 0,
                                                      label: "水印类型：",
                                                      class: "label-style",
                                                    },
                                                    {
                                                      default: n(() => [
                                                        s("div", ul, [
                                                          i(
                                                            ge,
                                                            {
                                                              modelValue:
                                                                t(l)
                                                                  .watermarkType,
                                                              "onUpdate:modelValue":
                                                                e[15] ||
                                                                (e[15] = (r) =>
                                                                  (t(
                                                                    l,
                                                                  ).watermarkType =
                                                                    r)),
                                                              class: "shrink-0",
                                                            },
                                                            {
                                                              default: n(() => [
                                                                i(
                                                                  O,
                                                                  { value: 2 },
                                                                  {
                                                                    default: n(
                                                                      () => [
                                                                        ...(e[43] ||
                                                                          (e[43] =
                                                                            [
                                                                              w(
                                                                                "图片",
                                                                                -1,
                                                                              ),
                                                                            ])),
                                                                      ],
                                                                    ),
                                                                    _: 1,
                                                                  },
                                                                ),
                                                                i(
                                                                  O,
                                                                  { value: 1 },
                                                                  {
                                                                    default: n(
                                                                      () => [
                                                                        ...(e[44] ||
                                                                          (e[44] =
                                                                            [
                                                                              w(
                                                                                "文字",
                                                                                -1,
                                                                              ),
                                                                            ])),
                                                                      ],
                                                                    ),
                                                                    _: 1,
                                                                  },
                                                                ),
                                                              ]),
                                                              _: 1,
                                                            },
                                                            8,
                                                            ["modelValue"],
                                                          ),
                                                          t(l).watermarkType ===
                                                          1
                                                            ? (d(),
                                                              b(
                                                                p,
                                                                {
                                                                  key: 0,
                                                                  "label-width":
                                                                    "0",
                                                                  class:
                                                                    "reset-el-style label-style",
                                                                  prop: "watermarkContent",
                                                                },
                                                                {
                                                                  default: n(
                                                                    () => [
                                                                      i(
                                                                        V,
                                                                        {
                                                                          modelValue:
                                                                            t(l)
                                                                              .watermarkContent,
                                                                          "onUpdate:modelValue":
                                                                            e[16] ||
                                                                            (e[16] =
                                                                              (
                                                                                r,
                                                                              ) =>
                                                                                (t(
                                                                                  l,
                                                                                ).watermarkContent =
                                                                                  r)),
                                                                          placeholder:
                                                                            "请输入水印文字内容",
                                                                          maxlength:
                                                                            "10",
                                                                          "show-word-limit":
                                                                            "",
                                                                          onKeyup:
                                                                            e[17] ||
                                                                            (e[17] =
                                                                              _e(
                                                                                de(() => {}, [
                                                                                  "prevent",
                                                                                  "stop",
                                                                                ]),
                                                                                [
                                                                                  "enter",
                                                                                ],
                                                                              )),
                                                                          onKeydown:
                                                                            _e(
                                                                              de(
                                                                                ze,
                                                                                [
                                                                                  "prevent",
                                                                                ],
                                                                              ),
                                                                              [
                                                                                "enter",
                                                                              ],
                                                                            ),
                                                                        },
                                                                        null,
                                                                        8,
                                                                        [
                                                                          "modelValue",
                                                                          "onKeydown",
                                                                        ],
                                                                      ),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ))
                                                            : C("", !0),
                                                          t(l).watermarkType ===
                                                          2
                                                            ? (d(),
                                                              b(
                                                                p,
                                                                {
                                                                  key: 1,
                                                                  "label-width":
                                                                    "0",
                                                                  class:
                                                                    "relative",
                                                                },
                                                                {
                                                                  default: n(
                                                                    () => [
                                                                      s(
                                                                        "div",
                                                                        dl,
                                                                        [
                                                                          i(
                                                                            c,
                                                                            {
                                                                              type: "primary",
                                                                              class:
                                                                                "upload-btn",
                                                                              loading:
                                                                                t(
                                                                                  oe,
                                                                                ),
                                                                              onClick:
                                                                                e[18] ||
                                                                                (e[18] =
                                                                                  (
                                                                                    r,
                                                                                  ) => {
                                                                                    t(
                                                                                      ne,
                                                                                    )(
                                                                                      (
                                                                                        N,
                                                                                      ) => {
                                                                                        ((t(
                                                                                          l,
                                                                                        ).imageUrl =
                                                                                          N),
                                                                                          (D.value =
                                                                                            N),
                                                                                          (t(
                                                                                            l,
                                                                                          ).watermarkContent =
                                                                                            N));
                                                                                      },
                                                                                    );
                                                                                  }),
                                                                            },
                                                                            {
                                                                              default:
                                                                                n(
                                                                                  () => [
                                                                                    ...(e[45] ||
                                                                                      (e[45] =
                                                                                        [
                                                                                          w(
                                                                                            "上传水印图片",
                                                                                            -1,
                                                                                          ),
                                                                                        ])),
                                                                                  ],
                                                                                ),
                                                                              _: 1,
                                                                            },
                                                                            8,
                                                                            [
                                                                              "loading",
                                                                            ],
                                                                          ),
                                                                          e[46] ||
                                                                            (e[46] =
                                                                              s(
                                                                                "div",
                                                                                {
                                                                                  class:
                                                                                    "upload-tip absolute text-[#808080] text-[12px] top-full left-0 mt-1 whitespace-nowrap",
                                                                                },
                                                                                " (支持PNG格式，大小不超过2M)",
                                                                                -1,
                                                                              )),
                                                                        ],
                                                                      ),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ))
                                                            : C("", !0),
                                                        ]),
                                                      ]),
                                                      _: 1,
                                                    },
                                                  ))
                                                : C("", !0),
                                            ]),
                                            _: 1,
                                          },
                                          8,
                                          ["model", "rules"],
                                        ),
                                      ]),
                                      t(l).watermarkSwitch !== 0
                                        ? (d(),
                                          y("div", pl, [
                                            s("div", cl, [
                                              e[47] ||
                                                (e[47] = s(
                                                  "span",
                                                  { class: "slider-label" },
                                                  "不透明度",
                                                  -1,
                                                )),
                                              i(
                                                ke,
                                                {
                                                  modelValue: t(l).transparency,
                                                  "onUpdate:modelValue":
                                                    e[19] ||
                                                    (e[19] = (r) =>
                                                      (t(l).transparency = r)),
                                                  min: 0,
                                                  max: 100,
                                                  "show-tooltip": !1,
                                                  size: "small",
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              s(
                                                "span",
                                                ml,
                                                W(t(l).transparency) + "%",
                                                1,
                                              ),
                                            ]),
                                            s("div", fl, [
                                              e[48] ||
                                                (e[48] = s(
                                                  "span",
                                                  { class: "slider-label" },
                                                  "水印大小",
                                                  -1,
                                                )),
                                              i(
                                                ke,
                                                {
                                                  modelValue: t(l).fontsize,
                                                  "onUpdate:modelValue":
                                                    e[20] ||
                                                    (e[20] = (r) =>
                                                      (t(l).fontsize = r)),
                                                  min: 0,
                                                  max: 100,
                                                  "show-tooltip": !1,
                                                  size: "small",
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              s(
                                                "span",
                                                vl,
                                                W(t(l).fontsize) + "%",
                                                1,
                                              ),
                                            ]),
                                          ]))
                                        : C("", !0),
                                    ],
                                    512,
                                  ),
                                  [[ae, t(R) === 2]],
                                ),
                                le(
                                  s(
                                    "div",
                                    wl,
                                    [
                                      i(
                                        p,
                                        {
                                          label: "选片备注：",
                                          class: "reset-el-style",
                                          prop: "noteSwitch",
                                        },
                                        {
                                          default: n(() => [
                                            s("div", xl, [
                                              i(
                                                j,
                                                {
                                                  modelValue: t(o).noteSwitch,
                                                  "onUpdate:modelValue":
                                                    e[21] ||
                                                    (e[21] = (r) =>
                                                      (t(o).noteSwitch = r)),
                                                  "inline-prompt": "",
                                                  "active-text": "开",
                                                  "inactive-text": "关",
                                                  style: {
                                                    "--el-switch-on-color":
                                                      "#0067FF",
                                                    "--el-switch-off-color":
                                                      "#808080",
                                                  },
                                                  class: "mr-[20px]",
                                                  "active-value": 1,
                                                  "inactive-value": 0,
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              e[49] ||
                                                (e[49] = s(
                                                  "div",
                                                  {
                                                    class:
                                                      "text-[12px] text-[#808080]",
                                                  },
                                                  "开启后，客户选片时可对照片填写备注说明。",
                                                  -1,
                                                )),
                                            ]),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      i(
                                        p,
                                        {
                                          label: "选片标签：",
                                          class: "reset-el-style",
                                          prop: "labelSwitch",
                                        },
                                        {
                                          default: n(() => [
                                            s("div", gl, [
                                              i(
                                                j,
                                                {
                                                  modelValue: t(o).labelSwitch,
                                                  "onUpdate:modelValue":
                                                    e[22] ||
                                                    (e[22] = (r) =>
                                                      (t(o).labelSwitch = r)),
                                                  "inline-prompt": "",
                                                  "active-text": "开",
                                                  "inactive-text": "关",
                                                  style: {
                                                    "--el-switch-on-color":
                                                      "#0067FF",
                                                    "--el-switch-off-color":
                                                      "#808080",
                                                  },
                                                  class: "mr-[20px]",
                                                  "active-value": 1,
                                                  "inactive-value": 0,
                                                },
                                                null,
                                                8,
                                                ["modelValue"],
                                              ),
                                              e[50] ||
                                                (e[50] = s(
                                                  "div",
                                                  {
                                                    class:
                                                      "text-[12px] text-[#808080]",
                                                  },
                                                  "开启后，客户选片时可对照片进行标签标记。",
                                                  -1,
                                                )),
                                            ]),
                                          ]),
                                          _: 1,
                                        },
                                      ),
                                      t(o).labelSwitch
                                        ? (d(),
                                          b(
                                            p,
                                            { key: 0, class: "reset-el-style" },
                                            {
                                              default: n(() => [
                                                s("div", yl, [
                                                  i(
                                                    t(Rt),
                                                    {
                                                      modelValue: t(v),
                                                      "onUpdate:modelValue":
                                                        e[23] ||
                                                        (e[23] = (r) =>
                                                          he(v)
                                                            ? (v.value = r)
                                                            : null),
                                                      draggable:
                                                        ".components-list",
                                                      class:
                                                        "flex max-w-[470px] flex-wrap gap-[10px]",
                                                      ref: "draggableRef",
                                                      animation: 150,
                                                    },
                                                    {
                                                      default: n(() => [
                                                        (d(!0),
                                                        y(
                                                          H,
                                                          null,
                                                          Q(
                                                            t(v),
                                                            (r, N) => (
                                                              d(),
                                                              b(
                                                                c,
                                                                {
                                                                  class:
                                                                    "relative !bg-[#303030] !border-[#303030] !text-[#fff] !ml-[0] !h-[32px] components-list",
                                                                  key: r,
                                                                  onClick: (
                                                                    Ze,
                                                                  ) => Be(r, N),
                                                                },
                                                                {
                                                                  default: n(
                                                                    () => [
                                                                      w(
                                                                        W(r) +
                                                                          " ",
                                                                        1,
                                                                      ),
                                                                      i(
                                                                        be,
                                                                        {
                                                                          class:
                                                                            "!absolute text-[14px] top-[-7px] right-[-4px]",
                                                                          onClick:
                                                                            (
                                                                              Ze,
                                                                            ) =>
                                                                              Me(
                                                                                r,
                                                                              ),
                                                                        },
                                                                        {
                                                                          default:
                                                                            n(
                                                                              () => [
                                                                                i(
                                                                                  t(
                                                                                    ot,
                                                                                  ),
                                                                                ),
                                                                              ],
                                                                            ),
                                                                          _: 1,
                                                                        },
                                                                        8,
                                                                        [
                                                                          "onClick",
                                                                        ],
                                                                      ),
                                                                    ],
                                                                  ),
                                                                  _: 2,
                                                                },
                                                                1032,
                                                                ["onClick"],
                                                              )
                                                            ),
                                                          ),
                                                          128,
                                                        )),
                                                        i(
                                                          c,
                                                          {
                                                            class:
                                                              "!bg-[#303030] !border-[#303030] !text-[#00A8FF] !h-[32px] !w-[100px] !ml-[0]",
                                                            onClick: We,
                                                          },
                                                          {
                                                            default: n(() => [
                                                              i(
                                                                be,
                                                                {
                                                                  class:
                                                                    "el-icon--left text-[12px]",
                                                                },
                                                                {
                                                                  default: n(
                                                                    () => [
                                                                      i(t(nt)),
                                                                    ],
                                                                  ),
                                                                  _: 1,
                                                                },
                                                              ),
                                                              e[51] ||
                                                                (e[51] = w(
                                                                  "新建标签",
                                                                  -1,
                                                                )),
                                                            ]),
                                                            _: 1,
                                                          },
                                                        ),
                                                      ]),
                                                      _: 1,
                                                    },
                                                    8,
                                                    ["modelValue"],
                                                  ),
                                                ]),
                                              ]),
                                              _: 1,
                                            },
                                          ))
                                        : C("", !0),
                                    ],
                                    512,
                                  ),
                                  [[ae, t(R) === 3]],
                                ),
                              ]),
                            ]),
                            _: 1,
                          },
                          8,
                          ["model"],
                        ),
                      ]),
                      s("div", kl, [
                        i(
                          c,
                          { class: "cancel-btn", onClick: we },
                          {
                            default: n(() => [
                              ...(e[52] || (e[52] = [w("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        i(
                          c,
                          {
                            type: "primary",
                            class: "confirm-btn",
                            onClick: e[25] || (e[25] = (r) => Qe(t($))),
                            loading: t(_),
                          },
                          {
                            default: n(() => [
                              ...(e[53] || (e[53] = [w("确定", -1)])),
                            ]),
                            _: 1,
                          },
                          8,
                          ["loading"],
                        ),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["visible"],
                ),
                t(L)
                  ? (d(),
                    b(
                      Wl,
                      {
                        key: 0,
                        visible: t(L),
                        onClose: e[26] || (e[26] = (r) => (L.value = !1)),
                      },
                      null,
                      8,
                      ["visible"],
                    ))
                  : C("", !0),
                t(h)
                  ? (d(),
                    b(
                      Kt,
                      {
                        key: 1,
                        visible: t(h),
                        onClose: He,
                        tagData: t(B),
                        onAddTag: Oe,
                      },
                      null,
                      8,
                      ["visible", "tagData"],
                    ))
                  : C("", !0),
              ],
              64,
            )
          );
        }
      );
    },
  }),
  hl = Pe(bl, [["__scopeId", "data-v-64baeb49"]]),
  _l = { class: "bg-[#17181A] p-3 px-[22px] rounded-b-[8px]" },
  Sl = { class: "flex flex-wrap gap-[12px]" },
  Cl = {
    key: 0,
    class:
      "absolute w-[60px] h-[20px] bg-[#0067FF] text-[#121212] text-[12px] flex items-center justify-center right-[-15px] top-[5px] rotate-45 z-10",
  },
  Al = { class: "flex justify-between items-center" },
  Ul = { class: "text-[16px] text-white mb-1" },
  Dl = { class: "el-dropdown-link outline-none" },
  Vl = { class: "space-y-1" },
  Tl = { class: "text-[14px] text-[#999]" },
  Il = { class: "text-[14px] text-[#00A8FF]" },
  Pl = { class: "text-[14px] text-[#999]" },
  zl = { class: "text-[14px] text-[#00A8FF]" },
  Fl = { class: "text-[14px] text-[#999]" },
  El = { class: "text-[14px] text-[#00A8FF]" },
  $l = { class: "text-[14px] text-[#999]" },
  Ll = { class: "text-[14px] text-[#00A8FF]" },
  Rl = { class: "mt-[12px] flex justify-end" },
  jl = se({
    __name: "proSetting",
    props: { visible: { type: Boolean } },
    emits: ["close", "refresh"],
    setup(U, { emit: X }) {
      const M = De(),
        A = X,
        S = x({}),
        _ = x(!1),
        E = x(),
        I = () => {
          A("close");
        },
        $ = z(() => M.presetList),
        q = (g) => {
          const u = Te.find((k) => k.value === g.allowDownloadJx),
            v = Ie.find((k) => k.value === g.allowDownloadDp);
          return `${u == null ? void 0 : u.name}、${v == null ? void 0 : v.name}`;
        },
        L = (g, u) => {
          (g.stopPropagation(),
            u.dropdownShow
              ? (S.value[u.id].handleClose(), (u.dropdownShow = !1))
              : (S.value[u.id].handleOpen(), (u.dropdownShow = !0)));
        },
        h = () => {
          _.value = !0;
        },
        B = async (g) => {
          (console.log(g), (_.value = !0), await xt(), E.value.edit(g));
        },
        o = async (g) => {
          const u = { id: g.id };
          try {
            (await gt(u), F({ message: "设置成功" }), M.getPresetList());
          } catch {
            F({ message: "设置失败" });
          }
        },
        T = async (g) => {
          await yt.confirm({
            title: "删除预设",
            message: "是否确认删除该项目预设？",
            cancelButtonText: "取消",
            confirmButtonText: "确认",
          });
          try {
            (await kt({ id: g.id }),
              F({ message: "删除成功" }),
              M.getPresetList());
          } catch {
            F({ message: "删除失败" });
          }
        };
      return (g, u) => {
        const v = me,
          k = ce,
          D = wt,
          oe = vt,
          ne = mt,
          re = ct;
        return (
          d(),
          y(
            H,
            null,
            [
              i(
                pe,
                { visible: U.visible, "class-name": "w-[668px]", onClose: I },
                {
                  title: n(() => [
                    ...(u[1] ||
                      (u[1] = [
                        s(
                          "div",
                          {
                            class:
                              "flex h-full w-full items-center pl-6 text-base text-white",
                          },
                          [s("span", null, "项目预设")],
                          -1,
                        ),
                      ])),
                  ]),
                  default: n(() => [
                    s("div", _l, [
                      i(
                        re,
                        {
                          ref: "scrollRef",
                          class:
                            "!bg-[transparent] !border-[transparent] !h-[315px]",
                        },
                        {
                          default: n(() => [
                            t($).length === 0
                              ? (d(),
                                b(jt, {
                                  key: 0,
                                  class:
                                    "absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]",
                                  text: "暂无项目预设",
                                }))
                              : C("", !0),
                            s("div", Sl, [
                              (d(!0),
                              y(
                                H,
                                null,
                                Q(
                                  t($),
                                  (l, Y) => (
                                    d(),
                                    y(
                                      "div",
                                      {
                                        class:
                                          "relative bg-[#2C2C2C] pl-[12px] pr-[12px] pt-[12px] pb-[12px] rounded-[4px] w-[306px] overflow-hidden border-[1px] border-[transparent] hover:border-[#99C2FF] hover:border-[1px] hover:cursor-pointer show-settine",
                                        key: Y,
                                      },
                                      [
                                        l.isDefault === 0
                                          ? (d(), y("div", Cl, " 默认 "))
                                          : C("", !0),
                                        s("div", Al, [
                                          s("div", Ul, W(l.name), 1),
                                          i(
                                            ne,
                                            {
                                              ref_for: !0,
                                              ref: (P) => {
                                                P &&
                                                  (l == null ? void 0 : l.id) !=
                                                    null &&
                                                  (t(S)[l.id] = P);
                                              },
                                              trigger: "click",
                                            },
                                            {
                                              dropdown: n(() => [
                                                i(
                                                  oe,
                                                  null,
                                                  {
                                                    default: n(() => [
                                                      i(
                                                        D,
                                                        {
                                                          onClick: (P) => B(l),
                                                        },
                                                        {
                                                          default: n(() => [
                                                            ...(u[2] ||
                                                              (u[2] = [
                                                                s(
                                                                  "img",
                                                                  {
                                                                    class:
                                                                      "item-icon",
                                                                    src: At,
                                                                  },
                                                                  null,
                                                                  -1,
                                                                ),
                                                                w("编辑 ", -1),
                                                              ])),
                                                          ]),
                                                          _: 1,
                                                        },
                                                        8,
                                                        ["onClick"],
                                                      ),
                                                      l.isDefault === 1
                                                        ? (d(),
                                                          b(
                                                            D,
                                                            {
                                                              key: 0,
                                                              onClick: (P) =>
                                                                o(l),
                                                            },
                                                            {
                                                              default: n(() => [
                                                                ...(u[3] ||
                                                                  (u[3] = [
                                                                    s(
                                                                      "img",
                                                                      {
                                                                        class:
                                                                          "item-icon top !mr-[5px]",
                                                                        src: Mt,
                                                                      },
                                                                      null,
                                                                      -1,
                                                                    ),
                                                                    w(
                                                                      "设为默认 ",
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                            8,
                                                            ["onClick"],
                                                          ))
                                                        : C("", !0),
                                                      l.isDefault === 1
                                                        ? (d(),
                                                          b(
                                                            D,
                                                            {
                                                              key: 1,
                                                              onClick: (P) =>
                                                                T(l),
                                                            },
                                                            {
                                                              default: n(() => [
                                                                ...(u[4] ||
                                                                  (u[4] = [
                                                                    s(
                                                                      "img",
                                                                      {
                                                                        class:
                                                                          "item-icon del !mr-[6px]",
                                                                        src: Ut,
                                                                      },
                                                                      null,
                                                                      -1,
                                                                    ),
                                                                    w(
                                                                      "删除 ",
                                                                      -1,
                                                                    ),
                                                                  ])),
                                                              ]),
                                                              _: 1,
                                                            },
                                                            8,
                                                            ["onClick"],
                                                          ))
                                                        : C("", !0),
                                                    ]),
                                                    _: 2,
                                                  },
                                                  1024,
                                                ),
                                              ]),
                                              default: n(() => [
                                                s("span", Dl, [
                                                  i(
                                                    k,
                                                    {
                                                      text: "",
                                                      class: "more-btn",
                                                      color: "#3F3F40",
                                                      onClick: (P) => L(P, l),
                                                    },
                                                    {
                                                      default: n(() => [
                                                        i(v, null, {
                                                          default: n(() => [
                                                            i(t(ft), {
                                                              color: "#D9D9D9",
                                                              class:
                                                                "MoreFilled",
                                                            }),
                                                          ]),
                                                          _: 1,
                                                        }),
                                                      ]),
                                                      _: 1,
                                                    },
                                                    8,
                                                    ["onClick"],
                                                  ),
                                                ]),
                                              ]),
                                              _: 2,
                                            },
                                            1536,
                                          ),
                                        ]),
                                        s("span", Vl, [
                                          s("div", Tl, [
                                            u[5] ||
                                              (u[5] = w("免费可选张数：", -1)),
                                            s(
                                              "span",
                                              Il,
                                              W(l.optionalTotal),
                                              1,
                                            ),
                                          ]),
                                          s("div", Pl, [
                                            u[6] ||
                                              (u[6] = w("加片收费：", -1)),
                                            s(
                                              "span",
                                              zl,
                                              "¥" + W(l.addPhotoAmount) + "/张",
                                              1,
                                            ),
                                          ]),
                                          s("div", Fl, [
                                            u[7] ||
                                              (u[7] = w("下载设置：", -1)),
                                            s("span", El, W(q(l)), 1),
                                          ]),
                                          s("div", $l, [
                                            u[8] || (u[8] = w("水印：", -1)),
                                            s(
                                              "span",
                                              Ll,
                                              W(
                                                l.watermarkSwitch
                                                  ? "开启"
                                                  : "关闭",
                                              ),
                                              1,
                                            ),
                                          ]),
                                        ]),
                                      ],
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ]),
                          ]),
                          _: 1,
                        },
                        512,
                      ),
                      s("div", Rl, [
                        i(
                          k,
                          {
                            class:
                              "!bg-[#2C2C2C] !text-white !border-[#494949] !w-[64px]",
                            onClick: I,
                          },
                          {
                            default: n(() => [
                              ...(u[9] || (u[9] = [w("取消", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                        i(
                          k,
                          {
                            type: "primary",
                            class:
                              "!bg-[#0067FF] !text-white !border-[#0067FF] !w-[92px]",
                            onClick: h,
                          },
                          {
                            default: n(() => [
                              ...(u[10] || (u[10] = [w("新建预设", -1)])),
                            ]),
                            _: 1,
                          },
                        ),
                      ]),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["visible"],
              ),
              t(_)
                ? (d(),
                  b(
                    hl,
                    {
                      key: 0,
                      openType: "编辑预设",
                      tabIndex: 0,
                      visible: t(_),
                      onClose: u[0] || (u[0] = (l) => (_.value = !1)),
                      ref_key: "editSettingRef",
                      ref: E,
                    },
                    null,
                    8,
                    ["visible"],
                  ))
                : C("", !0),
            ],
            64,
          )
        );
      };
    },
  }),
  Wl = Pe(jl, [["__scopeId", "data-v-448de367"]]),
  Bl = { class: "w-full bg-[#17181A] py-[10px]" },
  Ml = ["onClick"],
  aa = se({
    __name: "statusPopover",
    props: { statusList: {}, status: {} },
    emits: ["handleStatus"],
    setup(U, { emit: X }) {
      const {
          hasPermission: M,
          checkSubAccountPermission: A,
          PermissionCodes: S,
        } = bt(),
        _ = U,
        E = x(1),
        I = x(!1),
        $ = X,
        q = x();
      Z(
        () => _.status,
        (o) => {
          E.value = o;
        },
        { deep: !0, immediate: !0 },
      );
      const L = (o) => {
          if (
            (o == null || o.stopPropagation(),
            M(S.SELECT_PHOTO_F) || M(S.SELECT_PHOTO_J))
          )
            return A();
          I.value = !I.value;
        },
        h = (o) => {
          ((E.value = o.value), $("handleStatus", o), (I.value = !1));
        },
        B = (o) => {
          var v, k, D;
          if (!I.value) return;
          const T = o.target;
          if (!T) return;
          const g =
              (k = (v = q.value) == null ? void 0 : v.popperRef) == null
                ? void 0
                : k.contentRef,
            u = (D = q.value) == null ? void 0 : D.triggerRef;
          (g && g.contains(T)) || (u && u.contains(T)) || (I.value = !1);
        };
      return (
        Ve(() => {
          document.addEventListener("click", B, !0);
        }),
        ht(() => {
          document.removeEventListener("click", B, !0);
        }),
        (o, T) => {
          const g = Wt,
            u = me,
            v = Bt;
          return (
            d(),
            b(
              v,
              {
                ref_key: "popoverRef",
                ref: q,
                placement: "bottom",
                width: 175,
                class: "!p-0",
                trigger: "manual",
                visible: t(I),
                "popper-style":
                  "padding: 0 !important; border:none !important; border-radius: 8px !important; overflow: hidden !important; background: #202023 !important;",
              },
              {
                reference: n(() => [
                  s("div", { onClick: L }, [Ct(o.$slots, "trigger")]),
                ]),
                default: n(() => [
                  s("div", Bl, [
                    s("ul", null, [
                      (d(!0),
                      y(
                        H,
                        null,
                        Q(
                          U.statusList,
                          (k) => (
                            d(),
                            y(
                              "li",
                              {
                                key: k.value,
                                class:
                                  "p-[8px] pl-[22px] pr-[22px] hover:bg-[#333333] cursor-pointer flex items-center justify-between",
                                onClick: (D) => h(k),
                              },
                              [
                                i(
                                  g,
                                  { effect: "light", style: K(t(_t)(k.value)) },
                                  {
                                    default: n(() => [w(W(k.label), 1)]),
                                    _: 2,
                                  },
                                  1032,
                                  ["style"],
                                ),
                                t(E) === k.value
                                  ? (d(),
                                    b(
                                      u,
                                      { key: 0, color: "#0067FF" },
                                      { default: n(() => [i(t(St))]), _: 1 },
                                    ))
                                  : C("", !0),
                              ],
                              8,
                              Ml,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                  ]),
                ]),
                _: 3,
              },
              8,
              ["visible"],
            )
          );
        }
      );
    },
  });
export { hl as E, Wl as P, aa as _ };
