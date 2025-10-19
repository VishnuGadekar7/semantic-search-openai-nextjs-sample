# Troubleshooting Document Upload Issues

## Common Upload Errors

### Error: "fetch failed" (500 Internal Server Error)

This error typically occurs when the OpenRouter API call fails. Here's how to diagnose and fix it:

#### Step 1: Check Environment Variables

Verify your `.env.local` file has the correct OpenRouter API key:

```bash
# Check if file exists
cat .env.local

# Should contain:
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
PINECONE_API_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
PINECONE_INDEX_NAME=your-index-name
PINECONE_ENVIRONMENT=us-west1-gcp
```

#### Step 2: Verify OpenRouter API Key

1. Visit https://openrouter.ai/keys
2. Check if your API key is active
3. Verify you have credits/balance
4. Test the key with a simple curl command:

```bash
curl https://openrouter.ai/api/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "HTTP-Referer: http://localhost:3000" \
  -d '{
    "model": "openai/text-embedding-ada-002",
    "input": "test"
  }'
```

Expected response:
```json
{
  "data": [
    {
      "embedding": [0.123, 0.456, ...],
      "index": 0,
      "object": "embedding"
    }
  ],
  "model": "openai/text-embedding-ada-002",
  "usage": {
    "prompt_tokens": 1,
    "total_tokens": 1
  }
}
```

#### Step 3: Check Server Logs

After attempting an upload, check the terminal where `npm run dev` is running for detailed error messages:

```
Error getting embeddings: Error: OpenRouter API error: 401 Unauthorized
```

Common errors:
- **401 Unauthorized**: Invalid API key
- **402 Payment Required**: Insufficient credits
- **429 Too Many Requests**: Rate limit exceeded
- **500 Server Error**: OpenRouter service issue

#### Step 4: Restart Development Server

After changing `.env.local`:

```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

Environment variables are only loaded on server start.

### Error: "Invalid response from OpenRouter API"

This means the API returned data in an unexpected format.

**Fix Applied**: The code now handles multiple response formats:
- Standard OpenAI format: `data[0].embedding`
- Alternative format: `embeddings[0]`
- Direct format: `embedding`

Check server logs for:
```
OpenRouter response structure: Object.keys(data)
```

This will show what fields are in the response.

### Error: "Pinecone API key not configured"

**Solution**:
1. Verify `PINECONE_API_KEY` is in `.env.local`
2. Check for typos in the variable name
3. Ensure no extra spaces or quotes
4. Restart the dev server

### Error: "Index not found" or Pinecone errors

**Solution**:
1. Login to Pinecone dashboard
2. Verify index exists
3. Check index name matches `.env.local`
4. Verify dimensions are 1536
5. Check environment matches (e.g., `us-west1-gcp`)

## Testing the Fix

### 1. Test OpenRouter Connection

Visit: `http://localhost:3000/api/test-connection`

Should return:
```json
{
  "success": true,
  "openai": "Connected successfully",
  "pinecone": {
    "status": "Connected successfully",
    "indexInfo": { ... }
  }
}
```

### 2. Test with Small Document

Create a test file `test.txt`:
```
This is a test document.
It has multiple lines.
Testing semantic search.
```

Upload this small file first to verify the system works.

### 3. Check Browser Console

Open DevTools (F12) and check:
- **Console tab**: For JavaScript errors
- **Network tab**: For API request/response details
  - Click on the failed request
  - View "Response" tab for error details

### 4. Check Server Terminal

Look for detailed error logs:
```
Error getting embeddings: Error: ...
OpenRouter API error response: ...
```

## Alternative: Use OpenAI Directly

If OpenRouter continues to have issues, you can switch to OpenAI directly:

### 1. Get OpenAI API Key

1. Visit https://platform.openai.com/api-keys
2. Create a new API key
3. Add to `.env.local`:

```bash
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
```

### 2. Modify ai-util.ts

Replace the `getEmbeddings` function with:

```typescript
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';

const getEmbeddings = async (text: string) => {
  const embeddings = new OpenAIEmbeddings({
    openAIApiKey: process.env.OPENAI_API_KEY,
    modelName: 'text-embedding-ada-002'
  });
  
  return await embeddings.embedQuery(text);
};
```

## Still Having Issues?

### Debug Mode

Add more logging to `ai-util.ts`:

```typescript
console.log('Attempting to get embeddings for text length:', text.length);
console.log('API Key present:', !!process.env.OPENROUTER_API_KEY);
console.log('API Key prefix:', process.env.OPENROUTER_API_KEY?.substring(0, 10));
```

### Check Network Connectivity

```bash
# Test if you can reach OpenRouter
ping openrouter.ai

# Test HTTPS connection
curl -I https://openrouter.ai
```

### Firewall/Proxy Issues

If behind a corporate firewall:
- Check if `openrouter.ai` is blocked
- Configure proxy settings if needed
- Try from a different network

### Rate Limiting

OpenRouter has rate limits. If uploading multiple documents:
- Wait a few seconds between uploads
- Reduce chunk size in `ai-util.ts` (line 68-70)
- Consider batching with delays

## Quick Fixes Summary

1. ✅ **Restart dev server** after changing `.env.local`
2. ✅ **Verify API keys** are correct and active
3. ✅ **Check credits/balance** on OpenRouter
4. ✅ **Test with small file** first
5. ✅ **Check server logs** for detailed errors
6. ✅ **Verify Pinecone index** exists and is configured correctly

## Contact Support

If issues persist:
- **OpenRouter**: https://openrouter.ai/docs/support
- **Pinecone**: https://support.pinecone.io/
- Check GitHub issues for similar problems
