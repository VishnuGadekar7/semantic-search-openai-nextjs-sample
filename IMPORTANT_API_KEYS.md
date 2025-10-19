# ⚠️ IMPORTANT: API Keys Required

## Critical Discovery: OpenRouter Limitation

**OpenRouter does NOT support the embeddings endpoint!**

This project requires **TWO** API keys:

### 1. OpenAI API Key (REQUIRED for embeddings)
- **Purpose**: Generate vector embeddings for documents
- **Get it from**: https://platform.openai.com/api-keys
- **Cost**: ~$0.0001 per 1K tokens (very cheap)
- **Environment variable**: `OPENAI_API_KEY`

### 2. OpenRouter API Key (OPTIONAL for chat)
- **Purpose**: AI chat responses (can also use OpenAI for this)
- **Get it from**: https://openrouter.ai/keys
- **Environment variable**: `OPENROUTER_API_KEY`

## Why Both Keys?

OpenRouter is great for LLM chat completions, but they **do not provide an embeddings endpoint**. When we tried to call `https://openrouter.ai/api/v1/embeddings`, it returned an HTML page instead of JSON.

For embeddings, we must use OpenAI's API directly.

## Setup Instructions

### Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/signup
2. Create an account (or login)
3. Go to https://platform.openai.com/api-keys
4. Click "Create new secret key"
5. Copy the key (starts with `sk-proj-...` or `sk-...`)
6. Add to `.env.local`:
   ```bash
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
   ```

### Step 2: (Optional) Get OpenRouter API Key

If you want to use OpenRouter for chat instead of OpenAI:

1. Go to https://openrouter.ai/
2. Sign up and login
3. Go to https://openrouter.ai/keys
4. Create a new key
5. Add to `.env.local`:
   ```bash
   OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
   ```

### Step 3: Update .env.local

Your `.env.local` should look like this:

```bash
# OpenAI API Key (REQUIRED for embeddings)
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx

# OpenRouter API Key (OPTIONAL for chat)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx

# Pinecone Configuration
PINECONE_API_KEY=pcsk_xxxxxxxxxxxxx
PINECONE_ENVIRONMENT=gcp-starter
PINECONE_INDEX_NAME=draft
```

### Step 4: Restart Server

```bash
# Stop server (Ctrl+C)
npm run dev
```

## Cost Estimates

### OpenAI Embeddings
- Model: `text-embedding-ada-002`
- Cost: $0.0001 per 1,000 tokens
- Example: A 10-page document (~5,000 tokens) = $0.0005 (less than a cent)

### OpenAI Chat (if not using OpenRouter)
- Model: `gpt-3.5-turbo`
- Cost: $0.0015 per 1,000 tokens (input) + $0.002 per 1,000 tokens (output)
- Example: 10 questions with answers = ~$0.05

### Total for Testing
You can test the entire application with just **$1-2 of OpenAI credits**.

## Alternative: Use Only OpenAI

You can use OpenAI for both embeddings AND chat:

```bash
# Only need this one key
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx

# Remove or comment out OpenRouter
# OPENROUTER_API_KEY=...
```

The code will automatically use OpenAI for chat if OpenRouter key is not provided.

## Troubleshooting

### Error: "API key not configured"
- Check `.env.local` has `OPENAI_API_KEY`
- Restart the dev server
- Verify no typos in the key

### Error: "Incorrect API key provided"
- Verify the key is correct
- Check you have credits in your OpenAI account
- Try generating a new key

### Error: "You exceeded your current quota"
- Add credits to your OpenAI account
- Go to https://platform.openai.com/account/billing
- Add a payment method and credits

## Summary

✅ **MUST HAVE**: OpenAI API key for embeddings
❌ **CANNOT USE**: OpenRouter for embeddings (they don't support it)
✅ **OPTIONAL**: OpenRouter for chat (or just use OpenAI for everything)

After setting up your OpenAI API key and restarting the server, document uploads will work!
