import {
  d as b,
  u as x,
  w as m,
  p as w,
  o as B,
  c as O,
  b as f,
  f as T,
  e as E,
  l as N,
  m as P,
  P as S,
  r as u,
  n as y,
} from "./index-H5P69xwE.js";
import { E as I } from "./index-BRqoU_l0.js";
import "./el-select-Dbs4rbt-.js";
/* empty css                    */ import "./el-radio-B8vcGEdN.js";
/* empty css                    */ import "./index-BcpYX-RA.js";
import "./index-Dh0xwAF8.js";
const R = { class: "cascader-footer" },
  U = b({
    __name: "more",
    props: { modelValue: {} },
    emits: ["update:modelValue", "change", "edit"],
    setup(h, { emit: _ }) {
      const g = x(),
        V = u(),
        c = h,
        n = _,
        v = {
          value: "id",
          label: "name",
          children: "childList",
          showPrefix: !1,
          checkStrictly: !0,
          checkOnClickNode: !0,
          expandTrigger: "hover",
          multiple: !0,
          emitPath: !1,
          disabled: (e) => e.childList && e.childList.length > 0,
        },
        r = S(() =>
          (g.workType || []).map((t) => ({
            ...t,
            childList:
              t.childList && t.childList.length > 0
                ? t.childList.map((s) => ({ ...s, childList: [] }))
                : [],
          })),
        ),
        l = u([]),
        p = u([]),
        i = (e) => {
          ((l.value = e || []), L(e || []));
        },
        L = (e) => {
          const o = [],
            t = r.value;
          for (const s of e) {
            const a = d(t, s);
            a && o.push({ id: a.id, name: a.name });
          }
          p.value = o;
        },
        d = (e, o) => {
          for (const t of e) {
            if (t.id === o) return t;
            if (t.childList && t.childList.length > 0) {
              const s = d(t.childList, o);
              if (s) return s;
            }
          }
          return null;
        };
      m(
        () => c.modelValue,
        (e) => {
          i(e || []);
        },
        { immediate: !0 },
      );
      const C = (e) => {
          if ((console.log("级联选择器值变化", e), e == null)) {
            (n("update:modelValue", []), (l.value = []), (p.value = []));
            return;
          }
          const o = e.slice(0, 5),
            t = o.map((s) => d(r.value, s) || { id: s });
          (console.log("选中的完整分类数据:", t),
            (l.value = t),
            n("update:modelValue", o));
        },
        k = () => {
          n("edit");
        };
      return (
        m(
          () => c.modelValue,
          (e) => {
            i(e || []);
          },
          { immediate: !0 },
        ),
        w(() => {
          i(c.modelValue || []);
        }),
        (e, o) => {
          const t = N,
            s = I;
          return (
            B(),
            O(
              s,
              {
                class: "handle-select",
                "popper-class": "disabledLevel",
                ref_key: "cascaderRef",
                ref: V,
                modelValue: l.value,
                "onUpdate:modelValue": o[0] || (o[0] = (a) => (l.value = a)),
                options: r.value,
                props: v,
                clearable: "",
                onChange: C,
                "show-checked-strategy": "parent",
                "show-all-levels": !1,
                placeholder: "选择作品分类",
              },
              {
                footer: f(() => [
                  T("div", R, [
                    E(
                      t,
                      { text: "", bg: "", size: "small", onClick: k },
                      {
                        default: f(() => [
                          ...(o[1] || (o[1] = [P(" 编辑分类 ", -1)])),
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
  H = y(U, [["__scopeId", "data-v-976f8fa0"]]);
export { H as default };
