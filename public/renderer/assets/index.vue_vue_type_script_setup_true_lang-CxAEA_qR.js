import {d as Q, d3 as h, u as _, r as k, L as fe, V as Y, ce as ge} from "./index-H5P69xwE.js";

const MembershipDialog = Q({
  name: "MembershipDialog",
  emits: ["close"],
  setup(props, {emit}) {
    const store = _();
    const plans = k([]);
    const selectedPlan = k(0);
    const loading = k(true);
    const error = k("");
    async function load() {
      loading.value = true;
      error.value = "";
      try {
        await store.memberGetCurrentLogin();
        const {data} = await ge();
        plans.value = Array.isArray(data) ? data : [];
        const current = store.vipInfo;
        const target = store.upgradeTargetVipIndex ??
          ([Y.SELFPRO, Y.BUSINESS].includes(current) ? 2 : current === Y.TEAM ? 3 : 1);
        selectedPlan.value = Math.max(0, Math.min(target, plans.value.length - 1));
        if (store.isUpgradingVip) store.setIsUpgradingVip(false);
        if (store.upgradeTargetVipIndex !== null) store.setUpgradeTargetVipIndex(null);
      } catch (failure) {
        error.value = failure?.data?.msg || failure?.message || "会员套餐加载失败";
      } finally {
        loading.value = false;
      }
    }
    const close = () => emit("close");
    async function complete() {
      try {
        await Promise.all([store.memberGetCurrentLogin(), store.getHomeChild1(), store.getStrong()]);
        window.__ONEFOLIO_UI__.message("会员状态已更新");
      } catch {
        window.__ONEFOLIO_UI__.message("会员已更新，请刷新页面查看最新权益");
      }
      close();
    }
    fe(load);
    return () => h(window.__ONEFOLIO_UI__.Dialog, {
      visible: true, title: "会员套餐", className: "w-[1080px] membership-dialog", onClose: close,
    }, {default: () => loading.value || error.value || !plans.value.length
      ? h("div", {class: "membership-load-state", role: error.value ? "alert" : "status"}, [
        h("p", loading.value ? "正在加载会员套餐…" : error.value || "暂无可用套餐"),
        !loading.value && h(window.__ONEFOLIO_UI__.Button, {onClick: load}, {default: () => "重新加载"}),
      ])
      : h(window.__ONEFOLIO_UI__.MembershipCheckout, {
        list: plans.value, initialIndex: selectedPlan.value,
        currentLevel: store.vipDetailInfo?.vipLevelId, currentName: store.vipDetailInfo?.name,
        inactive: [Y.DATELINE, Y.UNOPEN].includes(store.vipInfo),
        expiry: store.vipDetailInfo?.endTime?.split(/[ T]/)[0], onComplete: complete,
      }),
    });
  },
});
export {MembershipDialog as _};
