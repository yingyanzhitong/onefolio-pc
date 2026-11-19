import type { RequestOptions } from "../local/api";
import {installSizedImages} from "./images";
import {randomId} from '../id';

export const serverMode =
  localStorage.getItem("onefolio.mode") !== "local" &&
  import.meta.env.VITE_DATA_MODE !== "local";
const defaultApiBase = "https://folio.one-folio.cloud";
const configuredApiBase = (
  localStorage.getItem("onefolio.apiBase") ||
  import.meta.env.VITE_API_BASE_URL ||
  defaultApiBase
).replace(/\/$/, "");
export const apiBase = ["/api", "http://43.142.59.122", "https://folio.xyyamsz.cn", "https://api.one-folio.cloud", "https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com"].includes(configuredApiBase)
  ? defaultApiBase
  : configuredApiBase;
const mediaUrls = new Set<string>();
let session = localStorage.getItem("LOGIN_TOKEN") || "";
let writes = Promise.resolve<unknown>(undefined);
declare global {
  interface Window {onefolioSelectionShares?: Record<string, {url: string; path: string; imageError?: string}>;}
}

export class ServerError extends Error {
  data: { code: number; msg: string };
  msg: string;
  constructor(
    public status: number,
    message: string,
    public code?: string,
  ) {
    super(message);
    this.msg = message;
    this.data = { code: status, msg: message };
  }
}
function collectMedia(value: unknown): void {
  if (typeof value === "string" && /^https?:\/\//.test(value))
    mediaUrls.add(value);
  else if (Array.isArray(value)) value.forEach(collectMedia);
  else if (value && typeof value === "object")
    Object.values(value).forEach(collectMedia);
}
export const approvedServerMedia = (url: string) => mediaUrls.has(url);

export async function serverRequest<T = any>(
  path: string,
  options: {
    method?: string;
    data?: unknown;
    signal?: AbortSignal;
    token?: string;
    redirectOnUnauthorized?: boolean;
  } = {},
): Promise<T> {
  const token = options.token ?? localStorage.getItem("LOGIN_TOKEN") ?? "";
  if (token && token !== "yingji-local-session" && token !== session) {
    window.onefolioSelectionShares = {};
    session = token;
  }
  let response: Response;
  try {
    response = await fetch(apiBase + path, {
      method: options.method || "GET",
      headers: {
        ...(token ? { authorization: `Bearer ${token}` } : {}),
        ...(options.data === undefined
          ? {}
          : { "content-type": "application/json" }),
      },
      ...(options.data === undefined
        ? {}
        : { body: JSON.stringify(options.data) }),
      signal: options.signal || AbortSignal.timeout(30000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ServerError(
      0,
      "无法连接 片刻留光 后端，请在工作区中检查服务地址",
    );
  }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    if (response.status === 401 && options.redirectOnUnauthorized !== false &&
        token === (localStorage.getItem("LOGIN_TOKEN") || "") && !path.endsWith("/user/login")) {
      localStorage.removeItem("LOGIN_TOKEN");
      session = "";
      location.hash = "#/login";
    }
    throw new ServerError(
      response.status,
      body?.error?.message || "后端响应无效，请稍后重试",
      body?.error?.code,
    );
  }
  collectMedia(body);
  return body;
}

export function createServerApi() {
  return (url: string, options: RequestOptions = {}) => {
    const parsed = new URL(url, location.origin);
    const input = JSON.parse(
      JSON.stringify({
        ...Object.fromEntries(parsed.searchParams),
        ...options.params,
        ...(Array.isArray(options.data)
          ? { items: options.data }
          : (options.data ?? {})),
      }),
    );
    if (parsed.pathname.startsWith("/customerStorage/"))
      input.requestKey ??= randomId();
    const method = (
      options.method || (options.data === undefined ? "GET" : "POST")
    ).toUpperCase();
    const run = async () => {
      const suffix =
        method === "GET"
          ? "?" +
            new URLSearchParams(
              Object.entries(input).map(([key, value]) => [key, String(value)]),
            )
          : "";
      if (
        parsed.pathname === "/selectPhoto/uploadSelectPhotoDetail" &&
        Array.isArray(input.items) &&
        input.items.length > 20
      ) {
        const ids: unknown[] = [];
        for (let index = 0; index < input.items.length; index += 20) {
          const reply = await serverRequest("/v1/desktop" + parsed.pathname, {
            method: "POST",
            data: { items: input.items.slice(index, index + 20) },
          });
          ids.push(...reply.data);
        }
        return { code: 200, data: ids, msg: "照片已保存" };
      }
      const reply = await serverRequest(
        "/v1/desktop" + parsed.pathname + suffix,
        { method, ...(method === "GET" ? {} : { data: input }) },
      );
      if (parsed.pathname === "/selectPhoto/generateQrCode") {
        window.onefolioSelectionShares ||= {};
        window.onefolioSelectionShares[String(input.id)] = {url: reply.shareUrl || "", path: reply.path || "", imageError: reply.imageError || ""};
      }
      if (parsed.pathname === "/capacity/getCurrentLogin") {
        // The original sidebar renders these GB values directly in a fixed width.
        for (const key of ["usedStorage", "usableStorage"])
          reply.data[key] = Number(Number(reply.data[key] || 0).toFixed(2));
      }
      if (parsed.pathname === "/template/pageList")
        for (const item of reply.data.items)
          item.url ||= item.imageUrl || item.picUrl || "";
      if (parsed.pathname === "/user/login") {
        window.onefolioSelectionShares = {};
        session = reply.data.token;
        localStorage.setItem("LOGIN_TOKEN", session);
      }
      window.dispatchEvent(
        new CustomEvent("yingji:data-changed", {
          detail: { path: parsed.pathname },
        }),
      );
      return reply;
    };
    if (method === "GET") return run();
    const result = writes.then(run);
    writes = result.catch(() => undefined);
    return result;
  };
}

export async function logoutServer() {
  const token = session;
  session = "";
  if (/^[a-f0-9]{64}$/.test(token))
    await serverRequest("/v1/auth/logout", { method: "POST", token });
}

export function installServerMedia() {
  installSizedImages();
  window.__YINGJI_RESOLVE_MEDIA__ = (value) => value;
  window.__YINGJI_COS__ = class ServerMediaStore {
    private tasks = new Map<string, AbortController>();
    async uploadFile(
      options: any,
      callback?: (error: unknown, result?: any) => void,
    ) {
      const id = randomId(),
        controller = new AbortController();
      this.tasks.set(id, controller);
      options.onTaskReady?.(id);
      try {
        const source =
          options.Body instanceof Blob
            ? options.Body
            : new Blob([options.Body]);
        const name = options.Key?.split("/").pop() || "image.jpg";
        const mime =
          source.type ||
          (/\.png$/i.test(name)
            ? "image/png"
            : /\.webp$/i.test(name)
              ? "image/webp"
              : /\.mp4$/i.test(name)
                ? "video/mp4"
                : "image/jpeg");
        const blob = source.type ? source : new Blob([source], { type: mime });
        const signal = controller.signal;
        const reserve = await serverRequest("/v1/me/uploads", {
          method: "POST",
          signal,
          data: {
            name, mime, size: blob.size, requestKey: id,
            ...(options.purpose ? { purpose: options.purpose } : {}),
          },
        });
        let complete = reserve;
        if (reserve.status !== "complete") {
          const form = new FormData();
          for (const [key, value] of Object.entries(reserve.upload.formData))
            form.append(key, String(value));
          form.append("file", blob, name);
          options.onProgress?.({ percent: 0, loaded: 0, total: blob.size });
          await new Promise<void>((resolve, reject) => {
            const request = new XMLHttpRequest();
            const cancel = () => request.abort();
            const finish = (error?: Error) => {
              signal.removeEventListener("abort", cancel);
              request.upload.onprogress = null;
              if (error) reject(error);
              else resolve();
            };
            if (signal.aborted) {
              reject(new DOMException("上传已取消", "AbortError"));
              return;
            }
            request.open("POST", reserve.upload.url);
            request.timeout = 5 * 60 * 1000;
            request.upload.onprogress = event => {
              if (!event.lengthComputable || !event.total) return;
              const percent = Math.min(.99, event.loaded / event.total * .99);
              options.onProgress?.({percent, loaded: Math.floor(blob.size * percent), total: blob.size});
            };
            request.onload = () => finish(request.status >= 200 && request.status < 300
              ? undefined : new ServerError(request.status, "媒体上传失败，请重试"));
            request.onerror = () => finish(new ServerError(0, "媒体上传连接中断，请重试"));
            request.ontimeout = () => finish(new ServerError(0, "媒体上传超时，请重试"));
            request.onabort = () => finish(new DOMException("上传已取消", "AbortError"));
            signal.addEventListener("abort", cancel, {once: true});
            request.send(form);
          });
          options.onProgress?.({percent: .99, loaded: blob.size, total: blob.size, stage: 'confirming'});
          complete = await serverRequest(
            `/v1/me/uploads/${reserve.id}/complete`,
            { method: "POST", signal },
          );
        }
        const result = {
          Location: complete.url,
          Key: options.Key,
          mediaId: reserve.id,
          statusCode: 200,
          ETag: reserve.id,
        };
        options.onProgress?.({
          percent: 1,
          loaded: blob.size,
          total: blob.size,
        });
        options.onFileFinish?.(null, result);
        callback?.(null, result);
        return result;
      } catch (error) {
        options.onFileFinish?.(error);
        callback?.(error);
        if (!callback && !options.onFileFinish) throw error;
      } finally {
        this.tasks.delete(id);
      }
    }
    putObject(options: any, callback?: any) {
      return this.uploadFile(options, callback);
    }
    sliceUploadFile(options: any, callback?: any) {
      return this.uploadFile(options, callback);
    }
    deleteObject(options: any, callback?: any) {
      return this.deleteMultipleObject({Objects:[{Key:options.Key}]},callback);
    }
    async deleteMultipleObject(options: any, callback?: any) {
      try {
        const keys=[...new Set<string>((options.Objects || []).map((item:any)=>String(item.Key || '').split('?')[0]).filter((key:string)=>key.startsWith('yingji/published/')))];
        const release=keys.length?await serverRequest('/v1/me/media/releases',{method:'POST',data:{keys}}):{queued:0,unchanged:0};
        const result={statusCode:202,...release};
        callback?.(null,result);
        return result;
      } catch(error) {
        if(callback)callback(error);
        else throw error;
      }
    }
    cancelTask(id: string) {
      this.tasks.get(id)?.abort();
    }
    getObjectUrl(options: any, callback?: any) {
      callback?.(null, { Url: options.Key });
      return options.Key;
    }
  };
}
