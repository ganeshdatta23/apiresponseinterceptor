// Simple popup script
const elements = {
  apiUrl: document.getElementById('apiUrl'),
  responseData: document.getElementById('responseData'),
  statusCode: document.getElementById('statusCode'),
  ruleEnabled: document.getElementById('ruleEnabled'),
  saveRule: document.getElementById('saveRule'),
  rulesList: document.getElementById('rulesList'),
  ruleCount: document.getElementById('ruleCount'),
  jsonError: document.getElementById('jsonError')
};

// Save rule
async function saveRule() {
  const url = elements.apiUrl.value.trim();
  const response = elements.responseData.value.trim();
  
  if (!url || !response) {
    showError('Please enter URL and response');
    return;
  }
  
  try {
    JSON.parse(response); // Validate JSON
    
    const rules = await getRules();
    const newRule = {
      id: Date.now(),
      url,
      response,
      status: parseInt(elements.statusCode.value) || 200,
      enabled: elements.ruleEnabled.checked
    };
    
    // Replace existing or add new
    const existingIndex = rules.findIndex(r => r.url === url);
    if (existingIndex >= 0) {
      rules[existingIndex] = newRule;
    } else {
      rules.push(newRule);
    }
    
    await chrome.storage.local.set({ rules });
    showSuccess('Rule saved!');
    displayRules();
  } catch (e) {
    showError('Invalid JSON: ' + e.message);
  }
}

// Get rules from storage
async function getRules() {
  const data = await chrome.storage.local.get('rules');
  return data.rules || [];
}

// Display rules
async function displayRules() {
  const rules = await getRules();
  elements.ruleCount.textContent = rules.length;
  elements.rulesList.innerHTML = '';
  
  if (rules.length === 0) {
    elements.rulesList.innerHTML = '<p>No rules yet</p>';
    return;
  }
  
  rules.forEach((rule, index) => {
    const div = document.createElement('div');
    div.className = `rule-item ${rule.enabled ? 'enabled' : 'disabled'}`;
    div.innerHTML = `
      <div class="rule-header">
        <span class="rule-status">${rule.enabled ? '🟢' : '🔴'}</span>
        <span class="rule-url">${rule.url}</span>
        <div class="rule-controls">
          <button onclick="toggleRule(${index})">${rule.enabled ? '⏸️' : '▶️'}</button>
          <button onclick="editRule(${index})">✏️</button>
          <button onclick="deleteRule(${index})">🗑️</button>
        </div>
      </div>
      <div class="rule-details">Status: ${rule.status}</div>
    `;
    elements.rulesList.appendChild(div);
  });
}

// Toggle rule
async function toggleRule(index) {
  const rules = await getRules();
  rules[index].enabled = !rules[index].enabled;
  await chrome.storage.local.set({ rules });
  displayRules();
}

// Edit rule
async function editRule(index) {
  const rules = await getRules();
  const rule = rules[index];
  elements.apiUrl.value = rule.url;
  elements.responseData.value = rule.response;
  elements.statusCode.value = rule.status;
  elements.ruleEnabled.checked = rule.enabled;
}

// Delete rule
async function deleteRule(index) {
  if (confirm('Delete this rule?')) {
    const rules = await getRules();
    rules.splice(index, 1);
    await chrome.storage.local.set({ rules });
    displayRules();
  }
}

// Show error/success
function showError(msg) {
  elements.jsonError.textContent = msg;
  elements.jsonError.className = 'error-message';
}

function showSuccess(msg) {
  elements.jsonError.textContent = msg;
  elements.jsonError.className = 'success-message';
  setTimeout(() => elements.jsonError.textContent = '', 2000);
}

// Event listeners
elements.saveRule.addEventListener('click', saveRule);

// Make functions global for onclick handlers
window.toggleRule = toggleRule;
window.editRule = editRule;
window.deleteRule = deleteRule;

// Initialize
displayRules();