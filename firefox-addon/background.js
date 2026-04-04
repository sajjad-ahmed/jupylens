(function () {
  'use strict';

  browser.runtime.onMessage.addListener((msg, sender) => {
    if (msg.type === 'open-notebook') {
      const viewerUrl = browser.runtime.getURL('viewer/viewer.html') + '?autoload=1';
      if (sender.tab) {
        browser.tabs.update(sender.tab.id, { url: viewerUrl });
      } else {
        browser.tabs.create({ url: viewerUrl });
      }
      return Promise.resolve({ ok: true });
    }
  });
})();
