(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-theme-choice]');
  const storageKey = 'mydos-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
  }

  let saved = null;
  try {
    saved = localStorage.getItem(storageKey);
  } catch (e) {}

  const initial = saved === 'light' || saved === 'dark'
    ? saved
    : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  applyTheme(initial);

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      const theme = button.dataset.themeChoice;
      applyTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch (e) {}
    });
  });
})();
