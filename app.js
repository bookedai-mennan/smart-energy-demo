// ============================================
// Smart Energy Platform Router - Demo JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const newChatBtn = document.getElementById('newChatBtn');
  
  const messageInput = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatContainer = document.getElementById('chatContainer');
  const welcomeScreen = document.getElementById('welcomeScreen');
  const messagesContainer = document.getElementById('messages');
  
  // Modals
  const platformModal = document.getElementById('platformModal');
  const salesforceModal = document.getElementById('salesforceModal');
  const slackModal = document.getElementById('slackModal');
  
  // viewPlatformsBtn is now disabled
  const salesforceBtn = document.getElementById('salesforceBtn');
  const slackBtn = document.getElementById('slackBtn');
  
  const closePlatformModal = document.getElementById('closePlatformModal');
  const closeSalesforceModal = document.getElementById('closeSalesforceModal');
  const closeSlackModal = document.getElementById('closeSlackModal');
  
  const platformsGrid = document.getElementById('platformsGrid');
  
  // Quick Actions
  const quickActions = document.querySelectorAll('.quick-action');
  const actionItems = document.querySelectorAll('.action-item');

  // ============================================
  // Platform Data
  // ============================================
  
  const platforms = [
    { name: 'Salesforce', abbr: 'SF', category: 'CRM', color: '#00A1E0' },
    { name: 'Slack', abbr: 'SL', category: 'Operations', color: '#611f69' },
    { name: 'SAP', abbr: 'SAP', category: 'Finance', color: '#0070F2' },
    { name: 'Oracle', abbr: 'OC', category: 'Finance', color: '#F80000' },
    { name: 'ServiceNow', abbr: 'SN', category: 'Operations', color: '#62D84E' },
    { name: 'Snowflake', abbr: 'SF', category: 'Analytics', color: '#29B5E8' },
    { name: 'Tableau', abbr: 'TB', category: 'Analytics', color: '#E97627' },
    { name: 'Power BI', abbr: 'PB', category: 'Analytics', color: '#F2C811' },
    { name: 'AWS', abbr: 'AWS', category: 'IoT', color: '#FF9900' },
    { name: 'Azure', abbr: 'AZ', category: 'IoT', color: '#0078D4' },
    { name: 'Google Cloud', abbr: 'GC', category: 'Analytics', color: '#4285F4' },
    { name: 'Workday', abbr: 'WD', category: 'Operations', color: '#0062E3' },
    { name: 'HubSpot', abbr: 'HS', category: 'CRM', color: '#FF7A59' },
    { name: 'Zendesk', abbr: 'ZD', category: 'CRM', color: '#03363D' },
    { name: 'Jira', abbr: 'JR', category: 'Operations', color: '#0052CC' },
    { name: 'Confluence', abbr: 'CF', category: 'Operations', color: '#172B4D' },
    { name: 'MongoDB', abbr: 'MG', category: 'Analytics', color: '#00ED64' },
    { name: 'Elastic', abbr: 'ES', category: 'Analytics', color: '#FEC514' },
    { name: 'Kafka', abbr: 'KF', category: 'Operations', color: '#231F20' },
    { name: 'Redis', abbr: 'RD', category: 'Analytics', color: '#DC382D' },
    { name: 'NetSuite', abbr: 'NS', category: 'Finance', color: '#1A1919' },
    { name: 'QuickBooks', abbr: 'QB', category: 'Finance', color: '#2CA01C' },
    { name: 'Stripe', abbr: 'ST', category: 'Finance', color: '#635BFF' },
    { name: 'Twilio', abbr: 'TW', category: 'Operations', color: '#F22F46' },
    { name: 'SendGrid', abbr: 'SG', category: 'Operations', color: '#1A82E2' },
    { name: 'Datadog', abbr: 'DD', category: 'Operations', color: '#632CA6' },
    { name: 'Splunk', abbr: 'SP', category: 'Analytics', color: '#000000' },
    { name: 'PagerDuty', abbr: 'PD', category: 'Operations', color: '#06AC38' },
    { name: 'SCADA', abbr: 'SC', category: 'IoT', color: '#F5B731' },
    { name: 'GridWatch', abbr: 'GW', category: 'IoT', color: '#F5B731' },
    { name: 'MeterFlow', abbr: 'MF', category: 'IoT', color: '#F5B731' },
    { name: 'EnergyOS', abbr: 'EO', category: 'Operations', color: '#101828' },
    { name: 'PowerSync', abbr: 'PS', category: 'IoT', color: '#F5B731' },
    { name: 'SmartMeter', abbr: 'SM', category: 'IoT', color: '#F5B731' },
    { name: 'LoadBalance', abbr: 'LB', category: 'Operations', color: '#101828' },
    { name: 'Forecast', abbr: 'FC', category: 'Analytics', color: '#101828' },
    { name: 'Renewable', abbr: 'RN', category: 'Analytics', color: '#22C55E' },
    { name: 'CarbonCalc', abbr: 'CC', category: 'Analytics', color: '#22C55E' },
    { name: 'AssetMgr', abbr: 'AM', category: 'Operations', color: '#101828' },
    { name: 'Weather', abbr: 'WX', category: 'Analytics', color: '#38BDF8' },
    { name: 'GIS', abbr: 'GIS', category: 'Operations', color: '#101828' },
    { name: 'Billing', abbr: 'BL', category: 'Finance', color: '#101828' },
    { name: 'Portal', abbr: 'PT', category: 'CRM', color: '#101828' },
    { name: 'Outage', abbr: 'OU', category: 'Operations', color: '#EF4444' },
    { name: 'Maintain', abbr: 'MT', category: 'Operations', color: '#101828' },
    { name: 'Comply', abbr: 'CP', category: 'Operations', color: '#22C55E' },
    { name: 'Reports', abbr: 'RP', category: 'Analytics', color: '#101828' },
    { name: 'Alerts', abbr: 'AL', category: 'Operations', color: '#F5B731' },
    { name: 'Workforce', abbr: 'WF', category: 'Operations', color: '#101828' },
    { name: 'Fleet', abbr: 'FL', category: 'Operations', color: '#101828' },
    { name: 'Inventory', abbr: 'IN', category: 'Operations', color: '#101828' },
    { name: 'Vendors', abbr: 'VN', category: 'Operations', color: '#101828' },
    { name: 'Contracts', abbr: 'CT', category: 'Finance', color: '#101828' },
    { name: 'Training', abbr: 'TR', category: 'Operations', color: '#101828' },
    { name: 'Safety', abbr: 'SF', category: 'Operations', color: '#EF4444' },
    { name: 'Quality', abbr: 'QA', category: 'Operations', color: '#22C55E' },
    { name: 'DocuSign', abbr: 'DS', category: 'Operations', color: '#FFCC22' },
    { name: 'SharePoint', abbr: 'SP', category: 'Operations', color: '#038387' },
    { name: 'Teams', abbr: 'TM', category: 'Operations', color: '#6264A7' },
    { name: 'Zoom', abbr: 'ZM', category: 'Operations', color: '#2D8CFF' },
    { name: 'Okta', abbr: 'OK', category: 'Operations', color: '#007DC1' },
    { name: 'Duo', abbr: 'DU', category: 'Operations', color: '#6AC04B' },
    { name: 'CyberArk', abbr: 'CA', category: 'Operations', color: '#0098DA' },
    { name: 'Ansible', abbr: 'AN', category: 'Operations', color: '#EE0000' },
    { name: 'Terraform', abbr: 'TF', category: 'Operations', color: '#7B42BC' },
  ];

  // ============================================
  // Demo Responses
  // ============================================
  
  const demoResponses = {
    'salesforce': {
      toolCall: {
        name: 'salesforce_query',
        params: 'SOQL: SELECT Id, Name, AnnualRevenue FROM Account WHERE Type = \'Enterprise\' AND Contract_Status__c = \'Pending Renewal\''
      },
      response: `Found **847 enterprise accounts** with pending renewals in Salesforce.

Here's a summary of the top accounts:

| Account | Annual Revenue | Days to Renewal |
|---------|---------------|-----------------|
| GridMax Corp | $12.4M | 14 days |
| SolarWest Inc | $8.7M | 21 days |
| PowerNode LLC | $6.2M | 28 days |
| EnergyFirst | $5.9M | 32 days |

**Recommended Actions:**
1. Schedule renewal calls for accounts expiring within 30 days
2. Generate proposal templates for high-value renewals
3. Set up automated reminder workflows in Slack

Would you like me to create Salesforce tasks for the renewal team or send notifications via Slack?`
    },
    'slack': {
      toolCall: {
        name: 'slack_send',
        params: 'channel: #energy-alerts, message: "🔌 Grid Status Update: All systems nominal..."'
      },
      response: `Message successfully sent to **#energy-alerts** channel!

**Message Preview:**
> 🔌 **Grid Status Update**
> All systems nominal. Current load: 72% capacity
> Peak expected: 3:00 PM - 5:00 PM
> Renewable contribution: 34%

**Delivery Stats:**
- Channel members: 89
- Notifications sent: 89
- Read receipts: 12 (so far)

Would you like me to schedule regular grid status updates or set up automated alerts for specific thresholds?`
    },
    'platform': {
      toolCall: {
        name: 'query_router',
        params: 'action: "status_check", scope: "all_platforms"'
      },
      response: `**Platform Router Status Report**

All **65 platforms** are currently operational. ✅

**Performance Summary:**
| Category | Platforms | Avg Response | Status |
|----------|-----------|--------------|--------|
| CRM | 4 | 45ms | 🟢 Healthy |
| Analytics | 12 | 120ms | 🟢 Healthy |
| Operations | 28 | 89ms | 🟢 Healthy |
| Finance | 8 | 156ms | 🟢 Healthy |
| IoT | 13 | 67ms | 🟢 Healthy |

**Recent Activity:**
- 12,847 API calls in the last hour
- 99.98% uptime across all platforms
- 3 automated workflows executed

**MCP Tools Status:**
- \`query_router\`: Active
- \`salesforce_query\`: Active
- \`slack_send\`: Active
- \`sync_platforms\`: Active

All systems ready for agent operations.`
    },
    'automation': {
      toolCall: {
        name: 'create_workflow',
        params: 'trigger: "grid_load > 85%", actions: ["slack_notify", "salesforce_case"]'
      },
      response: `**Automation Workflow Created Successfully!** ⚡

**Workflow: High Grid Load Alert**

**Trigger Condition:**
\`\`\`
IF grid_load > 85% THEN execute_actions
\`\`\`

**Actions Configured:**
1. **Slack Notification**
   - Channel: #grid-operations
   - Priority: High
   - Include: Load %, affected zones, predicted peak

2. **Salesforce Case Creation**
   - Type: Grid Alert
   - Priority: High
   - Auto-assign to: Operations Team

**Workflow ID:** \`WF-2024-0847\`
**Status:** Active
**Estimated trigger frequency:** ~3x per week based on historical data

Would you like me to add additional conditions, escalation rules, or notification recipients?`
    },
    'default': {
      toolCall: {
        name: 'query_router',
        params: 'action: "process_request"'
      },
      response: `I've processed your request through the Smart Energy Platform Router.

The router is connected to **65 platforms** and can help you:
- **Query data** from Salesforce, analytics platforms, and IoT systems
- **Automate tasks** across Slack, email, and operational tools
- **Create workflows** that span multiple platforms
- **Monitor** real-time grid and energy data

What would you like to accomplish? I can help with:
1. Customer data queries (Salesforce)
2. Team notifications (Slack)
3. Analytics and reporting
4. Workflow automation
5. Platform status checks`
    }
  };

  // ============================================
  // Sidebar Toggle
  // ============================================
  
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });
  
  mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar on mobile when clicking outside
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        sidebar.classList.contains('open') && 
        !sidebar.contains(e.target) && 
        !mobileMenuBtn.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });

  // ============================================
  // Input Handling
  // ============================================
  
  // Auto-resize textarea
  messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 200) + 'px';
    sendBtn.disabled = !messageInput.value.trim();
  });
  
  // Handle Enter key
  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (messageInput.value.trim()) {
        sendMessage(messageInput.value.trim());
      }
    }
  });
  
  // Send button click
  sendBtn.addEventListener('click', () => {
    if (messageInput.value.trim()) {
      sendMessage(messageInput.value.trim());
    }
  });

  // ============================================
  // Message Handling
  // ============================================
  
  function sendMessage(text) {
    // Hide welcome screen
    welcomeScreen.style.display = 'none';
    
    // Add user message
    addMessage('user', text);
    
    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendBtn.disabled = true;
    
    // Simulate typing
    const typingMessage = addTypingIndicator();
    
    // Determine response type
    let responseType = 'default';
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('salesforce') || lowerText.includes('account') || lowerText.includes('crm')) {
      responseType = 'salesforce';
    } else if (lowerText.includes('slack') || lowerText.includes('notification') || lowerText.includes('message') || lowerText.includes('channel')) {
      responseType = 'slack';
    } else if (lowerText.includes('platform') || lowerText.includes('status') || lowerText.includes('65')) {
      responseType = 'platform';
    } else if (lowerText.includes('automat') || lowerText.includes('workflow') || lowerText.includes('when') || lowerText.includes('trigger')) {
      responseType = 'automation';
    }
    
    const response = demoResponses[responseType];
    
    // Simulate response delay
    setTimeout(() => {
      typingMessage.remove();
      addMessage('assistant', response.response, response.toolCall);
    }, 1500);
  }
  
  function addMessage(role, content, toolCall = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = `message-avatar ${role}`;
    if (role === 'user') {
      avatarDiv.textContent = 'SE';
    } else {
      avatarDiv.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>';
    }
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (toolCall) {
      const toolCallDiv = document.createElement('div');
      toolCallDiv.className = 'tool-call';
      toolCallDiv.innerHTML = `
        <div class="tool-call-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
          MCP Tool Call
        </div>
        <div class="tool-call-name">${toolCall.name}()</div>
        <div class="tool-call-params">${toolCall.params}</div>
      `;
      contentDiv.appendChild(toolCallDiv);
    }
    
    // Parse markdown-like content
    const formattedContent = formatContent(content);
    const textDiv = document.createElement('div');
    textDiv.innerHTML = formattedContent;
    contentDiv.appendChild(textDiv);
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    return messageDiv;
  }
  
  function addTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.innerHTML = `
      <div class="message-avatar assistant">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      </div>
      <div class="message-content">
        <div class="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;
    messagesContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return messageDiv;
  }
  
  function formatContent(content) {
    // Bold
    content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Inline code
    content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Code blocks
    content = content.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    
    // Tables
    const tableRegex = /\|(.+)\|\n\|[-|\s]+\|\n((?:\|.+\|\n?)+)/g;
    content = content.replace(tableRegex, (match, header, rows) => {
      const headers = header.split('|').filter(h => h.trim());
      const rowData = rows.trim().split('\n').map(row => 
        row.split('|').filter(cell => cell.trim())
      );
      
      let table = '<table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:13px;border:1px solid rgba(0,0,0,0.08);border-radius:10px;overflow:hidden;">';
      table += '<thead style="background:#f5f5f5;"><tr>';
      headers.forEach(h => {
        table += `<th style="text-align:left;padding:10px 12px;color:#666;font-weight:500;font-size:11px;letter-spacing:-0.01em;">${h.trim()}</th>`;
      });
      table += '</tr></thead><tbody>';
      rowData.forEach((row) => {
        table += '<tr style="border-top:1px solid rgba(0,0,0,0.06);background:#fff;">';
        row.forEach(cell => {
          table += `<td style="padding:10px 12px;color:#1a1a1a;font-weight:400;">${cell.trim()}</td>`;
        });
        table += '</tr>';
      });
      table += '</tbody></table>';
      return table;
    });
    
    // Blockquotes - Monochrome
    content = content.replace(/^> (.+)$/gm, '<blockquote style="margin:16px 0;padding:12px 16px;background:#f5f5f5;border-left:2px solid #2a2a2a;border-radius:0 6px 6px 0;font-style:normal;color:#1a1a1a;">$1</blockquote>');
    
    // Lists
    content = content.replace(/^(\d+)\. (.+)$/gm, '<div style="margin:4px 0;padding-left:8px;">$1. $2</div>');
    content = content.replace(/^- (.+)$/gm, '<div style="margin:4px 0;padding-left:8px;">• $1</div>');
    
    // Paragraphs
    content = content.split('\n\n').map(p => {
      if (!p.startsWith('<')) {
        return `<p>${p.replace(/\n/g, '<br>')}</p>`;
      }
      return p;
    }).join('');
    
    return content;
  }

  // ============================================
  // Quick Actions
  // ============================================
  
  quickActions.forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      if (prompt) {
        messageInput.value = prompt;
        sendMessage(prompt);
      }
    });
  });
  
  actionItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      if (prompt) {
        // Close modals
        salesforceModal.classList.remove('active');
        slackModal.classList.remove('active');
        
        messageInput.value = prompt;
        sendMessage(prompt);
      }
    });
  });

  // ============================================
  // New Chat
  // ============================================
  
  newChatBtn.addEventListener('click', () => {
    messagesContainer.innerHTML = '';
    welcomeScreen.style.display = 'flex';
    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendBtn.disabled = true;
  });

  // ============================================
  // Modal Handling
  // ============================================
  
  // Platform Modal (button disabled for now)
  closePlatformModal.addEventListener('click', () => {
    platformModal.classList.remove('active');
  });
  
  // Salesforce Modal
  salesforceBtn.addEventListener('click', () => {
    salesforceModal.classList.add('active');
  });
  
  closeSalesforceModal.addEventListener('click', () => {
    salesforceModal.classList.remove('active');
  });
  
  // Slack Modal
  slackBtn.addEventListener('click', () => {
    slackModal.classList.add('active');
  });
  
  closeSlackModal.addEventListener('click', () => {
    slackModal.classList.remove('active');
  });
  
  // Close modals on overlay click
  [platformModal, salesforceModal, slackModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
  
  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      platformModal.classList.remove('active');
      salesforceModal.classList.remove('active');
      slackModal.classList.remove('active');
    }
  });

  // ============================================
  // Render Platforms
  // ============================================
  
  function renderPlatforms(filter = 'All') {
    const filtered = filter === 'All' 
      ? platforms 
      : platforms.filter(p => p.category === filter);
    
    platformsGrid.innerHTML = filtered.map(platform => `
      <div class="platform-card">
        <div class="platform-icon" style="background: ${platform.color}; color: white;">${platform.abbr}</div>
        <div class="platform-name">${platform.name}</div>
        <div class="platform-status">Connected</div>
      </div>
    `).join('');
  }
  
  // Category filter
  const categoryBtns = document.querySelectorAll('.category-btn');
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPlatforms(btn.textContent);
    });
  });
  
  // Platform search
  const platformSearch = document.getElementById('platformSearch');
  platformSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = platforms.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.category.toLowerCase().includes(query)
    );
    
    platformsGrid.innerHTML = filtered.map(platform => `
      <div class="platform-card">
        <div class="platform-icon" style="background: ${platform.color}; color: white;">${platform.abbr}</div>
        <div class="platform-name">${platform.name}</div>
        <div class="platform-status">Connected</div>
      </div>
    `).join('');
  });

  // ============================================
  // Initialize
  // ============================================
  
  renderPlatforms();
});
