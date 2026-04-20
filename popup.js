document.getElementById('toggleBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // Only allow Google Sheets pages
  if (tab.url.includes("https://docs.google.com/spreadsheets/")) {
    chrome.storage.local.get(['enabled'], (result) => {
      const newState = !result.enabled;
      chrome.storage.local.set({ enabled: newState });

      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        function: (state) => {
          document.body.classList.toggle('my-dark-mode', state);
        },
        args: [newState]
      });
    });
  } else {
    console.warn("This extension only works on Google Sheets:", tab.url);
  }
});
