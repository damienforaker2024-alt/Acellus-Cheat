chrome.runtime.onInstalled.addListener(() => {
  console.log('Acellus Auto Answer extension installed');
      
  // Initialize default settings
  chrome.storage.sync.set({
    autoAnswerEnabled: false,
    answerDelay: 2000,
    debugMode: false
  });
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    chrome.storage.sync.get(['autoAnswerEnabled', 'answerDelay', 'debugMode'], (result) => {
      sendResponse(result);
    });
    return true;
  }
      
  if (request.action === 'updateSettings') {
    chrome.storage.sync.set(request.settings, () => {
      sendResponse({ success: true });
    });
    return true;
  }
      
  if (request.action === 'logActivity') {
    console.log(`[Acellus Auto Answer] ${request.message}`);
    if (request.data) {
      console.log(request.data);
    }
  }
});

// Listen for tab updates to inject content script if needed
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes('acellus.com')) {
    chrome.storage.sync.get(['autoAnswerEnabled'], (result) => {
      if (result.autoAnswerEnabled) {
        chrome.tabs.sendMessage(tabId, { action: 'startAutoAnswer' });
      }
    });
  }
});