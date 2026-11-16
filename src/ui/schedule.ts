import type {Row} from '../local/repository';
import {normalizeSchedule, schedulePayload, scheduleStatuses, scheduleStatus, scheduleTime,
  scheduleTimeSlots, scheduleContactRoles} from '../domain/schedule';
import {randomId} from '../id';

export function createScheduleComponents(runtime: Record<string, any>) {
  const {h, defineComponent, ref, computed, Button, Dialog, Input, Form, FormItem,
    Select, Option, DatePicker, TimePicker, Switch, Image} = runtime;
  const request = (action: string, data: Row = {}) => window.__YINGJI_LOCAL_REQUEST__(
    '/schedule/' + action, {method: 'POST', data},
  );
  const today = () => {
    const day = new Date();
    return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  };
  const message = (error: unknown) => (error as Error).message || '操作失败，请重试';
  function section(title: string, children: any[]) {
    return h('section', {class: 'schedule-form-section'}, [h('h3', null, title), ...children]);
  }
  function field(label: string, child: any, required = false) {
    return h(FormItem, {label, required}, {default: () => child});
  }
  function select(value: any, options: Row[], update: (value: any) => void, props: Row = {}) {
    return h(Select, {modelValue: value, placeholder: '请选择', 'onUpdate:modelValue': update, ...props}, {
      default: () => options.map(option => h(Option, {
        key: String(option.value), label: option.label, value: option.value,
      })),
    });
  }
  function photos(urls: string[], remove?: (index: number) => void) {
    return h('div', {class: 'schedule-remark-images'}, urls.map((url, index) => h('div', {
      class: 'schedule-remark-image', key: url,
    }, [
      h(Image, {src: url, fit: 'cover', previewSrcList: urls, initialIndex: index, previewTeleported: true, zIndex: 4000}),
      remove && h(Button, {size: 'small', onClick: () => remove(index), 'aria-label': `删除备注图片${index + 1}`}, {default: () => '移除'}),
    ])));
  }
  function canWrite() {
    const access = runtime.permissions();
    if (!access.hasPermission(access.PermissionCodes.SCHEDULE_ONLINE_C)) return true;
    access.checkSubAccountPermission();
    return false;
  }
  function canSeePhone() {
    const access = runtime.permissions();
    return !access.hasPermission(access.PermissionCodes.CUSTOMER_MANAGE_NOT_C);
  }

  const Editor = defineComponent({
    name: 'ScheduleEditor',
    props: {visible: Boolean},
    emits: ['close', 'refresh'],
    setup(props: {visible: boolean}, {emit, expose}: any) {
      const store = runtime.useStore();
      const row = ref(normalizeSchedule({startTime: today() + ' 12:00:00', timeSlot: 'noon'}));
      const saving = ref(false), uploading = ref(false), error = ref(''), uploadProgress = ref('');
      const fileInput = ref(null), managingTypes = ref(false), choosingCustomer = ref(false);
      const blocked = computed(() => row.value.status === 'blocked');
      const busy = computed(() => saving.value || uploading.value);
      const patch = (change: Row) => Object.assign(row.value, change);
      function textInput(key: string, placeholder: string, maxlength: number, extra: Row = {}) {
        return h(Input, {
          modelValue: row.value[key], 'onUpdate:modelValue': (value: string) => patch({[key]: value}),
          placeholder, maxlength, ...extra,
        });
      }
      function startTime(day: string, time = row.value.startTime.slice(11, 16) || '12:00') {
        patch({startTime: day ? `${day} ${time}:00` : ''});
      }
      function changeStatus(status: string) {
        patch({status});
        if (status === 'blocked') patch({isPending: 0, startTime: row.value.startTime || today() + ' 12:00:00'});
      }
      function chooseCustomers(selected: Row[]) {
        const [primary, ...others] = selected;
        if (!primary) return;
        const contacts = [...row.value.contacts];
        const keys = new Set(contacts.map((contact: Row) => `${contact.name}\n${contact.phone}`));
        for (const customer of others) {
          const key = `${customer.name}\n${customer.phone || ''}`;
          if (!keys.has(key)) {
            contacts.push({role: '其它', name: customer.name || '', phone: customer.phone || ''});
            keys.add(key);
          }
        }
        patch({customerName: primary.name || '', phone: primary.phone || '', contacts});
        choosingCustomer.value = false;
      }
      async function save() {
        if (busy.value || !canWrite()) return;
        error.value = '';
        try {
          const start = row.value.startTime;
          const data = schedulePayload({...row.value, startTime: start && start.length === 10 ? start + ' 12:00:00' : start});
          saving.value = true;
          await request(row.value.id == null ? 'add' : 'editV2', {...data, ...(row.value.id == null ? {} : {id: row.value.id})});
          emit('refresh');
          emit('close');
          runtime.Message({message: '档期已保存', type: 'success'});
        } catch (reason) {error.value = message(reason);}
        finally {saving.value = false;}
      }
      async function upload(event: Event) {
        const input = event.target as HTMLInputElement;
        const files = Array.from(input.files || []);
        input.value = '';
        if (busy.value || !files.length || !canWrite()) return;
        error.value = '';
        uploading.value = true;
        try {
          if ([0, 5].includes(runtime.useUserStore().vipInfo)) throw new Error('上传备注图片为VIP特权，请开通VIP后使用');
          const selected = files.slice(0, Math.max(0, 9 - row.value.remarkImages.length));
          for (const file of selected) {
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('备注图片支持 JPG、PNG、WebP');
            if (file.size > 20 * 1024 ** 2) throw new Error('备注图片单张不能超过 20 MB');
            const result = await new window.__YINGJI_COS__().uploadFile({
              Key: `/schedule/${randomId()}.${file.name.split('.').pop()}`, Body: file,
              onProgress: (progress: {percent: number}) => {
                uploadProgress.value = `${file.name} ${Math.floor(progress.percent * 100)}%`;
              },
            });
            row.value.remarkImages.push(result.Location);
          }
        } catch (reason) {error.value = message(reason);}
        finally {uploading.value = false; uploadProgress.value = '';}
      }
      expose({
        form: row,
        modifyForm: () => {row.value = normalizeSchedule(JSON.parse(JSON.stringify(store.schedule)));},
      });
      return () => h(Dialog, {
        visible: props.visible, className: 'w-[660px] schedule-dialog', hideClose: busy.value,
        onClose: () => emit('close'),
      }, {
        title: () => row.value.id == null ? '添加档期' : '编辑档期',
        default: () => [
          h(Form, {labelPosition: 'top', disabled: busy.value, class: 'schedule-form'}, {default: () => [
            section('档期安排', [
              field('档期状态', h(runtime.ChoiceBar, {
                modelValue: row.value.status, options: scheduleStatuses, label: '档期状态',
                'onUpdate:modelValue': changeStatus,
              })),
              h('div', {class: 'schedule-form-grid'}, [
                field('日期', h(DatePicker, {
                  type: 'date', modelValue: row.value.startTime.slice(0, 10), valueFormat: 'YYYY-MM-DD',
                  placeholder: '选择日期', disabled: Boolean(row.value.isPending),
                  'onUpdate:modelValue': (day: string) => startTime(day),
                }), !row.value.isPending),
                !blocked.value && field('日期待定', h(Switch, {
                  modelValue: row.value.isPending, activeValue: 1, inactiveValue: 0,
                  'onUpdate:modelValue': (isPending: number) => patch({isPending}),
                })),
                !blocked.value && field('时段', select(row.value.timeSlot, scheduleTimeSlots, timeSlot => patch({timeSlot}))),
                !blocked.value && field('开始时间', h(TimePicker, {
                  modelValue: row.value.startTime.slice(11, 16) || '12:00', format: 'HH:mm', valueFormat: 'HH:mm',
                  disabled: Boolean(row.value.isPending), clearable: false,
                  'onUpdate:modelValue': (time: string) => startTime(row.value.startTime.slice(0, 10) || today(), time),
                })),
              ]),
              row.value.status === 'reserved' && field('预留天数', h(Input, {
                type: 'number', modelValue: row.value.reservedDays, min: 1, max: 365, step: 1,
                'onUpdate:modelValue': (value: string) => patch({reservedDays: Number(value)}),
              })),
            ]),
            !blocked.value && section('业务信息', [
              h('div', {class: 'schedule-form-grid'}, [
                field('档期分类', select(row.value.typeId, [
                  {label: '未选择', value: ''},
                  ...store.typeList.map((type: Row) => ({label: type.name, value: type.id})),
                  ...(row.value.typeId && !store.typeList.some((type: Row) => String(type.id) === String(row.value.typeId))
                    ? [{label: row.value.typeName || '原分类', value: row.value.typeId}] : []),
                ], typeId => patch({typeId, typeName: store.typeList.find((type: Row) => String(type.id) === String(typeId))?.name || ''}))),
                field('服务套餐', select(row.value.servicePackageId, [
                  {label: '未选择', value: ''},
                  ...store.packageListAll.map((item: Row) => ({label: item.name, value: item.id})),
                ], servicePackageId => {
                  const item = store.packageListAll.find((value: Row) => String(value.id) === String(servicePackageId));
                  patch({servicePackageId, servicePackageName: item?.name || '', ...(item?.amount == null ? {} : {amount: item.amount})});
                })),
                field('公司', textInput('company', '输入公司名称', 200)),
                field('地点', textInput('servicePlace', '输入服务地点', 200, {onInput: () => patch({lat: '', lon: ''})})),
              ]),
              h(Button, {link: true, type: 'primary', onClick: () => {managingTypes.value = true;}}, {default: () => '管理档期分类'}),
            ]),
            !blocked.value && section('联系人', [
              h(Button, {link: true, type: 'primary', onClick: () => {
                if (canSeePhone()) choosingCustomer.value = true;
                else runtime.permissions().checkSubAccountPermission();
              }}, {default: () => '选择已有客户'}),
              h('div', {class: 'schedule-form-grid'}, [
                field('联系人', textInput('customerName', '输入联系人姓名', 100), row.value.status === 'confirmed'),
                field('电话', textInput('phone', '输入电话号码', 20)),
              ]),
              ...row.value.contacts.map((contact: Row, index: number) => h('div', {class: 'schedule-contact-row', key: index}, [
                select(contact.role, scheduleContactRoles.map(role => ({label: role, value: role})), role => {contact.role = role;}, {'aria-label': `联系人${index + 1}角色`}),
                h(Input, {modelValue: contact.name, maxlength: 100, placeholder: '姓名', 'aria-label': `联系人${index + 1}姓名`, 'onUpdate:modelValue': (name: string) => {contact.name = name;}}),
                h(Input, {modelValue: contact.phone, maxlength: 20, placeholder: '电话', 'aria-label': `联系人${index + 1}电话`, 'onUpdate:modelValue': (phone: string) => {contact.phone = phone;}}),
                h(Button, {text: true, type: 'danger', onClick: () => row.value.contacts.splice(index, 1), 'aria-label': `移除联系人${index + 1}`}, {default: () => '移除'}),
              ])),
              h(Button, {disabled: row.value.contacts.length >= 20, onClick: () => row.value.contacts.push({role: '其它', name: '', phone: ''})}, {default: () => '添加联系人'}),
            ]),
            !blocked.value && section('款项', [
              h('div', {class: 'schedule-form-grid'}, ['amount', 'paidAmount'].map((key, index) => field(['总价', '已付金额'][index], h(Input, {
                type: 'number', modelValue: row.value[key], min: 0, max: 1e9, step: '0.01',
                'aria-label': ['总价', '已付金额'][index], 'onUpdate:modelValue': (value: string) => patch({[key]: Number(value)}),
              })))),
              field('已结清', h(Switch, {
                modelValue: row.value.isSettle, activeValue: 1, inactiveValue: 0,
                'onUpdate:modelValue': (isSettle: number) => patch({isSettle}),
              })),
              h('p', {class: 'schedule-muted'}, `未付金额 ¥${(row.value.isSettle ? 0 : Math.max(0, row.value.amount - row.value.paidAmount)).toFixed(2)}`),
            ]),
            section('备注', [
              field('备注信息', textInput('remark', '输入档期备注', 10000, {type: 'textarea', rows: 3, showWordLimit: true})),
              photos(row.value.remarkImages, index => row.value.remarkImages.splice(index, 1)),
              h('input', {type: 'file', multiple: true, accept: 'image/jpeg,image/png,image/webp', ref: fileInput, style: {display: 'none'}, onChange: upload}),
              h(Button, {disabled: row.value.remarkImages.length >= 9 || busy.value, loading: uploading.value, onClick: () => fileInput.value?.click()}, {default: () => '上传备注图片'}),
              h('p', {class: 'schedule-muted', role: 'status'}, uploadProgress.value || '最多 9 张，单张不超过 20 MB'),
            ]),
          ]}),
          error.value && h('p', {class: 'schedule-form-error', role: 'alert'}, error.value),
          h('div', {class: 'schedule-dialog-footer'}, [
            h(Button, {disabled: busy.value, onClick: () => emit('close')}, {default: () => '取消'}),
            h(Button, {type: 'primary', loading: saving.value, disabled: uploading.value, onClick: save}, {default: () => '保存档期'}),
          ]),
          managingTypes.value && h(runtime.TypeManager, {visible: true, onClose: () => {managingTypes.value = false; void store.setScheduleType();}}),
          choosingCustomer.value && h(runtime.CustomerPicker, {visible: true, selectedIds: [], orderDialogVisible: props.visible,
            onClose: () => {choosingCustomer.value = false;}, onSelectCustomer: chooseCustomers,
          }),
        ],
      });
    },
  });

  const Detail = defineComponent({
    name: 'ScheduleDetail', props: {visible: Boolean}, emits: ['close', 'openEdit', 'refresh'],
    setup(props: {visible: boolean}, {emit}: any) {
      const store = runtime.useStore();
      const row = computed(() => normalizeSchedule(store.schedule));
      const busy = ref(false), error = ref('');
      function entry(label: string, value: any) {
        return h('div', {class: 'schedule-detail-entry'}, [h('dt', null, label), h('dd', null, value || '未填写')]);
      }
      async function update(change: Row, prompt: string) {
        if (busy.value || !canWrite()) return;
        busy.value = true; error.value = '';
        try {
          if (!await runtime.confirm({title: '档期', message: prompt})) return;
          const response = await request('editV2', {...schedulePayload({...row.value, ...change}), id: row.value.id});
          store.setSchedule(response.data); emit('refresh');
        } catch (reason) {if (reason !== false) error.value = message(reason);}
        finally {busy.value = false;}
      }
      async function remove() {
        if (busy.value || !canWrite()) return;
        busy.value = true; error.value = '';
        try {
          if (!await runtime.confirm({title: '删除档期', message: '确认删除这条档期？', confirmButtonText: '删除'})) return;
          await request('remove', {id: row.value.id}); emit('refresh'); emit('close');
        } catch (reason) {if (reason !== false) error.value = message(reason);}
        finally {busy.value = false;}
      }
      async function copy() {
        try {
          const value = row.value;
          await navigator.clipboard.writeText([
            scheduleStatus(value).label, value.isPending ? '日期待定' : `${value.startTime.slice(0, 10)} ${scheduleTime(value)}`,
            value.typeName, value.servicePackageName, value.company, value.servicePlace,
            [value.customerName, canSeePhone() && value.phone].filter(Boolean).join(' '),
            ...value.contacts.map((contact: Row) => [contact.role, contact.name, canSeePhone() && contact.phone].filter(Boolean).join(' ')),
            value.status === 'blocked' ? '' : `总价 ¥${value.amount}，已付 ¥${value.isSettle ? value.amount : value.paidAmount}`,
            value.remark,
          ].filter(Boolean).join('\n'));
          runtime.Message({message: '档期已复制', type: 'success'});
        } catch (reason) {error.value = message(reason);}
      }
      return () => {
        const value = row.value, blocked = value.status === 'blocked';
        return h(Dialog, {visible: props.visible, className: 'w-[600px] schedule-dialog', hideClose: busy.value, onClose: () => emit('close')}, {
          title: () => '档期详情', default: () => [
            h('div', {class: 'schedule-detail-heading'}, [
              h('span', {class: `schedule-status schedule-status-${value.status}`}, scheduleStatus(value).label),
              h('strong', null, value.isPending ? '日期待定' : value.startTime.slice(0, 10)),
              !value.isPending && h('span', null, scheduleTime(value)),
            ]),
            h('dl', {class: 'schedule-detail-grid'}, [
              value.status === 'reserved' && entry('预留天数', `${value.reservedDays} 天`),
              !blocked && [entry('档期分类', value.typeName), entry('服务套餐', value.servicePackageName),
                entry('公司', value.company), entry('地点', value.servicePlace), entry('联系人', value.customerName), canSeePhone() && entry('电话', value.phone),
                ...value.contacts.map((contact: Row) => entry(contact.role, [contact.name, canSeePhone() && contact.phone].filter(Boolean).join('　'))),
                entry('总价', `¥${value.amount.toFixed(2)}`), entry('已付金额', `¥${(value.isSettle ? value.amount : value.paidAmount).toFixed(2)}`),
                entry('未付金额', `¥${(value.isSettle ? 0 : value.unpaidAmount).toFixed(2)}`), entry('结清状态', value.isSettle ? '已结清' : '未结清')],
            ]),
            section('备注', [h('p', {class: 'schedule-detail-remark'}, value.remark || '未填写'), photos(value.remarkImages)]),
            error.value && h('p', {class: 'schedule-form-error', role: 'alert'}, error.value),
            h('div', {class: 'schedule-detail-actions'}, [
              value.status === 'reserved' && h(Button, {type: 'primary', disabled: busy.value, onClick: () => update({status: 'confirmed'}, '将这条预留档期确认为已定订单？')}, {default: () => '确定订单'}),
              !blocked && !value.isSettle && h(Button, {disabled: busy.value, onClick: () => update({isSettle: 1}, '确认档期款项已全部结清？')}, {default: () => '标记已结清'}),
              h(Button, {onClick: copy}, {default: () => '复制档期'}),
            ]),
            h('div', {class: 'schedule-dialog-footer'}, [
              h(Button, {type: 'danger', plain: true, disabled: busy.value, onClick: remove}, {default: () => '删除档期'}),
              h(Button, {type: 'primary', disabled: busy.value, onClick: () => {if (canWrite()) emit('openEdit');}}, {default: () => '编辑档期'}),
            ]),
          ],
        });
      };
    },
  });
  return {Editor, Detail};
}
