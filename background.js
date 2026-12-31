chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "save-local-video",
    title: "Save local video as...",
    contexts: ["video"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "save-local-video" && info.srcUrl) {
    chrome.downloads.download({
      url: info.srcUrl,
      saveAs: true
    });
  }
});
