import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const initialScript = readFileSync(new URL('../public/theme-init.js', import.meta.url), 'utf8');
const moduleScript = ts.transpileModule(readFileSync(new URL('../src/theme.ts', import.meta.url), 'utf8'), {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
}).outputText;
function setup(dark: boolean, saved?: string, legacy = false, blockedStorage = false) {
  const storage = new Map(saved ? [['onefolio.theme', saved]] : []);
  const root = {dataset: {} as Record<string, string>, style: {} as Record<string, string>, classList: {add() {}, remove() {}}};
  const listeners = new Map<string, (event: any) => void>();
  let mediaListener = () => {};
  let selected = '';
  let select = (_value: string) => {};
  const media = {
    matches: dark,
    ...(legacy ? {addListener: (listener: () => void) => {mediaListener = listener;}}
      : {addEventListener: (_name: string, listener: () => void) => {mediaListener = listener;}}),
  };
  const exports: any = {};
  const context = vm.createContext({
    exports, require() {}, document: {documentElement: root}, requestAnimationFrame: (callback: () => void) => callback(),
    localStorage: {
      getItem(key: string) {if (blockedStorage) throw new Error('blocked'); return storage.get(key) ?? null;},
      setItem(key: string, value: string) {if (blockedStorage) throw new Error('blocked'); storage.set(key, value);},
    },
    window: {
      matchMedia: () => media,
      addEventListener: (name: string, listener: (event: any) => void) => listeners.set(name, listener),
      __ONEFOLIO_UI__: {
        renderTheme(_host: unknown, value: string, onChange: (value: string) => void) {selected = value; select = onChange;},
        unmount() {},
      },
    },
  });
  vm.runInContext(initialScript, context);
  vm.runInContext(moduleScript, context);
  return {
    root, storage,
    start() {exports.installTheme(); exports.mountThemeSwitch({isConnected: true, classList: {add() {}}});},
    selected: () => selected,
    select(value: string) {select(value);},
    system(value: boolean) {media.matches = value; mediaListener();},
    sync(value: string | null, key: string | null = 'onefolio.theme') {
      if (value === null) storage.delete('onefolio.theme'); else storage.set('onefolio.theme', value);
      listeners.get('storage')!({key, newValue: value});
    },
  };
}

test('首次绘制与初始化跟随系统亮暗，系统切换时持续同步', () => {
  for (const dark of [false, true]) {
    const s = setup(dark);
    assert.equal(s.root.dataset.theme, dark ? 'dark' : 'light');
    s.start();
    assert.equal(s.selected(), 'system');
    assert.equal(s.storage.has('onefolio.theme'), false);
    s.system(!dark);
    assert.equal(s.root.dataset.theme, dark ? 'light' : 'dark');
    assert.equal(s.selected(), 'system');
  }
});

test('手动选择优先并持久保存，重新选择跟随系统立即采用当前系统主题', () => {
  const s = setup(true, 'light');
  assert.equal(s.root.dataset.theme, 'light');
  s.start();
  s.system(false);
  s.system(true);
  assert.equal(s.root.dataset.theme, 'light');
  assert.equal(s.selected(), 'light');
  s.select('dark');
  assert.equal(s.storage.get('onefolio.theme'), 'dark');
  s.system(false);
  assert.equal(s.root.dataset.theme, 'dark');
  s.select('system');
  assert.equal(s.storage.get('onefolio.theme'), 'system');
  assert.equal(s.root.dataset.theme, 'light');
  assert.equal(setup(true, 'dark').root.dataset.theme, 'dark');
  assert.equal(setup(false, 'system').root.dataset.theme, 'light');
});

test('跨标签同步手动与系统选项，删除偏好或清空存储后恢复跟随系统', () => {
  const s = setup(true);
  s.start();
  s.sync('light');
  s.system(false);
  s.system(true);
  assert.equal(s.root.dataset.theme, 'light');
  s.sync('system');
  assert.equal(s.root.dataset.theme, 'dark');
  s.system(false);
  assert.equal(s.root.dataset.theme, 'light');
  s.sync('dark');
  s.sync(null);
  assert.equal(s.selected(), 'system');
  s.sync('dark');
  s.sync(null, null);
  assert.equal(s.selected(), 'system');
});

test('兼容旧 WebKit 监听接口及浏览器禁用本地存储的情况', () => {
  const s = setup(true, undefined, true, true);
  s.start();
  s.system(false);
  assert.equal(s.root.dataset.theme, 'light');
  s.select('dark');
  s.system(false);
  assert.equal(s.root.dataset.theme, 'dark');
});
