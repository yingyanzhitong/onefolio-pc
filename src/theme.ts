import './generated/theme-light.css';
import './theme.css';

type Theme = 'light' | 'dark';
type ThemePreference = Theme | 'system';
const preferenceKey = 'onefolio.theme';
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const hosts = new Set<HTMLElement>();
let preference: ThemePreference = 'system';

function parsePreference(value: string | null): ThemePreference {
  return value === 'light' || value === 'dark' ? value : 'system';
}
function renderSwitch(host: HTMLElement) {
  window.__ONEFOLIO_UI__.renderTheme(host, preference, selected => {
    try {localStorage.setItem(preferenceKey, selected);} catch {}
    applyPreference(selected);
  });
}
function applyTheme(theme: Theme) {
  document.documentElement.classList.add('theme-changing');
  document.documentElement.dataset.theme = theme;
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('theme-changing')));
  document.documentElement.style.colorScheme = theme;
  for (const host of hosts) {
    if (host.isConnected) renderSwitch(host);
    else {window.__ONEFOLIO_UI__.unmount(host); hosts.delete(host);}
  }
}
function applyPreference(selected: ThemePreference) {
  preference = selected;
  document.documentElement.dataset.themePreference = selected;
  applyTheme(selected === 'system' ? (systemTheme.matches ? 'dark' : 'light') : selected);
}
export function installTheme() {
  let selected: string | null = null;
  try {selected = localStorage.getItem(preferenceKey);} catch {}
  applyPreference(parsePreference(selected));
  const followSystem = () => {
    if (preference === 'system') applyPreference('system');
  };
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', followSystem);
  else systemTheme.addListener(followSystem);
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) applyPreference(parsePreference(event.newValue));
  });
}
export function mountThemeSwitch(host: HTMLElement | null) {
  if (!host) return;
  host.classList.add('theme-switch');
  hosts.add(host);
  renderSwitch(host);
  return () => {hosts.delete(host); window.__ONEFOLIO_UI__.unmount(host);};
}
