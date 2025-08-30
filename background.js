// Simple background script
let rules = [];

// Load rules on startup
chrome.storage.local.get('rules').then(data => {
  rules = data.rules || [];
});

// Listen for storage changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.rules) {
    rules = changes.rules.newValue || [];
    updateAllTabs();
  }
});

// Inject script into all tabs when rules change
async function updateAllTabs() {
  const tabs = await chrome.tabs.query({});
  tabs.forEach(tab => {
    if (tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('edge://')) {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: updateRules,
        args: [rules],
        world: 'MAIN'
      }).catch(() => {});
    }
  });
}

// Function to inject into pages
function updateRules(newRules) {
  window.gdRules = newRules;
}

// Inject fetch override on page load
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && !tab.url.startsWith('chrome://')) {
    chrome.scripting.executeScript({
      target: { tabId },
      func: injectFetchOverride,
      args: [rules],
      world: 'MAIN'
    }).catch(() => {});
  }
});

// Main injection function
function injectFetchOverride(initialRules) {
  if (window.gdInjected) return;
  window.gdInjected = true;
  window.gdRules = initialRules;
  
  const originalFetch = window.fetch;
  
  window.fetch = async function(...args) {
    const url = typeof args[0] === 'string' ? args[0] : args[0].url;
    
    // Find matching rule
    const rule = window.gdRules.find(r => 
      r.enabled && url.includes(r.url.replace(/\*/g, ''))
    );
    
    if (rule) {
      console.log('GD Override:', url);
      return new Response(rule.response, {
        status: rule.status || 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    return originalFetch.apply(this, args);
  };
}

// Handle messages
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GET_RULES') {
    sendResponse({ rules });
  }
});