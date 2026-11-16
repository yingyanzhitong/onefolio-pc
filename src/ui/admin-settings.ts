import {serverRequest} from '../adapters/server';

export function createAdminSettings(runtime: Record<string, any>) {
  const {h, ref, defineComponent, Button, Input, Form, FormItem, onUnmounted} = runtime;
  return defineComponent({
    name: 'AdminSettings',
    setup() {
      const draft = ref(''), saved = ref(''), version = ref(0), updatedAt = ref(null as number | null);
      const loading = ref(false), saving = ref(false), loaded = ref(false), error = ref(''), message = ref('');
      const controller = new AbortController();
      let disposed = false;
      onUnmounted(() => {disposed = true; controller.abort();});
      function apply(data: {webAppUrl: string; version: number; updatedAt: number | null}) {
        draft.value = saved.value = data.webAppUrl; version.value = data.version; updatedAt.value = data.updatedAt; loaded.value = true;
      }
      async function load() {
        if (loading.value || saving.value) return;
        loading.value = true; error.value = ''; message.value = '';
        try {
          const data = await serverRequest('/v1/admin/settings', {signal: controller.signal});
          if (!disposed) apply(data);
        } catch (failure) {if (!disposed) error.value = failure instanceof Error ? failure.message : '配置加载失败，请重试';}
        finally {if (!disposed) loading.value = false;}
      }
      async function save() {
        if (!loaded.value || loading.value || saving.value || draft.value.trim() === saved.value) return;
        saving.value = true; error.value = ''; message.value = '';
        try {
          const data = await serverRequest('/v1/admin/settings', {
            method: 'PATCH', data: {webAppUrl: draft.value.trim(), expectedVersion: version.value}, signal: controller.signal,
          });
          if (!disposed) {apply(data); message.value = 'Web后台地址已保存，小程序入口将使用新地址';}
        } catch (failure) {if (!disposed) error.value = failure instanceof Error ? failure.message : '保存失败，请重试';}
        finally {if (!disposed) saving.value = false;}
      }
      void load();
      return () => h('main', {class: 'admin-page', 'aria-busy': loading.value || saving.value}, [
        h('header', {class: 'admin-heading'}, [h('h1', '平台设置'),
          h(Button, {loading: loading.value, disabled: saving.value, onClick: load}, {default: () => '刷新'})]),
        h('section', {class: 'admin-settings-panel'}, [
          h('h2', 'Web后台入口'),
          h('p', {class: 'admin-muted'}, '统一设置小程序“Web端”和“在线选片”使用的电脑端地址。'),
          h(Form, {class: 'admin-settings-form', labelPosition: 'top', onSubmit: (event: Event) => {event.preventDefault(); void save();}}, {default: () => [
            h(FormItem, {label: 'Web后台地址'}, {default: () => h(Input, {
              modelValue: draft.value, 'onUpdate:modelValue': (value: string) => {draft.value = value; message.value = '';},
              maxlength: 2048, placeholder: 'https://folio-pc.one-folio.cloud/', 'aria-label': 'Web后台地址',
              disabled: loading.value || saving.value || !loaded.value,
            })}),
            h('p', {class: 'admin-muted'}, '请输入完整的 HTTPS 地址，修改后无需重新发布小程序。'),
            error.value && h('p', {class: 'admin-settings-error', role: 'alert'}, error.value),
            message.value && h('p', {class: 'admin-settings-success', role: 'status'}, message.value),
            updatedAt.value && h('p', {class: 'admin-muted'}, '最后更新：' + new Date(updatedAt.value * 1000).toLocaleString('zh-CN', {hour12: false})),
            h(Button, {type: 'primary', nativeType: 'submit', loading: saving.value,
              disabled: loading.value || !loaded.value || !draft.value.trim() || draft.value.trim() === saved.value}, {default: () => '保存地址'}),
          ]}),
        ]),
      ]);
    },
  });
}
