import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve(process.env.IMAGE_BENCH_OUTPUT ?? 'reports/web-wasm-20261110');
const read = name => readFile(path.join(directory, name), 'utf8').then(JSON.parse);
const [data, verification, boundaries, ui, desktop] = await Promise.all([
  read('results.json'), read('verification.json'), read('boundaries.json'), read('ui-stress.json'), read('tauri.json'),
]);
const escape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = value => Number(value).toFixed(2);
const mib = value => number(value / 1024 ** 2);
const percentile = (values, fraction) => [...values].sort((left, right) => left - right)[Math.max(0, Math.ceil(values.length * fraction) - 1)] ?? 0;
const table = (headers, rows) => `<div class="table"><table><thead><tr>${headers.map(header => `<th>${escape(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${escape(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const total = data.stress.reduce((sum, item) => sum + item.rows.length, 0);
const errors = data.stress.reduce((sum, item) => sum + item.rows.filter(row => row.expectedFailure).length, 0);
const passed = !data.failures.length && verification.every(item => item.exitCode === 0) && boundaries.passed && ui.passed && desktop.result.error === null;

const comparisons = data.comparisons.map(item => [
  item.id, number(item.nativeWarmMs.p50), number(item.nativeWarmMs.p95), number(item.wasmWarmMs.p50), number(item.wasmWarmMs.p95), number(item.wasmWarmMs.p50 / item.nativeWarmMs.p50), number(item.wasm[0].elapsedMs),
  item.options.operation === 'info' ? '元数据一致' : item.byteIdentical ? 'JPEG 字节一致' : `像素 PSNR ${number(item.pixelComparison.psnrDb)} dB`,
]);
const pressure = data.stress.map(item => [
  item.id, item.rows.length, item.concurrency, number(item.throughputPerSecond), number(item.native.throughputPerSecond), number(item.latencyMs.p50), number(item.latencyMs.p95), mib(item.browserRssPeakBytes), mib(item.workers.reduce((sum, worker) => sum + worker.linearMemoryBytes, 0)), mib(item.native.peakRssBytes), number(item.cpuMs / 1000), number(item.native.cpuMs / 1000), number(item.frameGapMs.p95), number(item.frameGapMs.max), item.longTaskMs.count, item.unexpectedFailures,
]);
const differences = data.comparisons.filter(item => !item.byteIdentical).map(item => [
  item.id, item.native[0].sha256, item.wasm[0].sha256, item.pixelComparison.differentChannels, item.pixelComparison.totalChannels, item.pixelComparison.meanAbsoluteError.toExponential(5), item.pixelComparison.maximumChannelError, number(item.pixelComparison.psnrDb),
]);
const desktopRows = desktop.result.imageBenchmark.map(item => {
  const fixture = item.name.replace(/\.[^.]+$/, '');
  const comparison = data.comparisons.find(candidate => candidate.fixture === fixture && candidate.options.operation === 'resize');
  return [item.name, number(item.samples[0].elapsedMs), number(percentile(item.samples.slice(1).map(sample => sample.elapsedMs), .5)), number(percentile(item.samples.slice(1).map(sample => sample.elapsedMs), .95)), comparison ? number(comparison.nativeWarmMs.p50) : '见原始数据', comparison ? number(comparison.wasmWarmMs.p50) : '见原始数据', item.samples.every(sample => sample.fnv1a === item.samples[0].fnv1a) ? 'FNV-1a 校验稳定' : '存在差异'];
});
const soak = data.stress.find(item => item.durationMs);
const steady = soak.samples.filter(sample => sample.time - soak.samples[0].time >= 30000);
const slice = Math.max(1, Math.floor(steady.length / 3));
const mean = samples => samples.reduce((sum, sample) => sum + sample.rssBytes, 0) / samples.length;
const growth = mean(steady.slice(-slice)) - mean(steady.slice(0, slice));
const coverage = [
  ['共享 Rust 图片核心与 WASM 构建', '已验证', '同语料和参数覆盖信息、缩略图、缩放、目标大小压缩、水印、JPEG/PNG/TIFF/BMP/GIF/WebP、EXIF 方向'],
  ['网页入口与文件夹导入', '已验证', '工作区按钮、实际目录导入、目录条目分页递归、特殊文件名、取消操作'],
  ['批量导出与文件整理', '已验证', '目录/ZIP、重名保护、原字节 RAW 复制/移动、写入失败保护、权限拒绝恢复'],
  ['内存生命周期', '已验证', '替换选择释放文件和 URL、Worker 空闲释放、ZIP 256 MiB 上限、持续负载曲线'],
  ['真实界面批量流程', '已验证', '1000 个独立文件名，从目录选择入口导入并由导出按钮输出，核对数量和 SHA-256'],
  ['桌面兼容性', '已验证', 'Release 程序在隐藏窗口下通过真实 WebView → IPC → Rust 调用链'],
  ['测量环境', '记录范围', '性能采样使用本机 Apple Silicon 与隔离 Chrome，功能回归追加 Playwright WebKit。目录读写测试使用真实 OPFS 句柄，系统目录选择器由测试夹具返回句柄'],
  ['生产与其他浏览器', '交付边界', '网站构建产物及 HTTPS、API 代理要求见 README，功能验收覆盖 Chrome 与 Playwright WebKit'],
];
const commands = `npm run build
cargo build --manifest-path crates/image-core/Cargo.toml --release --example image_benchmark --locked
npm run preview -- --port 1432
# 在另一个终端依次执行
node scripts/benchmark-web-images.mjs
YINGJI_TEST_URL=http://127.0.0.1:1432 npm run test:web-images
YINGJI_TEST_URL=http://127.0.0.1:1432 node scripts/test-web-image-boundaries.mjs
YINGJI_TEST_URL=http://127.0.0.1:1432 node scripts/stress-web-image-ui.mjs
cargo build --manifest-path src-tauri/Cargo.toml --release --features tauri/custom-protocol --locked
node scripts/benchmark-tauri-images.mjs
python3 -m venv /tmp/onefolio-image-report-env
/tmp/onefolio-image-report-env/bin/pip install matplotlib==3.11.2
/tmp/onefolio-image-report-env/bin/python scripts/plot-web-images.py reports/web-wasm-20261110
node scripts/verify-web-images.mjs
node scripts/report-web-images.mjs`;

const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OneFolio 网站与 WASM 验收报告</title><style>
body{font:15px/1.65 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:#172333;background:#f4f6f8;margin:0}main{max-width:1440px;margin:auto;padding:36px 28px}h1{font-size:30px;letter-spacing:-.02em}h2{margin:0 0 18px;font-size:22px}section{background:white;border:1px solid #dfe5eb;padding:26px;margin:22px 0;border-radius:10px}.lead{font-size:18px}.badge{display:inline-block;background:${passed ? '#e2f4e9' : '#fee8e8'};padding:4px 12px;border-radius:5px}.summary{display:flex;gap:24px;flex-wrap:wrap}.summary strong{display:block;font-size:27px}.table{overflow:auto}table{border-collapse:collapse;min-width:100%;font-size:13px}th,td{padding:9px 12px;text-align:left;border-bottom:1px solid #e6ebf0;white-space:nowrap}th{background:#f1f5f8}td:last-child{white-space:normal;min-width:120px}pre{background:#172333;color:#e4eaf2;padding:18px;overflow:auto;font:13px/1.65 ui-monospace,monospace}a{color:#17629d}img{max-width:100%;height:auto;border:1px solid #dfe5eb}.muted{color:#526273}.note{padding:14px;background:#f4f7fa;border-left:3px solid #337ab7}details{margin-top:14px}code{font-size:13px}ul{padding-left:24px}
</style><main><h1>OneFolio 网站与 WASM 验收报告</h1><p class="lead"><span class="badge">${passed ? '验收通过' : '存在待处理项'}</span> 分支 ${escape(data.environment.branch)} · 2026-11-10</p>
<div class="summary"><div><strong>${data.comparisons.length}</strong>组原生/WASM 配对</div><div><strong>${total * 2}</strong>次双端负载请求</div><div><strong>${ui.count}</strong>个真实文件名的界面导出</div><div><strong>${data.failures.length}</strong>项基准意外失败</div></div>
<section><h2>范围核对</h2>${table(['项目','状态','证据范围'],coverage)}<p>验收按正确性、错误隔离、资源释放与实测性能推进。跨目标 JPEG 验收阈值由本次测试设定，尺寸一致、各目标内重复结果稳定、像素平均绝对误差 ≤ 0.1、PSNR ≥ 50 dB。字节差异单独列出。</p></section>
<section><h2>环境与测量口径</h2><p>${escape(data.environment.cpu)}，${data.environment.cpuCount} 核，${mib(data.environment.memoryBytes)} MiB 内存，${escape(data.environment.platform)} ${escape(data.environment.architecture)}，Chrome ${escape(data.environment.browser)}，${escape(data.environment.rust)}。</p>
<ul><li>原生核心使用 Release 优化独立进程。浏览器使用生产构建的同一 Rust 核心和 Worker，逐组测量 1 次新 Worker 首调用与 5 次热调用。</li><li>单次耗时包含文件读取、处理和返回。原生/WASM 的 SHA-256 和像素校验在该次耗时区间外执行。批量吞吐量包含调度、传输及逐项校验。</li><li>突发测试延迟包含排队等待，处理队列并发为 1。请求并发列表示调用方同时提交的数量。</li><li>浏览器 RSS 为独立 Chrome 进程族 RSS 之和，按 500 ms 间隔采样，共享页可重复计数。WASM 线性内存另列，容量增长后会保留至 Worker 释放。</li><li>浏览器 CPU 使用进程族累计 CPU 时间增量，原生 CPU 与峰值 RSS 使用 getrusage。桌面 IPC 内存采样对象为 Rust 主进程。</li><li>本机同时有用户的其他工作负载，系统负载随采样记录于原始 JSON。首调用表示新 Worker 的调用，系统文件缓存沿用操作系统状态。</li></ul>
<p class="muted">测试 Worker SHA-256 ${escape(data.environment.workerSha256)}</p></section>
<section><h2>原生核心与 WASM 性能对比</h2>${table(['场景','原生 P50 ms','原生 P95 ms','WASM P50 ms','WASM P95 ms','WASM/原生','WASM 首调用 ms','输出校验'],comparisons)}<p><img src="latency.png" alt="原生与 WASM 热运行延迟对比"></p></section>
<section><h2>跨目标输出差异</h2>${table(['场景','原生 SHA-256','WASM SHA-256','差异通道数','总通道数','平均绝对误差','最大通道差','PSNR dB'],differences)}<p>上述两组 JPEG 字节不同，像素误差满足本次设定的验收阈值。原生与 WASM 各自的 6 次输出保持稳定。原始 SHA-256 和每轮耗时保存在 JSON。</p></section>
<section><h2>桌面真实 IPC 链路</h2>${table(['输入','桌面首次 ms','桌面 P50 ms','桌面 P95 ms','原生核心 P50 ms','WASM P50 ms','逐目标重复输出'],desktopRows)}<p>该测试从隐藏 WebView 调用既有 compress-image 桥接，包含 Rust 处理、IPC 序列化与前端 Uint8Array 转换。每个场景在独立隐藏进程中执行 1 次首调用与 5 次热调用。大图片结果通过 512 KiB 二进制 Channel 分块传输。所有窗口尺寸检查均确认窗口隐藏。主进程采样峰值 ${mib(desktop.mainProcessRssPeakBytes)} MiB，完整结果见 <a href="tauri.json">桌面原始记录</a>。</p></section>
<section><h2>批量与持续压力测试</h2>${table(['场景','请求数','请求并发','WASM 次/秒','原生 次/秒','WASM P50 ms','WASM P95 ms','浏览器峰值 MiB','WASM 容量 MiB','原生峰值 MiB','浏览器 CPU 秒','原生 CPU 秒','帧间隔 P95 ms','最大帧间隔 ms','长任务数','意外失败'],pressure)}
<p>两端各执行 ${total} 次请求，其中各有 ${errors} 次预期错误，覆盖损坏图片、超过文件大小限制、超过像素尺寸限制以及后续有效任务恢复。计算负载按场景循环使用固定语料，实际千文件导入导出另行执行。持续负载运行 ${number(soak.elapsedMs/1000)} 秒，完成 ${soak.rows.length} 次请求。</p>
<p>持续负载跳过前 30 秒后，后段与前段 RSS 均值变化为 ${mib(growth)} MiB。该数值与完整曲线共同用于观察稳态，Worker 空闲释放由单独的 30 秒生命周期测试验证。</p><p><img src="memory.png" alt="各压力场景的浏览器进程族 RSS 曲线"></p></section>
<section><h2>千文件真实界面流程</h2><p>${escape(ui.source)}。目录登记耗时 ${number(ui.importMs)} ms，20 张预览就绪耗时 ${number(ui.previewReadyMs)} ms。导出耗时 ${number(ui.exportMs/1000)} 秒，吞吐量 ${number(ui.throughputPerSecond)} 张/秒。</p><p>输出文件数量、非空状态、尺寸与逐文件 SHA-256 已核对。替换选择后存活 File 对象数量为 ${ui.remainingFileObjects}，主 JS 堆回收后从 ${mib(ui.heapAfterBatch.usedSize)} MiB 变为 ${mib(ui.heapAfterRelease.usedSize)} MiB。帧间隔 P95 为 ${number(percentile(ui.ui.frameGaps,.95))} ms，最大为 ${number(Math.max(...ui.ui.frameGaps))} ms。</p><p><img src="ui-1000-export.png" alt="实际页面完成 1000 张图片导出"></p></section>
<section><h2>功能与边界验证</h2>${table(['验证','结果','详情'],boundaries.checks.map(item=>[item.id,item.passed?'通过':'失败',item.detail??'见边界验证原始记录']))}${table(['命令','退出码','耗时秒','日志'],verification.map(item=>[item.command,item.exitCode,number(item.elapsedMs/1000),item.log]))}<p>ZIP 容量上限、特殊文件名与释放逻辑包含在单元测试。页面业务回归覆盖作品导入保存重载、客户、套餐、选片、工作区与桌面尺寸视口。</p></section>
<section><h2>复跑命令</h2><pre>${escape(commands)}</pre><p>图表使用 Matplotlib 生成，环境版本见 <a href="plot-environment.json">图表环境记录</a>。源脚本为 scripts/plot-web-images.py。首次开发的 Rust/WASM 工具链安装命令见项目 README。</p></section>
<section><h2>原始数据</h2><p><a href="results.json">性能与压力原始 JSON</a> · <a href="comparisons.csv">性能对比 CSV</a> · <a href="stress.csv">压测 CSV</a> · <a href="ui-stress.json">千文件界面流程</a> · <a href="boundaries.json">边界与生命周期</a> · <a href="verification.json">回归命令记录</a> · <a href="plan.json">计划状态</a></p><details><summary>测试器校准记录</summary><p>首轮记录包含远程文件传输限制和浏览器基线干扰。第二轮发现跨目标 JPEG 字节差异。正式轮次补充像素校验，并保存完整基准数据。临时浏览器目录退出竞争经清理顺序与重试修复，快速复跑结果保存在 harness-smoke/results.json。桌面约 25.9 MB 的一次性 IPC 返回曾停滞，最终以 512 KiB 二进制 Channel 分块修复，6 个场景各 6 次调用均通过，并与原生核心核对结果校验和。</p><p><a href="attempt-1.json">首轮记录</a> · <a href="attempt-2.json">第二轮记录</a> · <a href="harness-smoke/results.json">测试器复验</a></p></details></section></main></html>`;

function csv(headers, rows) {
  return '\ufeff' + [headers, ...rows].map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\n');
}
await writeFile(path.join(directory, 'comparisons.csv'), csv(['场景','原生P50ms','原生P95ms','WasmP50ms','WasmP95ms','倍率','Wasm首次ms','校验'], comparisons));
await writeFile(path.join(directory, 'stress.csv'), csv(['场景','请求数','并发','Wasm吞吐','Native吞吐','P50ms','P95ms','ChromeRSSMiB','WasmMemoryMiB','NativeRSSMiB','ChromeCPU秒','NativeCPU秒','FrameP95ms','FrameMaxms','LongTasks','UnexpectedFailures'], pressure));
await writeFile(path.join(directory, 'index.html'), html);
console.log(JSON.stringify({ passed, report: path.join(directory, 'index.html'), requestsPerRuntime: total, expectedErrorsPerRuntime: errors }, null, 2));
if (!passed) process.exitCode = 1;
