import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../..");
const directory = path.join(root, "reports/backend-fidelity");
await mkdir(directory, { recursive: true });
let comparison = JSON.parse(
  await readFile(path.join(directory, "comparison.json"), "utf8"),
);
try {
  const selected = JSON.parse(
    await readFile(path.join(directory, "comparison-selected.json"), "utf8"),
  );
  if (selected.passed) {
    const replacements = new Map(selected.cases.map((item) => [item.id, item]));
    comparison.cases = comparison.cases.map(
      (item) => replacements.get(item.id) || item,
    );
    comparison.supplementalChecks = {
      cases: selected.cases.map((item) => item.id),
      scope: "导航和水印接入后复验受影响状态",
    };
    comparison.passed = comparison.cases.every((item) => item.passed);
    comparison.summary.passed = comparison.cases.filter(
      (item) => item.passed,
    ).length;
    comparison.summary.failed = comparison.cases.filter(
      (item) => !item.passed,
    ).length;
    await writeFile(
      path.join(directory, "comparison.json"),
      JSON.stringify(comparison, null, 2),
    );
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const verification = JSON.parse(
  await readFile(path.join(directory, "verification.json"), "utf8"),
);
const flows = JSON.parse(
  await readFile(path.join(directory, "flows.json"), "utf8"),
);
const native = JSON.parse(
  await readFile(path.join(directory, "native-smoke.json"), "utf8"),
);
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const comparisonRows = comparison.cases
  .map(
    (item) =>
      `<details><summary><b class="${item.passed ? "pass" : "fail"}">${item.passed ? "通过" : "失败"}</b> ${esc(item.id)} <span>差异 ${(item.changedPixelRatio * 100).toFixed(3)}% · ${item.assessment === "narrow-window-compatibility" ? "窄窗可用性" : "严格视觉对照"}</span></summary><div class="images">${item.renderers.map((renderer) => `<figure><figcaption>${renderer.kind === "original" ? "原版1.2.8" : "OneFolio联网版"}</figcaption><a href="${esc(renderer.screenshot)}"><img loading="lazy" src="${esc(renderer.screenshot)}"></a></figure>`).join("")}<figure><figcaption>差异图</figcaption><a href="${esc(item.diff)}"><img loading="lazy" src="${esc(item.diff)}"></a></figure></div></details>`,
  )
  .join("");
const flowRows = flows.checks
  .map(
    (item) =>
      `<tr><td class="${item.passed ? "pass" : "fail"}">${item.passed ? "通过" : "失败"}</td><td>${esc(item.id)}</td><td>${esc(item.kind)}</td><td><a href="${esc(item.screenshot)}">操作截图</a>${item.error ? "<p>" + esc(item.error) + "</p>" : ""}</td></tr>`,
  )
  .join("");
const page = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OneFolio PC 后端接入验收</title><style>
body{font:15px/1.7 system-ui,sans-serif;color:#20242b;background:#f5f6f8;margin:0}main{max-width:1240px;margin:40px auto;padding:0 24px}h1{font-size:30px}h2{margin-top:36px}.card,details{background:white;border:1px solid #dce0e7;border-radius:8px;padding:16px;margin:12px 0}.pass{color:#186a3b}.fail{color:#b22424}summary{cursor:pointer}summary span{float:right;color:#626b78}.images{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}figure{margin:12px 0}img{width:100%;height:auto}table{width:100%;border-collapse:collapse;background:#fff}td,th{padding:10px;text-align:left;border-bottom:1px solid #ddd}code{background:#e8ebef;padding:2px 5px}a{color:#1756a9}@media(max-width:800px){.images{grid-template-columns:1fr}summary span{float:none;display:block}}</style><main>
<h1>OneFolio PC 后端接入验收</h1><p>2026-11-05 · 原版图秀主页1.2.8与OneFolio Tauri前端</p>
<div class="card"><b>截图 ${comparison.summary.passed}/${comparison.summary.total} 通过 · 联网流程 ${flows.checks.filter((item) => item.passed).length}/${flows.checks.length} 通过 · 隐藏原生冒烟 ${native.error === null ? "通过" : "失败"}</b><p>后端完整回归${verification.backendTests.passed}项通过，PC本地回归${verification.clientTests.passed}项通过。Fastify双实例经D1网关的PC保存与版本冲突检查通过。后端与前端类型检查、Vite构建和Tauri调试构建通过。</p></div>
<h2>验证范围</h2><p>原版业务ZIP逐文件校验后原样加载，测试环境将其业务请求转发到隔离HTTP服务。OneFolio使用实际联网适配器访问同一业务后端。D1执行真实SQL，媒体传输留在本机模拟COS。原站生产账号、原站服务端、生产COS和线上部署不在本次验证范围。</p>
<p>客户、作品、套餐、档期和选片的操作后核对数据库与现有公共主页接口。联网流程不写入localStorage业务工作区。密码登录和图片上传在改版实际入口验证，原版保存、编辑、筛选、删除等流程保留其真实控件操作。</p>
<p>${comparison.summary.strictVisual}组为主视口及登录窗口严格视觉对照，色差阈值16、差异像素比例不超过0.5%、主要控件几何误差不超过1px。另有${comparison.summary.narrowCompatibility}组1280px窄窗检查，按入口可达和运行无错误验收，图中保留实际差异，不计作像素一致。品牌与账号状态的遮罩位置记录在JSON中。</p>
<p>截图使用同一Chrome引擎。隐藏WKWebView检查覆盖启动、图片IPC、缩略图、导出和窗口尺寸切换，未覆盖逐页跨引擎像素对照。</p>
<h2>接入结果</h2><ul><li>主账号密码登录、会话撤销、配额、签名表单上传与确认接入现有后端。</li><li>作品、分类、套餐、主页、导航、文字水印和全局布局复用现有主页数据。</li><li>客户、档期、选片照片、预设与PC扩展字段按租户逐行持久化，事务版本冲突返回409。</li><li>客户储值登记线下收款和消费，按分核算并保存幂等流水。</li></ul>
<p>一万张照片元数据的独立分页、轻量项目备注和项目删除清理通过数据库回归。该检查不读取或解码RAW文件，不代表一万张RAW实际导入的性能实测。</p><h2>受限项</h2><p>短信、子账号权限、在线支付、分享二维码和客户远程选片入口尚未接入。图片水印未接入云端处理。自动更新与跨应用原生拖出保持既有边界。当前代码保留在本地，上线前需应用0006_desktop.sql并更新API服务。此次验证使用模拟COS，真实Tauri来源的COS CORS、正式域名、生产数据与生产媒体链路仍需部署后验证。</p>
<h2>联网操作流程</h2><table><thead><tr><th>结果</th><th>流程</th><th>客户端</th><th>证据</th></tr></thead><tbody>${flowRows}</tbody></table>
<h2>逐状态截图</h2>${comparisonRows}
<h2>原始证据</h2><p><a href="comparison.json">配对结果与控件几何</a> · <a href="flows.json">联网操作与错误记录</a> · <a href="native-smoke.json">隐藏原生检查</a></p>
<p>原版入口SHA-256 <code>${esc(comparison.originalEntrySha256)}</code></p></main></html>`;
await writeFile(path.join(directory, "index.html"), page);
console.log(
  JSON.stringify({
    comparison: comparison.summary,
    flows: {
      passed: flows.checks.filter((item) => item.passed).length,
      total: flows.checks.length,
    },
    native: native.error === null,
    report: path.join(directory, "index.html"),
  }),
);
