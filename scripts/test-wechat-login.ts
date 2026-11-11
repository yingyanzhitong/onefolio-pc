import { chromium } from "playwright";
import assert from "node:assert/strict";
import { writeFile, mkdir } from "node:fs/promises";
import { startDesktopFixture } from "../../onefolio/backend/test/desktop-fixture.mjs";
import { workspace } from "./fidelity/fixtures";

const backend = await startDesktopFixture({ wechat: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const output = new URL("../reports/wechat-login/", import.meta.url);
await mkdir(output, { recursive: true });
const report: any = {
  provider: "simulated WeChat responses; real HTTP routes, PostgreSQL and Redis",
  checks: [],
  passed: false,
};
const base = process.env.FOLIO_TEST_URL || "http://127.0.0.1:1432";
async function api(path: string, data: unknown = {}, authenticated = false) {
  const response = await fetch(backend.url + path, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(authenticated ? { authorization: "Bearer " + backend.token } : {}),
    },
    body: JSON.stringify(data),
  });
  assert.equal(response.status, 200, await response.clone().text());
  return response.json();
}
async function run(id: string, act: (page: any, ticket: any) => Promise<void>) {
  await backend.seed(workspace(false));
  const context = await browser.newContext({
    viewport: { width: 1442, height: 900 },
  });
  await context.addInitScript(
    ({ url }) => {
      localStorage.setItem("onefolio.mode", "server");
      localStorage.setItem("onefolio.apiBase", url);
      localStorage.removeItem("LOGIN_TOKEN");
    },
    { url: backend.url },
  );
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const result: any = { id, passed: false };
  try {
    const created = page.waitForResponse(
      (response) => response.url() === backend.url + "/v1/auth/desktop-wechat" && response.status() === 201,
    );
    await page.goto(base + "/#/login");
    const ticket = await (await created).json();
    assert.equal(ticket.verificationCode, undefined);
    assert.equal(await page.locator('.wechat-verification').count(), 0);
    await page.locator(".wechat-code img").waitFor({ state: "visible" });
    assert.equal(await page.locator('input, .wechat-login-entry, .wechat-back').count(), 0);
    assert.equal(await page.locator('.web-workspace-launcher, .local-panel').count(), 0);
    assert.equal(await page.getByText('主账号', {exact: true}).count(), 0);
    if (id === 'scan-confirm-login') {
      for (const viewport of [{width: 1920, height: 1080}, {width: 1280, height: 800}, {width: 480, height: 630}, {width: 320, height: 640}]) {
        await page.setViewportSize(viewport);
        const code = await page.locator('.wechat-code').boundingBox();
        const auth = await page.locator('.login-auth').boundingBox();
        assert(code && auth && code.width <= 256 && Math.abs(code.x + code.width / 2 - auth.x - auth.width / 2) < 2);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.screenshot({path: new URL(`login-${viewport.width}.png`, output).pathname});
      }
      await page.setViewportSize({width: 1442, height: 900});
      await page.getByRole('button', {name: '用户条款', exact: true}).click();
      await page.locator('.wechat-legal-dialog').waitFor();
      await page.getByRole('button', {name: '关闭', exact: true}).click();
    }
    await act(page, ticket);
    assert.deepEqual(errors, []);
    result.passed = true;
  } catch (error) {
    result.error = String(error);
    result.text = await page.locator("body").innerText();
  }
  result.errors = errors;
  await page.screenshot({ path: new URL(id + ".png", output).pathname });
  report.checks.push(result);
  console.log(result.passed ? "PASS " + id : "FAIL " + id + " " + result.error);
  await context.close();
}
try {
  await run("scan-confirm-login", async (page, ticket) => {
    const anonymous = await fetch(backend.url + `/v1/auth/desktop-wechat/${ticket.id}/confirm`, {
      method: "POST", headers: {"content-type": "application/json"},
      body: JSON.stringify({approve: true, agreementAccepted: true}),
    });
    assert.equal(anonymous.status, 401);
    const publicInfo = await api(`/v1/auth/desktop-wechat/${ticket.id}/scan`);
    assert.equal(publicInfo.verificationCode, undefined);
    await page
      .getByText("已扫码，请在手机上确认登录", { exact: true })
      .waitFor();
    await page.screenshot({
      path: new URL("awaiting-phone-confirmation.png", output).pathname,
    });
    await api(
      `/v1/auth/desktop-wechat/${ticket.id}/confirm`,
      {
        approve: true,
        agreementAccepted: true,
      },
      true,
    );
    await page.getByText("主页模版", { exact: true }).waitFor();
    const token = await page.evaluate(() =>
      localStorage.getItem("LOGIN_TOKEN"),
    );
    assert.match(token, /^[a-f0-9]{64}$/);
    assert.notEqual(token, backend.token);
    const me = await fetch(backend.url + "/v1/me", {
      headers: { authorization: "Bearer " + token },
    });
    assert.equal(me.status, 200);
    assert.equal((await me.json()).home.id, "demo");
    assert.equal(
      (await backend.db.prepare("SELECT count(*) n FROM tenants").first()).n,
      1,
    );
  });
  await run("deny-refresh-back", async (page, ticket) => {
    await api(`/v1/auth/desktop-wechat/${ticket.id}/deny`);
    await page
      .getByText("手机已取消登录，请重新生成二维码", { exact: true })
      .waitFor();
    const created = page.waitForResponse(
      (response) =>
        response.url() === backend.url + "/v1/auth/desktop-wechat" &&
        response.status() === 201,
    );
    await page
      .getByRole("button", { name: "刷新二维码", exact: true })
      .click();
    const fresh = await (await created).json();
    assert.notEqual(fresh.id, ticket.id);
    await page.evaluate(() => {location.hash = '#/newWorks';});
    await page.locator('.wechat-login-panel').waitFor({state: 'detached'});
    for (let index = 0; index < 30; index++) {
      if (
        (
          await backend.state.get('desktop-login',fresh.id)
        ).status === "cancelled"
      )
        break;
      await page.waitForTimeout(100);
    }
    assert.equal(
      (
        await backend.state.get('desktop-login',fresh.id)
      ).status,
      "cancelled",
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem("LOGIN_TOKEN")),
      null,
    );
  });
  await run("expired-code", async (page, ticket) => {
    const old=await backend.state.get('desktop-login',ticket.id);
    await backend.state.put('desktop-login',ticket.id,{...old,expires_at:0},60);
    await page.getByText(/登录码已过期|二维码已过期/).waitFor();
    assert.equal(
      await page.evaluate(() => localStorage.getItem("LOGIN_TOKEN")),
      null,
    );
  });
} finally {
  report.passed =
    report.checks.length === 3 &&
    report.checks.every((item: any) => item.passed);
  await writeFile(
    new URL("verification.json", output),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
  await backend.close();
}
if (!report.passed) process.exitCode = 1;
