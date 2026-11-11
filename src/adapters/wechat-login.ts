import {mountThemeSwitch} from "../theme";
import { serverRequest, ServerError } from "./server";
import "./wechat-login.css";

type Ticket = {
  id: string;
  secret: string;
  imageUrl: string;
  expiresAt: number;
  pollInterval: number;
};
type LoginResult = {
  token: string;
  expiresAt: number;
  homeId: string;
  userBaseInfo: unknown;
  staffInfo: null;
};

export function mountWechatLogin(
  host: HTMLElement,
  onLogin: (result: LoginResult) => Promise<void>,
) {
  host.className = "wechat-login-panel";
  host.innerHTML = `<header class="login-topbar">
      <a class="login-wordmark" href="#/login" aria-label="片刻留光管理后台"><img src="${import.meta.env.BASE_URL}brand/pianke-liuguang-login-192.png" alt=""><span>片刻留光</span></a>
      <div class="login-theme"></div>
    </header>
    <div class="login-layout">
      <section class="login-introduction" aria-labelledby="login-title">
        <img class="login-brand-art" src="${import.meta.env.BASE_URL}brand/pianke-liuguang-login-192.png" alt="">
        <h1 id="login-title">片刻留光<span>管理后台</span></h1>
        <p class="login-purpose">管理作品与主页，让每一次交付有条不紊。</p>
        <p class="login-capabilities">作品管理<span>·</span>选片交付<span>·</span>客户管理</p>
      </section>
      <section class="login-auth" aria-labelledby="wechat-login-title">
        <h2 id="wechat-login-title">微信扫码登录</h2>
        <p class="wechat-description">使用微信扫一扫，在小程序中确认登录</p>
        <div class="wechat-code"><img alt="微信登录小程序码" hidden><span>正在生成二维码…</span></div>
        <p class="wechat-status" role="status" aria-live="polite">正在连接微信登录服务</p>
        <span class="wechat-refresh-control"></span>
      </section>
    </div>
    <footer class="wechat-legal"><span>扫码并确认登录即表示同意</span><span data-legal="terms"></span><span>和</span><span data-legal="privacy"></span></footer>`;
  mountThemeSwitch(host.querySelector<HTMLElement>(".login-theme"));
  if ("__TAURI_INTERNALS__" in window) {
    const bar = document.createElement("div");
    bar.className = "wechat-window-bar";
    bar.setAttribute("data-tauri-drag-region", "");
    bar.innerHTML = `<button type="button" aria-label="最小化" data-window="window-min"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button><button type="button" aria-label="关闭窗口" data-window="window-close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M7 17 17 7"/></svg></button>`;
    for (const button of bar.querySelectorAll<HTMLButtonElement>("[data-window]"))
      button.onclick = () => void window.ipcRenderer.invoke(button.dataset.window);
    host.prepend(bar);
  }
  const image = host.querySelector<HTMLImageElement>(".wechat-code img")!,
    placeholder = host.querySelector(".wechat-code span")!;
  const status = host.querySelector(".wechat-status")!;
  const controls = [window.__ONEFOLIO_UI__.mountButton(host.querySelector<HTMLElement>(".wechat-refresh-control")!, {
    label: "刷新二维码", class: "wechat-refresh", text: true, disabled: true, onClick: () => void generate(),
  })];
  const refresh = controls[0];
  const dialogs = new Set<() => void>();
  let ticket: Ticket | undefined,
    timer: ReturnType<typeof setTimeout> | undefined;
  let active = true,
    finished = false,
    generation = 0;
  let controller = new AbortController();
  const stopTimer = () => {
    if (timer) clearTimeout(timer);
    timer = undefined;
  };
  const cancel = (value?: Ticket) => {
    if (value)
      void serverRequest(`/v1/auth/desktop-wechat/${value.id}/cancel`, {
        method: "POST",
        data: { secret: value.secret },
      }).catch(() => {});
  };
  async function showLegal(kind: string) {
    const dialog = document.createElement("div");
    const content = document.createElement("div");
    content.textContent = "正在加载…";
    document.body.append(dialog);
    content.className = "legal-document";
    const panel = window.__ONEFOLIO_UI__.mountContentDialog(dialog, {title: kind === "terms" ? "用户条款" : "隐私政策", content, onClose: () => close()});
    const close = () => {panel.dispose(); dialog.remove(); dialogs.delete(close);};
    dialogs.add(close);
    try {
      const documentData = await serverRequest(`/v1/public/legal/${kind}`, {
        token: "",
      });
      panel.update({title: documentData.title});
      content.textContent = new DOMParser().parseFromString(
        documentData.html,
        "text/html",
      ).body.textContent;
    } catch (error) {
      content.textContent =
        error instanceof Error ? error.message : "协议加载失败";
    }
  }
  for (const control of host.querySelectorAll<HTMLElement>("[data-legal]")) {
    controls.push(window.__ONEFOLIO_UI__.mountButton(control, {
      label: control.dataset.legal === "terms" ? "用户条款" : "隐私政策", text: true,
      onClick: () => void showLegal(control.dataset.legal!),
    }));
  }
  async function poll(value: Ticket, current: number) {
    if (!active || generation !== current) return;
    if (Date.now() / 1000 >= value.expiresAt) {
      status.textContent = "二维码已过期，请重新生成";
      image.hidden = true;
      placeholder.textContent = "二维码已过期";
      placeholder.removeAttribute("hidden");
      return;
    }
    try {
      const result = await serverRequest(
        `/v1/auth/desktop-wechat/${value.id}/poll`,
        {
          method: "POST",
          data: { secret: value.secret },
          signal: controller.signal,
          token: "",
        },
      );
      if (!active || generation !== current) return;
      if (result.status === "claimed") {
        const profile = await serverRequest(
          "/v1/desktop/user/getCurrentLogin",
          { token: result.token, signal: controller.signal },
        );
        if (!active || generation !== current) return;
        finished = true;
        refresh.update({disabled: true});
        stopTimer();
        status.textContent = "登录成功，正在进入主页";
        await onLogin({
          ...result,
          userBaseInfo: profile.data,
          staffInfo: result.staffInfo ?? profile.data?.staffInfo ?? null,
        });
        return;
      }
      if (["denied", "cancelled"].includes(result.status)) {
        status.textContent =
          result.status === "denied"
            ? "手机已取消登录，请重新生成二维码"
            : "此次登录已取消";
        image.hidden = true;
        placeholder.textContent = "登录已取消";
        placeholder.removeAttribute("hidden");
        return;
      }
      status.textContent =
        result.status === "scanned"
          ? "已扫码，请在手机上确认登录"
          : "等待微信扫码";
    } catch (error) {
      if (!active || generation !== current) return;
      finished = false;
      refresh.update({disabled: false});
      status.textContent =
        error instanceof Error ? error.message : "连接失败，正在重试";
      if (
        error instanceof ServerError &&
        [403, 404, 410].includes(error.status)
      ) {
        image.hidden = true;
        placeholder.textContent = "二维码已失效";
        placeholder.removeAttribute("hidden");
        return;
      }
    }
    if (active && generation === current)
      timer = setTimeout(() => void poll(value, current), value.pollInterval);
  }
  async function generate() {
    if (!active) return;
    const current = ++generation;
    stopTimer();
    controller.abort();
    controller = new AbortController();
    cancel(ticket);
    ticket = undefined;
    refresh.update({disabled: true});
    image.hidden = true;
    placeholder.textContent = "正在生成二维码…";
    placeholder.removeAttribute("hidden");
    status.textContent = "正在连接微信登录服务";
    try {
      const value: Ticket = await serverRequest("/v1/auth/desktop-wechat", {
        method: "POST",
        data: { agreementAccepted: true },
        signal: controller.signal,
        token: "",
      });
      if (!active || generation !== current) {
        cancel(value);
        return;
      }
      ticket = value;
      image.src = value.imageUrl;
      image.hidden = false;
      placeholder.setAttribute("hidden", "");
      status.textContent = "等待微信扫码";
      void poll(value, current);
    } catch (error) {
      if (!active || generation !== current) return;
      placeholder.textContent = "二维码生成失败";
      status.textContent =
        error instanceof Error ? error.message : "请稍后重试";
    } finally {
      if (active && generation === current)
        refresh.update({disabled: false});
    }
  }
  image.onerror = () => {
    if (!active) return;
    generation++;
    controller.abort();
    cancel(ticket);
    ticket = undefined;
    refresh.update({disabled: false});
    image.hidden = true;
    placeholder.textContent = "二维码加载失败";
    placeholder.removeAttribute("hidden");
    status.textContent = "请刷新二维码后重试";
    stopTimer();
  };
  void generate();
  return () => {
    active = false;
    generation++;
    stopTimer();
    controller.abort();
    if (!finished) cancel(ticket);
    image.onerror = null;
    for (const close of dialogs) close();
    for (const control of controls) control.dispose();
    host.replaceChildren();
  };
}
