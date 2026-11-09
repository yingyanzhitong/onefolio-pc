import { dialog, app, Menu, BrowserWindow, shell, ipcMain, session, protocol, globalShortcut, powerSaveBlocker, powerMonitor, screen, nativeImage, clipboard, net } from 'electron';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import fs, { createWriteStream, createReadStream } from 'node:fs';
import https from 'node:https';
import fsPromises from 'node:fs/promises';
import pkg from 'electron-updater';
import http from 'node:http';
import yaml from 'js-yaml';
import crypto from 'node:crypto';
import { execSync } from 'child_process';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import pLimit from 'p-limit';
import { v4 } from 'uuid';
import exifReader from 'exif-reader';

const env = "production";
const configs = {
  production: {
    updateUrl: "https://image.toshow.cc/desktopApp/package",
    businessUpdateUrl: "https://image.toshow.cc/desktopApp/package/business",
    authKey: "UxiZiGidj9kw5"
  },
  test: {
    // updateUrl: 'http://192.168.1.195:5500/mockServer',
    // businessUpdateUrl: 'http://192.168.1.195:5500/mockServer/business',
    updateUrl: "https://image.toshow.cc/desktopApp/package/test",
    businessUpdateUrl: "https://vhome-test-1304556156.cos.ap-nanjing.myqcloud.com/desktopApp/package/business",
    authKey: "UxiZiGidj9kw5"
  },
  development: {
    // updateUrl: 'http://192.168.19.65:5500/mockServer',
    updateUrl: "https://image.toshow.cc/desktopApp/package/test",
    businessUpdateUrl: "http://192.168.19.65:5500/mockServer/business",
    authKey: "UxiZiGidj9kw5"
  }
};
const config = configs[env] || configs.production;
console.log("[Config] 当前环境:", env);
console.log("[Config] UPDATE_URL:", config.updateUrl);
console.log("[Config] BUSINESS_UPDATE_URL:", config.businessUpdateUrl);
const UPDATE_URL = config.updateUrl;
const BUSINESS_UPDATE_URL = config.businessUpdateUrl;
const AUTH_KEY = config.authKey;

function createChineseMenu() {
  const template = [
    {
      label: "图秀",
      // macOS 第一个菜单项是应用名称
      submenu: [
        { role: "about", label: "关于图秀" },
        { type: "separator" },
        { role: "services", label: "服务" },
        { type: "separator" },
        { role: "hide", label: "隐藏" },
        { role: "hideOthers", label: "隐藏其他" },
        { role: "unhide", label: "显示全部" },
        { type: "separator" },
        { role: "quit", label: "退出" }
      ]
    },
    {
      label: "编辑",
      submenu: [
        { role: "undo", label: "撤销" },
        { role: "redo", label: "重做" },
        { type: "separator" },
        { role: "cut", label: "剪切" },
        { role: "copy", label: "复制" },
        { role: "paste", label: "粘贴" },
        { role: "delete", label: "删除" },
        { role: "selectAll", label: "全选" }
      ]
    },
    {
      label: "视图",
      submenu: [
        { role: "reload", label: "重新加载" },
        { role: "forceReload", label: "强制重新加载" },
        { role: "toggleDevTools", label: "开发者工具" },
        { type: "separator" },
        { role: "resetZoom", label: "重置缩放" },
        { role: "zoomIn", label: "放大" },
        { role: "zoomOut", label: "缩小" },
        { type: "separator" },
        { role: "togglefullscreen", label: "切换全屏" }
      ]
    },
    {
      label: "窗口",
      role: "window",
      submenu: [
        { role: "minimize", label: "最小化" },
        { role: "zoom", label: "缩放" },
        { type: "separator" },
        { role: "front", label: "前置全部窗口" }
      ]
    }
  ];
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}
function compareVersions$1(version1, version2) {
  const v1Parts = version1.split(".").map(Number);
  const v2Parts = version2.split(".").map(Number);
  for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
    const v1 = v1Parts[i] || 0;
    const v2 = v2Parts[i] || 0;
    if (v1 > v2) return 1;
    if (v1 < v2) return -1;
  }
  return 0;
}
function getSystemArchitecture() {
  return detectRealArch();
}
function getAppArchitecture() {
  if (process.platform === "darwin" && app.isPackaged) {
    try {
      const { execSync: execSync2 } = require("child_process");
      const appPath = process.execPath;
      console.log("检查应用路径:", appPath);
      const result = execSync2(`file "${appPath}"`).toString();
      console.log("file命令结果:", result);
      if (result.includes("arm64")) {
        console.log("检测到应用架构: arm64 (M芯片版本)");
        return "arm64";
      } else if (result.includes("x86_64")) {
        console.log("检测到应用架构: x64 (Intel版本)");
        return "x64";
      } else {
        console.log("未知应用架构:", result);
      }
    } catch (error) {
      console.warn("方法1获取应用架构失败:", error);
    }
    try {
      const { execSync: execSync2 } = require("child_process");
      const appPath = process.execPath;
      const result = execSync2(`lipo -archs "${appPath}"`).toString().trim();
      console.log("lipo -archs 结果:", result);
      if (result.includes("arm64")) {
        console.log("检测到应用架构: arm64 (M芯片版本)");
        return "arm64";
      } else if (result.includes("x86_64")) {
        console.log("检测到应用架构: x64 (Intel版本)");
        return "x64";
      }
    } catch (error) {
      console.warn("方法2获取应用架构失败:", error);
    }
  }
  return process.arch;
}
function checkArchitectureCompatibility() {
  const osType = os.type();
  app.isPackaged || true;
  const systemArch = process.env.TEST_SYSTEM_ARCH || getSystemArchitecture();
  const appArch = process.env.TEST_PROCESS_ARCH || getAppArchitecture();
  console.log(
    `架构检测 - 环境: ${"正式" }, 系统架构: ${systemArch}, 应用架构: ${appArch}, 操作系统: ${osType}, 是否打包: ${app.isPackaged}`
  );
  if (systemArch === "arm64" && appArch === "x64") {
    console.log("架构不匹配: M芯片Mac运行Intel版本应用");
    return {
      isCompatible: false,
      arch: systemArch
    };
  } else if (systemArch === "x64" && appArch === "arm64") {
    console.log("架构不匹配: Intel芯片Mac运行M芯片版本应用");
    return {
      isCompatible: false,
      arch: systemArch
    };
  }
  console.log("架构检测通过，架构兼容");
  return {
    isCompatible: true,
    arch: `系统芯片：${systemArch}，应用架构：${appArch}`
  };
}
function validateOSVersion() {
  const osVersion = os.release();
  const osType = os.type();
  const MIN_MACOS_VERSION = "10.15.0";
  const skipVersionCheck = process.env.TEST_LOW_OS_VERSION === "true" || process.argv.includes("--skip-version-check");
  if (skipVersionCheck) {
    console.log("[validateOSVersion] 跳过系统版本检查");
    return true;
  }
  if (osType === "Windows_NT") {
    const versionParts = osVersion.split(".");
    const majorVersion = parseInt(versionParts[0] || "0", 10);
    const buildNumber = parseInt(versionParts[2] || "0", 10);
    const isSupported = majorVersion > 10 || majorVersion === 10 && buildNumber >= 10240;
    if (!isSupported) {
      const errorMessage = "电脑系统版本过低，请升级系统为 Windows 10 或以上版本";
      dialog.showErrorBox("系统版本过低", errorMessage);
      setTimeout(() => {
        app.quit();
        process.exit(1);
      }, 3e3);
      return false;
    }
    console.log(
      `[validateOSVersion] Windows: major=${majorVersion}, build=${buildNumber}, supported=${isSupported}`
    );
  } else if (osType === "Darwin") {
    if (compareVersions$1(osVersion, MIN_MACOS_VERSION) < 0) {
      const errorMessage = "电脑系统版本过低，请升级系统为 macOS 10.15 或以上版本";
      dialog.showErrorBox("系统版本过低", errorMessage);
      setTimeout(() => {
        app.quit();
        process.exit(1);
      }, 3e3);
      return false;
    }
  }
  return true;
}
function detectRealArch() {
  if (process.platform !== "darwin") {
    return process.arch;
  }
  try {
    const translated = execSync("sysctl -n sysctl.proc_translated").toString().trim();
    if (translated === "1") return "arm64";
  } catch {
  }
  return process.arch;
}

let userCtx = { userId: 0 };
let appCtx = {
  appVersion: "unknown",
  platform: process.platform,
  arch: process.arch
};
const MAX_PENDING = 50;
const pendingQueue = [];
let mainWinRef = null;
let isReporting = false;
function setMainProcessUserContext(ctx) {
  userCtx = { ...userCtx, ...ctx };
}
function setMainProcessAppContext(ctx) {
  appCtx = { ...appCtx, ...ctx };
}
function setMainWindowRef(win) {
  mainWinRef = win;
  if (win && pendingQueue.length > 0) {
    const items = pendingQueue.splice(0);
    for (const item of items) {
      safeSendToRenderer(item);
    }
  }
}
function getMainWindow() {
  if (mainWinRef && !mainWinRef.isDestroyed()) return mainWinRef;
  const wins = BrowserWindow.getAllWindows();
  return wins.find(
    (w) => !w.isDestroyed() && (w.webContents.getURL().includes("index.html") || w.webContents.getURL().includes("localhost"))
  ) || wins.find((w) => !w.isDestroyed()) || null;
}
function normalizeError(err) {
  if (err == null) {
    return { code: "MAIN_UNKNOWN", message: "未知错误", raw: String(err) };
  }
  if (typeof err === "string") {
    return { code: "MAIN_STRING", message: err };
  }
  if (err instanceof Error) {
    return {
      code: String(err.code ?? "MAIN_ERROR"),
      message: err.message || err.name || "Error",
      name: err.name,
      stack: err.stack
    };
  }
  if (typeof err === "object") {
    return {
      code: String(err.code ?? err.errCode ?? "MAIN_OBJECT"),
      message: String(err.message ?? err.msg ?? JSON.stringify(err)),
      name: err.name,
      stack: typeof err.stack === "string" ? err.stack : void 0,
      raw: (() => {
        try {
          return JSON.stringify(err);
        } catch {
          return String(err);
        }
      })()
    };
  }
  return { code: "MAIN_OTHER", message: String(err) };
}
function safeSendToRenderer(payload) {
  try {
    const win = getMainWindow();
    if (win && !win.isDestroyed()) {
      win.webContents.send("main:error-report", payload);
      return true;
    }
  } catch {
  }
  return false;
}
function reportMainError(err, scene, step, options = {}) {
  if (isReporting) return;
  isReporting = true;
  try {
    const payload = {
      scene,
      step,
      level: options.level ?? "error",
      origin: "main_process",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      error: normalizeError(err),
      context: {
        app_version: appCtx.appVersion,
        platform: appCtx.platform,
        arch: appCtx.arch,
        node_version: process.version,
        electron_version: process.versions.electron,
        user_id: userCtx.userId,
        device_id: userCtx.deviceId,
        ...options.context
      },
      file: options.file
    };
    const sent = safeSendToRenderer(payload);
    if (!sent) {
      if (pendingQueue.length < MAX_PENDING) {
        pendingQueue.push(payload);
      }
      console.error("[mainErrorBus] queued (no window):", payload.step, payload.error.code);
    }
  } catch (e) {
    console.error("[mainErrorBus] unexpected:", e?.message || e);
  } finally {
    isReporting = false;
  }
}

const configCache = /* @__PURE__ */ new Map();
function resolveTargetArch(arch) {
  if (process.platform !== "darwin") {
    return arch || process.arch;
  }
  if (arch) {
    if (arch.includes("arm64")) return "arm64";
    if (arch.includes("x64")) return "x64";
  }
  const realArch = detectRealArch();
  return realArch === "arm64" ? "arm64" : "x64";
}
function buildConfigUrl(targetArch) {
  const timestamp = Date.now();
  if (process.platform === "darwin") {
    const archDir2 = targetArch === "arm64" ? "arm64" : "x64";
    return `${UPDATE_URL}/mac/${archDir2}/latest-mac.yml?timestamp=${timestamp}`;
  }
  const archDir = targetArch === "ia32" ? "win32" : "win64";
  return `${UPDATE_URL}/win/${archDir}/latest.yml?timestamp=${timestamp}`;
}
async function loadRemoteConfig$1(targetArch) {
  const resolvedArch = resolveTargetArch(targetArch);
  const cacheKey = `${process.platform}-${resolvedArch}`;
  const cached = configCache.get(cacheKey);
  if (cached) return cached;
  const configUrl = buildConfigUrl(resolvedArch);
  console.log("[PackageDownloader] 尝试加载远程配置文件:", configUrl, "目标架构:", resolvedArch);
  try {
    const response = await fetch(configUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const ymlText = await response.text();
    const config = yaml.load(ymlText);
    console.log("[PackageDownloader] 远程配置加载成功:", config);
    configCache.set(cacheKey, config);
    return config;
  } catch (error) {
    console.error("[PackageDownloader] 远程配置加载失败:", error);
    reportMainError(error, "package_update", "loadRemoteConfig", {
      context: { configUrl, targetArch: resolvedArch }
    });
    const fallbackConfig = {
      version: "0.0.0",
      update: UPDATE_URL
    };
    configCache.set(cacheKey, fallbackConfig);
    return fallbackConfig;
  }
}
function compareVersions(v1, v2) {
  const parts1 = v1.split(".").map(Number);
  const parts2 = v2.split(".").map(Number);
  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const p1 = parts1[i] || 0;
    const p2 = parts2[i] || 0;
    if (p1 > p2) return 1;
    if (p1 < p2) return -1;
  }
  return 0;
}
async function checkArchitectureUpdate(currentVersion) {
  console.log("[PackageDownloader] ===== 开始检查架构适配版本更新 =====");
  console.log("[PackageDownloader] 当前版本:", currentVersion);
  try {
    const config = await loadRemoteConfig$1();
    const remoteVersion = config.version;
    console.log("[PackageDownloader] 远程版本:", remoteVersion);
    const isNewVersion = compareVersions(remoteVersion, currentVersion) > 0;
    console.log("[PackageDownloader] 是否有新版本:", isNewVersion);
    console.log("[PackageDownloader] ===== 检查架构适配版本更新结束 =====");
    if (isNewVersion) {
      return {
        hasUpdate: true,
        versionInfo: {
          version: config.version,
          releaseDate: config.releaseDate,
          releaseNotes: config.releaseNotes
        },
        updateInfo: {
          version: config.version,
          updatePath: config.updatePath
        }
      };
    }
    return { hasUpdate: false };
  } catch (error) {
    console.error("[PackageDownloader] 检查更新失败:", error);
    reportMainError(error, "package_update", "checkArchitectureUpdate", {
      context: { currentVersion }
    });
    return { hasUpdate: false };
  }
}
async function downloadPackageFromUpdatePath(window, arch) {
  let downloadUrl = "";
  let fileName = "";
  try {
    const config = await loadRemoteConfig$1(arch);
    downloadUrl = config.updatePath || "";
    if (!downloadUrl) {
      throw new Error("未配置 updatePath");
    }
    console.log("[PackageDownloader] 开始从 updatePath 下载:", downloadUrl);
    const urlObj = new URL(downloadUrl);
    const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
    const filePathFromUrl = urlObj.pathname;
    const authUrl = generateTypeAAuthUrl(baseUrl, filePathFromUrl, AUTH_KEY);
    console.log("[PackageDownloader] 原始 URL:", downloadUrl);
    console.log("[PackageDownloader] TypeA 鉴权 URL:", authUrl);
    fileName = path.basename(downloadUrl.split("?")[0]);
    const downloadPath = path.join(os.tmpdir(), fileName);
    await downloadFileWithProgress(authUrl, downloadPath, window);
    console.log("[PackageDownloader] 安装包下载完成:", downloadPath);
    if (window && !window.isDestroyed()) {
      const completeInfo = {
        path: downloadPath,
        name: fileName,
        size: fs.statSync(downloadPath).size
      };
      window.webContents.send("package-download-complete", completeInfo);
    }
    return downloadPath;
  } catch (error) {
    console.error("[PackageDownloader] 下载安装包失败:", error);
    reportMainError(error, "package_update", "downloadPackageFromUpdatePath", {
      context: { downloadUrl, fileName }
    });
    if (window && !window.isDestroyed()) {
      window.webContents.send("package-download-error", error.message);
    }
    throw error;
  }
}
async function downloadPackageWithProgress(arch, window) {
  const targetArch = resolveTargetArch(arch);
  const config = await loadRemoteConfig$1(targetArch);
  if (config.updatePath) {
    return downloadPackageFromUpdatePath(window, targetArch);
  }
  let packageUrl = "";
  let packageName = "";
  try {
    if (process.platform === "darwin") {
      packageName = "toshow.dmg";
      packageUrl = `${UPDATE_URL}/mac/${targetArch === "arm64" ? "arm64" : "x64"}/${packageName}`;
    } else {
      packageName = targetArch === "ia32" ? "toshow-ia32.exe" : "toshow-x64.exe";
      packageUrl = `${UPDATE_URL}/win/${targetArch === "ia32" ? "win32" : "win64"}/${packageName}`;
    }
    console.log("[PackageDownloader] 使用旧逻辑下载安装包:", packageUrl);
    const urlObj = new URL(packageUrl);
    const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
    const filePathFromUrl = urlObj.pathname;
    const authUrl = generateTypeAAuthUrl(baseUrl, filePathFromUrl, AUTH_KEY);
    console.log("[PackageDownloader] 原始 URL:", packageUrl);
    console.log("[PackageDownloader] TypeA 鉴权 URL:", authUrl);
    const downloadPath = path.join(os.tmpdir(), packageName);
    await downloadFileWithProgress(authUrl, downloadPath, window);
    console.log("[PackageDownloader] 安装包下载完成:", downloadPath);
    if (window && !window.isDestroyed()) {
      const completeInfo = {
        path: downloadPath,
        name: packageName,
        size: fs.statSync(downloadPath).size
      };
      window.webContents.send("package-download-complete", completeInfo);
    }
    return downloadPath;
  } catch (error) {
    console.error("[PackageDownloader] 下载安装包失败:", error);
    reportMainError(error, "package_update", "downloadPackageWithProgress", {
      context: { packageName, packageUrl }
    });
    if (window && !window.isDestroyed()) {
      window.webContents.send("package-download-error", error.message);
    }
    throw error;
  }
}
async function installDownloadedPackage(packagePath) {
  try {
    shell.openPath(packagePath);
    setTimeout(() => {
      app.quit();
    }, 3e3);
  } catch (error) {
    console.error("安装包安装失败:", error);
    reportMainError(error, "package_update", "installDownloadedPackage", {
      context: { packagePath }
    });
    throw error;
  }
}
async function downloadAndInstallPackage(arch) {
  try {
    const packagePath = await downloadPackageWithProgress(arch);
    const result = await dialog.showMessageBox({
      type: "info",
      title: "安装包下载完成",
      message: "架构适配版本的安装包已下载完成，是否立即安装？",
      buttons: ["立即安装", "稍后安装"],
      defaultId: 0,
      cancelId: 1
    });
    if (result.response === 0) {
      await installDownloadedPackage(packagePath);
    } else {
      shell.showItemInFolder(packagePath);
    }
  } catch (error) {
    console.error("下载安装包失败:", error);
    reportMainError(error, "package_update", "downloadAndInstallPackage", { context: { arch } });
    throw error;
  }
}
async function downloadFileWithProgress(url, filePath, window) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    const httpModule = url.startsWith("https://") ? https : http;
    httpModule.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`下载失败，状态码: ${response.statusCode}`));
        return;
      }
      const totalSize = parseInt(response.headers["content-length"] || "0", 10);
      let downloadedSize = 0;
      response.on("data", (chunk) => {
        downloadedSize += chunk.length;
        const percent = Math.round(downloadedSize / totalSize * 100);
        if (window && !window.isDestroyed()) {
          const progressInfo = {
            percent,
            transferred: downloadedSize,
            total: totalSize
          };
          window.webContents.send("package-download-progress", progressInfo);
        }
      });
      response.pipe(file);
      file.on("finish", () => {
        file.close();
        resolve();
      });
      file.on("error", (err) => {
        fs.unlink(filePath, () => {
        });
        reject(err);
      });
    }).on("error", (err) => {
      fs.unlink(filePath, () => {
      });
      reject(err);
    });
  });
}
function generateTypeAAuthUrl(baseUrl, filePath, key, validitySeconds = 3600) {
  const timestamp = Math.floor(Date.now() / 1e3) + validitySeconds;
  const rand = Math.random().toString(36).substring(2, 10);
  const uid = "0";
  const signString = filePath + "-" + timestamp + "-" + rand + "-" + uid + "-" + key;
  const md5hash = crypto.createHash("md5").update(signString).digest("hex");
  return `${baseUrl}${filePath}?sign=${timestamp}-${rand}-${uid}-${md5hash}`;
}
async function testDownloadWithAuth(url, authKey, window) {
  return new Promise((resolve, reject) => {
    const fileName = path.basename(new URL(url).pathname);
    const filePath = path.join(os.tmpdir(), fileName);
    const file = fs.createWriteStream(filePath);
    const httpModule = url.startsWith("https://") ? https : http;
    const urlObj = new URL(url);
    const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
    const filePathFromUrl = urlObj.pathname;
    const authUrl = generateTypeAAuthUrl(baseUrl, filePathFromUrl, authKey);
    console.log("[TestDownload] 原始 URL:", url);
    console.log("[TestDownload] TypeA 鉴权 URL:", authUrl);
    httpModule.get(authUrl, (response) => {
      console.log("[TestDownload] 响应状态码:", response.statusCode);
      console.log("[TestDownload] 响应头:", response.headers);
      if (response.statusCode !== 200) {
        let errorMsg = `下载失败，状态码: ${response.statusCode}`;
        if (response.statusCode === 403) {
          errorMsg = "鉴权失败，请检查密钥是否正确";
        }
        file.close();
        fs.unlink(filePath, () => {
        });
        reject(new Error(errorMsg));
        return;
      }
      const totalSize = parseInt(response.headers["content-length"] || "0", 10);
      let downloadedSize = 0;
      response.on("data", (chunk) => {
        downloadedSize += chunk.length;
        const percent = totalSize > 0 ? Math.round(downloadedSize / totalSize * 100) : 0;
        if (window && !window.isDestroyed()) {
          window.webContents.send("package-download-progress", {
            percent,
            transferred: downloadedSize,
            total: totalSize
          });
        }
      });
      response.pipe(file);
      file.on("finish", () => {
        file.close();
        console.log("[TestDownload] 下载完成:", filePath);
        resolve(filePath);
      });
      file.on("error", (err) => {
        console.error("[TestDownload] 文件写入错误:", err);
        fs.unlink(filePath, () => {
        });
        reject(err);
      });
    }).on("error", (err) => {
      console.error("[TestDownload] 请求错误:", err);
      reject(err);
    });
  });
}

const packageDownloader = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  checkArchitectureUpdate,
  downloadAndInstallPackage,
  downloadPackageFromUpdatePath,
  downloadPackageWithProgress,
  generateTypeAAuthUrl,
  installDownloadedPackage,
  testDownloadWithAuth
}, Symbol.toStringTag, { value: 'Module' }));

const { autoUpdater } = pkg;
let updateWindow = null;
let updateType = "endStartup";
function setupAutoUpdaterListeners(win, type) {
  updateWindow = win;
  updateType = type;
  autoUpdater.removeAllListeners();
  autoUpdater.on("download-progress", (progress) => {
    if (updateWindow && !updateWindow.isDestroyed()) {
      updateWindow.webContents.send(
        "download-progress",
        {
          percent: Math.round(progress.percent),
          bytesPerSecond: progress.bytesPerSecond,
          total: progress.total,
          transferred: progress.transferred
        },
        updateType
      );
    }
  });
  autoUpdater.on("update-downloaded", (info) => {
    console.log("[AppVersion] electron-updater 下载完成:", info);
    console.log("[AppVersion] 下载文件路径:", info.downloadedFile);
    try {
      console.log(
        "[AppVersion] electron-updater 缓存目录:",
        autoUpdater.downloadedUpdateHelper?.cacheDir
      );
    } catch (err) {
      console.log("[AppVersion] 无法获取缓存目录:", err);
    }
    if (updateWindow && !updateWindow.isDestroyed()) {
      updateWindow.webContents.send("download-progress", { percent: 100 }, updateType);
      updateWindow.webContents.send("download-complete", {
        version: info.version,
        releaseNotes: info.releaseNotes,
        releaseDate: info.releaseDate
      });
    }
  });
  autoUpdater.on("error", (error) => {
    console.error("[AppVersion] electron-updater 错误:", error);
    if (updateWindow && !updateWindow.isDestroyed()) {
      const message = error?.message || "更新下载失败";
      const isConnectionError = message.includes("ECONNREFUSED") || message.includes("ENOTFOUND") || message.includes("ETIMEDOUT");
      const isAuthError = message.includes("403") || message.includes("404") || message.includes("鉴权");
      if (isConnectionError || isAuthError) {
        updateWindow.webContents.send("update-error", message, "AUTH_FAILED");
      } else {
        updateWindow.webContents.send("update-error", message);
      }
    }
  });
}
let cachedConfig = null;
async function manualDownload(updateWindow2, type) {
  const config = await loadRemoteConfig();
  if (!config) {
    throw new Error("配置加载失败，无法下载");
  }
  if (!config.updatePath) {
    throw new Error("没有配置自定义下载地址");
  }
  const fileName = path.basename(config.updatePath);
  const savePath = path.join(app.getPath("downloads"), fileName);
  console.log("[AppVersion] 开始手动下载更新包:", config.updatePath);
  console.log("[AppVersion] 保存路径:", savePath);
  const urlObj = new URL(config.updatePath);
  const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
  const filePathFromUrl = urlObj.pathname;
  const authUrl = generateTypeAAuthUrl(baseUrl, filePathFromUrl, AUTH_KEY);
  console.log("[AppVersion] 原始 URL:", config.updatePath);
  console.log("[AppVersion] TypeA 鉴权 URL:", authUrl);
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(savePath);
    const protocol = authUrl.startsWith("https") ? https : http;
    protocol.get(authUrl, (response) => {
      console.log("[AppVersion] 响应状态码:", response.statusCode);
      if (response.statusCode !== 200) {
        let errorMsg = `下载失败，状态码: ${response.statusCode}`;
        if (response.statusCode === 403) {
          errorMsg = "鉴权失败，请检查密钥是否正确";
        } else if (response.statusCode === 404) {
          errorMsg = "下载地址无效或文件不存在";
        }
        file.close();
        fs.unlink(savePath, () => {
        });
        reportMainError(
          { code: `HTTP_${response.statusCode}`, message: errorMsg },
          "package_update",
          "manualDownload_http",
          { context: { statusCode: response.statusCode, savePath } }
        );
        reject(new Error(errorMsg));
        return;
      }
      const totalSize = parseInt(response.headers["content-length"] || "0", 10);
      let downloadedSize = 0;
      response.on("data", (chunk) => {
        downloadedSize += chunk.length;
        file.write(chunk);
        if (totalSize > 0 && updateWindow2 && !updateWindow2.isDestroyed()) {
          const percent = Math.round(downloadedSize / totalSize * 100);
          updateWindow2.webContents.send(
            "download-progress",
            {
              percent,
              bytesPerSecond: 0,
              total: totalSize,
              transferred: downloadedSize
            },
            type
          );
        }
      });
      response.on("end", () => {
        file.end();
        console.log("[AppVersion] 手动下载完成:", savePath);
        resolve(savePath);
      });
      response.on("error", (error) => {
        file.end();
        fs.unlink(savePath, () => {
        });
        reject(error);
      });
    }).on("error", (error) => {
      file.end();
      fs.unlink(savePath, () => {
      });
      if (error.code === "ECONNREFUSED" || error.code === "ENOTFOUND" || error.code === "ETIMEDOUT") {
        const wrap = new Error(`连接服务器失败: ${error.message}`);
        reportMainError(wrap, "package_update", "manualDownload_network", {
          context: { errorCode: error.code, savePath }
        });
        reject(wrap);
      } else {
        reportMainError(error, "package_update", "manualDownload_network", {
          context: { errorCode: error.code, savePath }
        });
        reject(error);
      }
    });
  });
}
async function loadRemoteConfig() {
  console.log("是否有缓存配置", cachedConfig);
  if (cachedConfig) return cachedConfig;
  let configUrl;
  if (process.platform === "darwin") {
    configUrl = `${UPDATE_URL}/mac/${os.arch() === "arm64" ? "arm64" : "x64"}/latest-mac.yml?timestamp=${Date.now()}`;
  } else {
    configUrl = `${UPDATE_URL}/win/${os.arch() === "ia32" ? "win32" : "win64"}/latest.yml?timestamp=${Date.now()}`;
  }
  console.log("[AppVersion] 尝试加载远程配置文件:", configUrl);
  try {
    const response = await fetch(configUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const ymlText = await response.text();
    cachedConfig = yaml.load(ymlText);
    console.log("[AppVersion] 远程配置加载成功:", cachedConfig);
    return cachedConfig;
  } catch (error) {
    console.error("[AppVersion] 远程配置加载失败，跳过更新检测:", error);
    reportMainError(error, "package_update", "loadRemoteConfig", { context: { configUrl } });
    return null;
  }
}
function addAuthToPath(config, baseUrl) {
  if (!config.path || config.path.length === 0) return;
  let fullUrl;
  try {
    new URL(config.path);
    fullUrl = config.path;
  } catch {
    fullUrl = `${baseUrl}/${config.path}`;
  }
  const urlObj = new URL(fullUrl);
  const authUrl = generateTypeAAuthUrl(
    `${urlObj.protocol}//${urlObj.host}`,
    urlObj.pathname,
    AUTH_KEY
  );
  console.log("[AppVersion] path 添加鉴权:", config.path, "->", authUrl);
  config.path = authUrl;
}
function setupUpdateRequestAuthInterceptor() {
  try {
    const netSession = session.fromPartition("electron-updater", { cache: false });
    netSession.webRequest.onBeforeRequest((details, callback) => {
      if (details.url.includes("sign=")) {
        callback({});
        return;
      }
      let urlObj;
      try {
        urlObj = new URL(details.url);
      } catch {
        callback({});
        return;
      }
      const pathname = urlObj.pathname.toLowerCase();
      const isUpdateResource = pathname.endsWith(".yml") || pathname.endsWith(".zip") || pathname.endsWith(".exe") || pathname.endsWith(".blockmap");
      if (!isUpdateResource) {
        callback({});
        return;
      }
      const authUrl = generateTypeAAuthUrl(
        `${urlObj.protocol}//${urlObj.host}`,
        urlObj.pathname,
        AUTH_KEY
      );
      console.log("[AppVersion] 更新请求添加鉴权:", details.url, "->", authUrl);
      callback({ redirectURL: authUrl });
    });
  } catch (error) {
    console.error("[AppVersion] 注册更新请求鉴权拦截失败:", error);
  }
}
async function setupPlatform() {
  autoUpdater.autoDownload = false;
  autoUpdater.forceDevUpdateConfig = !app.isPackaged;
  autoUpdater.autoInstallOnAppQuit = true;
  setupUpdateRequestAuthInterceptor();
  try {
    console.log(
      "[AppVersion] electron-updater baseCachePath:",
      autoUpdater.app?.baseCachePath
    );
    console.log(
      "[AppVersion] electron-updater cacheDir:",
      autoUpdater.downloadedUpdateHelper?.cacheDir
    );
  } catch (err) {
    console.log("[AppVersion] 无法获取 electron-updater 缓存目录配置:", err);
  }
  const config = await loadRemoteConfig();
  if (!config) {
    console.log("[AppVersion] 配置加载失败，跳过设置");
    return;
  }
  let baseUrl;
  if (process.platform === "darwin") {
    const arch = os.arch() === "arm64" ? "arm64" : "x64";
    baseUrl = `${UPDATE_URL}/mac/${arch}`;
  } else {
    const arch = os.arch() === "ia32" ? "win32" : "win64";
    baseUrl = `${UPDATE_URL}/win/${arch}`;
  }
  addAuthToPath(config, baseUrl);
  console.log("环境检查", process.platform, os.arch(), baseUrl, config);
  console.log("[AppVersion] 版本信息目录:", baseUrl);
  console.log("[AppVersion] 自定义下载路径:", config.updatePath);
  autoUpdater.setFeedURL({
    provider: "generic",
    url: baseUrl,
    // 统一缓存目录名，避免开发环境使用默认的 com.github.Electron.ShipIt
    // 生产环境从 app-update.yml 读取（值为 thor-updater）
    updaterCacheDirName: "thor-updater"
  });
}
async function startAutoUpdaterDownload(win, type) {
  const config = await loadRemoteConfig();
  if (!config) {
    if (win && !win.isDestroyed()) {
      win.webContents.send("update-error", "配置加载失败");
    }
    return;
  }
  const hasUpdatePath = config.updatePath && config.updatePath.length > 0;
  const hasPath = config.path && config.path.length > 0;
  const isMacZip = process.platform === "darwin" && hasPath && config.path.split("?")[0].toLowerCase().endsWith(".zip");
  if (isMacZip) {
    console.log("[AppVersion] macOS ZIP 包，使用 electron-updater 自动下载并静默安装:", config.path);
    await downloadViaAutoUpdater(win, type);
  } else if (hasUpdatePath) {
    console.log("[AppVersion] 使用 updatePath 手动下载（带 TypeA 鉴权）:", config.updatePath);
    await downloadManually(win, type, config);
  } else if (hasPath) {
    console.log("[AppVersion] updatePath 为空，使用 path 通过 electron-updater 下载:", config.path);
    await downloadViaAutoUpdater(win, type);
  } else {
    console.error("[AppVersion] 未配置有效的下载地址");
    if (win && !win.isDestroyed()) {
      win.webContents.send("update-error", "未配置有效的下载地址");
    }
  }
}
async function downloadViaAutoUpdater(win, type) {
  setupAutoUpdaterListeners(win, type);
  await setupPlatform();
  try {
    console.log("[AppVersion] 通过 electron-updater 检查更新并下载...");
    const result = await autoUpdater.checkForUpdates();
    console.log("[AppVersion] electron-updater 检查结果:", result);
    if (result?.isUpdateAvailable) {
      console.log("[AppVersion] 发现新版本，开始下载...");
      await autoUpdater.downloadUpdate();
    } else {
      console.log("[AppVersion] 无需更新，当前已是最新版本");
      if (win && !win.isDestroyed()) {
        win.webContents.send("update-error", "当前已是最新版本");
      }
    }
  } catch (error) {
    console.error("[AppVersion] electron-updater 下载失败:", error);
    reportMainError(error, "package_update", "downloadViaAutoUpdater", { context: { type } });
    if (win && !win.isDestroyed()) {
      win.webContents.send("update-error", error?.message || "下载失败");
    }
  }
}
async function downloadManually(win, type, config) {
  try {
    const savePath = await manualDownload(win, type);
    win.webContents.send("download-progress", { percent: 100 }, type);
    win.webContents.send("download-complete", {
      version: config.version,
      releaseNotes: config.releaseNotes,
      releaseDate: config.releaseDate,
      downloadedFile: savePath
      // 手动下载需要保存路径
    });
  } catch (error) {
    console.error("[AppVersion] 手动下载失败:", error);
    reportMainError(error, "package_update", "downloadManually", { context: { type } });
    const message = error?.message || "下载失败";
    const isConnectionError = message.includes("ECONNREFUSED") || message.includes("ENOTFOUND") || message.includes("ETIMEDOUT") || message.includes("连接服务器失败");
    const isAuthError = message.includes("鉴权失败") || message.includes("403") || message.includes("404");
    if (win && !win.isDestroyed()) {
      if (isConnectionError || isAuthError) {
        win.webContents.send("update-error", message, "AUTH_FAILED");
      } else {
        win.webContents.send("update-error", message);
      }
    }
  }
}
const checkUpdate = async () => {
  console.log("[AppVersion] ===== 开始检查应用更新 =====");
  console.log("[AppVersion] 当前版本:", app.getVersion());
  const config = await loadRemoteConfig();
  if (!config) {
    console.log("[AppVersion] 配置加载失败，跳过更新检查");
    return {
      versionInfo: null,
      updateInfo: null,
      isTimeout: false,
      error: "配置加载失败"
    };
  }
  const remoteVersion = config.version;
  console.log("[AppVersion] 远程版本:", remoteVersion);
  const compareVersions = (v1, v2) => {
    const parts1 = v1.split(".").map(Number);
    const parts2 = v2.split(".").map(Number);
    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  };
  const isNewVersion = compareVersions(remoteVersion, app.getVersion()) > 0;
  console.log("[AppVersion] 是否有新版本:", isNewVersion);
  console.log("[AppVersion] ===== 检查应用更新结束 =====");
  return {
    versionInfo: {
      version: config.version,
      releaseDate: config.releaseDate,
      releaseNotes: config.releaseNotes
    },
    updateInfo: {
      version: config.version,
      updatePath: config.updatePath
    },
    isTimeout: false
  };
};
const startDownload = async (updateWindow2, type) => {
  const checkInfo = await checkUpdate();
  const compareVersions = (v1, v2) => {
    const parts1 = v1.split(".").map(Number);
    const parts2 = v2.split(".").map(Number);
    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  };
  const isNewVersion = compareVersions(checkInfo?.versionInfo?.version, app.getVersion()) > 0;
  if (!isNewVersion) {
    updateWindow2.webContents.send("hidden-version-icon");
    return;
  }
  const updateInfo = {
    version: checkInfo.versionInfo?.version,
    releaseNotes: checkInfo.versionInfo?.releaseNotes,
    releaseDate: checkInfo.versionInfo?.releaseDate
  };
  setTimeout(() => {
    updateWindow2.webContents.send(
      type === "beforeStartup" ? "before-update-info" : "update-info",
      updateInfo
    );
  }, 1e3);
  if (type === "endStartup") {
    console.log("[AppVersion] 应用内更新模式，等待用户点击下载按钮");
    return;
  }
  console.log("[AppVersion] 启动时更新模式，开始通过 electron-updater 下载");
  await startAutoUpdaterDownload(updateWindow2, type);
};
const triggerDownload = async (win, type = "endStartup") => {
  console.log("[AppVersion] 用户触发下载更新");
  await startAutoUpdaterDownload(win, type);
};
const quitAndInstall = () => {
  console.log("[AppVersion] 执行自动更新安装并重启应用");
  try {
    if (process.platform === "darwin") {
      autoUpdater.quitAndInstall(false, true);
    } else {
      autoUpdater.quitAndInstall(true, true);
    }
  } catch (error) {
    console.error("[AppVersion] quitAndInstall 失败:", error);
    reportMainError(error, "package_update", "quitAndInstall", {
      context: { platform: process.platform }
    });
  }
};
const cancelUpdate = () => {
  ipcMain.removeAllListeners("update-install");
  ipcMain.removeAllListeners("download-updates");
  autoUpdater.removeAllListeners();
};

const appVersion = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  cancelUpdate,
  checkUpdate,
  quitAndInstall,
  startDownload,
  triggerDownload
}, Symbol.toStringTag, { value: 'Module' }));

const BUSINESS_UPDATE_CONFIG = {
  // 业务代码目录名
  businessDirName: "business",
  // 备份目录名
  backupDirName: "backups",
  // 临时下载目录
  tempDirName: "temp",
  // 版本信息文件名
  versionFileName: "version.json",
  // 回滚信息文件名
  rollbackFileName: "rollback.json",
  // 最大备份数量
  maxBackups: 3,
  // 更新检查超时
  checkTimeout: 1e4,
  // 下载超时
  downloadTimeout: 3e5
};
class PathManager {
  constructor() {
    this.basePath = null;
  }
  // 获取基础路径（延迟初始化）
  getBasePathInternal() {
    if (!this.basePath) {
      this.basePath = path.join(app.getPath("userData"), "business-updater");
      console.log("[PathManager] basePath 初始化:", this.basePath);
    }
    return this.basePath;
  }
  // 获取基础路径
  getBasePath() {
    return this.getBasePathInternal();
  }
  // 获取当前业务代码路径
  getCurrentBusinessPath() {
    return path.join(this.getBasePathInternal(), BUSINESS_UPDATE_CONFIG.businessDirName);
  }
  // 获取备份目录路径
  getBackupPath() {
    return path.join(this.getBasePathInternal(), BUSINESS_UPDATE_CONFIG.backupDirName);
  }
  // 获取临时目录路径
  getTempPath() {
    return path.join(this.getBasePathInternal(), BUSINESS_UPDATE_CONFIG.tempDirName);
  }
  // 获取版本文件路径
  getVersionFilePath() {
    return path.join(this.getBasePathInternal(), BUSINESS_UPDATE_CONFIG.versionFileName);
  }
  // 获取回滚信息文件路径
  getRollbackFilePath() {
    return path.join(this.getBasePathInternal(), BUSINESS_UPDATE_CONFIG.rollbackFileName);
  }
  // 获取特定版本的备份路径
  getVersionBackupPath(version) {
    return path.join(this.getBackupPath(), `v${version}_${Date.now()}`);
  }
  // 初始化目录结构
  async initDirectories() {
    const dirs = [
      this.getBasePathInternal(),
      this.getCurrentBusinessPath(),
      this.getBackupPath(),
      this.getTempPath()
    ];
    for (const dir of dirs) {
      if (!fs.existsSync(dir)) {
        await fsPromises.mkdir(dir, { recursive: true });
      }
    }
  }
}
class VersionManager {
  constructor(pathManager) {
    this.pathManager = pathManager;
  }
  // 读取本地版本信息
  async getLocalVersion() {
    try {
      const versionFile = this.pathManager.getVersionFilePath();
      console.log("[VersionManager] 读取版本文件:", versionFile);
      console.log("[VersionManager] 版本文件是否存在:", fs.existsSync(versionFile));
      if (!fs.existsSync(versionFile)) {
        console.log("[VersionManager] 版本文件不存在，返回 null");
        return null;
      }
      const content = await fsPromises.readFile(versionFile, "utf-8");
      console.log("[VersionManager] 版本文件内容:", content);
      const info = JSON.parse(content);
      console.log("[VersionManager] 解析版本号:", info.version);
      return info.version || null;
    } catch (error) {
      console.error("[VersionManager] 读取版本失败:", error);
      return null;
    }
  }
  // 读取本地完整版本信息（包含应用版本和构建时间）
  async getLocalVersionInfo() {
    try {
      const versionFile = this.pathManager.getVersionFilePath();
      console.log("打印版本号路径", versionFile);
      if (!fs.existsSync(versionFile)) {
        return null;
      }
      const content = await fsPromises.readFile(versionFile, "utf-8");
      const info = JSON.parse(content);
      return {
        version: info.version || null,
        appVersion: info.appVersion,
        buildTime: info.buildTime,
        updatedAt: info.updatedAt,
        initializedFromBundle: info.initializedFromBundle
      };
    } catch {
      return null;
    }
  }
  // 保存版本信息
  async saveVersionInfo(version, metadata) {
    const versionFile = this.pathManager.getVersionFilePath();
    const info = {
      version,
      appVersion: app.getVersion(),
      // 记录当前应用版本
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      ...metadata
    };
    console.log("[VersionManager] 保存版本文件:", versionFile);
    console.log("[VersionManager] 版本信息:", JSON.stringify(info, null, 2));
    await fsPromises.writeFile(versionFile, JSON.stringify(info, null, 2));
    console.log("[VersionManager] 版本文件保存成功");
  }
  // 检查是否需要更新
  isNewVersion(remoteVersion, localVersion) {
    if (!localVersion) return true;
    return this.compareVersions(remoteVersion, localVersion) > 0;
  }
  // 版本号比较（供外部调用）
  compareVersions(v1, v2) {
    const parts1 = v1.split(".").map(Number);
    const parts2 = v2.split(".").map(Number);
    const maxLength = Math.max(parts1.length, parts2.length);
    for (let i = 0; i < maxLength; i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  }
}
class DownloadManager {
  constructor(pathManager) {
    this.pathManager = pathManager;
  }
  // 下载文件（带进度回调）
  async downloadFile(url, destPath, onProgress) {
    return new Promise((resolve, reject) => {
      const urlObj = new URL(url);
      const baseUrl = `${urlObj.protocol}//${urlObj.host}`;
      const filePathFromUrl = urlObj.pathname;
      const authUrl = generateTypeAAuthUrl(baseUrl, filePathFromUrl, AUTH_KEY);
      console.log("[DownloadManager] 原始 URL:", url);
      console.log("[DownloadManager] TypeA 鉴权 URL:", authUrl);
      const httpModule = authUrl.startsWith("https://") ? https : http;
      const request = httpModule.get(
        authUrl,
        { timeout: BUSINESS_UPDATE_CONFIG.downloadTimeout },
        (response) => {
          console.log("[DownloadManager] 响应状态码:", response.statusCode);
          if (response.statusCode === 302 || response.statusCode === 301) {
            const redirectUrl = response.headers.location;
            if (redirectUrl) {
              this.downloadFile(redirectUrl, destPath, onProgress).then(resolve).catch(reject);
              return;
            }
          }
          if (response.statusCode !== 200) {
            let errorMsg = `下载失败，状态码: ${response.statusCode}`;
            if (response.statusCode === 403) {
              errorMsg = "鉴权失败，请检查密钥是否正确";
            }
            reject(new Error(errorMsg));
            return;
          }
          const totalSize = parseInt(response.headers["content-length"] || "0", 10);
          let downloadedSize = 0;
          const fileStream = createWriteStream(destPath);
          response.on("data", (chunk) => {
            downloadedSize += chunk.length;
            if (onProgress && totalSize > 0) {
              onProgress({
                percent: Math.round(downloadedSize / totalSize * 100),
                transferred: downloadedSize,
                total: totalSize
              });
            }
          });
          response.pipe(fileStream);
          fileStream.on("finish", () => {
            fileStream.close();
            resolve();
          });
          fileStream.on("error", (err) => {
            fs.unlink(destPath, () => {
            });
            reject(err);
          });
        }
      );
      request.on("error", (err) => {
        fs.unlink(destPath, () => {
        });
        reportMainError(
          err,
          "business_update",
          "downloadFile_network",
          { context: { destPath } }
        );
        reject(err);
      });
      request.on("timeout", () => {
        request.destroy();
        fs.unlink(destPath, () => {
        });
        const timeoutErr = new Error("下载超时");
        reportMainError(
          timeoutErr,
          "business_update",
          "downloadFile_timeout",
          { context: { destPath, timeout: BUSINESS_UPDATE_CONFIG.downloadTimeout } }
        );
        reject(timeoutErr);
      });
    });
  }
  // 计算文件 SHA256
  async calculateSHA256(filePath) {
    return new Promise((resolve, reject) => {
      const hash = crypto.createHash("sha256");
      const stream = createReadStream(filePath);
      stream.on("error", reject);
      stream.on("data", (chunk) => hash.update(chunk));
      stream.on("end", () => resolve(hash.digest("hex")));
    });
  }
  // 验证文件完整性
  async verifyFile(filePath, expectedSHA256) {
    const actualSHA256 = await this.calculateSHA256(filePath);
    return actualSHA256.toLowerCase() === expectedSHA256.toLowerCase();
  }
}
class BackupManager {
  constructor(pathManager) {
    this.pathManager = pathManager;
  }
  // 创建备份
  async createBackup(version) {
    const currentPath = this.pathManager.getCurrentBusinessPath();
    const backupPath = this.pathManager.getVersionBackupPath(version);
    if (!fs.existsSync(currentPath)) {
      console.log("[BackupManager] 当前业务代码目录不存在，跳过备份");
      return null;
    }
    await this.copyDirectory(currentPath, backupPath);
    await this.saveRollbackInfo({
      version,
      path: backupPath,
      timestamp: Date.now()
    });
    await this.cleanupOldBackups();
    return backupPath;
  }
  // 获取可用的回滚版本
  async getRollbackVersions() {
    try {
      const rollbackFile = this.pathManager.getRollbackFilePath();
      if (!fs.existsSync(rollbackFile)) {
        return [];
      }
      const content = await fsPromises.readFile(rollbackFile, "utf-8");
      const info = JSON.parse(content);
      return info.versions || [];
    } catch {
      return [];
    }
  }
  // 执行回滚
  async rollback(targetVersion) {
    const versions = await this.getRollbackVersions();
    if (versions.length === 0) {
      return false;
    }
    let target = targetVersion ? versions.find((v) => v.version === targetVersion) : versions[versions.length - 1];
    if (!target || !fs.existsSync(target.path)) {
      return false;
    }
    const currentPath = this.pathManager.getCurrentBusinessPath();
    const tempPath = `${currentPath}_rollback_temp`;
    try {
      if (fs.existsSync(currentPath)) {
        await fsPromises.rename(currentPath, tempPath);
      }
      await this.copyDirectory(target.path, currentPath);
      await fsPromises.rm(tempPath, { recursive: true, force: true });
      const versionManager = new VersionManager(this.pathManager);
      await versionManager.saveVersionInfo(target.version);
      return true;
    } catch (error) {
      if (fs.existsSync(tempPath)) {
        await fsPromises.rm(currentPath, { recursive: true, force: true });
        await fsPromises.rename(tempPath, currentPath);
      }
      throw error;
    }
  }
  // 保存回滚信息
  async saveRollbackInfo(info) {
    const rollbackFile = this.pathManager.getRollbackFilePath();
    let versions = [];
    try {
      if (fs.existsSync(rollbackFile)) {
        const content = await fsPromises.readFile(rollbackFile, "utf-8");
        const data = JSON.parse(content);
        versions = data.versions || [];
      }
    } catch {
      versions = [];
    }
    versions.push(info);
    await fsPromises.writeFile(rollbackFile, JSON.stringify({ versions }, null, 2));
  }
  // 清理旧备份
  async cleanupOldBackups() {
    const backupPath = this.pathManager.getBackupPath();
    if (!fs.existsSync(backupPath)) return;
    const entries = await fsPromises.readdir(backupPath, { withFileTypes: true });
    const backups = entries.filter((e) => e.isDirectory()).map((e) => ({
      name: e.name,
      path: path.join(backupPath, e.name),
      stat: fs.statSync(path.join(backupPath, e.name))
    })).sort((a, b) => b.stat.mtime.getTime() - a.stat.mtime.getTime());
    if (backups.length > BUSINESS_UPDATE_CONFIG.maxBackups) {
      const toDelete = backups.slice(BUSINESS_UPDATE_CONFIG.maxBackups);
      for (const backup of toDelete) {
        await fsPromises.rm(backup.path, { recursive: true, force: true });
      }
    }
  }
  // 复制目录
  async copyDirectory(src, dest) {
    await fsPromises.mkdir(dest, { recursive: true });
    const entries = await fsPromises.readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath);
      } else {
        await fsPromises.copyFile(srcPath, destPath);
      }
    }
  }
}
class InstallManager {
  constructor(pathManager) {
    this.pathManager = pathManager;
  }
  // 解压 ZIP 文件
  async extractZip(zipPath, destPath) {
    const { exec } = await import('node:child_process');
    const { promisify } = await import('node:util');
    const execAsync = promisify(exec);
    await fsPromises.mkdir(destPath, { recursive: true });
    if (process.platform === "darwin" || process.platform === "linux") {
      await execAsync(`unzip -o "${zipPath}" -d "${destPath}"`);
    } else {
      await execAsync(
        `powershell -command "Expand-Archive -Path '${zipPath}' -DestinationPath '${destPath}' -Force"`
      );
    }
  }
  // 原子安装（替换目录）
  async atomicInstall(sourcePath, targetPath) {
    const tempPath = `${targetPath}_update_temp_${Date.now()}`;
    try {
      if (fs.existsSync(targetPath)) {
        try {
          await fsPromises.rename(targetPath, tempPath);
        } catch {
          await this.copyDirectory(targetPath, tempPath);
          await fsPromises.rm(targetPath, { recursive: true, force: true });
        }
      }
      try {
        await fsPromises.rename(sourcePath, targetPath);
      } catch {
        await this.copyDirectory(sourcePath, targetPath);
        await fsPromises.rm(sourcePath, { recursive: true, force: true });
      }
      if (fs.existsSync(tempPath)) {
        await this.rmWithRetry(tempPath);
      }
    } catch (error) {
      if (fs.existsSync(tempPath) && !fs.existsSync(targetPath)) {
        try {
          await fsPromises.rename(tempPath, targetPath);
        } catch {
          await this.copyDirectory(tempPath, targetPath);
          await fsPromises.rm(tempPath, { recursive: true, force: true });
        }
      }
      throw error;
    }
  }
  // 带重试的删除操作
  async rmWithRetry(dirPath, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await fsPromises.rm(dirPath, { recursive: true, force: true });
        return;
      } catch (error) {
        if (i === maxRetries - 1) {
          console.error(`清理临时文件失败 (${maxRetries} 次重试后):`, dirPath, error);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
  }
  // 复制目录
  async copyDirectory(src, dest) {
    await fsPromises.mkdir(dest, { recursive: true });
    const entries = await fsPromises.readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath);
      } else {
        await fsPromises.copyFile(srcPath, destPath);
      }
    }
  }
  // 清理临时文件
  async cleanup(tempPath) {
    try {
      if (fs.existsSync(tempPath)) {
        await fsPromises.rm(tempPath, { recursive: true, force: true });
      }
    } catch (error) {
      console.error("清理临时文件失败:", error);
    }
  }
}
class BusinessUpdater {
  constructor() {
    this.updateWindow = null;
    this.isUpdating = false;
    this.pathManager = new PathManager();
    this.versionManager = new VersionManager(this.pathManager);
    this.downloadManager = new DownloadManager(this.pathManager);
    this.backupManager = new BackupManager(this.pathManager);
    this.installManager = new InstallManager(this.pathManager);
  }
  // 初始化
  async init() {
    await this.pathManager.initDirectories();
    this.setupIPC();
    await this.checkAndClearCacheIfNeeded();
    await this.initVersionIfNeeded();
  }
  // 检查是否需要清除缓存（应用版本变化或业务代码构建时间变化）
  async checkAndClearCacheIfNeeded() {
    try {
      const appVersion = app.getVersion();
      const bundledPath = path.join(process.resourcesPath, "business");
      const bundledVersionFile = path.join(bundledPath, "version.json");
      const localVersionInfo = await this.versionManager.getLocalVersionInfo();
      console.log("[BusinessUpdater] ===== 缓存检查开始 =====");
      console.log("[BusinessUpdater] 缓存的安装包路径:", localVersionInfo);
      console.log("[BusinessUpdater] 当前应用版本:", appVersion);
      console.log("[BusinessUpdater] 缓存的应用版本:", localVersionInfo?.appVersion);
      console.log("[BusinessUpdater] 缓存的业务版本:", localVersionInfo?.version);
      console.log("[BusinessUpdater] 缓存的构建时间:", localVersionInfo?.buildTime);
      if (!localVersionInfo) {
        console.log("[BusinessUpdater] 🆕 首次安装，无需清除缓存");
        console.log("[BusinessUpdater] ===== 缓存检查结束 =====");
        return;
      }
      if (localVersionInfo.appVersion !== appVersion) {
        console.log("[BusinessUpdater] 🔄 检测到应用版本变化（覆盖安装/升级）");
        console.log("[BusinessUpdater]    旧版本:", localVersionInfo.appVersion);
        console.log("[BusinessUpdater]    新版本:", appVersion);
        await this.clearBusinessCache();
        console.log("[BusinessUpdater] ✅ 缓存已清除，将使用安装包中的最新代码");
        console.log("[BusinessUpdater] ===== 缓存检查结束 =====");
        return;
      }
      if (fs.existsSync(bundledVersionFile) && !localVersionInfo.updatedAt) {
        const bundledVersionInfo = JSON.parse(
          await fsPromises.readFile(bundledVersionFile, "utf-8")
        );
        const bundledBuildTime = bundledVersionInfo.buildTime;
        const localBuildTime = localVersionInfo.buildTime;
        console.log("[BusinessUpdater] 安装包业务构建时间:", bundledBuildTime);
        console.log("[BusinessUpdater] 本地缓存构建时间:", localBuildTime);
        console.log("[BusinessUpdater] 本地是否从内置初始化:", !localVersionInfo.updatedAt);
        if (bundledBuildTime && localBuildTime && bundledBuildTime !== localBuildTime) {
          console.log("[BusinessUpdater] 🔄 检测到业务代码构建时间变化（代码已更新）");
          await this.clearBusinessCache();
          console.log("[BusinessUpdater] ✅ 缓存已清除，将使用安装包中的最新代码");
          console.log("[BusinessUpdater] ===== 缓存检查结束 =====");
          return;
        }
      } else if (localVersionInfo.updatedAt) {
        console.log("[BusinessUpdater] 本地版本是热更新的，跳过 buildTime 比较");
      }
      console.log("[BusinessUpdater] ✓ 缓存有效，无需清除");
      console.log("[BusinessUpdater] ===== 缓存检查结束 =====");
    } catch (error) {
      console.error("[BusinessUpdater] 检查缓存失败:", error);
    }
  }
  // 清除业务代码缓存
  async clearBusinessCache() {
    try {
      const businessPath = this.pathManager.getCurrentBusinessPath();
      if (fs.existsSync(businessPath)) {
        await fsPromises.rm(businessPath, { recursive: true, force: true });
        console.log("[BusinessUpdater] 已删除业务代码目录:", businessPath);
      }
      const versionFile = this.pathManager.getVersionFilePath();
      if (fs.existsSync(versionFile)) {
        await fsPromises.rm(versionFile, { force: true });
        console.log("[BusinessUpdater] 已删除版本信息文件:", versionFile);
      }
    } catch (error) {
      console.error("[BusinessUpdater] 清除业务代码缓存失败:", error);
    }
  }
  // 首次启动时从内置业务代码初始化
  async initializeWithBundledCode() {
    let localVersion = null;
    try {
      localVersion = await this.versionManager.getLocalVersion();
      const bundledPath = path.join(process.resourcesPath, "business");
      const versionFilePath = path.join(bundledPath, "version.json");
      const localVersionFilePath = this.pathManager.getVersionFilePath();
      console.log("[BusinessUpdater] ========== initializeWithBundledCode 开始 ==========");
      console.log("[BusinessUpdater] 内置业务代码路径:", bundledPath);
      console.log("[BusinessUpdater] 本地版本文件路径:", localVersionFilePath);
      console.log("[BusinessUpdater] 本地版本文件是否存在:", fs.existsSync(localVersionFilePath));
      console.log("[BusinessUpdater] 本地业务代码版本:", localVersion);
      if (!fs.existsSync(bundledPath) || !fs.existsSync(versionFilePath)) {
        console.log("[BusinessUpdater] 无内置业务代码，使用默认初始化");
        if (!localVersion) {
          await this.initVersionIfNeeded();
        }
        console.log("[BusinessUpdater] ========== initializeWithBundledCode 结束 ==========");
        return;
      }
      const bundledVersionInfo = JSON.parse(await fsPromises.readFile(versionFilePath, "utf-8"));
      const bundledVersion = bundledVersionInfo.version;
      console.log("[BusinessUpdater] 内置业务代码版本:", bundledVersion);
      console.log("[BusinessUpdater] 本地业务代码版本:", localVersion);
      console.log("[BusinessUpdater] localVersion 是否为 null:", localVersion === null);
      if (localVersion === null) {
        console.log("[BusinessUpdater] 本地版本为 null，跳过内置代码覆盖，等待 initVersionIfNeeded 处理");
        console.log("[BusinessUpdater] ========== initializeWithBundledCode 结束 ==========");
        return;
      }
      const appVersion = app.getVersion();
      console.log("[BusinessUpdater] 应用版本:", appVersion);
      console.log("[BusinessUpdater] 内置业务代码版本:", bundledVersion);
      console.log("[BusinessUpdater] 本地业务代码版本:", localVersion);
      if (bundledVersion === localVersion) {
        console.log("[BusinessUpdater] 内置版本和本地版本相同，无需更新");
        console.log("[BusinessUpdater] ========== initializeWithBundledCode 结束 ==========");
        return;
      }
      console.log("[BusinessUpdater] 检测到内置版本和本地版本不一致，强制同步内置版本");
      console.log(`[BusinessUpdater] 从 ${localVersion} 更新到 ${bundledVersion}`);
      const targetPath = this.pathManager.getCurrentBusinessPath();
      if (fs.existsSync(targetPath)) {
        await fsPromises.rm(targetPath, { recursive: true, force: true });
        console.log("[BusinessUpdater] 已清除旧业务代码缓存");
      }
      await this.copyDirectory(bundledPath, targetPath);
      await this.versionManager.saveVersionInfo(bundledVersion, {
        initializedFromBundle: true,
        updatedFromBundleAt: (/* @__PURE__ */ new Date()).toISOString(),
        previousLocalVersion: localVersion,
        buildTime: bundledVersionInfo.buildTime
      });
      console.log("[BusinessUpdater] 业务代码已从内置包更新，版本:", bundledVersion);
    } catch (error) {
      console.error("[BusinessUpdater] 从内置包初始化失败:", error);
      if (!localVersion) {
        await this.initVersionIfNeeded();
      }
    }
  }
  // 辅助方法：复制目录
  async copyDirectory(src, dest) {
    await fsPromises.mkdir(dest, { recursive: true });
    const entries = await fsPromises.readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath);
      } else {
        await fsPromises.copyFile(srcPath, destPath);
      }
    }
  }
  // 首次启动时初始化版本号（兜底逻辑）
  async initVersionIfNeeded() {
    try {
      const currentVersion = await this.versionManager.getLocalVersion();
      if (!currentVersion) {
        const appVersion = app.getVersion();
        console.log("[BusinessUpdater] 首次启动，初始化版本号:", appVersion);
        await this.versionManager.saveVersionInfo(appVersion, {
          initializedAt: (/* @__PURE__ */ new Date()).toISOString(),
          note: "首次启动初始化"
        });
      }
    } catch (error) {
      console.error("[BusinessUpdater] 初始化版本号失败:", error);
    }
  }
  // 设置 IPC 通信
  setupIPC() {
    ipcMain.handle("business:check-update", async () => {
      return this.checkUpdate();
    });
    ipcMain.handle("business:start-update", async (_, versionInfo) => {
      return this.startUpdate(versionInfo);
    });
    ipcMain.on("business:cancel-update", () => {
      this.isUpdating = false;
      console.log("[BusinessUpdater] 用户取消更新");
    });
    ipcMain.handle("business:rollback", async (_, version) => {
      return this.rollback(version);
    });
    ipcMain.handle("business:get-version", async () => {
      return this.versionManager.getLocalVersion();
    });
    ipcMain.handle("business:get-rollback-versions", async () => {
      return this.backupManager.getRollbackVersions();
    });
    ipcMain.handle("business:restart", async () => {
      console.log("[BusinessUpdater] 收到重启请求");
      this.restartApp();
    });
  }
  // 检查更新
  async checkUpdate() {
    try {
      const currentVersion = await this.versionManager.getLocalVersion();
      console.log("[BusinessUpdater] ===== 检查更新开始 =====");
      console.log("[BusinessUpdater] 当前本地版本:", currentVersion);
      const versionInfo = await this.fetchVersionInfo();
      if (!versionInfo) {
        console.log("[BusinessUpdater] 未获取到版本信息");
        return { hasUpdate: false, currentVersion };
      }
      console.log("[BusinessUpdater] 远程版本:", versionInfo.version);
      const hasUpdate = this.versionManager.isNewVersion(versionInfo.version, currentVersion);
      console.log("[BusinessUpdater] 是否需要更新:", hasUpdate);
      console.log("[BusinessUpdater] ===== 检查更新结束 =====");
      return {
        hasUpdate,
        versionInfo: hasUpdate ? versionInfo : void 0,
        currentVersion
      };
    } catch (error) {
      console.error("[BusinessUpdater] 检查更新失败:", error);
      reportMainError(
        error,
        "business_update",
        "BusinessUpdater.checkUpdate"
      );
      return {
        hasUpdate: false,
        currentVersion: await this.versionManager.getLocalVersion()
      };
    }
  }
  // 获取版本信息
  async fetchVersionInfo() {
    return new Promise((resolve, reject) => {
      const url = `${BUSINESS_UPDATE_URL}/version.json?t=${Date.now()}`;
      console.log("[BusinessUpdater] 请求URL:", url);
      const httpModule = url.startsWith("https://") ? https : http;
      const request = httpModule.get(
        url,
        { timeout: BUSINESS_UPDATE_CONFIG.checkTimeout },
        (response) => {
          console.log("[BusinessUpdater] 响应状态:", response.statusCode);
          let data = "";
          response.on("data", (chunk) => {
            data += chunk;
          });
          response.on("end", () => {
            console.log("[BusinessUpdater] 响应数据:", data);
            try {
              if (response.statusCode === 200) {
                const info = JSON.parse(data);
                console.log("[BusinessUpdater] 解析成功:", info);
                resolve(info);
              } else {
                console.log("[BusinessUpdater] 响应状态码非200:", response.statusCode);
                resolve(null);
              }
            } catch (error) {
              console.error("[BusinessUpdater] 解析失败:", error);
              reject(error);
            }
          });
        }
      );
      request.on("error", (error) => {
        console.error("[BusinessUpdater] 请求错误:", error);
        reportMainError(
          error,
          "business_update",
          "fetchVersionInfo_request",
          { context: { url } }
        );
        reject(error);
      });
      request.on("timeout", () => {
        console.error("[BusinessUpdater] 请求超时");
        const timeoutErr = new Error("检查更新超时");
        reportMainError(
          timeoutErr,
          "business_update",
          "fetchVersionInfo_timeout",
          { context: { url, timeout: BUSINESS_UPDATE_CONFIG.checkTimeout } }
        );
        request.destroy();
        reject(timeoutErr);
      });
    });
  }
  // 开始更新流程
  async startUpdate(versionInfo) {
    if (this.isUpdating) {
      return { success: false, error: "更新正在进行中" };
    }
    this.isUpdating = true;
    const tempDir = this.pathManager.getTempPath();
    const zipPath = path.join(tempDir, `business_v${versionInfo.version}.zip`);
    const extractPath = path.join(tempDir, `extract_${Date.now()}`);
    try {
      this.sendProgress({
        phase: "downloading",
        percent: 0,
        message: "正在下载更新包..."
      });
      let downloadUrl = versionInfo.downloadUrl;
      if (downloadUrl.startsWith("/")) {
        downloadUrl = `${downloadUrl}`;
      }
      console.warn("[BusinessUpdater] 下载URL:", downloadUrl);
      await this.downloadManager.downloadFile(downloadUrl, zipPath, (progress) => {
        this.sendProgress({
          phase: "downloading",
          percent: progress.percent,
          message: `正在下载... ${progress.percent}%`
        });
      });
      this.sendProgress({
        phase: "verifying",
        percent: 95,
        message: "正在校验文件完整性..."
      });
      const isValid = await this.downloadManager.verifyFile(zipPath, versionInfo.sha256);
      if (!isValid) {
        throw new Error("文件校验失败，请重新下载");
      }
      const currentVersion = await this.versionManager.getLocalVersion();
      if (currentVersion) {
        await this.backupManager.createBackup(currentVersion);
      }
      this.sendProgress({
        phase: "installing",
        percent: 96,
        message: "正在解压更新包..."
      });
      await this.installManager.extractZip(zipPath, extractPath);
      this.sendProgress({
        phase: "installing",
        percent: 98,
        message: "正在安装更新..."
      });
      const sourcePath = path.join(extractPath, "dist");
      const targetPath = this.pathManager.getCurrentBusinessPath();
      await this.installManager.atomicInstall(sourcePath, targetPath);
      await this.versionManager.saveVersionInfo(versionInfo.version, {
        releaseNotes: versionInfo.releaseNotes,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        buildTime: versionInfo.buildTime
      });
      this.sendProgress({
        phase: "completed",
        percent: 100,
        message: "更新完成"
      });
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "更新失败";
      const isAuthError = errorMessage.includes("鉴权失败") || errorMessage.includes("403") || errorMessage.includes("404");
      const isNetworkError = errorMessage.includes("Invalid URL") || errorMessage.includes("ENOTFOUND") || errorMessage.includes("ECONNREFUSED") || errorMessage.includes("ETIMEDOUT");
      reportMainError(
        error,
        "business_update",
        "BusinessUpdater.startUpdate",
        {
          level: isAuthError || isNetworkError ? "fatal" : "error",
          context: {
            version: versionInfo.version,
            downloadUrl: versionInfo.downloadUrl,
            isAuthError,
            isNetworkError
          }
        }
      );
      if (isAuthError || isNetworkError) {
        console.error("[BusinessUpdater] 下载失败，显示系统错误弹框:", errorMessage);
        this.sendProgress({
          phase: "error",
          percent: 0,
          message: errorMessage,
          error: "AUTH_FAILED"
        });
        this.isUpdating = false;
        return { success: false, error: "AUTH_FAILED" };
      }
      this.sendProgress({
        phase: "error",
        percent: 0,
        message: errorMessage,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    } finally {
      this.isUpdating = false;
      await this.installManager.cleanup(zipPath);
      await this.installManager.cleanup(extractPath);
    }
  }
  // 回滚
  async rollback(targetVersion) {
    try {
      const success = await this.backupManager.rollback(targetVersion);
      if (success) {
        return { success: true };
      } else {
        return { success: false, error: "没有找到可用的备份版本" };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "回滚失败";
      return { success: false, error: errorMessage };
    }
  }
  // 设置更新窗口
  setUpdateWindow(window) {
    this.updateWindow = window;
  }
  // 发送进度更新
  sendProgress(progress) {
    console.log(`[BusinessUpdater] ${progress.phase}: ${progress.percent}% - ${progress.message}`);
    const clonedProgress = JSON.parse(JSON.stringify(progress));
    if (this.updateWindow && !this.updateWindow.isDestroyed()) {
      this.updateWindow.webContents.send("business:update-progress", clonedProgress);
    }
    const mainWindow = BrowserWindow.getAllWindows().find(
      (w) => w.webContents.getURL().includes("index.html") || w.webContents.getURL().includes("localhost")
    );
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("business:update-progress", clonedProgress);
    }
  }
  // 发送更新信息
  sendUpdateInfo(info) {
    console.log("[BusinessUpdater] 发送更新信息:", info);
    const clonedInfo = JSON.parse(JSON.stringify(info));
    if (this.updateWindow && !this.updateWindow.isDestroyed()) {
      this.updateWindow.webContents.send("business:update-info", clonedInfo);
    }
    const mainWindow = BrowserWindow.getAllWindows().find(
      (w) => w.webContents.getURL().includes("index.html") || w.webContents.getURL().includes("localhost")
    );
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("business:update-info", clonedInfo);
    }
  }
  // 重启应用
  restartApp() {
    app.relaunch();
    app.quit();
  }
  // 获取业务代码路径（供主进程使用）
  getBusinessPath() {
    return this.pathManager.getCurrentBusinessPath();
  }
  // 获取当前业务代码版本（供主进程使用）
  async getCurrentVersion() {
    return this.versionManager.getLocalVersion();
  }
}
const businessUpdater = new BusinessUpdater();

class UpdateManager {
  constructor() {
    this.checkTimer = null;
    this.isChecking = false;
    this.lastCheckTime = 0;
    this.checkCount = 0;
    this.isStarted = false;
    this.INITIAL_INTERVAL = 2 * 60 * 1e3;
    this.INITIAL_CHECK_COUNT = 5;
    this.NORMAL_INTERVAL = 30 * 60 * 1e3;
    this.MIN_CHECK_INTERVAL = 60 * 1e3;
    this.mainWindow = null;
  }
  setMainWindow(win) {
    this.mainWindow = win;
  }
  start() {
    if (this.isStarted) {
      console.log("[UpdateManager] 已在运行中，跳过重复启动");
      return;
    }
    console.log("[UpdateManager] 启动后台更新检测");
    console.log(
      `[UpdateManager] 前${this.INITIAL_CHECK_COUNT}次，每${this.INITIAL_INTERVAL / 6e4}分钟检测一次`
    );
    console.log(`[UpdateManager] 之后每${this.NORMAL_INTERVAL / 6e4}分钟检测一次`);
    this.isStarted = true;
    this.checkCount = 0;
    this.scheduleNextCheck();
  }
  stop() {
    if (this.checkTimer) {
      clearTimeout(this.checkTimer);
      this.checkTimer = null;
    }
    this.isStarted = false;
  }
  scheduleNextCheck() {
    if (this.checkTimer) {
      clearTimeout(this.checkTimer);
    }
    const interval = this.checkCount < this.INITIAL_CHECK_COUNT ? this.INITIAL_INTERVAL : this.NORMAL_INTERVAL;
    console.log(
      `[UpdateManager] ${this.checkCount < this.INITIAL_CHECK_COUNT ? "初始阶段" : "常规阶段"}，${interval / 6e4}分钟后检测`
    );
    this.checkTimer = setTimeout(() => {
      this.check();
      this.scheduleNextCheck();
    }, interval);
  }
  async check() {
    const now = Date.now();
    if (this.isChecking) {
      console.log("[UpdateManager] 正在检测中，跳过");
      return;
    }
    if (now - this.lastCheckTime < this.MIN_CHECK_INTERVAL) {
      console.log("[UpdateManager] 距离上次检测时间过短，跳过");
      return;
    }
    this.isChecking = true;
    this.lastCheckTime = now;
    this.checkCount++;
    try {
      console.log(`[UpdateManager] 开始检测更新 (第${this.checkCount}次)...`);
      console.log("[UpdateManager] 检测全量应用更新...");
      const appResult = await checkUpdate();
      let hasAppUpdate = false;
      if (appResult?.versionInfo?.version) {
        const currentVersion = app.getVersion();
        hasAppUpdate = this.compareVersions(appResult.versionInfo.version, currentVersion) > 0;
        if (hasAppUpdate) {
          console.log("[UpdateManager] 发现全量新版本:", appResult.versionInfo.version);
          this.notifyAppUpdate(appResult.versionInfo);
          console.log("[UpdateManager] 全量更新优先，跳过业务代码检测");
          return;
        } else {
          console.log("[UpdateManager] 全量应用已是最新版本");
        }
      }
      console.log("[UpdateManager] 检测业务代码更新...");
      const businessResult = await businessUpdater.checkUpdate();
      if (businessResult.hasUpdate && businessResult.versionInfo) {
        console.log("[UpdateManager] 发现业务代码新版本:", businessResult.versionInfo.version);
        this.notifyBusinessUpdate(businessResult.versionInfo);
      } else {
        console.log("[UpdateManager] 业务代码已是最新版本");
      }
    } catch (error) {
      console.error("[UpdateManager] 检测失败:", error);
      reportMainError(error, "package_update", "UpdateManager.check", {
        context: { checkCount: this.checkCount }
      });
    } finally {
      this.isChecking = false;
    }
  }
  async manualCheck() {
    console.log("[UpdateManager] 手动触发检测");
    this.isChecking = false;
    const now = Date.now();
    if (now - this.lastCheckTime < this.MIN_CHECK_INTERVAL) {
      console.log("[UpdateManager] 手动检测冷却中");
    }
    this.lastCheckTime = 0;
    try {
      const result = await checkUpdate();
      if (result?.versionInfo?.version) {
        const hasUpdate = this.compareVersions(result.versionInfo.version, app.getVersion()) > 0;
        if (hasUpdate) {
          this.notifyUpdate(result.versionInfo);
        }
        return { hasUpdate, versionInfo: hasUpdate ? result.versionInfo : void 0 };
      }
    } catch (error) {
      console.error("[UpdateManager] 手动检测失败:", error);
      reportMainError(error, "package_update", "UpdateManager.manualCheck");
    }
    return { hasUpdate: false };
  }
  notifyAppUpdate(versionInfo) {
    const win = this.mainWindow || BrowserWindow.getAllWindows()[0];
    if (win && !win.isDestroyed()) {
      win.webContents.send("app:update-available", {
        version: versionInfo.version,
        releaseNotes: versionInfo.releaseNotes,
        releaseDate: versionInfo.releaseDate
      });
    }
  }
  notifyBusinessUpdate(versionInfo) {
    const win = this.mainWindow || BrowserWindow.getAllWindows()[0];
    if (win && !win.isDestroyed()) {
      win.webContents.send("business:update-available", {
        version: versionInfo.version,
        downloadUrl: versionInfo.downloadUrl,
        sha256: versionInfo.sha256,
        size: versionInfo.size,
        releaseNotes: versionInfo.releaseNotes,
        forceUpdate: versionInfo.forceUpdate
      });
    }
  }
  compareVersions(v1, v2) {
    const parts1 = v1.split(".").map(Number);
    const parts2 = v2.split(".").map(Number);
    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  }
}
const updateManager = new UpdateManager();

sharp.cache(false);
sharp.concurrency(1);
validateOSVersion();
process.on("uncaughtException", (error) => {
  reportMainError(
    error,
    error.message.includes("DiscardVirtualMemory") || error.message.includes("kernel32.dll") || error.message.includes("KERNEL32.dll") ? "os_check" : "main_process",
    "uncaughtException",
    { level: "fatal" }
  );
  if (error.message.includes("DiscardVirtualMemory") || error.message.includes("kernel32.dll") || error.message.includes("KERNEL32.dll")) {
    dialog.showErrorBox(
      "系统版本过低",
      "电脑系统版本过低，无法运行此应用程序。\n\n请升级系统为 Windows 10 或以上版本。"
    );
    app.quit();
    process.exit(1);
  }
});
createRequire(import.meta.url);
const __dirname$1 = path.dirname(fileURLToPath(import.meta.url));
const windowManager = {
  main: null,
  // 主窗口
  update: null,
  // 更新窗口
  login: null,
  // 登录窗口
  // 安全获取窗口引用
  getActiveWindow() {
    return BrowserWindow.getFocusedWindow() || this.main;
  }
};
let isUpdateWindowShowing = false;
process.env.APP_ROOT = path.join(__dirname$1, "../..");
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
console.log("[Main] APP_ROOT:", process.env.APP_ROOT);
console.log("[Main] RENDERER_DIST:", RENDERER_DIST);
console.log("[Main] __dirname:", __dirname$1);
const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
const BUSINESS_DIST = businessUpdater.getBusinessPath();
protocol.registerSchemesAsPrivileged([
  {
    scheme: "thumb",
    privileges: {
      bypassCSP: true,
      stream: true,
      supportFetchAPI: true,
      standard: false,
      secure: true,
      corsEnabled: false
    }
  }
]);
app.on("ready", () => {
  {
    globalShortcut.register("F5", () => false);
    globalShortcut.register("Ctrl+R", () => false);
    globalShortcut.register("Cmd+R", () => false);
  }
});
if (os.release().startsWith("6.1")) app.disableHardwareAcceleration();
if (process.platform === "win32") app.setAppUserModelId(app.getName());
if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}
const preload = path.join(__dirname$1, "../preload/index.mjs");
function getIndexHtmlPath() {
  const businessPath = businessUpdater.getBusinessPath();
  const businessIndexHtml = path.join(businessPath, "index.html");
  if (fs.existsSync(businessIndexHtml)) {
    console.log("[Main] 使用业务代码目录:", businessPath);
    return businessIndexHtml;
  }
  let distPath;
  if (app.isPackaged) {
    distPath = path.join(app.getAppPath(), "dist");
  } else {
    distPath = RENDERER_DIST;
  }
  console.log("[Main] 使用默认打包目录:", distPath);
  return path.join(distPath, "index.html");
}
const TOKEN_FILE = path.join(app.getPath("userData"), "login-token.json");
function getStoredToken() {
  try {
    if (fs.existsSync(TOKEN_FILE)) {
      const data = fs.readFileSync(TOKEN_FILE, "utf-8");
      const parsed = JSON.parse(data);
      return parsed.token || null;
    }
  } catch (error) {
    console.error("[Main] 读取 token 失败:", error);
  }
  return null;
}
function saveToken(token) {
  try {
    if (token) {
      fs.writeFileSync(TOKEN_FILE, JSON.stringify({ token }), "utf-8");
      console.log("[Main] Token 已保存");
    } else {
      if (fs.existsSync(TOKEN_FILE)) {
        fs.unlinkSync(TOKEN_FILE);
        console.log("[Main] Token 已删除");
      }
    }
  } catch (error) {
    console.error("[Main] 保存 token 失败:", error);
  }
}
async function createMainWindow() {
  if (windowManager.main && !windowManager.main.isDestroyed()) {
    windowManager.main.focus();
    return;
  }
  const storedToken = getStoredToken();
  const isLoggedIn = !!storedToken;
  console.log("[Main] 检查登录状态, token 存在:", isLoggedIn);
  const { height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  let windowWidth;
  let windowHeight;
  if (isLoggedIn) {
    windowWidth = 1442;
    windowHeight = Math.min(900, screenHeight);
    console.log("[Main] 已登录，创建大尺寸窗口:", windowWidth, "x", windowHeight);
  } else {
    windowWidth = 480;
    windowHeight = 630;
    console.log("[Main] 未登录，创建小尺寸窗口:", windowWidth, "x", windowHeight);
  }
  windowManager.main = new BrowserWindow({
    title: "图秀",
    icon: path.join(process.env.VITE_PUBLIC, "logo.ico"),
    width: windowWidth,
    height: windowHeight,
    // minWidth: 1400,
    // minHeight: 800,
    frame: false,
    // 无边框窗口
    autoHideMenuBar: true,
    // 自动隐藏菜单栏
    resizable: true,
    show: false,
    // 先不显示
    backgroundColor: "#121212",
    webPreferences: {
      preload,
      webgl: true,
      // 启用WebGL
      experimentalFeatures: true,
      nodeIntegration: true,
      sandbox: false,
      // 关闭沙箱模式
      webSecurity: app.isPackaged,
      // 生产环境启用安全限制
      nodeIntegrationInWorker: true
      // 允许Worker中使用Node.js
    }
  });
  windowManager.main.on("closed", () => {
    windowManager.main = null;
  });
  windowManager.main.on("resize", () => {
    const [width, height] = windowManager.main.getSize();
    windowManager.main.webContents.send("window-resize", { width, height });
  });
  windowManager.main.once("ready-to-show", () => {
    windowManager.main.show();
    setMainWindowRef(windowManager.main);
    updateManager.setMainWindow(windowManager.main);
    updateManager.start();
  });
  windowManager.main.on("closed", () => {
    setMainWindowRef(null);
  });
  if (VITE_DEV_SERVER_URL) {
    windowManager.main.loadURL(VITE_DEV_SERVER_URL);
    windowManager.main.webContents.openDevTools();
  } else {
    const indexHtml = getIndexHtmlPath();
    console.log("[Main] 加载主窗口 HTML:", indexHtml);
    windowManager.main.loadFile(indexHtml).catch((err) => {
      console.error("[Main] 加载主窗口失败:", err);
      dialog.showErrorBox("启动错误", `无法加载应用页面: ${err.message}`);
    });
  }
  windowManager.main.webContents.on("did-finish-load", () => {
    windowManager.main.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  windowManager.main.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https:")) shell.openExternal(url);
    return { action: "deny" };
  });
  windowManager.main.on("maximize", () => {
    windowManager.main.webContents.send("window-state-changed", {
      isMaximized: true
    });
  });
  windowManager.main.on("unmaximize", () => {
    windowManager.main.webContents.send("window-state-changed", {
      isMaximized: false
    });
  });
}
function createUpdateWindow(info) {
  if (windowManager.update && !windowManager.update.isDestroyed()) {
    windowManager.update.focus();
    return;
  }
  isUpdateWindowShowing = true;
  console.log("[Main] 创建应用更新窗口，标记 isUpdateWindowShowing = true");
  windowManager.update = new BrowserWindow({
    title: "应用更新",
    width: 396,
    height: 458,
    frame: false,
    // 无边框窗口
    autoHideMenuBar: true,
    // 自动隐藏菜单栏
    resizable: true,
    show: false,
    // 先不显示
    webPreferences: {
      preload,
      webgl: true,
      experimentalFeatures: true,
      backgroundThrottling: false,
      // 禁止后台节流
      nodeIntegration: true,
      sandbox: false,
      webSecurity: app.isPackaged,
      nodeIntegrationInWorker: true
    }
  });
  windowManager.update.on("closed", () => {
    console.log("[Main] 应用更新窗口关闭，退出应用");
    cancelUpdate();
    windowManager.update = null;
    isUpdateWindowShowing = false;
    app.quit();
  });
  windowManager.update.once("ready-to-show", () => {
    console.log("[Main] 应用更新窗口 ready-to-show，显示窗口");
    windowManager.update.show();
    startDownload(windowManager.update, "beforeStartup");
  });
  if (VITE_DEV_SERVER_URL) {
    windowManager.update.loadURL(`${VITE_DEV_SERVER_URL}#/updateApp`);
  } else {
    windowManager.update.loadFile(getIndexHtmlPath(), { hash: "updateApp" });
  }
}
function createBusinessUpdateWindow(versionInfo) {
  if (windowManager.update && !windowManager.update.isDestroyed()) {
    windowManager.update.focus();
    return;
  }
  isUpdateWindowShowing = true;
  console.log("[Main] 创建业务更新窗口，标记 isUpdateWindowShowing = true");
  windowManager.update = new BrowserWindow({
    title: "应用更新",
    width: 396,
    height: 500,
    frame: false,
    autoHideMenuBar: true,
    resizable: false,
    show: false,
    webPreferences: {
      preload,
      webgl: true,
      experimentalFeatures: true,
      backgroundThrottling: false,
      nodeIntegration: true,
      sandbox: false,
      webSecurity: app.isPackaged,
      nodeIntegrationInWorker: true
    }
  });
  if (VITE_DEV_SERVER_URL) {
    windowManager.update.webContents.openDevTools();
  }
  businessUpdater.setUpdateWindow(windowManager.update);
  windowManager.update.on("closed", () => {
    console.log("[Main] 业务更新窗口关闭，退出应用");
    windowManager.update = null;
    isUpdateWindowShowing = false;
    app.quit();
  });
  windowManager.update.once("ready-to-show", () => {
    console.log("[Main] 业务更新窗口 ready-to-show，显示窗口");
    windowManager.update.show();
  });
  windowManager.update.webContents.once("did-finish-load", () => {
    console.log("[Main] 业务更新页面加载完成，等待 Vue 组件初始化...");
    setTimeout(() => {
      console.log("[Main] 发送更新信息:", versionInfo);
      const clonedVersionInfo = JSON.parse(JSON.stringify(versionInfo));
      windowManager.update.webContents.send("business:update-info", clonedVersionInfo);
    }, 1e3);
  });
  if (VITE_DEV_SERVER_URL) {
    windowManager.update.loadURL(`${VITE_DEV_SERVER_URL}#/business-update`);
  } else {
    windowManager.update.loadFile(getIndexHtmlPath(), { hash: "business-update" });
  }
}
async function checkUpdatesAtStartup() {
  try {
    const appVersion = await getAppVersion();
    console.log("[Main] 本地应用版本:", appVersion);
    const appUpdateResult = await checkUpdate();
    const remoteVersion = appUpdateResult?.versionInfo?.version;
    const isTimeout = appUpdateResult?.isTimeout === true;
    console.log("[Main] 整包更新检测结果:");
    console.log("[Main] - 远程版本:", remoteVersion);
    console.log("[Main] - 是否超时:", isTimeout);
    console.log("[Main] - 错误信息:", appUpdateResult?.error || "无");
    if (isTimeout) {
      console.log("[Main] 检查更新超时，创建主窗口:", appUpdateResult.error);
      await createMainWindow();
      return;
    }
    const compareVersions = (v1, v2) => {
      const parts1 = v1.split(".").map(Number);
      const parts2 = v2.split(".").map(Number);
      for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
        const p1 = parts1[i] || 0;
        const p2 = parts2[i] || 0;
        if (p1 > p2) return 1;
        if (p1 < p2) return -1;
      }
      return 0;
    };
    const isNewVersion = !isTimeout && remoteVersion && compareVersions(remoteVersion, appVersion) > 0;
    console.log("[Main] 是否有新版本:", isNewVersion);
    if (isNewVersion) {
      console.log("[Main] 发现应用整包更新，创建更新窗口:", appUpdateResult);
      createUpdateWindow(appUpdateResult);
      return;
    }
    const businessUpdateInfo = await businessUpdater.checkUpdate();
    if (businessUpdateInfo.hasUpdate && businessUpdateInfo.versionInfo) {
      console.log("[Main] 业务代码有更新，创建业务更新窗口:", businessUpdateInfo);
      createBusinessUpdateWindow(businessUpdateInfo.versionInfo);
    } else {
      console.log("[Main] 没有更新，创建主窗口");
      await createMainWindow();
    }
  } catch (error) {
    console.error("[Main] 启动时更新检查失败:", error);
    await createMainWindow();
  }
}
app.whenReady().then(async () => {
  setMainProcessAppContext({ appVersion: app.getVersion() });
  powerSaveBlocker.start("prevent-app-suspension");
  registerThumbProtocol();
  try {
    await session.defaultSession.setProxy({ mode: "system" });
    console.log("[Main] 已启用系统代理模式");
  } catch (err) {
    console.error("[Main] 设置代理失败:", err);
  }
  async function refreshNetwork(reason) {
    try {
      await session.defaultSession.setProxy({ mode: "system" });
      session.defaultSession.closeAllConnections?.();
      console.log(`[Main] 网络栈已刷新，触发原因: ${reason}`);
    } catch (err) {
      console.error(`[Main] 刷新网络栈失败 (${reason}):`, err);
    }
  }
  ipcMain.handle("network:refresh", async (_event, reason) => {
    await refreshNetwork(reason || "renderer-invoke");
  });
  ipcMain.on("network:online", (_event, isOnline) => {
    if (isOnline) {
      console.log("[Main] 收到渲染进程网络恢复通知");
      refreshNetwork("renderer-online");
    }
  });
  powerMonitor.on("resume", () => {
    refreshNetwork("power-resume");
  });
  powerMonitor.on("on-battery", () => {
    refreshNetwork("on-battery");
  });
  powerMonitor.on("plug-in", () => {
    refreshNetwork("plug-in");
  });
  session.defaultSession.webRequest.onBeforeSendHeaders(
    { urls: ["*://*/*"] },
    (details, callback) => {
      const url = new URL(details.url);
      const hostname = url.hostname;
      if (hostname.includes("image.toshow.cc")) {
        details.requestHeaders["Referer"] = "https://image.toshow.cc/";
      } else if (hostname.includes("test.51yww.cn")) {
        details.requestHeaders["Referer"] = "https://test.51yww.cn/";
      } else {
        details.requestHeaders["Referer"] = "https://www.toshow.cc/";
      }
      callback({ requestHeaders: details.requestHeaders });
    }
  );
  console.log("[Main] 已启用全局 Referer 设置");
  createChineseMenu();
  await businessUpdater.initializeWithBundledCode();
  await businessUpdater.init();
  await checkUpdatesAtStartup();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createMainWindow();
  }
});
function closeUpdateWindowAndShowMain(skipUpdateListener = false) {
  console.log("[Main] 关闭更新窗口并显示主窗口");
  if (windowManager.update && !windowManager.update.isDestroyed()) {
    windowManager.update.removeAllListeners("closed");
    windowManager.update.close();
    windowManager.update = null;
  }
  isUpdateWindowShowing = false;
  if (skipUpdateListener) {
    cancelUpdate();
  }
  if (!windowManager.main || windowManager.main.isDestroyed()) {
    createMainWindow();
  } else if (!windowManager.main.isVisible()) {
    windowManager.main.show();
    windowManager.main.focus();
  }
}
ipcMain.handle("business:skip-update", async () => {
  closeUpdateWindowAndShowMain(false);
});
ipcMain.on("skip-update", async () => {
  console.log("[Main] 跳过应用更新");
  closeUpdateWindowAndShowMain(true);
});
ipcMain.handle("set-login-status", async (event, isLoggedIn, token) => {
  console.log("[Main] 收到登录状态:", isLoggedIn, "token:", token ? "有" : "无");
  saveToken(token || null);
  if (!windowManager.main || windowManager.main.isDestroyed()) {
    console.warn("[Main] 主窗口不存在，无法调整大小");
    return;
  }
  const { height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  if (isLoggedIn) {
    const targetWidth = 1442;
    const targetHeight = Math.min(900, screenHeight);
    console.log("[Main] 调整窗口大小为:", targetWidth, "x", targetHeight);
    windowManager.main.setSize(targetWidth, targetHeight);
    windowManager.main.center();
  } else {
    console.log("[Main] 保持登录窗口尺寸: 480x630");
    windowManager.main.setSize(480, 630);
    windowManager.main.center();
  }
});
ipcMain.handle("setWindowSize", (event, { width, height }, type) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  if (isUpdateWindowShowing) {
    console.log("[Main] 更新窗口正在显示，忽略 setWindowSize 调用");
    return;
  }
  if (win && win === windowManager.main) {
    const setHeight = type === "login" ? Math.min(900, screenHeight) : height;
    console.log("[Main] setWindowSize:", { width, height: setHeight, type });
    win.setSize(width, setHeight);
    win.center();
  } else {
    console.log("[Main] setWindowSize: 不是主窗口，忽略", {
      isMainWindow: win === windowManager.main,
      isUpdateWindow: win === windowManager.update
    });
  }
});
ipcMain.handle("hide-main-window", () => {
  if (windowManager.main && !windowManager.main.isDestroyed()) {
    console.log("[Main] 隐藏主窗口");
    windowManager.main.hide();
  }
});
ipcMain.handle("show-main-window", () => {
  if (windowManager.main && !windowManager.main.isDestroyed()) {
    console.log("[Main] 显示主窗口");
    windowManager.main.show();
  }
});
ipcMain.handle("closeCurrentwindow", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win && win.isDestroyed) {
    console.log("窗口已销毁");
    cancelUpdate();
    win.close();
  }
});
ipcMain.handle("save-txt-file", async (event, { content, defaultFilename }) => {
  return new Promise(async (resolve, reject) => {
    const { filePath } = await dialog.showSaveDialog({
      title: "保存txt文件",
      defaultPath: defaultFilename,
      filters: [{ name: "Text Files", extensions: ["txt"] }]
    });
    if (filePath) {
      fs.writeFile(filePath, content, (err) => {
        if (err) {
          resolve("导出失败");
          console.error("保存失败:", err);
        } else {
          resolve("导出成功");
          console.log("文件保存成功:", filePath);
        }
      });
    } else {
      resolve("取消导出选片名");
    }
  });
});
ipcMain.handle("saveImage", async (event, url) => {
  try {
    const { filePath } = await dialog.showSaveDialog({
      title: "保存图片",
      defaultPath: path.join(__dirname$1, (/* @__PURE__ */ new Date()).getTime() + ".png"),
      // 默认保存路径
      filters: [
        { name: "Images", extensions: ["png", "jpg", "jpeg"] }
        // 文件格式过滤器
      ]
    });
    if (!filePath) {
      return "cancelled";
    }
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(buffer));
    return "success";
  } catch (error) {
    return "error";
  }
});
ipcMain.handle("copyImageToClipboard", async (event, dataUrl) => {
  try {
    const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    const image = nativeImage.createFromBuffer(buffer);
    clipboard.writeImage(image);
    return "success";
  } catch (error) {
    console.error("复制图片到剪贴板失败:", error);
    reportMainError(error, "image_process", "ipc_copy_image_to_clipboard", { level: "warn" });
    return "error";
  }
});
async function getAppVersion() {
  try {
    return app.getVersion();
  } catch (error) {
    console.error("获取应用版本号失败:", error);
    return "0.0.0";
  }
}
ipcMain.handle("getAppVersion", async () => {
  return await getAppVersion();
});
ipcMain.handle("window-min", async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    await win.minimize();
  }
});
ipcMain.handle("window-max", async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (!win) return;
  if (process.platform === "darwin") {
    const isFullscreen = win.isFullScreen();
    win.setFullScreen(!isFullscreen);
  } else {
    if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
  }
});
ipcMain.handle("window-hide", async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.hide();
  }
});
ipcMain.handle("window-show", async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.show();
  }
});
ipcMain.handle("window-ready", async () => {
  console.log("[Main] window-ready 被调用，当前状态:", {
    isUpdateWindowShowing,
    hasMainWindow: !!windowManager.main,
    mainIsDestroyed: windowManager.main?.isDestroyed(),
    mainIsVisible: windowManager.main?.isVisible()
  });
  if (windowManager.main && !windowManager.main.isDestroyed() && !isUpdateWindowShowing) {
    console.log("[Main] 条件满足，显示主窗口");
    windowManager.main.show();
  } else {
    console.log("[Main] 不显示主窗口，原因:", {
      noMainWindow: !windowManager.main,
      isDestroyed: windowManager.main?.isDestroyed(),
      isUpdateWindowShowing
    });
  }
});
ipcMain.handle("window-close", async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    await win.destroy();
    app.quit();
  }
});
ipcMain.handle("get-update-window-size", async () => {
  if (windowManager.update && !windowManager.update.isDestroyed()) {
    const [width, height] = windowManager.update.getSize();
    return { width, height };
  }
  return null;
});
const thumbLimit = pLimit(3);
const thumbCache = /* @__PURE__ */ new Map();
const THUMB_CACHE_MAX = 200;
const makeThumbnailBufferFromExif = async (metadata) => {
  try {
    if (!metadata.exif) return null;
    const exifData = exifReader(metadata.exif);
    const img = exifData?.Thumbnail?.image;
    if (!img || img.length < 1024) return null;
    const meta = await sharp(img).metadata();
    if (!meta.width || !meta.height || meta.width < 100 || meta.height < 100) return null;
    return await sharp(img).resize({ width: Math.max(meta.width, 200), fit: "inside", withoutEnlargement: true }).webp({ quality: 60, effort: 0 }).toBuffer();
  } catch (_) {
    return null;
  }
};
const generateThumbnailBuffer = async (imgPath2) => {
  const cached = thumbCache.get(imgPath2);
  if (cached) return cached;
  try {
    const metadata = await sharp(imgPath2, {
      limitInputPixels: false,
      sequentialRead: true
    }).metadata();
    const exifBuf = await makeThumbnailBufferFromExif(metadata);
    if (exifBuf) {
      if (thumbCache.size >= THUMB_CACHE_MAX) {
        const firstKey = thumbCache.keys().next().value;
        if (firstKey) thumbCache.delete(firstKey);
      }
      thumbCache.set(imgPath2, exifBuf);
      return exifBuf;
    }
    const targetWidth = metadata.width && metadata.width > 2e3 ? 400 : 120;
    let pipeline = sharp(imgPath2, {
      limitInputPixels: false,
      sequentialRead: true
    });
    if (metadata.orientation && metadata.orientation > 1) {
      pipeline = pipeline.rotate();
    }
    const buf = await pipeline.resize({ width: targetWidth, fit: "inside", withoutEnlargement: true }).webp({ quality: 60, effort: 0 }).toBuffer();
    if (thumbCache.size >= THUMB_CACHE_MAX) {
      const firstKey = thumbCache.keys().next().value;
      if (firstKey) thumbCache.delete(firstKey);
    }
    thumbCache.set(imgPath2, buf);
    return buf;
  } catch (err) {
    console.error("缩略图生成错误:", imgPath2, err?.message || err);
    reportMainError(err, "image_process", "generateThumbnailBuffer", {
      file: { name: path.basename(imgPath2), path: imgPath2, stage: "thumbnail" }
    });
    return null;
  }
};
const registerThumbProtocol = () => {
  protocol.handle("thumb", async (request) => {
    try {
      const url = new URL(request.url);
      let imgPath2 = decodeURIComponent(url.pathname);
      if (imgPath2.startsWith("/") && imgPath2.length > 2 && imgPath2.charAt(2) === ":") {
        imgPath2 = imgPath2.substring(1);
      }
      const buf = await thumbLimit(() => generateThumbnailBuffer(imgPath2));
      if (!buf) {
        return new Response("Not Found", { status: 404 });
      }
      return new Response(buf, {
        headers: {
          "content-type": "image/webp",
          "cache-control": "public, max-age=86400"
        }
      });
    } catch (err) {
      console.error("thumb:// 协议处理错误:", err?.message || err);
      reportMainError(err, "image_process", "thumbProtocol", {
        file: { path: imgPath, stage: "thumb_protocol" },
        context: { url: request.url }
      });
      return new Response("Internal Error", { status: 500 });
    }
  });
};
ipcMain.handle("generate-thumbnail", async (_, imgPath2) => {
  if (!imgPath2) return null;
  try {
    const buf = await thumbLimit(() => generateThumbnailBuffer(imgPath2));
    if (!buf) return null;
    const uniqueId = v4();
    const thumbPath = path.join(app.getPath("temp"), `thumb_${uniqueId}.webp`);
    fs.writeFileSync(thumbPath, buf);
    return thumbPath;
  } catch (err) {
    console.error("缩略图生成错误:", imgPath2, err?.message || err);
    reportMainError(err, "image_process", "ipc_generate_thumbnail", {
      file: { name: path.basename(imgPath2), path: imgPath2, stage: "thumbnail_ipc" }
    });
    return null;
  }
});
ipcMain.on("cancel-all-thumbnails", () => {
  thumbLimit.clearQueue();
  thumbCache.clear();
});
function formatExifDateTime(dateTimeStr) {
  if (!dateTimeStr) return "";
  const [datePart, timePart] = dateTimeStr.split(" ");
  const formattedDate = datePart.replace(/:/g, "-");
  return `${formattedDate} ${timePart}`;
}
function extractShootingTime(metadata) {
  try {
    if (metadata.exif) {
      const exifData = exifReader(metadata.exif);
      const dateTimeValue = exifData?.Photo?.DateTimeOriginal || exifData?.Image?.DateTimeOriginal || exifData?.Exif?.DateTimeOriginal;
      if (dateTimeValue) {
        if (dateTimeValue instanceof Date) {
          const year = dateTimeValue.getFullYear();
          const month = String(dateTimeValue.getMonth() + 1).padStart(2, "0");
          const day = String(dateTimeValue.getDate()).padStart(2, "0");
          const hours = String(dateTimeValue.getHours()).padStart(2, "0");
          const minutes = String(dateTimeValue.getMinutes()).padStart(2, "0");
          const seconds = String(dateTimeValue.getSeconds()).padStart(2, "0");
          return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        }
        return formatExifDateTime(dateTimeValue);
      }
    }
  } catch (error) {
    console.error("解析 EXIF 数据失败:", error);
    reportMainError(error, "image_process", "extractShootingTime", { level: "warn" });
  }
  return "";
}
ipcMain.handle("get-image-info", async (_, imgPath2) => {
  try {
    let metadata = await sharp(imgPath2, { limitInputPixels: false }).metadata();
    let { width, height, format } = metadata;
    if (!width || !height) {
      throw new Error("未获取到图片信息");
    }
    let resizedBuffer = null;
    const maxDimension = 18e3;
    const isWidthShorter = width > height;
    if (width > maxDimension || height > maxDimension) {
      const resizeOptions = {
        [isWidthShorter ? "width" : "height"]: maxDimension,
        // 设置最短边为固定宽度
        fit: sharp.fit.inside
        // 保持宽高比，确保图像完全包含在给定的尺寸内
      };
      resizedBuffer = await sharp(imgPath2, { limitInputPixels: false }).rotate().resize(resizeOptions).jpeg({ quality: 100 }).withMetadata().toBuffer();
    }
    const size = resizedBuffer ? resizedBuffer.length : fs.statSync(imgPath2).size;
    const name = path.basename(imgPath2);
    const buffer = resizedBuffer || fs.readFileSync(imgPath2);
    const stats = fs.statSync(imgPath2);
    const lastModified = stats.mtime;
    const shootingTime = extractShootingTime(metadata);
    return {
      name,
      // 图片名称
      size,
      // 图片大小（字节）
      lastModified,
      // 图片的修改时间
      buffer,
      // 图片 Buffer（可能已缩放）
      width,
      // 图片宽度（可能已缩放）
      height,
      // 图片高度（可能已缩放）
      format,
      // 图片格式
      shootingTime
      // 拍摄时间
    };
  } catch (error) {
    console.error("Error processing image:", error);
    reportMainError(error, "image_process", "ipc_get_image_info", {
      file: { name: path.basename(imgPath2), path: imgPath2, stage: "get_image_info" }
    });
    throw error;
  }
});
const imageCompressLimit = pLimit(2);
ipcMain.handle(
  "compress-image",
  async (_, imgPath2, fixedWidth, initialQuality) => {
    return imageCompressLimit(async () => {
      try {
        const metadata = await sharp(imgPath2, { limitInputPixels: false }).metadata();
        const { width, height, orientation } = metadata;
        if (!width || !height) {
          throw new Error("未获取到图片信息");
        }
        const isWidthShorter = width < height;
        const shorterSide = isWidthShorter ? width : height;
        let pipeline = sharp(imgPath2, { limitInputPixels: false });
        if (orientation && orientation > 1) {
          pipeline = pipeline.rotate();
        }
        if (shorterSide >= fixedWidth) {
          const resizeOptions = {
            [isWidthShorter ? "width" : "height"]: fixedWidth,
            fit: sharp.fit.inside
          };
          pipeline = pipeline.resize(resizeOptions);
        }
        let quality = initialQuality;
        let compressedBuffer;
        let currentSize;
        do {
          compressedBuffer = await pipeline.clone().jpeg({
            quality,
            progressive: true,
            chromaSubsampling: "4:2:0"
            // keepExif: true, // 保留 EXIF 数据
          }).withMetadata().toBuffer();
          currentSize = compressedBuffer.length;
          if (currentSize > 30 * 1024 * 1024) {
            quality = quality - 1;
          } else {
            break;
          }
        } while (quality >= 80);
        if (currentSize > 30 * 1024 * 1024) {
          compressedBuffer = await pipeline.clone().jpeg({
            quality: 80,
            progressive: true,
            chromaSubsampling: "4:2:0"
            // keepExif: true, // 保留 EXIF 数据
          }).withMetadata().toBuffer();
          currentSize = compressedBuffer.length;
        }
        const processedMetadata = await sharp(compressedBuffer).metadata();
        const processedWidth = processedMetadata.width || width;
        const processedHeight = processedMetadata.height || height;
        const shootingTime = extractShootingTime(metadata);
        return {
          name: path.basename(imgPath2),
          size: currentSize,
          lastModified: fs.statSync(imgPath2).mtime,
          buffer: compressedBuffer,
          width: processedWidth,
          height: processedHeight,
          shootingTime
        };
      } catch (error) {
        console.error("Error compressing image:", error);
        reportMainError(error, "image_process", "ipc_compress_image", {
          file: { name: path.basename(imgPath2), path: imgPath2, stage: "compress" },
          context: { fixedWidth, initialQuality }
        });
        throw error;
      }
    });
  }
);
ipcMain.handle(
  "compress-buffer-image",
  async (_, buffer, name, fixedWidth, quality) => {
    try {
      const metadata = await sharp(buffer).rotate().withMetadata().metadata();
      const { width, height, format } = metadata;
      if (!width || !height) {
        throw new Error("未获取到图片信息");
      }
      const isWidthShorter = width < height;
      const resizeOptions = {
        [isWidthShorter ? "width" : "height"]: fixedWidth,
        // 设置最短边为固定宽度
        fit: sharp.fit.inside
        // 保持宽高比，确保图像完全包含在给定的尺寸内
      };
      let sharpInstance = sharp(buffer, { limitInputPixels: false }).rotate().resize(resizeOptions);
      if (format === "png") {
        sharpInstance = sharpInstance.png({ compressionLevel: Math.floor(quality / 10) });
      } else if (format === "jpeg" || format === "jpg") {
        sharpInstance = sharpInstance.jpeg({ quality });
      } else {
        sharpInstance = sharpInstance.jpeg({ quality });
      }
      const compressedBuffer = await sharpInstance.withMetadata().toBuffer();
      const lastModified = (/* @__PURE__ */ new Date()).getTime();
      return {
        name,
        // 图片名称
        size: compressedBuffer.length,
        // 压缩后的图片大小（字节）
        lastModified,
        buffer: compressedBuffer
        // 压缩后的图片 Buffer
      };
    } catch (error) {
      console.error("Error compressing buffer image:", error);
      reportMainError(error, "image_process", "ipc_compress_buffer_image", {
        file: { name, stage: "compress_buffer" },
        context: { fixedWidth, quality, bufferLength: buffer?.length }
      });
      throw error;
    }
  }
);
const limits = pLimit(5);
ipcMain.handle("get-exif-from-urls", async (event, urls) => {
  if (!Array.isArray(urls) || urls.length === 0) {
    return [];
  }
  try {
    const exifResults = await Promise.all(
      urls.map(
        (url) => limits(async () => {
          try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 1e4);
            const response = await fetch(url, {
              method: "GET",
              signal: controller.signal,
              headers: {
                Accept: "image/jpeg,image/png,image/tiff,image/webp"
              }
            });
            clearTimeout(timeoutId);
            if (!response.ok) {
              throw new Error(`HTTP错误: ${response.status}`);
            }
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            const metadata = await sharp(buffer, { limitInputPixels: false }).metadata();
            let exifData = {};
            console.log("打印metadata", metadata.exif);
            if (metadata.exif) {
              exifData = {
                // 相机信息
                cameraMake: metadata.exif.Make || "",
                cameraModel: metadata.exif.Model || "",
                // 拍摄信息
                exposureTime: metadata.exif.ExposureTime || "",
                fNumber: metadata.exif.FNumber || "",
                iso: metadata.exif.ISOSpeedRatings || "",
                focalLength: metadata.exif.FocalLength || "",
                // GPS信息
                gpsInfo: metadata.exif.GPSInfo || {},
                // 其他信息
                datetime: metadata.exif.DateTimeOriginal || "",
                orientation: metadata.exif.Orientation || 1
              };
            }
            return {
              url,
              exifData,
              success: true
            };
          } catch (error) {
            console.error(`处理URL ${url} 失败:`, error);
            reportMainError(error, "image_process", "ipc_get_exif_from_urls_item", {
              level: "warn",
              context: { url }
            });
            return {
              url,
              exifData: {},
              success: false,
              error: error instanceof Error ? error.message : "未知错误"
            };
          }
        })
      )
    );
    return exifResults;
  } catch (error) {
    console.error("批量获取EXIF失败:", error);
    reportMainError(error, "image_process", "ipc_get_exif_from_urls_top", {
      level: "warn",
      context: { urlCount: urls?.length }
    });
    return [];
  }
});
ipcMain.handle("open-file-dialog", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile", "multiSelections"],
    // 支持常见图片格式：补充 webp / gif / bmp / tif(f) / svg 等，避免对话框层面过滤掉 webp
    filters: [
      {
        name: "Images",
        extensions: ["jpg", "jpeg", "png", "webp", "gif", "bmp", "tif", "tiff", "svg", "raw"]
      }
    ]
  });
  if (result.canceled || result.filePaths.length === 0) {
    return [];
  }
  const filesWithSize = result.filePaths.map((filePath) => {
    const stats = fs.statSync(filePath);
    return {
      path: filePath,
      // 文件路径
      size: stats.size
      // 文件大小（字节）
    };
  });
  return filesWithSize;
});
ipcMain.handle("open-video-dialog", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [
      {
        name: "Videos",
        extensions: ["mp4", "avi", "mov", "wmv", "flv", "mkv", "webm", "m4v", "rmvb", "3gp"]
      }
    ]
  });
  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }
  const filePath = result.filePaths[0];
  const stats = fs.statSync(filePath);
  return {
    path: filePath,
    // 文件路径
    size: stats.size,
    // 文件大小（字节）
    name: path.basename(filePath)
    // 文件名
  };
});
ipcMain.handle("open-watermark-dialog", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [{ name: "Images", extensions: ["png"] }]
  });
  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }
  const filePath = result.filePaths[0];
  try {
    await sharp(filePath).metadata();
  } catch {
    return "所选图片文件无法正常读取，请选择有效的PNG图片";
  }
  const stats = fs.statSync(filePath);
  return {
    path: filePath,
    size: stats.size,
    name: path.basename(filePath)
  };
});
ipcMain.handle("read-file-buffer", async (event, filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);
    return buffer;
  } catch (error) {
    console.error("读取文件失败:", error);
    throw error;
  }
});
ipcMain.handle("open-folder-dialog", async () => {
  try {
    const result = await dialog.showOpenDialog({
      properties: ["openDirectory"]
      // 选择文件夹
    });
    if (result.canceled || !result.filePaths[0]) {
      return [];
    }
    const folderPath = result.filePaths[0];
    const files = fs.readdirSync(folderPath);
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".raw",
      ".webp",
      ".gif",
      ".bmp",
      ".tif",
      ".tiff",
      ".svg"
    ];
    const imageFiles = files.filter((file) => imageExtensions.includes(path.extname(file).toLowerCase())).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })).map((file) => {
      const filePath = path.join(folderPath, file);
      const stats = fs.statSync(filePath);
      return {
        path: filePath,
        size: stats.size
      };
    });
    return imageFiles;
  } catch (error) {
    console.error("Error reading folder:", error);
    throw error;
  }
});
ipcMain.handle("open-file-or-folder-dialog", async () => {
  try {
    const result = await dialog.showOpenDialog({
      properties: ["openFile", "openDirectory", "multiSelections"],
      // 对话框过滤器：扩展名不带点；补充 webp/gif/bmp/tiff/svg
      filters: [
        {
          name: "Images",
          extensions: ["jpg", "jpeg", "png", "raw", "webp", "gif", "bmp", "tif", "tiff", "svg"]
        }
      ]
    });
    if (result.canceled || result.filePaths.length === 0) {
      return [];
    }
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".raw",
      ".webp",
      ".gif",
      ".bmp",
      ".tif",
      ".tiff",
      ".svg"
    ];
    const allFiles = [];
    for (const filePath of result.filePaths) {
      const stats = fs.statSync(filePath);
      if (stats.isFile()) {
        if (imageExtensions.includes(path.extname(filePath).toLowerCase())) {
          allFiles.push({
            path: filePath,
            size: stats.size
          });
        }
      } else if (stats.isDirectory()) {
        const files = fs.readdirSync(filePath);
        const imageFiles = files.filter((file) => imageExtensions.includes(path.extname(file).toLowerCase())).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })).map((file) => {
          const fullPath = path.join(filePath, file);
          const fileStats = fs.statSync(fullPath);
          return {
            path: fullPath,
            size: fileStats.size
          };
        });
        allFiles.push(...imageFiles);
      }
    }
    allFiles.sort(
      (a, b) => path.basename(a.path).localeCompare(path.basename(b.path), void 0, { numeric: true })
    );
    return allFiles;
  } catch (error) {
    console.error("Error opening file/folder dialog:", error);
    throw error;
  }
});
ipcMain.handle("read-drag-folder", async (_, inputPath) => {
  try {
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".raw",
      ".webp",
      ".gif",
      ".bmp",
      ".tif",
      ".tiff",
      ".svg"
    ];
    const allFiles = [];
    const readDirectory = (dirPath) => {
      const files = fs.readdirSync(dirPath);
      for (const file of files) {
        const fullPath = path.join(dirPath, file);
        const stats = fs.statSync(fullPath);
        if (stats.isDirectory()) {
          readDirectory(fullPath);
        } else if (stats.isFile() && imageExtensions.includes(path.extname(file).toLowerCase())) {
          allFiles.push({
            path: fullPath,
            size: stats.size
          });
        }
      }
    };
    const processPath = (filePath) => {
      const stats = fs.statSync(filePath);
      if (stats.isDirectory()) {
        readDirectory(filePath);
      } else if (stats.isFile() && imageExtensions.includes(path.extname(filePath).toLowerCase())) {
        allFiles.push({
          path: filePath,
          size: stats.size
        });
      }
    };
    if (Array.isArray(inputPath)) {
      for (const p of inputPath) {
        processPath(p);
      }
    } else {
      processPath(inputPath);
    }
    allFiles.sort(
      (a, b) => path.basename(a.path).localeCompare(path.basename(b.path), void 0, { numeric: true })
    );
    return allFiles;
  } catch (error) {
    console.error("Error reading drag folder:", error);
    throw error;
  }
});
ipcMain.handle("open-folder", async () => {
  const result = await dialog.showOpenDialog({
    title: "选择文件夹",
    properties: ["openDirectory"]
    // 只允许选择文件夹
  });
  if (result.canceled) {
    return { success: false, message: "用户取消选择" };
  }
  const folderPath = result.filePaths[0];
  const folderName = path.basename(folderPath);
  try {
    const files = fs.readdirSync(folderPath);
    return {
      success: true,
      folderName,
      folderPath,
      files
      // 返回文件名列表
    };
  } catch (err) {
    return { success: false, message: `读取文件夹失败: ${err.message}` };
  }
});
function imageUrlToBuffer(url) {
  return new Promise((resolve, reject) => {
    if (url.startsWith("data:")) {
      try {
        const matches = url.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
          const base64Data = matches[2];
          const buffer = Buffer.from(base64Data, "base64");
          resolve(buffer);
        } else {
          reject(new Error("Invalid data URL format"));
        }
      } catch (error) {
        reject(error);
      }
    } else {
      https.get(url, (response) => {
        const chunks = [];
        response.on("data", (chunk) => {
          chunks.push(chunk);
        });
        response.on("end", () => {
          resolve(Buffer.concat(chunks));
        });
      }).on("error", (err) => {
        reject(err);
      });
    }
  });
}
ipcMain.handle("imageUrlToBuffer", async (event, url) => {
  try {
    const buffer = await imageUrlToBuffer(url);
    return buffer;
  } catch (error) {
    console.error("下载失败:", error);
    throw error;
  }
});
ipcMain.handle("base64ToBuffer", async (event, base64) => {
  const base64Data = base64.replace(/^data:image\/\w+;base64,/, "");
  return Buffer.from(base64Data, "base64");
});
const compressLimit = pLimit(1);
ipcMain.handle("compress-image-to-size", async (_, imgPath2, targetMB) => {
  if (targetMB <= 0) throw new Error("目标大小必须大于0");
  return compressLimit(async () => {
    try {
      const originalBuffer = await fs.promises.readFile(imgPath2);
      const metadata = await sharp(originalBuffer, { limitInputPixels: false }).metadata();
      let { width, height, orientation } = metadata;
      if (!width || !height) {
        throw new Error("未获取到图片尺寸信息");
      }
      const MAX_DIMENSION = 18e3;
      const MAX_SIZE_MB = 30;
      let processedBuffer = originalBuffer;
      let resizePipeline = sharp(originalBuffer, { limitInputPixels: false });
      if (orientation && orientation > 1) {
        resizePipeline = resizePipeline.rotate();
      }
      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        const isWidthLonger = width > height;
        const resizeOptions = {
          [isWidthLonger ? "width" : "height"]: MAX_DIMENSION,
          fit: sharp.fit.inside
        };
        processedBuffer = await resizePipeline.resize(resizeOptions).jpeg({
          quality: 100,
          progressive: true,
          chromaSubsampling: "4:2:0"
        }).withMetadata().toBuffer();
        const resizedMetadata = await sharp(processedBuffer, { limitInputPixels: false }).metadata();
        width = resizedMetadata.width;
        height = resizedMetadata.height;
      } else {
        processedBuffer = await resizePipeline.jpeg({
          quality: 100,
          progressive: true,
          chromaSubsampling: "4:2:0"
        }).withMetadata().toBuffer();
        const resizedMetadata = await sharp(processedBuffer, { limitInputPixels: false }).metadata();
        width = resizedMetadata.width;
        height = resizedMetadata.height;
      }
      const processedSizeMB = processedBuffer.length / 1048576;
      if (processedSizeMB <= MAX_SIZE_MB) {
        const stats2 = fs.statSync(imgPath2);
        return {
          name: path.basename(imgPath2),
          size: processedBuffer.length,
          lastModified: stats2.mtime,
          buffer: processedBuffer,
          width,
          height
        };
      }
      let currentQuality = 100;
      let compressedBuffer;
      const targetSizeBytes = targetMB * 1048576;
      let qualityPipeline = sharp(processedBuffer, { limitInputPixels: false });
      for (let attempt = 0; attempt < 10; attempt++) {
        compressedBuffer = await qualityPipeline.clone().jpeg({
          quality: currentQuality,
          progressive: true,
          chromaSubsampling: "4:2:0"
        }).withMetadata().toBuffer();
        const compressedSizeMB = compressedBuffer.length / 1048576;
        if (compressedBuffer.length <= targetSizeBytes || compressedSizeMB <= MAX_SIZE_MB) {
          const stats2 = fs.statSync(imgPath2);
          return {
            name: path.basename(imgPath2),
            size: compressedBuffer.length,
            lastModified: stats2.mtime,
            buffer: compressedBuffer,
            width,
            height
          };
        }
        currentQuality -= 10;
      }
      compressedBuffer = await qualityPipeline.clone().jpeg({
        quality: 70,
        progressive: true,
        chromaSubsampling: "4:2:0"
      }).withMetadata().toBuffer();
      const stats = fs.statSync(imgPath2);
      return {
        name: path.basename(imgPath2),
        size: compressedBuffer.length,
        lastModified: stats.mtime,
        buffer: compressedBuffer,
        width,
        height
      };
    } catch (error) {
      console.error("图片处理失败:", error);
      throw error;
    }
  });
});
ipcMain.handle(
  "copy-or-move-files",
  async (event, { sourceFiles, sourceDir, targetDir, newFolderName, operationType = "copy" }) => {
    const getFriendlyErrorMessage = (err, filePath) => {
      const code = err.code || "";
      const message = err.message || "";
      if (code === "ENOENT") return "文件不存在";
      if (code === "EACCES" || code === "EPERM") return "权限不足，无法访问文件";
      if (code === "EBUSY") return "文件被其他程序占用，请关闭后重试";
      if (code === "ENOSPC") return "磁盘空间不足";
      if (code === "EMFILE" || code === "ENFILE") return "打开文件过多，请关闭其他程序后重试";
      if (code === "EISDIR") return "路径是文件夹而非文件";
      if (code === "ENOTDIR") return "路径不是有效的文件夹";
      if (code === "EROFS") return "目标目录是只读的，无法写入";
      if (message.includes("EXDEV")) return "跨磁盘移动文件失败，请尝试复制方式";
      if (message.includes("source file not found")) return "源文件不存在";
      return message || "未知错误";
    };
    try {
      if (!sourceFiles || !Array.isArray(sourceFiles) || sourceFiles.length === 0) {
        return {
          success: false,
          message: "源文件列表为空或无效",
          newFolderPath: "",
          processedFiles: [],
          failedFiles: [],
          successCount: 0,
          failedCount: 0
        };
      }
      if (!sourceDir || !targetDir || !newFolderName) {
        return {
          success: false,
          message: "缺少必要参数：源目录、目标目录或新文件夹名称",
          newFolderPath: "",
          processedFiles: [],
          failedFiles: [],
          successCount: 0,
          failedCount: 0
        };
      }
      try {
        const sourceDirStats = await fsPromises.stat(sourceDir);
        if (!sourceDirStats.isDirectory()) {
          return {
            success: false,
            message: "源目录路径不是有效的文件夹",
            newFolderPath: "",
            processedFiles: [],
            failedFiles: [],
            successCount: 0,
            failedCount: 0
          };
        }
      } catch {
        return {
          success: false,
          message: "源目录不存在，请检查路径是否正确",
          newFolderPath: "",
          processedFiles: [],
          failedFiles: [],
          successCount: 0,
          failedCount: 0
        };
      }
      try {
        const targetDirStats = await fsPromises.stat(targetDir);
        if (!targetDirStats.isDirectory()) {
          return {
            success: false,
            message: "目标目录路径不是有效的文件夹",
            newFolderPath: "",
            processedFiles: [],
            failedFiles: [],
            successCount: 0,
            failedCount: 0
          };
        }
      } catch {
        return {
          success: false,
          message: "目标目录不存在，请检查路径是否正确",
          newFolderPath: "",
          processedFiles: [],
          failedFiles: [],
          successCount: 0,
          failedCount: 0
        };
      }
      const newFolderPath = path.join(targetDir, newFolderName);
      await fsPromises.mkdir(newFolderPath, { recursive: true });
      const processedFiles = [];
      const failedFiles = [];
      for (const { name: sourceFileName, tag } of sourceFiles) {
        let filePath = "";
        try {
          if (!sourceFileName) {
            throw new Error("源文件名为空");
          }
          filePath = path.join(sourceDir, sourceFileName);
          console.log(`[copy-or-move-files] 开始处理文件: ${sourceFileName}`);
          const stats = await fsPromises.stat(filePath);
          if (!stats.isFile()) {
            throw new Error("源文件不是有效文件");
          }
          const fileName = path.basename(filePath);
          const ext = path.extname(fileName);
          const nameWithoutExt = path.basename(fileName, ext);
          let newFileName = tag ? `${nameWithoutExt}_${tag}${ext}` : fileName;
          let destPath = path.join(newFolderPath, newFileName);
          let counter = 1;
          const maxAttempts = 100;
          while (counter < maxAttempts) {
            try {
              await fsPromises.access(destPath);
              newFileName = tag ? `${nameWithoutExt}_${tag}_${counter}${ext}` : `${nameWithoutExt}_${counter}${ext}`;
              destPath = path.join(newFolderPath, newFileName);
              console.log(
                `[copy-or-move-files] 文件名冲突，尝试重命名: ${fileName} -> ${newFileName}`
              );
              counter++;
            } catch {
              break;
            }
          }
          if (counter >= maxAttempts) {
            throw new Error("文件名冲突次数过多，无法创建唯一文件名");
          }
          let lastError;
          let actualAction = operationType === "move" ? "moved" : "copied";
          for (let i = 0; i < 3; i++) {
            try {
              if (operationType === "move") {
                try {
                  await fsPromises.rename(filePath, destPath);
                } catch (renameError) {
                  await fsPromises.copyFile(filePath, destPath);
                  try {
                    await fsPromises.unlink(filePath);
                  } catch (unlinkError) {
                    actualAction = "copied";
                    console.warn(
                      `移动操作：源文件删除失败，已改为复制模式。文件: ${filePath}, 错误: ${unlinkError.message}`
                    );
                  }
                }
              } else {
                await fsPromises.copyFile(filePath, destPath);
              }
              try {
                await fsPromises.access(destPath);
                processedFiles.push({
                  originalPath: filePath,
                  newPath: destPath,
                  action: actualAction
                });
                console.log(
                  `[copy-or-move-files] 文件处理成功: ${sourceFileName} -> ${newFileName}, 操作: ${actualAction}`
                );
                break;
              } catch {
                throw new Error("文件操作后验证失败");
              }
            } catch (err) {
              lastError = err;
              if (i < 2) await new Promise((resolve) => setTimeout(resolve, 100));
            }
          }
          if (lastError && !processedFiles.find((f) => f.originalPath === filePath)) {
            throw lastError;
          }
        } catch (err) {
          console.error(
            `[copy-or-move-files] 文件处理失败: ${sourceFileName}, 错误: ${getFriendlyErrorMessage(err, filePath)}`
          );
          failedFiles.push({
            filePath: filePath || sourceFileName || "未知文件",
            error: getFriendlyErrorMessage(err, filePath)
          });
        }
      }
      const successCount = processedFiles.length;
      const failedCount = failedFiles.length;
      console.log(
        `[copy-or-move-files] 操作完成: 成功 ${successCount} 个, 失败 ${failedCount} 个, 新文件夹: ${newFolderPath}`
      );
      return {
        success: failedCount === 0,
        message: failedCount === 0 ? `操作完成，成功 ${successCount} 个文件` : `操作完成，成功 ${successCount} 个，失败 ${failedCount} 个`,
        newFolderPath,
        processedFiles,
        failedFiles,
        successCount,
        failedCount
      };
    } catch (err) {
      return {
        success: false,
        message: `操作失败: ${err.message}`,
        newFolderPath: "",
        processedFiles: [],
        failedFiles: [],
        successCount: 0,
        failedCount: 0
      };
    }
  }
);
ipcMain.handle("open-folder-path", async (event, folderPath) => {
  try {
    await shell.openPath(folderPath);
    return { success: true };
  } catch (err) {
    console.log("Fallback to system command...");
    try {
      if (process.platform === "darwin") {
        execSync(`open "${folderPath}"`);
      } else if (process.platform === "win32") {
        execSync(`explorer "${folderPath}"`);
      } else {
        execSync(`xdg-open "${folderPath}"`);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
});
ipcMain.handle("platform", () => {
  return process.platform;
});
ipcMain.handle("main:set-user-context", async (_e, ctx) => {
  setMainProcessUserContext({
    userId: ctx?.userId ?? 0,
    deviceId: ctx?.deviceId
  });
  return { ok: true };
});
ipcMain.on(
  "main:error-report-ack",
  (_e, info) => {
    console.log("[mainErrorBus] ack:", info.scene, info.step);
  }
);
ipcMain.handle("check-architecture", () => {
  return checkArchitectureCompatibility();
});
const DRAG_TEMP_PREFIX = "thor-drag-export-";
async function downloadImageToTemp(url, fileName) {
  const tempRoot = app.getPath("temp");
  const dirName = `${DRAG_TEMP_PREFIX}${v4()}`;
  const tempDirPath = path.join(tempRoot, dirName);
  await fsPromises.mkdir(tempDirPath, { recursive: true });
  const safeFileName = path.basename(fileName);
  const localFilePath = path.join(tempDirPath, safeFileName);
  try {
    if (url.startsWith("data:")) {
      const matches = url.match(/^data:(.+);base64,(.+)$/);
      if (matches) {
        const buffer = Buffer.from(matches[2], "base64");
        await fsPromises.writeFile(localFilePath, buffer);
        return { tempDirPath, localFilePath };
      }
      throw new Error("Invalid data URL format");
    }
    if (url.startsWith("file://")) {
      const srcPath = fileURLToPath(url);
      await fsPromises.copyFile(srcPath, localFilePath);
      return { tempDirPath, localFilePath };
    }
    let res;
    try {
      res = await net.fetch(url, { credentials: "include", redirect: "follow" });
    } catch (netErr) {
      console.warn("[DragExport] net.fetch 失败，降级为 https.get:", netErr?.message);
      const buffer = await imageUrlToBuffer(url);
      await fsPromises.writeFile(localFilePath, buffer);
      return { tempDirPath, localFilePath };
    }
    if (!res || !res.ok) {
      throw new Error(`下载失败 HTTP ${res?.status ?? "unknown"}`);
    }
    const arrayBuf = await res.arrayBuffer();
    await fsPromises.writeFile(localFilePath, Buffer.from(arrayBuf));
    return { tempDirPath, localFilePath };
  } catch (err) {
    try {
      await fsPromises.rm(tempDirPath, { recursive: true, force: true });
    } catch {
    }
    throw err;
  }
}
ipcMain.handle(
  "prepare-image-for-drag",
  async (_, payload) => {
    const { url, fileName } = payload || {};
    if (!url) throw new Error("参数 url 不能为空");
    return downloadImageToTemp(url, fileName || "image.png");
  }
);
ipcMain.handle(
  "cleanup-drag-temp",
  async (_, payload) => {
    let removed = 0;
    const tempRoot = app.getPath("temp");
    try {
      if (payload?.all) {
        const entries = await fsPromises.readdir(tempRoot, { withFileTypes: true });
        for (const e of entries) {
          if (e.isDirectory() && e.name.startsWith(DRAG_TEMP_PREFIX)) {
            const full = path.join(tempRoot, e.name);
            try {
              await fsPromises.rm(full, { recursive: true, force: true });
              removed++;
            } catch {
            }
          }
        }
        return { success: true, removed };
      }
      if (payload?.tempDirPath) {
        const dir = payload.tempDirPath;
        if (dir.startsWith(tempRoot) && (path.basename(dir).startsWith(DRAG_TEMP_PREFIX) || dir.includes(DRAG_TEMP_PREFIX))) {
          await fsPromises.rm(dir, { recursive: true, force: true });
          removed = 1;
        }
      }
      return { success: true, removed };
    } catch (err) {
      console.warn("[DragExport] 清理临时目录失败:", err?.message);
      return { success: false, removed };
    }
  }
);
ipcMain.on("native-drag-file", (event, filePath) => {
  try {
    if (!filePath || !fs.existsSync(filePath)) {
      event.returnValue = false;
      return;
    }
    let icon = nativeImage.createFromPath(filePath);
    if (icon.isEmpty()) {
      icon = nativeImage.createFromDataURL(
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
      );
    } else {
      icon = icon.resize({ width: 64, height: 64 });
    }
    event.sender.startDrag({ file: filePath, icon });
    event.returnValue = true;
  } catch (err) {
    console.warn("[DragExport] startDrag 失败:", err?.message);
    event.returnValue = false;
  }
});
ipcMain.on("download-architecture-package", async (event, arch) => {
  try {
    const { downloadAndInstallPackage } = await Promise.resolve().then(() => packageDownloader);
    await downloadAndInstallPackage(arch);
  } catch (error) {
    console.error("下载安装包失败:", error);
    if (event.sender && !event.sender.isDestroyed()) {
      event.sender.send("download-error", error.message);
    }
  }
});
ipcMain.handle("start-package-download", async (event, { architecture }) => {
  try {
    const { downloadPackageWithProgress } = await Promise.resolve().then(() => packageDownloader);
    const { checkUpdate: checkUpdate2 } = await Promise.resolve().then(() => appVersion);
    const webContentsId = event.sender.id;
    let currentWin = null;
    for (const win of BrowserWindow.getAllWindows()) {
      if (win.webContents.id === webContentsId) {
        currentWin = win;
        break;
      }
    }
    const updateInfo = await checkUpdate2();
    if (currentWin && !currentWin.isDestroyed()) {
      const packageUpdateInfo = updateInfo?.versionInfo || {
        version: "架构适配版本",
        releaseNotes: "架构适配版本"
      };
      currentWin.webContents.send("package-update-info", packageUpdateInfo);
    }
    event.sender.send("package-download-started");
    downloadPackageWithProgress(architecture, currentWin || void 0).then(() => {
      console.log("安装包下载完成");
    }).catch((error) => {
      console.error("安装包下载失败:", error);
    });
    return { success: true, message: "下载已开始" };
  } catch (error) {
    console.error("下载启动失败:", error);
    return { success: false, error: error.message };
  }
});
ipcMain.on("cancel-package-download", () => {
  console.log("用户取消了安装包下载");
});
ipcMain.handle("test-download-with-auth", async (event, { url, authKey }) => {
  try {
    const { testDownloadWithAuth } = await Promise.resolve().then(() => packageDownloader);
    const filePath = await testDownloadWithAuth(url, authKey, windowManager.main || void 0);
    return { success: true, path: filePath };
  } catch (error) {
    console.error("[Main] 测试下载失败:", error);
    return { success: false, error: error.message };
  }
});
ipcMain.on("install-downloaded-package", async () => {
  try {
    const { installDownloadedPackage } = await Promise.resolve().then(() => packageDownloader);
    const packagePath = path.join(
      os.tmpdir(),
      process.platform === "darwin" ? "toshow.dmg" : "toshow-x64.exe"
    );
    if (fs.existsSync(packagePath)) {
      await installDownloadedPackage(packagePath);
    } else {
      console.error("安装包不存在:", packagePath);
    }
  } catch (error) {
    console.error("安装包安装失败:", error);
  }
});
ipcMain.handle("open-url", async (event, url) => {
  try {
    await shell.openExternal(url);
    return { success: true };
  } catch (error) {
    console.error("打开浏览器失败:", error);
    return { success: false, error: String(error) };
  }
});
ipcMain.handle("open-win", (_, arg, winStyle = {}, options = {}) => {
  const childWindow = new BrowserWindow({
    ...winStyle,
    webPreferences: {
      preload,
      ...options,
      webSecurity: app.isPackaged ? true : false
      // 开发环境临时禁用安全限制
    }
  });
  childWindow.once("ready-to-show", () => {
    childWindow?.show();
  });
  if (VITE_DEV_SERVER_URL) {
    childWindow.loadURL(`${VITE_DEV_SERVER_URL}#${arg}`);
  } else {
    childWindow.loadFile(getIndexHtmlPath(), { hash: arg });
  }
});
ipcMain.handle("lock-mouse", (_, { x, y, width, height }) => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.setBounds({ x, y, width, height }, true);
    globalShortcut.register("Escape", () => {
    });
  }
});
ipcMain.handle("unlock-mouse", () => {
  globalShortcut.unregister("Escape");
});
function getWindowByEvent(event) {
  const webContentsId = event.sender.id;
  for (const currentWin of BrowserWindow.getAllWindows()) {
    if (currentWin.webContents.id === webContentsId) {
      return currentWin;
    }
  }
  return null;
}
ipcMain.handle("app:check-update", async () => {
  return updateManager.manualCheck();
});
ipcMain.handle("check-update", (e) => {
  const currentWin = getWindowByEvent(e);
  startDownload(currentWin, "endStartup");
});
ipcMain.on("update-install", () => {
  quitAndInstall();
});
ipcMain.on("download-updates", async (event) => {
  try {
    const info = await checkUpdate();
    const compareVersions = (v1, v2) => {
      const parts1 = v1.split(".").map(Number);
      const parts2 = v2.split(".").map(Number);
      for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
        const p1 = parts1[i] || 0;
        const p2 = parts2[i] || 0;
        if (p1 > p2) return 1;
        if (p1 < p2) return -1;
      }
      return 0;
    };
    const isNewVersion = compareVersions(info?.versionInfo?.version, app.getVersion()) > 0;
    if (isNewVersion) {
      const currentWin = BrowserWindow.fromWebContents(event.sender);
      if (currentWin) {
        triggerDownload(currentWin, "endStartup");
      }
    } else {
      if (event.sender && !event.sender.isDestroyed()) {
        event.sender.send("close-update-dialog");
      }
    }
  } catch (error) {
    console.error("[Main] 下载更新失败:", error);
    if (event.sender && !event.sender.isDestroyed()) {
      event.sender.send("update-error", error.message);
    }
  }
});
ipcMain.on("open-downloaded-package", (_, packagePath) => {
  try {
    if (!fs.existsSync(packagePath)) {
      console.error("[Main] 安装包不存在:", packagePath);
      dialog.showErrorBox("安装包不存在", `找不到安装包: ${packagePath}`);
      return;
    }
    if (process.platform === "win32") {
      console.log("[Main] Windows 静默安装:", packagePath);
      const installer = spawn(packagePath, ["/S"], {
        detached: true,
        stdio: "ignore"
      });
      installer.on("error", (err) => {
        console.error("[Main] 启动安装程序失败:", err);
        dialog.showErrorBox("启动安装程序失败", err.message);
      });
      installer.unref();
    } else {
      console.log("[Main] 非 Windows 平台，打开安装包:", packagePath);
      shell.openPath(packagePath).then((errorMsg) => {
        if (errorMsg) {
          console.error("[Main] 打开安装包失败:", errorMsg);
          dialog.showErrorBox("打开安装包失败", errorMsg);
        }
      });
    }
    console.log("[Main] 安装程序已启动，3秒后退出当前应用");
    setTimeout(() => {
      console.log("[Main] 退出当前应用");
      app.quit();
    }, 3e3);
  } catch (error) {
    console.error("[Main] 安装包安装失败:", error);
    dialog.showErrorBox("安装包安装失败", error.message);
  }
});
ipcMain.handle("get-system-arch", () => {
  return detectRealArch();
});

export { BUSINESS_DIST, MAIN_DIST, RENDERER_DIST, VITE_DEV_SERVER_URL };
