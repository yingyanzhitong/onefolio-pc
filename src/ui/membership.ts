import './membership.css';
import {membershipAmount, type MembershipQuote} from './membership-checkout';

interface MembershipPrice {
  id: string | number;
  timeUnit: number;
  price: number | string;
}

interface MembershipPermission {
  name: string;
  note?: string;
  desc1?: string;
  desc2?: string;
}

interface MembershipPlan {
  id: number;
  name: string;
  notesVo?: Record<string, string>;
  htMemberLevelPriceInfos: MembershipPrice[];
  classifyPermissions?: {name: string; content: MembershipPermission[]}[];
}

export function createMembershipPlans(runtime: Record<string, any>) {
  const {h, defineComponent, Button} = runtime;
  const featureMark = (supported: boolean) => h('svg', {
    class: ['membership-feature-mark', supported ? 'is-supported' : 'is-unsupported'],
    viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false',
  }, [h('path', {
    d: supported ? 'M4 12l5 5L20 6' : 'M5 5l14 14M19 5L5 19',
    stroke: 'currentColor', 'stroke-width': supported ? 3 : 1.8,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  })]);
  return defineComponent({
    name: 'MembershipPlans',
    props: {
      list: Array,
      currentVipIndex: Number,
      quote: Object,
      quoteLoading: Boolean,
      quoteError: String,
      currentLevel: Number,
      currentName: String,
      inactive: Boolean,
      expiry: String,
    },
    emits: ['selectPlan', 'retryQuote', 'pay'],
    setup(props: Record<string, any>, {emit}: {emit: (name: string, ...args: any[]) => void}) {
      return () => {
        const plans = props.list as MembershipPlan[];
        const selected = plans[props.currentVipIndex];
        const quote = props.quote as MembershipQuote | null;
        const upgrading = quote ? quote.action === 'upgrade' : !props.inactive && selected?.id > props.currentLevel;
        const groups = plans[0]?.classifyPermissions || [];
        const current = plans.find(plan => plan.id === props.currentLevel);
        const planHeaders = plans.map((plan, index) => {
          const price = plan.htMemberLevelPriceInfos.find(item => item.timeUnit === 0) || plan.htMemberLevelPriceInfos[0];
          const isSelected = index === props.currentVipIndex;
          const isCurrent = !props.inactive && plan.id === props.currentLevel;
          const downgrade = !props.inactive && plan.id < props.currentLevel;
          return h('th', {scope: 'col', key: plan.id, class: ['membership-plan-heading', {'is-selected': isSelected}]}, [
            h('div', {class: 'membership-plan-name'}, [h('h2', plan.name),
              isCurrent && h('span', {class: 'membership-current'}, '使用中')]),
            h('p', {class: 'membership-audience'}, plan.notesVo?.note1 || ''),
            h('div', {class: 'membership-plan-price'}, [
              h('strong', price ? `¥${price.price}` : '暂无报价'),
              price && h('span', price.timeUnit === 0 ? '/ 年' : '首月'),
            ]),
            h(Button, {type: isSelected ? 'primary' : 'default', disabled: !price || downgrade,
              'aria-label': `选择${plan.name}`, 'aria-pressed': String(isSelected),
              onClick: () => emit('selectPlan', index, plan)}, {default: () => downgrade ? '不可降级' : isSelected ? isCurrent ? '当前版本' : '已选择' : `选择${plan.name}`}),
          ]);
        });
        const featureRows = groups.flatMap(group => [
          h('tr', {key: group.name, class: 'membership-feature-group'}, [
            h('th', {colspan: plans.length + 1, scope: 'colgroup'}, group.name),
          ]),
          ...group.content.map(permission => h('tr', {key: group.name + permission.name}, [
            h('th', {scope: 'row', title: permission.note || undefined}, permission.name),
            ...plans.map((plan, index) => {
              const value = plan.classifyPermissions?.find(item => item.name === group.name)?.content.find(item => item.name === permission.name);
              const unavailable = !value?.desc1 || value.desc1 === '打叉';
              return h('td', {key: plan.id, class: {'is-selected': index === props.currentVipIndex, 'is-unavailable': unavailable},
                'aria-label': unavailable ? '不支持' : value.desc1 === '打勾' ? '支持' : undefined}, [
                unavailable || value.desc1 === '打勾' ? featureMark(!unavailable) : h('span', value.desc1),
                value?.desc2 && h('small', value.desc2),
              ]);
            }),
          ])),
        ]);
        const desktopSupport = plans.map(plan => Object.values(plan.notesVo || {}).includes('电脑大屏展示'));
        if (groups.length && desktopSupport.some(Boolean) && !groups.some(group => group.content.some(item => item.name === '电脑大屏展示'))) {
          featureRows.push(h('tr', [
            h('th', {scope: 'row'}, '电脑大屏展示'),
            ...plans.map((plan, index) => h('td', {key: plan.id, class: {'is-selected': index === props.currentVipIndex},
              'aria-label': desktopSupport[index] ? '支持' : '不支持'}, featureMark(desktopSupport[index]))),
          ]));
        }
        if (!groups.length) featureRows.push(h('tr', [
          h('th', {scope: 'row'}, '套餐权益'),
          ...plans.map(plan => h('td', {key: plan.id}, [h('ul', {class: 'membership-benefits'},
            Object.entries(plan.notesVo || {}).filter(([key, value]) => key !== 'note1' && value)
              .map(([key, value]) => h('li', {key}, value.replaceAll(';', ' '))))])),
        ]));
        return h('section', {class: 'membership-plans'}, [
          h('div', {class: 'membership-account'}, props.inactive ? '选择会员套餐' : [
            h('span', '当前版本'), h('strong', current?.name || props.currentName || '会员'),
            props.expiry === '' ? h('span', '长期有效')
              : /^\d{4}-\d{2}-\d{2}$/.test(props.expiry) && h('span', `有效期至 ${props.expiry}`),
          ]),
          h('p', {class: 'membership-scroll-hint'}, '左右滑动对比套餐'),
          h('div', {class: 'membership-comparison', tabindex: 0, role: 'region', 'aria-label': '会员套餐权益对比'}, [
            h('table', {class: 'membership-table', 'aria-label': '会员价格与功能权益对比'}, [
              h('thead', [h('tr', [h('th', {scope: 'col', class: 'membership-features-heading'}, '功能权益'), ...planHeaders])]),
              h('tbody', featureRows),
            ]),
          ]),
          h('footer', {class: 'membership-checkout'}, [
            h('div', {class: 'membership-checkout-options'}, [
              props.quoteLoading && h('p', {class: 'membership-payment-status', role: 'status'}, upgrading ? '正在计算升级差价…' : '正在获取会员报价…'),
              props.quoteError && h('div', {class: 'membership-quote-error', role: 'alert'}, [
                h('span', props.quoteError),
                h(Button, {text: true, onClick: () => emit('retryQuote')}, {default: () => '重新获取报价'}),
              ]),
              quote?.action === 'upgrade' && h('div', {class: 'membership-upgrade-summary'}, [
                h('strong', `${current?.name || props.currentName || '当前版本'} → ${selected?.name || ''}`),
                h('p', `按剩余${quote.remainingMonths}个自然月补差价，升级后沿用原到期日。`),
              ]),
              quote && !quote.available && h('p', {class: 'membership-payment-status', role: 'status'}, '微信小程序支付暂未开放'),
              quote?.available && h('p', {class: 'membership-payment-status'}, '微信扫码后，在小程序中确认并支付'),
            ]),
            h('div', {class: 'membership-checkout-action'}, [
              h('div', {class: 'membership-total', 'aria-live': 'polite'}, [
                h('span', upgrading ? '升级需补差价' : `${selected?.name || ''} · 12个月`),
                h('strong', quote && !props.quoteLoading ? membershipAmount(quote.totalFen) : '—'),
              ]),
              h(Button, {type: 'primary', disabled: props.quoteLoading || Boolean(props.quoteError) || !quote?.available,
                onClick: () => emit('pay')}, {default: () => upgrading ? '立即升级' : quote?.action === 'renew' ? '立即续费' : '立即支付'}),
            ]),
          ]),
        ]);
      };
    },
  });
}
