# Quick Start Checklist

Follow these steps to get the IT Knowledge Dashboard running:

## ✅ Pre-Setup

- [ ] Node.js v16+ installed
- [ ] npm or yarn installed
- [ ] Code editor (VS Code recommended)

## ✅ API Keys Setup

### OpenRouter (Required)
- [ ] Create account at https://openrouter.ai/
- [ ] Generate API key
- [ ] Copy key for later use

### Pinecone (Required)
- [ ] Create account at https://www.pinecone.io/
- [ ] Create new index:
  - Dimensions: **1536**
  - Metric: **cosine**
  - Name: (your choice, e.g., "semantic-search")
- [ ] Copy API key, environment, and index name

## ✅ Installation

```bash
# 1. Navigate to project directory
cd semantic-search-openai-nextjs-sample

# 2. Install dependencies
npm install

# 3. Create .env.local file
# Copy .env.local.example to .env.local
```

## ✅ Environment Configuration

Edit `.env.local` and add your keys:

```bash
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
PINECONE_API_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
PINECONE_INDEX_NAME=semantic-search
PINECONE_ENVIRONMENT=us-west1-gcp
```

## ✅ Verification

```bash
# 1. Check TypeScript compilation
npm run typecheck
# Should complete with no errors

# 2. Build the project
npm run build
# Should complete successfully

# 3. Start development server
npm run dev
# Server should start on http://localhost:3000
```

## ✅ First Use

1. **Login**
   - [ ] Open http://localhost:3000
   - [ ] Login with demo account:
     - Email: `admin@demo.com`
     - Password: `admin123`

2. **Upload a Document**
   - [ ] Click "Upload Document" button
   - [ ] Select a `.txt` file
   - [ ] Add document name
   - [ ] Click "Upload"
   - [ ] Wait for processing to complete

3. **Test Search**
   - [ ] Enter search query in left panel
   - [ ] Press Enter
   - [ ] Select a document from results

4. **Test Chat**
   - [ ] Ask a question about the document
   - [ ] View AI response
   - [ ] Check highlighted text in document viewer

## ✅ Troubleshooting

If something doesn't work:

1. **Check environment variables**
   ```bash
   # Verify .env.local exists and has all keys
   cat .env.local
   ```

2. **Restart development server**
   ```bash
   # Stop server (Ctrl+C)
   # Start again
   npm run dev
   ```

3. **Check Pinecone index**
   - Login to Pinecone dashboard
   - Verify index exists
   - Check dimensions are 1536
   - Verify metric is cosine

4. **Test API connections**
   - Visit http://localhost:3000/api/test-connection
   - Should return success for both OpenAI and Pinecone

5. **Check console logs**
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

## 🎉 Success!

If all steps are complete, you now have:
- ✅ Working authentication system
- ✅ Document upload capability
- ✅ Semantic search functionality
- ✅ AI-powered chat interface
- ✅ Analytics dashboard

## Next Steps

- Upload more documents to test search
- Try different types of questions
- Explore the admin dashboard
- Customize the UI to your needs
- Review the code to understand how it works

## Need Help?

- Check `SETUP_GUIDE.md` for detailed documentation
- Review `README.md` for project overview
- Check API documentation in code comments
- Visit OpenRouter docs: https://openrouter.ai/docs
- Visit Pinecone docs: https://docs.pinecone.io/

---

**Estimated Setup Time**: 15-20 minutes
