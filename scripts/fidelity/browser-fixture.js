// This file is read as source text by Playwright, not transpiled: addInitScript
// must not capture tsx/esbuild's generated function-name helpers.
window.__name = fn => fn;
localStorage.setItem('onefolio.mode', 'local');
window.__FIDELITY_REQUESTS__ = [];
window.__FIDELITY_FAILURES__ = [];
window.__FIDELITY_PENDING__ = 0;
if (window.__FIDELITY_LOGGED_IN__ !== false) localStorage.setItem('LOGIN_TOKEN', 'folio-fidelity-fixture');
else { localStorage.removeItem('LOGIN_TOKEN'); localStorage.setItem('yingji.session.disabled', '1'); }
localStorage.setItem('yingji.workspace.v1', JSON.stringify(window.__FIDELITY_SEED__));
localStorage.setItem('vipTipClosedDate', '2026-11-03');
if (window.__FIDELITY_ORIGINAL__) {
  const send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (...args) {
    window.__FIDELITY_PENDING__++;
    this.addEventListener('loadend', () => window.__FIDELITY_PENDING__--, { once: true });
    return send.apply(this, args);
  };
  const bridge = {
    on() {}, off() {}, send() {}, sendSync() {},
    async invoke(channel) {
      if (channel === 'platform') return 'darwin';
      if (channel === 'getAppVersion') return '0.1.0';
      if (channel === 'check-architecture') return { isCompatible: true, arch: 'arm64', systemArch: 'arm64' };
      if (channel === 'business:get-version') return '1.2.8';
      return null;
    },
    async setWindowSize() {}, async setLoginStatus() {}, async setUserContext() {},
    onMainError() { return () => {}; },
  };
  window.ipcRenderer = new Proxy(bridge, { get: (object, key) => object[key] ?? (() => {}) });
} else {
  let request;
  Object.defineProperty(window, '__YINGJI_LOCAL_REQUEST__', {
    configurable: true,
    get() { return request; },
    set(fn) {
      request = async (url, options) => {
        window.__FIDELITY_REQUESTS__.push({ url, options });
        window.__FIDELITY_PENDING__++;
        try {
          const reply = await fn(url, options);
          if (url.includes('/capacity/getCurrentLogin') && window.__FIDELITY_CAPACITY__) reply.data = { ...reply.data, ...window.__FIDELITY_CAPACITY__ };
          return reply;
        }
        catch (error) { window.__FIDELITY_FAILURES__.push({ url, message: String(error) }); throw error; }
        finally { window.__FIDELITY_PENDING__--; }
      };
    },
  });
}
