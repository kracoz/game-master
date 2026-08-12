# LLM Provider Comparison for D&D AI Dungeon Master

This document compares free LLM providers you can use with the D&D AI Dungeon Master project.

## Quick Comparison Table

| Provider | Model | Free Tier | Best For | API Compatibility |
|----------|-------|-----------|----------|-------------------|
| DeepSeek | deepseek-chat | ✅ Generous | Budget-friendly, good quality | Compatible format |
| Qwen | qwen-plus, qwen-turbo | ✅ Daily quota | Multilingual, creative writing | Compatible format |

## Provider Details

### 1. DeepSeek (Free Tier)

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
- Compatible API format (easy integration)
- Strong reasoning capabilities

**Cons:**
- May have occasional rate limits
- Slightly less polished than premium models

**Available Models:**
- `deepseek-chat` - General purpose (recommended)
- `deepseek-coder` - Code-focused

**Best for:** Students, hobbyists, budget-conscious users

---

### 2. Qwen by Alibaba Cloud (Free Tier)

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
- Compatible API format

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

## Priority Order

The system checks for API keys in this order:
1. `DEEPSEEK_API_KEY`
2. `QWEN_API_KEY`

The first valid key found will be used.

## Recommendations for D&D

### Recommended Free Models:
- **Qwen Plus** - Excellent for creative storytelling and multilingual support (recommended)
- **DeepSeek Chat** - Great all-around performer with generous free tier

### For Long Campaigns:
- **Qwen Long** - Better context retention for ongoing stories

## Getting Started

1. Start with DeepSeek (easiest to get started, no credit card required)
2. Try Qwen for comparison (excellent multilingual support)

Both free providers work with the same codebase - just change the `.env` configuration!
