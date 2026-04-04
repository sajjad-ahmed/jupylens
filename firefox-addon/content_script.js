(function () {
  'use strict';

  if (!location.pathname.toLowerCase().endsWith('.ipynb')) return;

  const raw = document.body.innerText || document.body.textContent || '';
  if (!raw.trim()) return;

  try {
    const nb = JSON.parse(raw);
    if (!nb.nbformat || !Array.isArray(nb.cells)) return;

    browser.storage.local.set({
      'nbviewer-autoload': raw,
      'nbviewer-autoload-name': decodeURIComponent(location.pathname.split('/').pop())
    }).then(() => {
      browser.runtime.sendMessage({ type: 'open-notebook' });
    });
  } catch {
    // not valid notebook JSON
  }
})();
