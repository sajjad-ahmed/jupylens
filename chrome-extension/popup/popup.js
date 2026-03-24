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

  chrome.storage.local.get('nbviewer-theme', data => {
    applyTheme(data['nbviewer-theme'] || getSystemDefault());
  });

  themeSelect.addEventListener('change', () => {
    const theme = themeSelect.value;
    applyTheme(theme);
    chrome.storage.local.set({ 'nbviewer-theme': theme });
  });

  btnOpen.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('viewer/viewer.html') });
    window.close();
  });

  const linkExt = document.getElementById('link-extensions');
  if (linkExt) {
    linkExt.addEventListener('click', e => {
      e.preventDefault();
      chrome.tabs.create({ url: 'chrome://extensions' });
    });
  }
})();
