(() => {
  let preference = 'system';
  try {
    const saved = localStorage.getItem('onefolio.theme');
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {}
  const theme = preference === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : preference;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
