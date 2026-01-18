# Smart Energy Platform Router

A hyper-modern Platform-as-a-Service UI demo for Smart Energy, featuring a ChatGPT-inspired light mode interface with MCP (Model Context Protocol) integration capabilities.

![Smart Energy Platform Router](https://via.placeholder.com/800x450/f7f7f8/10a37f?text=Smart+Energy+Platform+Router)

## Features

### 🔌 Platform Router
- Routes between **65+ platforms** including CRM, Analytics, Operations, Finance, and IoT systems
- Real-time platform status monitoring
- Visual platform grid with search and filtering

### 🤖 MCP Integration
- MCP tools layer for agent-based automation
- Tool calls: `query_router`, `salesforce_query`, `slack_send`, `sync_platforms`
- Visual tool call display in chat responses

### 💬 ChatGPT-Style Interface
- Clean, minimal light mode design
- Conversational chat interface
- Quick action buttons for common tasks
- Responsive sidebar with conversation history

### 🔗 Key Integrations

**Salesforce**
- Query accounts, opportunities, and cases
- Create automated workflows
- Real-time data sync

**Slack**
- Send notifications to channels
- Configure automated alerts
- Team collaboration features

## Quick Start

1. Clone or navigate to this directory
2. Open `index.html` in your browser

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Or just open index.html directly in your browser
```

## Demo Interactions

Try these prompts in the chat:

1. **Salesforce Query**: "Query Salesforce for all enterprise accounts with pending renewals"
2. **Slack Notification**: "Send a Slack notification to #energy-alerts about today's grid status"
3. **Platform Status**: "Show me the status of all 65 connected platforms"
4. **Create Automation**: "Automate: When grid load exceeds 85%, notify team via Slack and create a case in Salesforce"

## File Structure

```
smart-energy-demo/
├── index.html    # Main HTML structure
├── styles.css    # ChatGPT-inspired styling
├── app.js        # Interactive demo logic
└── README.md     # This file
```

## Design Philosophy

This UI is designed to closely match ChatGPT's light mode aesthetic while incorporating Smart Energy's platform routing capabilities:

- **Typography**: Clean sans-serif (Söhne font family)
- **Colors**: Light backgrounds (#f7f7f8), subtle borders, green accent (#10a37f)
- **Layout**: Sidebar navigation + centered chat interface
- **Interactions**: Smooth transitions, hover states, modal overlays

## Tech Stack

- **Pure HTML/CSS/JavaScript** - No frameworks required
- **CSS Custom Properties** - Easy theming
- **Responsive Design** - Works on desktop and mobile

---

Built for Smart Energy demo purposes 🔋⚡
