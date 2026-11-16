import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../src/adapters/server.ts', import.meta.url), 'utf8');
function apiBase(env: Record<string, unknown>, stored?: string, native = false, protocol = "https:") {
  const exports: any = {};
  const compiled = ts.transpileModule(source.replaceAll('import.meta.env', JSON.stringify(env)), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
  }).outputText;
  vm.runInNewContext(compiled, {
    exports,
    location: {protocol},
    window: native ? {__TAURI_INTERNALS__: {}} : {},
    localStorage: {getItem: (key: string) => key === 'onefolio.apiBase' ? stored : null},
    require: () => ({}),
  });
  return exports.apiBase;
}

test('网页和桌面默认使用备案后的正式API域名', () => {
  assert.equal(apiBase({}), 'https://folio.one-folio.cloud');
  assert.equal(apiBase({DEV: true}), 'https://folio.one-folio.cloud');
  assert.equal(apiBase({}, undefined, false, 'http:'), 'https://folio.one-folio.cloud');
  assert.equal(apiBase({}, undefined, true), 'https://folio.one-folio.cloud');
});

test('旧默认地址迁移至正式API域名，自定义地址和构建覆盖继续生效', () => {
  for (const old of ['http://43.142.59.122/', 'https://folio.xyyamsz.cn', 'https://api.one-folio.cloud/', 'https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com', '/api']) {
    assert.equal(apiBase({}, old), 'https://folio.one-folio.cloud');
    assert.equal(apiBase({}, old, true), 'https://folio.one-folio.cloud');
  }
  assert.equal(apiBase({VITE_API_BASE_URL: 'https://custom.test/'}, 'http://127.0.0.1:8788/'), 'http://127.0.0.1:8788');
  assert.equal(apiBase({VITE_API_BASE_URL: 'https://custom.test/'}), 'https://custom.test');
  assert.equal(apiBase({}, '/api'), 'https://folio.one-folio.cloud');
});
