chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'open-notebook') {
    const viewerUrl = chrome.runtime.getURL('viewer/viewer.html') + '?autoload=1';
    if (sender.tab) {
      chrome.tabs.update(sender.tab.id, { url: viewerUrl });
    } else {
      chrome.tabs.create({ url: viewerUrl });
    }
    sendResponse({ ok: true });
  }
  return true;
});
