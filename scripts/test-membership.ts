import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {desktopMembershipPlans} from '../../onefolio/backend/src/desktop-membership';
import {workspace, capacityFixture} from './fidelity/fixtures';

const base = process.env.FOLIO_TEST_URL || 'http://127.0.0.1:1432';
const output = 'reports/membership-comparison';
await mkdir(output, {recursive: true});
const bootstrap = await readFile('scripts/fidelity/browser-fixture.js', 'utf8');
const imageBase64 = (await readFile('reports/test-image.png')).toString('base64');
const browser = await chromium.launch({channel: 'chrome', headless: true});
const checks: Record<string, unknown>[] = [];
try {
  for (const viewport of [{width: 1442, height: 900}, {width: 1100, height: 800},
    {width: 640, height: 700}, {width: 420, height: 600}, {width: 1280, height: 450}]) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({viewport});
      await context.addInitScript({content: `window.__FIDELITY_SEED__=${JSON.stringify(workspace(true))};
        window.__FIDELITY_CAPACITY__=${JSON.stringify(capacityFixture)};${bootstrap}
        localStorage.setItem('onefolio.theme',${JSON.stringify(theme)});
        window.__MEMBERSHIP_TEST__={catalog:${JSON.stringify(desktopMembershipPlans)},mode:'ok',available:true,quoteMode:'ok',codeMode:'ok',completed:false,requests:[]};
        const descriptor=Object.getOwnPropertyDescriptor(window,'__YINGJI_LOCAL_REQUEST__');
        Object.defineProperty(window,'__YINGJI_LOCAL_REQUEST__',{
          configurable:true,get:descriptor.get,
          set(fn){descriptor.set(async(url,options)=>{
            const state=window.__MEMBERSHIP_TEST__;
            state.requests.push(url);
            if(url.includes('member/homeV2')){
              if(state.mode==='error')throw new Error('套餐目录暂不可用');
              if(state.mode==='loading')await new Promise(resolve=>{window.__MEMBERSHIP_RESOLVE__=resolve;});
              return {code:200,data:state.mode==='empty'?[]:state.catalog};
            }
            if(url.includes('config/getSupportPayMethod'))return {code:200,data:[]};
            if(url.includes('home/homeChild1'))return {code:200,data:{memberStatus:state.completed?4:state.memberStatus??3,dueDays:365,duePopShow:0,
              memberInfo:{memberLevelId:state.completed?3:2,status:1,startTime:'2026-11-08',endTime:'2027-11-08',htMemberLevelInfo:{name:state.completed?'专业版':'高级版'}},
              allPageView:0,todayPageView:0,todayVisitorCount:0,totalVisitorCount:0}};
            if(url.includes('/pay/'))throw new Error('支付未开放时不能调用支付接口');
            return fn(url,options);
          });}
        });`});
      await context.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (['http:', 'https:'].includes(url.protocol) && url.origin !== base) return route.abort();
        if (!url.pathname.startsWith('/api/v1/me')) return route.continue();
        const state = await page.evaluate(() => (window as any).__MEMBERSHIP_TEST__);
        const productId = url.searchParams.get('productId') || 'vip_max_12m';
        const inactive = !state.completed && [1, 5].includes(state.memberStatus);
        const professional = productId === 'vip_max_12m';
        const quote = {product: {productId, plan: professional ? 'professional' : 'advanced', months: 12},
          action: inactive ? 'membership' : professional && !state.completed ? 'upgrade' : 'renew', totalFen: inactive ? professional ? 49900 : 32900 : professional ? state.completed ? 49900 : 17000 : 32900,
          currentMembership: {plan: state.completed ? 'professional' : 'advanced', active: !inactive, expiresAt: '2027-11-08'},
          available: state.available, remainingMonths: 12, expiresAt: Date.parse('2027-11-08') / 1000};
        if (url.pathname === '/api/v1/me/payment-quote') {
          if (state.quoteMode === 'error') return route.fulfill({status: 503, json: {error: {message: '报价暂不可用'}}});
          if (state.slowQuote && !professional) await new Promise(resolve => setTimeout(resolve, 400));
          return route.fulfill({json: quote});
        }
        if (url.pathname === '/api/v1/me/membership-payment-code') {
          assert.equal(Number(url.searchParams.get('expectedTotalFen')), quote.totalFen);
          if (state.codeMode === 'error') return route.fulfill({status: 503, json: {error: {message: '小程序码暂不可用'}}});
          return route.fulfill({json: {imageBase64, contentType: 'image/png', homeId: 'membership-test', quote,
            baseline: {plan: 'advanced', expiresAt: '2027-11-08'}}});
        }
        if (url.pathname === '/api/v1/me') return route.fulfill({json: {
          plan: state.completed ? 'professional' : 'advanced', home: {id: 'membership-test', membershipExpiresAt: '2027-11-08', memberStatus: state.completed ? 3 : inactive ? 0 : 2},
        }});
        return route.fulfill({status: 404, json: {error: {message: '测试接口不存在'}}});
      });
      const page = await context.newPage();
      page.setDefaultTimeout(10000);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + '/#/home/home-manage');
      await page.waitForFunction(() => window.__YINGJI_READY__);
      const trigger = page.locator('.account-membership');
      await trigger.click();
      const dialog = page.getByRole('dialog', {name: '会员套餐', exact: true});
      await dialog.getByRole('table').waitFor();
      await page.waitForTimeout(350);
      assert.equal(await dialog.locator('.membership-plan-heading').count(), desktopMembershipPlans.length);
      assert.equal(await dialog.locator('.membership-account strong').innerText(), '高级版');
      assert.equal(await dialog.getByText('使用中', {exact: true}).count(), 1);
      assert.equal(await dialog.getByText('查看版本对比 >', {exact: true}).count(), 0);
      for (const [index, plan] of desktopMembershipPlans.entries()) {
        const header = dialog.locator('.membership-plan-heading').nth(index);
        assert.equal(await header.getByRole('heading', {name: plan.name, exact: true}).count(), 1);
        assert.equal(await header.locator('.membership-plan-price strong').innerText(), `¥${plan.htMemberLevelPriceInfos[0].price}`);
        const select = header.getByRole('button', {name: `选择${plan.name}`, exact: true});
        if (plan.id < 2) {assert(await select.isDisabled()); assert.equal(await select.innerText(), '不可降级'); continue;}
        await select.click();
        assert.equal(await header.getByRole('button').getAttribute('aria-pressed'), 'true');
        await page.waitForFunction(price => document.querySelector('.membership-total strong')?.textContent === `¥${price}`, plan.id === 3 ? '170.00' : '329.00');
      }
      const storage = dialog.getByRole('row').filter({has: page.getByRole('rowheader', {name: '存储空间', exact: true})});
      assert.deepEqual(await storage.getByRole('cell').allTextContents(), ['20G', '40G', '60G']);
      assert.equal(await dialog.getByRole('rowheader', {name: '电脑大屏展示', exact: true}).count(), 1);
      await dialog.getByText('升级需补差价', {exact: true}).waitFor();
      assert.equal(await dialog.locator('.membership-total strong').innerText(), '¥170.00');
      assert(await dialog.getByRole('button', {name: '立即升级', exact: true}).isEnabled());
      const geometry = await dialog.locator('.membership-dialog').boundingBox();
      assert(geometry && geometry.x >= 0 && geometry.y >= 0 && geometry.x + geometry.width <= viewport.width && geometry.y + geometry.height <= viewport.height);
      const footer = await dialog.locator('.membership-checkout').boundingBox();
      assert(footer && footer.y + footer.height <= geometry.y + geometry.height - 12, '结算区完整显示在弹窗内');
      assert.equal(await dialog.locator('.el-dialog__body').evaluate(element => element.scrollWidth > element.clientWidth), false, '横向滚动只发生在套餐对比区域');
      const headingTop = await dialog.locator('.membership-plan-heading').first().evaluate(element => element.getBoundingClientRect().top);
      await dialog.locator('.membership-comparison').evaluate(element => {element.scrollTop = element.scrollHeight;});
      const scrolledTop = await dialog.locator('.membership-plan-heading').first().evaluate(element => element.getBoundingClientRect().top);
      await dialog.screenshot({path: `${output}/${theme}-${viewport.width}-${viewport.height}-scrolled.png`});
      assert(Math.abs(headingTop - scrolledTop) <= 1, '滚动权益时套餐标题与价格保持可见 ' + JSON.stringify({headingTop, scrolledTop}));
      await dialog.locator('.membership-comparison').evaluate(element => {element.scrollTop = 0; element.scrollLeft = 0;});
      await dialog.screenshot({path: `${output}/${theme}-${viewport.width}-${viewport.height}.png`});
      await page.keyboard.press('Escape');
      await dialog.waitFor({state: 'hidden'});
      await trigger.click();
      await dialog.getByRole('table').waitFor();
      await dialog.locator('.el-dialog__headerbtn').click();
      await dialog.waitFor({state: 'hidden'});
      assert.deepEqual(errors, []);
      assert.equal(await page.evaluate(() => (window as any).__MEMBERSHIP_TEST__.requests.some((url: string) => url.includes('/pay/'))), false);
      if (viewport.width === 1442) {
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.mode = 'error';});
        await trigger.click();
        await dialog.getByRole('alert').getByText('套餐目录暂不可用', {exact: true}).waitFor();
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.mode = 'empty';});
        await dialog.getByRole('button', {name: '重新加载', exact: true}).click();
        await dialog.getByText('暂无可用套餐', {exact: true}).waitFor();
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.mode = 'loading';});
        await dialog.getByRole('button', {name: '重新加载', exact: true}).click();
        await dialog.getByText('正在加载会员套餐…', {exact: true}).waitFor();
        await page.waitForFunction(() => !!(window as any).__MEMBERSHIP_RESOLVE__);
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.mode = 'ok'; (window as any).__MEMBERSHIP_RESOLVE__();});
        await dialog.getByRole('table').waitFor();
        await page.keyboard.press('Escape');
        await dialog.waitFor({state: 'hidden'});
        for (const memberStatus of [1, 5]) {
          await page.evaluate(status => {const state = (window as any).__MEMBERSHIP_TEST__; state.memberStatus = status; state.completed = false;}, memberStatus);
          await trigger.click();
          await dialog.getByRole('table').waitFor();
          assert.equal(await dialog.getByText('使用中', {exact: true}).count(), 0);
          await dialog.getByText('选择会员套餐', {exact: true}).waitFor();
          await dialog.getByRole('button', {name: '选择专业版', exact: true}).click();
          await page.waitForFunction(() => document.querySelector('.membership-total strong')?.textContent === '¥499.00');
          assert(await dialog.getByRole('button', {name: '立即支付', exact: true}).isEnabled());
          if (memberStatus === 1) {
            await dialog.getByRole('button', {name: '立即支付', exact: true}).click();
            await dialog.getByAltText('微信小程序会员支付码').waitFor();
            await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.completed = true;});
            await dialog.getByRole('button', {name: '我已支付，刷新状态', exact: true}).click();
          } else await page.keyboard.press('Escape');
          await dialog.waitFor({state: 'hidden'});
        }
      }
      if (viewport.width === 1442) {
        await page.evaluate(() => {const state = (window as any).__MEMBERSHIP_TEST__; state.memberStatus = 3; state.available = false;});
        await trigger.click();
        await page.waitForFunction(() => document.querySelector('.membership-total strong')?.textContent === '¥170.00');
        await dialog.getByText('微信小程序支付暂未开放', {exact: true}).waitFor();
        assert(await dialog.getByRole('button', {name: '立即升级', exact: true}).isDisabled());
        await page.keyboard.press('Escape');
        await dialog.waitFor({state: 'hidden'});
        await page.evaluate(() => {const state = (window as any).__MEMBERSHIP_TEST__; state.available = true; state.quoteMode = 'error';});
        await trigger.click();
        await dialog.getByRole('alert').getByText('报价暂不可用', {exact: true}).waitFor();
        assert.equal(await dialog.locator('.membership-total strong').innerText(), '—');
        assert(await dialog.getByRole('button', {name: '立即升级', exact: true}).isDisabled());
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.quoteMode = 'ok';});
        await dialog.getByRole('button', {name: '重新获取报价', exact: true}).click();
        await page.waitForFunction(() => document.querySelector('.membership-total strong')?.textContent === '¥170.00');
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.slowQuote = true;});
        await dialog.getByRole('button', {name: '选择高级版', exact: true}).click();
        await dialog.getByRole('button', {name: '选择专业版', exact: true}).click();
        await page.waitForTimeout(500);
        assert.equal(await dialog.locator('.membership-total strong').innerText(), '¥170.00', '旧报价不能覆盖新选择');
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.codeMode = 'error';});
        await dialog.getByRole('button', {name: '立即升级', exact: true}).click();
        await dialog.getByRole('alert').getByText('小程序码暂不可用', {exact: true}).waitFor();
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.codeMode = 'ok';});
        await dialog.getByRole('button', {name: '重新生成小程序码', exact: true}).click();
        const code = dialog.getByAltText('微信小程序会员支付码');
        await code.waitFor();
        assert(await code.evaluate(element => (element as HTMLImageElement).naturalWidth > 0));
        assert.equal(await dialog.locator('.membership-code-amount strong').innerText(), '¥170.00');
        await dialog.screenshot({path: `${output}/wechat-payment-${theme}.png`});
        await dialog.getByRole('button', {name: '返回套餐对比', exact: true}).click();
        await page.waitForFunction(() => document.querySelector('.membership-total strong')?.textContent === '¥170.00');
        await dialog.getByRole('button', {name: '立即升级', exact: true}).click();
        await code.waitFor();
        await page.evaluate(() => {(window as any).__MEMBERSHIP_TEST__.completed = true;});
        await dialog.getByRole('button', {name: '我已支付，刷新状态', exact: true}).click();
        await dialog.waitFor({state: 'hidden'});
        await trigger.click();
        await dialog.getByRole('table').waitFor();
        assert.equal(await dialog.locator('.membership-account strong').innerText(), '专业版');
        assert(await dialog.getByRole('button', {name: '选择高级版', exact: true}).isDisabled());
        await page.keyboard.press('Escape');
        await dialog.waitFor({state: 'hidden'});
      }
      assert.deepEqual(errors, []);
      checks.push({viewport, theme, passed: true, geometry, errors});
      await context.close();
    }
  }
  console.log(`${checks.length} 组会员套餐平铺对比、价格切换、滚动与关闭检查通过`);
} finally {
  await writeFile(`${output}/verification.json`, JSON.stringify({passed: checks.length === 10,
    scope: '真实界面，套餐目录沿用现有后端源数据，其余接口使用隔离响应，外部请求被阻断', checks}, null, 2));
  await browser.close();
}
