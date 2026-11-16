import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
function run(command, args, capture = false) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit' });
  if (result.error || result.status !== 0) {
    throw new Error(result.error?.message || result.stderr || `${command} 构建失败`);
  }
  return result.stdout?.trim();
}

try {
  const version = run('wasm-bindgen', ['--version'], true);
  if (version !== 'wasm-bindgen 0.2.130') throw new Error('wasm-bindgen 版本需为 0.2.130');
} catch {
  console.error('请先安装 WASM 工具链\nrustup target add wasm32-unknown-unknown\ncargo install wasm-bindgen-cli --version 0.2.130 --locked');
  process.exit(1);
}

run('cargo', ['build', '--manifest-path', 'crates/image-core/Cargo.toml', '--target', 'wasm32-unknown-unknown', '--release', '--locked']);
run('wasm-bindgen', [
  'crates/image-core/target/wasm32-unknown-unknown/release/onefolio_image_core.wasm',
  '--target', 'web', '--out-dir', 'src/generated/image-core', '--out-name', 'image_core',
]);
