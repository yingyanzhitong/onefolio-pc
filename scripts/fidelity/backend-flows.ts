import { chromium, type Page } from "playwright";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import assert from "node:assert/strict";
import { startDesktopFixture } from "../../../onefolio/backend/test/desktop-fixture.mjs";
import { workspace } from "./fixtures";
import { prepareReference } from "./reference";

const root = path.resolve(import.meta.dirname, "../..");
const output = path.join(root, "reports/backend-fidelity/flows");
await mkdir(output, { recursive: true });
const backend = await startDesktopFixture();
// 行为对照仍校验原包全部文件；统一视觉后的业务回归不要求目标CSS与原包相同。
const reference = await prepareReference(root, process.env.FOLIO_COMPARE_VISUAL_RESOURCES !== '0');
const referenceServer = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url!, "http://localhost").pathname.replace(
      /^\/renderer\//,
      "/",
    );
    const file = path.resolve(
      reference,
      "." + (pathname === "/" ? "/index.html" : pathname),
    );
    if (!file.startsWith(reference + path.sep))
      throw new Error("Outside reference");
    const mime: Record<string, string> = {
      ".html": "text/html",
      ".js": "text/javascript",
      ".css": "text/css",
      ".png": "image/png",
      ".svg": "image/svg+xml",
    };
    res.setHeader(
      "content-type",
      mime[path.extname(file)] || "application/octet-stream",
    );
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise<void>((resolve) =>
  referenceServer.listen(0, "127.0.0.1", resolve),
);
const referenceUrl =
  "http://127.0.0.1:" + (referenceServer.address() as any).port;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const base = process.env.FOLIO_TEST_URL || "http://127.0.0.1:1430";
const bootstrap = await readFile(
  path.join(root, "scripts/fidelity/browser-fixture.js"),
  "utf8",
);
const report: any = {
  scope:
    "unmodified original and OneFolio controls using the same isolated HTTP backend; PostgreSQL SQL and simulated local COS",
  checks: [],
  passed: false,
};
const text = (p: Page, value: string) =>
  p.getByText(value, { exact: true }).filter({ visible: true }).first();
const click = (p: Page, value: string) => text(p, value).click();
async function rpc(endpoint: string, data?: unknown) {
  const response = await fetch(backend.url + "/v1/desktop/" + endpoint, {
    method: data === undefined ? "GET" : "POST",
    headers: {
      authorization: "Bearer " + backend.token,
      ...(data === undefined ? {} : { "content-type": "application/json" }),
    },
    ...(data === undefined ? {} : { body: JSON.stringify(data) }),
  });
  const reply = await response.json();
  assert.equal(response.status, 200, JSON.stringify(reply));
  return reply.data;
}
async function until(predicate: () => Promise<boolean>) {
  for (let index = 0; index < 60; index++) {
    if (await predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("数据库状态未按预期变化");
}
async function settled(p: Page) {
  await p.waitForLoadState("networkidle");
  await p.waitForFunction(() => (window as any).__FIDELITY_PENDING__ === 0);
}
async function go(p: Page, route: string, marker: string) {
  await p.evaluate((route) => {
    location.hash = route;
  }, route);
  await text(p, marker).waitFor();
  await settled(p);
}
async function run(
  id: string,
  kind: string,
  act: (p: Page) => Promise<void>,
  populated = true,
  loggedIn = true,
) {
  if (
    process.env.FOLIO_FLOW_CASES &&
    !process.env.FOLIO_FLOW_CASES.split(",").includes(id)
  )
    return;
  const seed = workspace(populated);
  await backend.seed(seed);
  const context = await browser.newContext({
    viewport: { width: 1442, height: 900 },
    timezoneId: "Asia/Shanghai",
    acceptDownloads: true,
  });
  const init = bootstrap
    .replace(
      "localStorage.setItem('onefolio.mode', 'local');",
      `localStorage.setItem('onefolio.mode','server');localStorage.setItem('onefolio.apiBase',${JSON.stringify(backend.url)});`,
    )
    .replace("'folio-fidelity-fixture'", JSON.stringify(backend.token))
    .replace(
      "localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));",
      "",
    );
  await context.addInitScript({
    content: `window.__FIDELITY_SEED__=${JSON.stringify(seed)};window.__FIDELITY_ORIGINAL__=${kind === "original"};window.__FIDELITY_LOGGED_IN__=${loggedIn};\n${init}`,
  });
  const failures: any[] = [];
  await context.route("**/*", async (route) => {
    const request = route.request(),
      url = new URL(request.url());
    if (
      url.origin === "https://www.toshow.cc" &&
      url.pathname.startsWith("/vhome/")
    ) {
      const headers = {
        "access-control-allow-origin": referenceUrl,
        "access-control-allow-credentials": "true",
        "access-control-allow-headers": "*",
        "content-type": "application/json",
      };
      if (request.method() === "OPTIONS")
        return route.fulfill({ status: 204, headers });
      let data: any = Object.fromEntries(url.searchParams);
      try {
        const posted = request.postDataJSON();
        data = Array.isArray(posted)
          ? { items: posted }
          : { ...data, ...posted };
      } catch {}
      const response = await fetch(
        backend.url + "/v1/desktop" + url.pathname.slice("/vhome".length),
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: "Bearer " + backend.token,
          },
          body: JSON.stringify(data),
        },
      );
      const reply = await response.json();
      if (!response.ok)
        failures.push({ path: url.pathname, status: response.status, reply });
      return route.fulfill({
        status: 200,
        headers,
        body: JSON.stringify(
          response.ok
            ? reply
            : { code: response.status, msg: reply.error?.message, data: null },
        ),
      });
    }
    if (
      url.hostname === "image.toshow.cc" &&
      request.resourceType() === "image"
    )
      return route.continue();
    if (
      ["http:", "https:"].includes(url.protocol) &&
      !["localhost", "127.0.0.1"].includes(url.hostname)
    )
      return route.abort();
    await route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const result: any = { id, kind, passed: false };
  try {
    await page.goto(
      (kind === "original" ? referenceUrl : base) +
        (loggedIn ? "/#/home/home-manage" : "/#/login"),
    );
    await text(page, loggedIn ? "主页模版" : "登录/注册").waitFor();
    await settled(page);
    await act(page);
    assert.deepEqual(errors, []);
    assert.deepEqual(failures, []);
    const local = await page.evaluate(() =>
      localStorage.getItem("yingji.workspace.v1"),
    );
    assert.equal(local, null, "联网操作不应写入本地业务工作区");
    result.passed = true;
  } catch (error) {
    result.error = String(error);
    result.text = await page.locator("body").innerText();
  }
  result.errors = errors;
  result.apiFailures = failures;
  result.requests = await page.evaluate(
    () => (window as any).__FIDELITY_REQUESTS__,
  );
  result.clientFailures = await page.evaluate(
    () => (window as any).__FIDELITY_FAILURES__,
  );
  if (!result.passed)
    result.database = (
      await backend.db
        .prepare(
          "SELECT 'userCustomer' collection,id row_id,(metadata->'legacy')::text data FROM customers WHERE deleted_at=0 UNION ALL SELECT 'opus',id,(metadata->'desktop')::text FROM works UNION ALL SELECT 'selectPhoto',id,(metadata->'legacy')::text FROM selection_projects UNION ALL SELECT 'servicePackage',id,(metadata->'desktop')::text FROM service_packages",
        )
        .all()
    ).results;
  result.screenshot = `flows/${id}-${kind}.png`;
  await page.screenshot({ path: path.join(output, `${id}-${kind}.png`) });
  report.checks.push(result);
  console.log(
    `${result.passed ? "PASS" : "FAIL"} ${id}-${kind}${result.error ? " " + result.error.slice(0, 220) : ""}`,
  );
  await writeFile(
    path.join(root, "reports/backend-fidelity/flows-progress.json"),
    JSON.stringify(report, null, 2),
  );
  await context.close();
}
try {
  for (const kind of ["original", "folio"]) {
    await run(
      "customer-save-edit-delete",
      kind,
      async (p) => {
        await go(p, "/home/customer-manage", "新建客户");
        await click(p, "新建客户");
        await p.getByPlaceholder("输入客户姓名").fill("联网新增客户");
        await p.getByPlaceholder("输入联系电话").fill("13800000000");
        await click(p, "保存");
        await until(async () =>
          (await rpc("userCustomer/getCurrentLogin", {})).items.some(
            (row: any) => row.name === "联网新增客户",
          ),
        );
        await p.reload();
        await text(p, "联网新增客户").waitFor();
        // 在空库中新增，再从真实数据库核对刷新持久化与删除。
        await click(p, "编辑");
        await click(p, "编辑客户");
        await p.getByPlaceholder("输入客户姓名").fill("联网修改客户");
        await click(p, "保存");
        await p.getByPlaceholder("输入客户姓名").waitFor({ state: "hidden" });
        await p.reload();
        await text(p, "联网修改客户").waitFor();
        await click(p, "编辑");
        await click(p, "删除客户");
        await click(p, "确认删除");
        await until(
          async () =>
            (await rpc("userCustomer/getCurrentLogin", {})).total === 0,
        );
      },
      false,
    );
    await run("work-edit-filter-delete", kind, async (p) => {
      await go(p, "/home/work-manage", "新建作品");
      await p.locator(".more-btn").first().click();
      await click(p, "编辑");
      await p.waitForFunction(
        () =>
          document.querySelector<HTMLInputElement>(
            "input[placeholder=输入作品名称]",
          )?.value === "验收婚礼作品",
      );
      await settled(p);
      await p.getByPlaceholder("输入作品名称").fill("联网修改作品");
      await click(p, "保存");
      await text(p, "新建作品").waitFor();
      await until(
        async () =>
          (await rpc("opus/getCurrentLogin", {})).items[0]?.name ===
          "联网修改作品",
      );
      await p.reload();
      await text(p, "联网修改作品").waitFor();
      await p.getByPlaceholder("搜索作品名称").fill("不存在");
      await p.getByPlaceholder("搜索作品名称").press("Enter");
      await text(p, "联网修改作品").waitFor({ state: "hidden" });
      await p.getByPlaceholder("搜索作品名称").fill("联网修改作品");
      await p.getByPlaceholder("搜索作品名称").press("Enter");
      await text(p, "联网修改作品").waitFor();
      await p.locator(".more-btn").first().click();
      await click(p, "删除");
      await click(p, "确定");
      await until(
        async () => (await rpc("opus/getCurrentLogin", {})).total === 0,
      );
    });
    await run("package-edit-delete", kind, async (p) => {
      await go(p, "/home/package-manage", "新建套餐");
      await p.locator(".more-btn").first().click();
      await click(p, "编辑");
      await p.getByPlaceholder("输入套餐名称").fill("联网修改套餐");
      await click(p, "确定");
      await p.getByPlaceholder("输入套餐名称").waitFor({ state: "hidden" });
      await p.reload();
      await text(p, "联网修改套餐").waitFor();
      assert.equal(
        (await rpc("servicePackage/pageList", {})).items[0].name,
        "联网修改套餐",
      );
      await p.locator(".more-btn").first().click();
      await click(p, "删除");
      await click(p, "确定");
      await until(
        async () => (await rpc("servicePackage/pageList", {})).total === 0,
      );
    });
    await run("selection-remarks-delete-photo", kind, async (p) => {
      await go(p, "/home/select", "验收选片项目");
      await click(p, "验收选片项目");
      await text(p, "全部底片").waitFor();
      await settled(p);
      await p.getByPlaceholder("无", { exact: true }).fill("联网选片备注");
      await p.getByPlaceholder("无", { exact: true }).blur();
      await until(
        async () =>
          (await rpc("selectPhoto/getByIdV2", { id: 1 })).remarks ===
          "联网选片备注",
      );
      await go(p, "/home/select", "验收选片项目");
      await click(p, "验收选片项目");
      await text(p, "全部底片").waitFor();
      await settled(p);
      assert.equal(
        await p.getByPlaceholder("无", { exact: true }).inputValue(),
        "联网选片备注",
      );
      await click(p, "全选");
      await p
        .locator(".reset-checkbox")
        .filter({ visible: true })
        .first()
        .locator("..")
        .locator("div.cursor-pointer")
        .first()
        .click();
      await click(p, "确认");
      await until(
        async () =>
          (await rpc("selectPhoto/getByIdV2", { id: 1 })).oriPicTotal === 0,
      );
      assert.equal((await rpc("selectPhoto/pageListV2", {})).total, 1);
    });
    await run(
      "schedule-create-reload",
      kind,
      async (p) => {
        await go(p, "/home/schedule", "档期设置");
        await p.getByRole("button", { name: "添加档期", exact: true }).click();
        await p.getByPlaceholder("输入客户姓名").fill("联网档期客户");
        await click(p, "档期待定");
        await click(p, "确定");
        await until(
          async () => (await rpc("schedule/getScheduleTotal")).total === 1,
        );
        await p.reload();
        await text(p, "档期设置").waitFor();
        const row = (await rpc("schedule/list", { isPending: 1 }))[0];
        assert.equal(row.userCustomerInfos[0].name, "联网档期客户");
      },
      false,
    );
  }
  await run(
    "password-login",
    "folio",
    async (p) => {
      await click(p, "密码登录");
      await p.getByPlaceholder("输入手机号").fill("18800001104");
      await p.getByPlaceholder("输入密码").fill("desktop-qa-password");
      await click(p, "登录");
      await text(p, "主页模版").waitFor();
      assert.match(
        await p.evaluate(() => localStorage.getItem("LOGIN_TOKEN") || ""),
        /^[a-f0-9]{64}$/,
      );
    },
    false,
    false,
  );
  await run(
    "image-upload-save-reload",
    "folio",
    async (p) => {
      await go(p, "/home/work-manage", "新建作品");
      await click(p, "新建作品");
      await p.getByPlaceholder("输入作品名称").fill("联网图片作品");
      await click(p, "点击或拖拽图片/文件夹到此处上传");
      const chooser = p.waitForEvent("filechooser");
      await click(p, "选择照片");
      await (await chooser).setFiles(path.join(root, "reports/test-image.png"));
      await click(p, "立即上传");
      await text(p, "详情布局：单列").waitFor();
      await p.waitForFunction(() =>
        Array.from(document.images).some(
          (img) =>
            img.src.includes("/yingji/published/") && img.naturalWidth > 0,
        ),
      );
      await settled(p);
      await click(p, "保存");
      await text(p, "保存成功！").waitFor();
      await click(p, "退出");
      await text(p, "联网图片作品").waitFor();
      await p.reload();
      await text(p, "联网图片作品").waitFor();
      const works = await rpc("opus/getCurrentLogin", {});
      assert.equal(works.total, 1);
      const media = works.items[0].opusDetailsInfos[0].url;
      const image = await fetch(media);
      assert.equal(image.status, 200);
      assert((await rpc("capacity/getCurrentLogin")).usedStorage > 0);
      await p.waitForFunction(() =>
        Array.from(document.images).some(
          (img) =>
            img.src.includes("/yingji/published/") && img.naturalWidth > 0,
        ),
      );
    },
    false,
  );
} finally {
  report.passed =
    (process.env.FOLIO_FLOW_CASES ? report.checks.length>0 : report.checks.length === 12) &&
    report.checks.every((row: any) => row.passed);
  await writeFile(
    path.join(root, "reports/backend-fidelity/flows.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
  await new Promise<void>((resolve) => referenceServer.close(() => resolve()));
  await backend.close();
}
if (!report.passed) process.exitCode = 1;
