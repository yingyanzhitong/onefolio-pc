import {
  d as g,
  u as C,
  aK as h,
  w as y,
  o as F,
  c as k,
  b as s,
  e as t,
  E,
  f as l,
  af as T,
  X as A,
  l as B,
  m as p,
  _ as M,
  r as f,
  fW as U,
  T as u,
  fX as P,
  n as W,
} from "./index-H5P69xwE.js";
import { E as N } from "./el-switch-CzX65GcR.js";
const $ = { class: "layout-options" },
  I = { class: "flex" },
  X = { class: "flex" },
  q = { class: "flex" },
  K = { class: "flex" },
  R = { class: "footer" },
  j = g({
    __name: "commonSetting",
    props: { visible: { type: Boolean } },
    emits: ["close"],
    setup(c, { emit: x }) {
      (C(), h());
      const m = x,
        w = c,
        d = f(!1),
        o = f({
          isAllowSave: 0,
          isShowCreateTime: 0,
          isShowPageView: 0,
          isShowMore: 0,
        }),
        S = async () => {
          var i;
          try {
            const e = await P();
            e != null && e.data && (o.value = e.data);
          } catch (e) {
            (console.error("获取通用设置失败:", e),
              u({
                message:
                  ((i = e.data) == null ? void 0 : i.msg) || "获取通用设置失败",
              }));
          }
        },
        _ = async () => {
          d.value = !0;
          try {
            (await U(o.value),
              u({
                message: "保存成功",
                onClose: () => {
                  ((d.value = !1), m("close"));
                },
              }));
          } catch {
            u({ message: "保存失败" });
          }
        };
      return (
        y(
          () => w.visible,
          (i) => {
            i && S();
          },
          { immediate: !0 },
        ),
        (i, e) => {
          const n = N,
            r = A,
            V = T,
            v = B,
            b = E;
          return (
            F(),
            k(
              M,
              {
                visible: c.visible,
                "class-name": "w-[668px]",
                onClose: e[5] || (e[5] = (a) => m("close")),
              },
              {
                title: s(() => [
                  ...(e[6] ||
                    (e[6] = [
                      l(
                        "div",
                        {
                          class:
                            "flex h-full w-full items-center pl-6 text-base text-white",
                        },
                        " 通用设置 ",
                        -1,
                      ),
                    ])),
                ]),
                default: s(() => [
                  t(
                    b,
                    { class: "bg-[#17181A] rounded-b-[8px] p-6 h-[420px]" },
                    {
                      default: s(() => [
                        l("div", $, [
                          t(
                            V,
                            {
                              model: o.value,
                              ref: "formRef",
                              "label-width": "110px",
                              "hide-required-asterisk": "",
                            },
                            {
                              default: s(() => [
                                t(
                                  r,
                                  {
                                    label: "图片下载权限：",
                                    prop: "isAllowSave",
                                  },
                                  {
                                    default: s(() => [
                                      l("div", I, [
                                        t(
                                          n,
                                          {
                                            modelValue: o.value.isAllowSave,
                                            "onUpdate:modelValue":
                                              e[0] ||
                                              (e[0] = (a) =>
                                                (o.value.isAllowSave = a)),
                                            "inline-prompt": "",
                                            "active-text": "开",
                                            "inactive-text": "关",
                                            style: {
                                              "--el-switch-on-color": "#0067FF",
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
                                        e[7] ||
                                          (e[7] = l(
                                            "div",
                                            {
                                              class:
                                                "text-[12px] text-[#808080]",
                                            },
                                            "重新开启后，将允许访客下载所有作品图片",
                                            -1,
                                          )),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                t(
                                  r,
                                  {
                                    label: "显示创建时间：",
                                    prop: "isShowCreateTime",
                                  },
                                  {
                                    default: s(() => [
                                      l("div", X, [
                                        t(
                                          n,
                                          {
                                            modelValue:
                                              o.value.isShowCreateTime,
                                            "onUpdate:modelValue":
                                              e[1] ||
                                              (e[1] = (a) =>
                                                (o.value.isShowCreateTime = a)),
                                            "inline-prompt": "",
                                            "active-text": "开",
                                            "inactive-text": "关",
                                            style: {
                                              "--el-switch-on-color": "#0067FF",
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
                                        e[8] ||
                                          (e[8] = l(
                                            "div",
                                            {
                                              class:
                                                "text-[12px] text-[#808080]",
                                            },
                                            "开启后，所有作品将显示创建时间",
                                            -1,
                                          )),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                t(
                                  r,
                                  {
                                    label: "显示浏览量：",
                                    prop: "isShowPageView",
                                  },
                                  {
                                    default: s(() => [
                                      l("div", q, [
                                        t(
                                          n,
                                          {
                                            modelValue: o.value.isShowPageView,
                                            "onUpdate:modelValue":
                                              e[2] ||
                                              (e[2] = (a) =>
                                                (o.value.isShowPageView = a)),
                                            "inline-prompt": "",
                                            "active-text": "开",
                                            "inactive-text": "关",
                                            style: {
                                              "--el-switch-on-color": "#0067FF",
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
                                        e[9] ||
                                          (e[9] = l(
                                            "div",
                                            {
                                              class:
                                                "text-[12px] text-[#808080]",
                                            },
                                            "开启后，所有作品将显示浏览量",
                                            -1,
                                          )),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                t(
                                  r,
                                  {
                                    label: "显示查看更多：",
                                    prop: "isShowMore",
                                  },
                                  {
                                    default: s(() => [
                                      l("div", K, [
                                        t(
                                          n,
                                          {
                                            modelValue: o.value.isShowMore,
                                            "onUpdate:modelValue":
                                              e[3] ||
                                              (e[3] = (a) =>
                                                (o.value.isShowMore = a)),
                                            "inline-prompt": "",
                                            "active-text": "开",
                                            "inactive-text": "关",
                                            style: {
                                              "--el-switch-on-color": "#0067FF",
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
                                        e[10] ||
                                          (e[10] = l(
                                            "div",
                                            {
                                              class:
                                                "text-[12px] text-[#808080]",
                                            },
                                            "开启后，单独分享的作品显示左上角小房子",
                                            -1,
                                          )),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["model"],
                          ),
                        ]),
                        l("div", R, [
                          t(
                            v,
                            {
                              onClick: e[4] || (e[4] = (a) => m("close")),
                              class: "cancel-btn",
                            },
                            {
                              default: s(() => [
                                ...(e[11] || (e[11] = [p("取消", -1)])),
                              ]),
                              _: 1,
                            },
                          ),
                          t(
                            v,
                            {
                              type: "primary",
                              onClick: _,
                              class: "confirm-btn",
                              loading: d.value,
                            },
                            {
                              default: s(() => [
                                ...(e[12] || (e[12] = [p("确定", -1)])),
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
                  ),
                ]),
                _: 1,
              },
              8,
              ["visible"],
            )
          );
        }
      );
    },
  }),
  G = W(j, [["__scopeId", "data-v-0b44f4a0"]]);
export { G as default };
