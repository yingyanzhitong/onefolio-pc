import {
  d as defineComponent,
  f as createElement,
  u as useAccount,
  fN as useSkeleton,
  am as useEditor,
  fQ as accounts,
  fR as tokenKey,
  a5 as router,
} from "./index-H5P69xwE.js";

export default defineComponent({
  name: "WechatLogin",
  setup() {
    const account = useAccount();
    const skeleton = useSkeleton();
    let currentHost;
    let dispose;
    const mount = (host) => {
      if (host === currentHost) return;
      dispose?.();
      dispose = undefined;
      currentHost = host;
      if (!host) return;
      dispose = window.__ONEFOLIO_WECHAT_MOUNT__(host, async (result) => {
        accounts.saveAccount(result);
        skeleton.resetSkeletonState();
        useEditor().$reset();
        account.setStaffInfo(result.staffInfo || null);
        localStorage.setItem(tokenKey, result.token);
        account.setUserInfo(result.userBaseInfo);
        await router.replace(window.__ONEFOLIO_UI__.portfolioAfterLogin(router.currentRoute.value.query.returnTo));
        await window.ipcRenderer?.setLoginStatus?.(true, result.token);
        await window.ipcRenderer?.invoke("show-main-window");
        try {
          await account.initConfig({ fallbackLogout: false });
        } catch (error) {
          console.warn("登录后配置加载失败", error);
        }
        sessionStorage.removeItem("ADDING_ACCOUNT_FROM_SWITCH");
      });
    };
    return () => createElement("main", { id: "login-win", class: "wechat-login-page" }, [
      createElement("div", { ref: mount }),
    ]);
  },
});
