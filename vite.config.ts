import { defineConfig } from 'vite';
import {readFileSync} from 'node:fs';

const csp = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: http://127.0.0.1:* https://*.myqcloud.com https://image.toshow.cc; media-src 'self' data: blob: http://127.0.0.1:* https://*.myqcloud.com; font-src 'self' data:; connect-src 'self' blob: data: ws://127.0.0.1:1420 http://127.0.0.1:* https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com https://*.myqcloud.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'";
export default defineConfig({
  optimizeDeps: {include: ['@colorhythm/libraw-wasm']},
  define: {__APP_VERSION__: JSON.stringify(JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version)},
  server: { proxy: {'/api': {target: process.env.ONEFOLIO_API_TARGET || 'https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com', changeOrigin: true, rewrite: path => path.replace(/^\/api/, '')}}, port: 1420, strictPort: true, headers: { 'Content-Security-Policy': csp } },
  preview: { headers: { 'Content-Security-Policy': csp.replace(' ws://127.0.0.1:1420', '') } },
  clearScreen: false,
  build: { target: 'es2022' },
});
