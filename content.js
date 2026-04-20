chrome.storage.local.get(['enabled'], (result) => {
  if (result.enabled) {
    document.body.classList.add('my-dark-mode');
  }
});