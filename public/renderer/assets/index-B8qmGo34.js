import {
  d as C,
  K as k,
  u as b,
  w as L,
  p as w,
  o as S,
  c as E,
  b as d,
  f as N,
  e as B,
  l as O,
  m as A,
  P as T,
  r as p,
  n as U,
} from "./index-H5P69xwE.js";
import { E as M } from "./index-BRqoU_l0.js";
import "./el-select-Dbs4rbt-.js";
/* empty css                    */ import "./el-radio-B8vcGEdN.js";
/* empty css                    */ import "./index-BcpYX-RA.js";
import "./index-Dh0xwAF8.js";
const R = { class: "cascader-footer" },
  z = C({
    __name: "index",
    props: { modelValue: {} },
    emits: ["update", "edit"],
    setup(u, { emit: m }) {
      const {
          hasPermission: f,
          checkSubAccountPermission: h,
          PermissionCodes: _,
        } = k(),
        V = b(),
        o = p(),
        i = u,
        l = m,
        g = {
          value: "id",
          label: "name",
          children: "childList",
          showPrefix: !1,
          checkStrictly: !0,
          checkOnClickNode: !0,
          expandTrigger: "hover",
          emitPath: !1,
        },
        P = T(() => {
          const e = { id: "all", name: "全部分类", childList: [] },
            r = (V.workType || []).map((s) => ({
              ...s,
              childList:
                s.childList && s.childList.length > 0
                  ? s.childList.map((c) => ({ ...c, childList: [] }))
                  : [],
            }));
          return [e, ...r];
        }),
        a = p(""),
        n = (e) => {
          a.value = e || "all";
        };
      L(
        () => i.modelValue,
        (e) => {
          n(e);
        },
        { immediate: !0 },
      );
      const v = (e) => {
          if (e == null) {
            (l("update", "all"), (a.value = "all"));
            return;
          }
          const t = e === "all" ? "all" : String(e);
          (o.value.togglePopperVisible(!1), l("update", t));
        },
        x = () => {
          if (f(_.OPUS_MANAGE_F)) return h();
          (o.value.togglePopperVisible(!1), l("edit"));
        };
      return (
        w(() => {
          n(i.modelValue);
        }),
        (e, t) => {
          const r = O,
            s = M;
          return (
            S(),
            E(
              s,
              {
                class: "search-select",
                ref_key: "cascaderRef",
                ref: o,
                modelValue: a.value,
                "onUpdate:modelValue": t[0] || (t[0] = (c) => (a.value = c)),
                options: P.value,
                props: g,
                clearable: "",
                onChange: v,
                "show-all-levels": !1,
                placeholder: "请选择",
              },
              {
                footer: d(() => [
                  N("div", R, [
                    B(
                      r,
                      { text: "", bg: "", size: "small", onClick: x },
                      {
                        default: d(() => [
                          ...(t[1] || (t[1] = [A(" 编辑分类 ", -1)])),
                        ]),
                        _: 1,
                      },
                    ),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["modelValue", "options"],
            )
          );
        }
      );
    },
  }),
  H = U(z, [["__scopeId", "data-v-0e1a2186"]]);
export { H as default };
