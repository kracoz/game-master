# D&D AI Dungeon Master

AI-powered Dungeon Master for Dungeons & Dragons tabletop RPG with customizable DM behavior rules.

## Features

- **Setting Selection**: Choose from various D&D campaign settings
- **Character Creation**: Build your character using official DND 5e rules
- **Customizable DM Rules**: Configure the AI Dungeon Master's behavior for each campaign
- **AI Chat Interface**: Interact with an AI Dungeon Master through natural language
- **Campaign Persistence**: Save and continue your adventures across sessions
- **Free LLM Support**: DeepSeek (free tier), Qwen (free tier) API support

## Project Structure

```
dnd-dm-ai/
├── frontend/          # React-based web interface
├── backend/           # Python FastAPI server with AI integration
└── docs/             # Documentation
    └── DM_RULES_GUIDE.md  # Guide for customizing DM behavior
```

## Tech Stack

### Frontend
- React + Vite
- TailwindCSS for styling
- WebSocket for real-time chat

### Backend
- FastAPI (Python)
- LangChain for AI orchestration
- SQLite/PostgreSQL for data persistence
- DeepSeek / Qwen free API support

## Quick Start

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the backend directory:

### Option 1: DeepSeek (Free Tier)
DeepSeek provides free LLM models with generous limits, perfect for D&D gameplay.

1. Get your free API key from [DeepSeek Platform](https://platform.deepseek.com/)
2. Configure your `.env` file:
```
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
DATABASE_URL=sqlite:///./dnd_dm.db
```

**Available DeepSeek Models:**
- `deepseek-chat` - General purpose chat model (recommended, free tier available)
- `deepseek-coder` - Code-specialized model

**Benefits of DeepSeek:**
- Free tier with generous limits
- No credit card required
- Good performance for roleplay and storytelling
- Easy to get started

### Option 2: Qwen by Alibaba Cloud (Free Tier)
Qwen (通义千问) is a powerful LLM series with free tier options and excellent creative writing abilities.

1. Get your free API key from [Alibaba Cloud DashScope](https://dashscope.console.aliyun.com/)
2. Configure your `.env` file:
```
QWEN_API_KEY=your_qwen_api_key_here
QWEN_API_BASE=https://dashscope.aliyuncs.com/compatible-mode/v1
LLM_MODEL=qwen-plus
DATABASE_URL=sqlite:///./dnd_dm.db
```

**Available Qwen Models:**
- `qwen-turbo` - Fast and cost-effective model
- `qwen-plus` - Enhanced reasoning capabilities (recommended for D&D)
- `qwen-max` - Most powerful model for complex scenarios
- `qwen-long` - Extended context window support

**Benefits of Qwen:**
- Free tier with daily quotas
- Excellent multilingual support (Chinese, English, etc.)
- Strong reasoning and creative writing abilities
- Perfect for fantasy storytelling and narrative generation

## Customizable DM Rules

One of the key features of this application is the ability to customize how the AI Dungeon Master behaves for each campaign. 

### Default DM Behavior

By default, the AI follows comprehensive D&D 5e rules including:
- Following D&D 5e rules accurately
- Allowing players to make their own choices
- Rolling dice fairly and transparently
- Balancing combat, roleplay, and exploration
- Creating memorable NPCs and plot hooks

See [DM_RULES_GUIDE.md](docs/DM_RULES_GUIDE.md) for the complete list of default rules.

### Custom Rules

When creating a new campaign, you can:
1. Use the default rules (recommended for most games)
2. Create custom rules to modify the DM's behavior

**Example Custom Rules:**
- Hardcore mode with limited resources and permanent death
- Political intrigue focused campaign
- Comedic tone with absurd situations
- Exploration-heavy with detailed location descriptions
- Homebrew rules for spells and classes

For detailed examples and best practices, see [DM_RULES_GUIDE.md](docs/DM_RULES_GUIDE.md).

## Recommended Free Models for D&D

### Best Free Options:
- **Qwen Plus** - Excellent for creative storytelling and multilingual support (recommended)
- **DeepSeek Chat** - Great all-around performer with generous free tier

### For Long Campaigns:
- **Qwen Long** - Better context retention for ongoing stories

## Getting Started with Free Models

1. Start with DeepSeek (easiest to get started, no credit card required)
2. Try Qwen for comparison (excellent multilingual support)

Both free providers work with the same codebase - just change the `.env` configuration!

## License

MIT
