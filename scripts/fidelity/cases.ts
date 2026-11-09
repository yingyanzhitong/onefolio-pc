import type { Page } from 'playwright';

export type Case = { id: string; route: string; marker?: string; placeholder?: string; afterMarker?: string; afterPlaceholder?: string; populated?: boolean; loggedIn?: boolean; sizes?: number[]; act?: (page: Page) => Promise<void> };
const click = (text: string) => async (page: Page) => { await page.getByText(text, { exact: true }).first().click(); };
export const cases: Case[] = [
  { id: 'home-empty', route: '/home/home-manage', marker: '主页模版', sizes: [1442, 1280] },
  { id: 'work-empty', route: '/home/work-manage', marker: '新建作品', sizes: [1442, 1280] },
  { id: 'package-empty', route: '/home/package-manage', marker: '新建套餐', sizes: [1442, 1280] },
  { id: 'customer-empty', route: '/home/customer-manage', marker: '新建客户', sizes: [1442, 1280] },
  { id: 'schedule-empty', route: '/home/schedule', marker: '档期设置', sizes: [1442, 1280] },
  { id: 'schedule-settings', route: '/home/schedule', marker: '档期设置', act: click('档期设置'), afterMarker: '指定开放星期' },
  { id: 'schedule-orders', route: '/home/schedule/order', marker: '客户名称' },
  { id: 'selection-empty', route: '/home/select', marker: '新建项目', sizes: [1442, 1280] },
  { id: 'front-screen', route: '/home/front-screen', marker: '打开网址', sizes: [1442, 1280] },
  { id: 'new-work', route: '/newWorks', placeholder: '输入作品名称' },
  { id: 'work-settings', route: '/home/work-manage', marker: '新建作品', act: click('作品设置'), afterMarker: '作品水印' },
  { id: 'new-customer', route: '/home/customer-manage', marker: '新建客户', act: click('新建客户'), afterPlaceholder: '输入客户姓名' },
  { id: 'customer-validation', route: '/home/customer-manage', marker: '新建客户', act: async p => { await click('新建客户')(p); await p.getByPlaceholder('输入客户姓名').waitFor(); await click('保存')(p); await p.locator('.el-form-item__error').first().waitFor(); } },
  { id: 'new-package', route: '/home/package-manage', marker: '新建套餐', act: click('新建套餐'), afterPlaceholder: '输入套餐名称' },
  { id: 'new-selection', route: '/home/select', marker: '新建项目', act: click('新建项目'), afterPlaceholder: '输入项目名称' },
  { id: 'new-schedule', route: '/home/schedule', marker: '档期设置', act: click('添加档期'), afterPlaceholder: '输入客户姓名' },
  { id: 'home-layout', route: '/home/home-manage', marker: '主页模版', act: click('作品布局'), afterMarker: '作品列表布局' },
  { id: 'home-brand', route: '/home/home-manage', marker: '主页模版', act: click('品牌介绍'), afterPlaceholder: '请输入标题' },
  { id: 'home-menu', route: '/home/home-manage', marker: '主页模版', act: click('导航菜单'), afterMarker: '已启用菜单' },
  { id: 'work-populated', route: '/home/work-manage', marker: '验收婚礼作品', populated: true, sizes: [1442, 1280] },
  { id: 'package-populated', route: '/home/package-manage', marker: '验收领证套餐', populated: true },
  { id: 'customer-populated', route: '/home/customer-manage', marker: '验收客户', populated: true },
  { id: 'customer-detail', route: '/home/customer-manage/detail/1', marker: '客户资料', populated: true },
  { id: 'selection-populated', route: '/home/select', marker: '验收选片项目', populated: true },
  { id: 'selection-detail', route: '/home/select', marker: '验收选片项目', populated: true, sizes: [1442, 1280], act: click('验收选片项目'), afterMarker: '全部底片' },
  { id: 'edit-work', route: '/newWorks?type=edit&id=1', placeholder: '输入作品名称', populated: true },
  { id: 'login-quick', route: '/login', marker: '登录/注册', loggedIn: false, sizes: [480] },
  { id: 'login-password', route: '/login', marker: '登录/注册', loggedIn: false, sizes: [480], act: click('密码登录'), afterPlaceholder: '输入密码' },
];
