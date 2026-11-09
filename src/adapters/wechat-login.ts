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
  onBack: () => void,
) {
  host.className = "wechat-login-panel";
  host.innerHTML = `<button class="wechat-back" type="button">← 返回</button><h2>微信扫码登录</h2>
    <p class="wechat-description">使用微信扫一扫，在手机上确认登录</p>
    <div class="wechat-code"><img alt="微信登录小程序码" hidden><span>同意协议后生成二维码</span></div>
    <p class="wechat-status" role="status">请先阅读并同意协议</p>
    <label class="wechat-agreement"><input type="checkbox">我已阅读并同意</label>
    <div class="wechat-legal"><button type="button" data-legal="terms">用户条款</button><span>和</span><button type="button" data-legal="privacy">隐私政策</button></div>
    <button class="wechat-refresh" type="button" disabled>生成二维码</button>`;
  const image = host.querySelector("img")!,
    placeholder = host.querySelector(".wechat-code span")!;
  const status = host.querySelector(".wechat-status")!;
  const accepted = host.querySelector<HTMLInputElement>("input")!,
    refresh = host.querySelector<HTMLButtonElement>(".wechat-refresh")!;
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
    const dialog = document.createElement("dialog");
    dialog.className = "wechat-legal-dialog";
    const title = document.createElement("h3"),
      content = document.createElement("div"),
      close = document.createElement("button");
    title.textContent = kind === "terms" ? "用户条款" : "隐私政策";
    close.textContent = "关闭";
    content.textContent = "正在加载…";
    close.onclick = () => {
      dialog.close();
      dialog.remove();
    };
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.append(title, content, close);
    document.body.append(dialog);
    dialog.showModal();
    try {
      const documentData = await serverRequest(`/v1/public/legal/${kind}`, {
        token: "",
      });
      title.textContent = documentData.title;
      content.textContent = new DOMParser().parseFromString(
        documentData.html,
        "text/html",
      ).body.textContent;
    } catch (error) {
      content.textContent =
        error instanceof Error ? error.message : "协议加载失败";
    }
  }
  host.querySelector(".wechat-back")!.addEventListener("click", onBack);
  for (const button of host.querySelectorAll<HTMLButtonElement>("[data-legal]"))
    button.onclick = () => void showLegal(button.dataset.legal!);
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
        stopTimer();
        status.textContent = "登录成功，正在进入工作区";
        await onLogin({
          ...result,
          userBaseInfo: profile.data,
          staffInfo: null,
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
    if (!accepted.checked || !active) return;
    const current = ++generation;
    stopTimer();
    controller.abort();
    controller = new AbortController();
    cancel(ticket);
    ticket = undefined;
    refresh.disabled = true;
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
      refresh.textContent = "重新生成二维码";
      status.textContent = "等待微信扫码";
      void poll(value, current);
    } catch (error) {
      if (!active || generation !== current) return;
      placeholder.textContent = "二维码生成失败";
      status.textContent =
        error instanceof Error ? error.message : "请稍后重试";
    } finally {
      if (active && generation === current)
        refresh.disabled = !accepted.checked;
    }
  }
  refresh.onclick = () => void generate();
  accepted.onchange = () => {
    refresh.disabled = !accepted.checked;
    if (accepted.checked) void generate();
    else {
      generation++;
      stopTimer();
      controller.abort();
      cancel(ticket);
      ticket = undefined;
      image.hidden = true;
      placeholder.textContent = "同意协议后生成二维码";
      placeholder.removeAttribute("hidden");
      status.textContent = "请先阅读并同意协议";
    }
  };
  return () => {
    active = false;
    generation++;
    stopTimer();
    controller.abort();
    if (!finished) cancel(ticket);
    host.replaceChildren();
  };
}
