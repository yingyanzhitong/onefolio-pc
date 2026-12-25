import {serverRequest} from '../adapters/server';

export interface MembershipQuote {
  product: {productId: string; plan: string; months: number};
  action: 'membership' | 'renew' | 'upgrade';
  totalFen: number;
  available: boolean;
  remainingMonths: number | null;
  expiresAt: number | null;
  currentMembership?: {plan: string; active: boolean; expiresAt: string | null};
}

interface MembershipCode {
  imageBase64: string;
  contentType: string;
  homeId: string;
  quote: MembershipQuote;
  baseline: {plan: string; expiresAt: string | null};
}

const products: Record<number, string> = {1: 'vip_air_12m', 2: 'vip_pro_12m', 3: 'vip_max_12m'};
const levels: Record<string, number> = {basic: 1, advanced: 2, professional: 3, team: 4};
export const membershipAmount = (fen: number) => `¥${(fen / 100).toFixed(2)}`;

export function createMembershipCheckout(runtime: Record<string, any>) {
  const {h, defineComponent, ref, onUnmounted, Button, MembershipPlans} = runtime;
  return defineComponent({
    name: 'MembershipCheckout',
    props: {list: Array, initialIndex: Number, currentLevel: Number, currentName: String, inactive: Boolean, expiry: String},
    emits: ['complete'],
    setup(props: Record<string, any>, {emit}: {emit: (name: string) => void}) {
      const selected = ref(props.initialIndex || 0);
      const quote = ref(null as MembershipQuote | null), loading = ref(false), error = ref('');
      const currentMembership = ref(null as MembershipQuote['currentMembership'] | null);
      const phase = ref('plans'), code = ref(null as MembershipCode | null), creatingCode = ref(false);
      const codeError = ref(''), pollError = ref('');
      let generation = 0, disposed = false, checking: number | null = null;
      let quoteRequest = new AbortController(), paymentRequest = new AbortController();
      let timer: ReturnType<typeof setTimeout> | undefined;
      const stopPayment = () => {
        paymentRequest.abort();
        paymentRequest = new AbortController();
        if (timer) clearTimeout(timer);
        timer = undefined;
        code.value = null;
      };
      async function loadQuote(index: number) {
        const plan = props.list[index];
        const membership = currentMembership.value;
        if (!plan || (membership ? membership.active && plan.id < levels[membership.plan] : !props.inactive && plan.id < props.currentLevel)) return;
        const current = ++generation;
        quoteRequest.abort(); quoteRequest = new AbortController();
        stopPayment(); phase.value = 'plans';
        selected.value = index; quote.value = null; error.value = ''; loading.value = true;
        try {
          const productId = plan.productId || products[plan.id];
          if (!productId) throw new Error('当前版本暂无可用的会员商品');
          const value = await serverRequest(`/v1/me/payment-quote?productId=${encodeURIComponent(productId)}`, {signal: quoteRequest.signal}) as MembershipQuote;
          if (disposed || current !== generation) return;
          if (value.product?.productId !== productId || !Number.isSafeInteger(value.totalFen) || value.totalFen < 0)
            throw new Error('会员报价无效，请重新获取');
          quote.value = value;
          if (value.currentMembership) currentMembership.value = value.currentMembership;
        } catch (failure) {
          if (!disposed && current === generation) error.value = failure instanceof Error ? failure.message : '报价获取失败';
        } finally {
          if (!disposed && current === generation) loading.value = false;
        }
      }
      async function poll() {
        if (checking === generation || !code.value || phase.value !== 'code' || disposed) return;
        if (timer) clearTimeout(timer);
        const current = generation, paymentCode = code.value;
        checking = current;
        try {
          const account = await serverRequest('/v1/me', {signal: paymentRequest.signal});
          if (disposed || current !== generation || phase.value !== 'code') return;
          const expiry = Date.parse(account.home?.membershipExpiresAt || '');
          const baselineExpiry = Date.parse(paymentCode.baseline.expiresAt || '') || 0;
          const updated = account.home?.id === paymentCode.homeId && account.plan === paymentCode.quote.product.plan
            && ![0, 5].includes(account.home?.memberStatus)
            && expiry > Date.now() && (paymentCode.quote.action === 'upgrade' ? account.plan !== paymentCode.baseline.plan
              : paymentCode.quote.action === 'renew' ? expiry > baselineExpiry : true);
          if (updated) {stopPayment(); emit('complete'); return;}
          pollError.value = '';
        } catch (failure) {
          if (!disposed && current === generation && phase.value === 'code') pollError.value = '会员状态查询失败，可重试查询';
        } finally {
          if (checking === current) checking = null;
          if (!disposed && current === generation && phase.value === 'code' && code.value) timer = setTimeout(() => void poll(), 3000);
        }
      }
      async function showCode() {
        if (creatingCode.value || loading.value || error.value || !quote.value?.available) return;
        const current = ++generation, confirmed = quote.value;
        stopPayment(); phase.value = 'code'; creatingCode.value = true;
        codeError.value = ''; pollError.value = '';
        try {
          const query = new URLSearchParams({productId: confirmed.product.productId, expectedTotalFen: String(confirmed.totalFen)});
          const value = await serverRequest(`/v1/me/membership-payment-code?${query}`, {signal: paymentRequest.signal}) as MembershipCode;
          if (disposed || current !== generation) return;
          if (value.quote?.product.productId !== confirmed.product.productId || value.quote.totalFen !== confirmed.totalFen || value.quote.action !== confirmed.action)
            throw new Error('套餐金额已变化，请返回重新确认差价');
          code.value = value;
          void poll();
        } catch (failure) {
          if (!disposed && current === generation) codeError.value = failure instanceof Error ? failure.message : '小程序码生成失败';
        } finally {
          if (!disposed && current === generation) creatingCode.value = false;
        }
      }
      const back = () => {creatingCode.value = false; void loadQuote(selected.value);};
      onUnmounted(() => {disposed = true; generation++; quoteRequest.abort(); stopPayment();});
      if (!props.inactive && props.list[selected.value]?.id < props.currentLevel) {
        selected.value = props.list.findIndex((plan: {id: number}) => plan.id >= props.currentLevel);
      }
      if (selected.value >= 0) void loadQuote(selected.value);
      else error.value = '当前版本暂无可续费或升级的套餐';
      return () => {
        const membership = currentMembership.value;
        const currentLevel = membership ? levels[membership.plan] : props.currentLevel;
        const currentName = props.list.find((plan: {id: number}) => plan.id === currentLevel)?.name || props.currentName;
        return phase.value === 'plans'
        ? h(MembershipPlans, {list: props.list, currentLevel, currentName,
          inactive: membership ? !membership.active : props.inactive,
          expiry: membership ? membership.expiresAt?.slice(0, 10) ?? '' : props.expiry,
          currentVipIndex: selected.value, quote: quote.value,
          quoteLoading: loading.value, quoteError: error.value,
          onSelectPlan: (index: number) => void loadQuote(index),
          onRetryQuote: () => void loadQuote(selected.value), onPay: () => void showCode(),
        })
        : h('section', {class: 'membership-wechat-payment'}, [
          h(Button, {text: true, onClick: back}, {default: () => '返回套餐对比'}),
          h('h2', quote.value?.action === 'upgrade' ? '微信扫码升级' : '微信扫码支付'),
          h('p', `${currentName || '当前版本'} → ${props.list[selected.value]?.name || ''}`),
          h('div', {class: 'membership-code-amount'}, [
            h('span', quote.value?.action === 'upgrade' ? '升级需补差价' : '应付金额'),
            h('strong', quote.value ? membershipAmount(quote.value.totalFen) : '—'),
          ]),
          h('div', {class: 'membership-code-frame'}, [code.value
            ? h('img', {src: `data:${code.value.contentType};base64,${code.value.imageBase64}`, alt: '微信小程序会员支付码', width: 224, height: 224,
              onError: () => {codeError.value = '小程序码加载失败，请重新生成'; code.value = null;}})
            : h('span', {role: codeError.value ? 'alert' : 'status'}, creatingCode.value ? '正在生成小程序码…' : codeError.value),
          ]),
          h('p', '使用微信扫一扫，在小程序中确认并支付'),
          codeError.value && h(Button, {onClick: () => void showCode()}, {default: () => '重新生成小程序码'}),
          code.value && h('p', {role: 'status'}, pollError.value || '等待小程序支付完成'),
          code.value && h(Button, {text: true, onClick: () => void poll()}, {default: () => '我已支付，刷新状态'}),
        ]);
      };
    },
  });
}
