(function () {
  'use strict';

  const themeSelect = document.getElementById('theme-select');
  const btnOpen = document.getElementById('btn-open-viewer');

  function getSystemDefault() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ayu' : 'github-theme';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeSelect.value = theme;
  }

  browser.storage.local.get('nbviewer-theme').then(data => {
    applyTheme(data['nbviewer-theme'] || getSystemDefault());
  });

  themeSelect.addEventListener('change', () => {
    const theme = themeSelect.value;
    applyTheme(theme);
    browser.storage.local.set({ 'nbviewer-theme': theme });
  });

  btnOpen.addEventListener('click', () => {
    browser.tabs.create({ url: browser.runtime.getURL('viewer/viewer.html') });
    window.close();
  });

  const linkAddons = document.getElementById('link-addons');
  if (linkAddons) {
    linkAddons.addEventListener('click', e => {
      e.preventDefault();
      browser.tabs.create({ url: 'about:addons' });
    });
  }
})();
