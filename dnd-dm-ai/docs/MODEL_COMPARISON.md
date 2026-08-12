# LLM Provider Comparison for D&D AI Dungeon Master

This document compares different LLM providers you can use with the D&D AI Dungeon Master project.

## Quick Comparison Table

| Provider | Model | Free Tier | Best For | API Compatibility |
|----------|-------|-----------|----------|-------------------|
| OpenAI | gpt-4, gpt-3.5-turbo | ❌ Paid only | Highest quality, reliable | Native |
| DeepSeek | deepseek-chat | ✅ Generous | Budget-friendly, good quality | OpenAI-compatible |
| Qwen | qwen-plus, qwen-turbo | ✅ Daily quota | Multilingual, creative writing | OpenAI-compatible |

## Provider Details

### 1. OpenAI (Premium Option)

**Setup:**
```env
OPENAI_API_KEY=sk-...
LLM_MODEL=gpt-4
```

**Pros:**
- Industry-leading quality
- Most reliable and consistent
- Excellent understanding of D&D rules
- Great for complex narratives

**Cons:**
- Requires credit card
- Pay-per-use (can get expensive)
- Rate limits on free tier

**Best for:** Users who want the best quality and don't mind paying

---

### 2. DeepSeek (Free/Budget Option)

**Setup:**
```env
DEEPSEEK_API_KEY=your_key_here
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
```

**Get API Key:** [DeepSeek Platform](https://platform.deepseek.com/)

**Pros:**
- Free tier with generous limits
- No credit card required
- Good performance for roleplay
- OpenAI API compatible (easy switch)
- Strong reasoning capabilities

**Cons:**
- May have occasional rate limits
- Slightly less polished than GPT-4

**Available Models:**
- `deepseek-chat` - General purpose (recommended)
- `deepseek-coder` - Code-focused

**Best for:** Students, hobbyists, budget-conscious users

---

### 3. Qwen by Alibaba Cloud (Free/Budget Option)

**Setup:**
```env
QWEN_API_KEY=your_key_here
QWEN_API_BASE=https://dashscope.aliyuncs.com/compatible-mode/v1
LLM_MODEL=qwen-plus
```

**Get API Key:** [Alibaba Cloud DashScope](https://dashscope.console.aliyun.com/)

**Pros:**
- Free tier with daily quotas
- Excellent multilingual support (Chinese, English, etc.)
- Strong creative writing abilities
- Good for fantasy storytelling
- OpenAI API compatible

**Cons:**
- Registration may require phone verification
- Documentation primarily in Chinese

**Available Models:**
- `qwen-turbo` - Fast, cost-effective
- `qwen-plus` - Balanced performance (recommended for D&D)
- `qwen-max` - Most powerful
- `qwen-long` - Extended context (for long campaigns)

**Best for:** Multilingual users, creative storytelling, budget-conscious users

---

## Switching Between Providers

The project is designed to easily switch between providers. Simply change your `.env` file:

**Example 1: Using DeepSeek**
```env
DEEPSEEK_API_KEY=sk_deepseek_123456
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
```

**Example 2: Using Qwen**
```env
QWEN_API_KEY=sk_qwen_123456
QWEN_API_BASE=https://dashscope.aliyuncs.com/compatible-mode/v1
LLM_MODEL=qwen-plus
```

**Example 3: Using OpenAI**
```env
OPENAI_API_KEY=sk_openai_123456
LLM_MODEL=gpt-4
```

## Priority Order

The system checks for API keys in this order:
1. `OPENAI_API_KEY`
2. `DEEPSEEK_API_KEY`
3. `QWEN_API_KEY`

The first valid key found will be used.

## Recommendations for D&D

### For Best Experience:
- **OpenAI GPT-4** - If budget allows, provides the most immersive experience

### For Free/Budget:
- **Qwen Plus** - Excellent for creative storytelling and multilingual support
- **DeepSeek Chat** - Great all-around performer with generous free tier

### For Long Campaigns:
- **Qwen Long** or **GPT-4** - Better context retention for ongoing stories

## Testing Different Models

You can experiment with different models to find your preference:

1. Start with DeepSeek (easiest to get started, no credit card)
2. Try Qwen for comparison (good multilingual support)
3. Upgrade to OpenAI if you need premium quality

All providers work with the same codebase - just change the `.env` configuration!
