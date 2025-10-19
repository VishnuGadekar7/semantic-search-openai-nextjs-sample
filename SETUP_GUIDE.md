# IT Knowledge Dashboard - Setup Guide

## Overview

This is a full-stack semantic search application built with Next.js, OpenAI/OpenRouter, Pinecone, and LangChain. It allows users to upload documents and perform semantic search with AI-powered question answering.

## Features

- **Authentication System**: Login with role-based access (Admin/Team)
- **Document Upload**: Upload text documents for semantic search
- **AI-Powered Chat**: Ask questions about uploaded documents
- **Analytics Dashboard**: View charts and statistics
- **Semantic Search**: Vector-based document search using Pinecone
- **Responsive Design**: Mobile-friendly UI with BaseWeb components

## Prerequisites

Before you begin, ensure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- OpenRouter API key (for AI embeddings and chat)
- Pinecone account and API key (for vector database)

## Installation Steps

### 1. Clone the Repository

```bash
cd semantic-search-openai-nextjs-sample
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# OpenRouter API Key (replaces OpenAI)
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Pinecone Configuration
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_INDEX_NAME=your_pinecone_index_name_here
PINECONE_ENVIRONMENT=your_pinecone_environment_here
```

#### Getting API Keys:

**OpenRouter API Key:**
1. Visit [https://openrouter.ai/](https://openrouter.ai/)
2. Sign up for an account
3. Navigate to API Keys section
4. Generate a new API key
5. Copy the key to your `.env.local` file

**Pinecone Setup:**
1. Visit [https://www.pinecone.io/](https://www.pinecone.io/)
2. Sign up for a free account
3. Create a new index with:
   - **Dimensions**: 1536 (for OpenAI text-embedding-ada-002)
   - **Metric**: cosine
   - **Name**: Choose a name (e.g., "semantic-search")
4. Copy your API key and environment from the dashboard
5. Add them to your `.env.local` file

### 4. Verify TypeScript Compilation

```bash
npm run typecheck
```

This should complete without errors.

### 5. Build the Project

```bash
npm run build
```

### 6. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Demo Accounts

The application includes demo authentication:

- **Admin Account**:
  - Email: `admin@demo.com`
  - Password: `admin123`
  
- **Team Member Account**:
  - Email: `team@demo.com`
  - Password: `team123`

## Usage Guide

### 1. Login
- Navigate to `http://localhost:3000`
- Use one of the demo accounts to login
- Admin users are redirected to `/admin`
- Team users are redirected to `/dashboard`

### 2. Upload Documents
- Click the "Upload Document" button in the header
- Select a `.txt` file from your computer
- Add metadata (optional): category, priority, tags
- Click "Upload"
- The document will be processed and stored in Pinecone

### 3. Search and Query
- Use the search panel on the left to find documents
- Select a document to view its content
- Ask questions about the document in the chat interface
- The AI will provide answers based on the document content
- Relevant text will be highlighted in the document viewer

### 4. View Analytics
- Navigate to the dashboard to see analytics
- View charts for issue categories and resolution times
- Monitor upload status and document statistics

## Project Structure

```
src/
├── components/
│   ├── auth/              # Authentication components
│   ├── charts/            # Chart components (Bar, Line)
│   ├── dashboard/         # Dashboard-specific components
│   ├── chat-view.tsx      # Chat interface
│   ├── document-view.tsx  # Document viewer with highlighting
│   ├── document-upload-modal.tsx  # Upload modal
│   └── header.tsx         # Application header
├── pages/
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── chat.ts        # Chat/query endpoint
│   │   ├── search.ts      # Search endpoint
│   │   ├── upload-document.ts  # Document upload endpoint
│   │   └── test-connection.ts  # Connection test endpoint
│   ├── admin/             # Admin pages
│   ├── dashboard/         # Dashboard pages
│   └── index.tsx          # Login page
├── lib/
│   ├── auth.ts            # Authentication utilities
│   └── types.ts           # TypeScript type definitions
└── ai-util.ts             # AI and vector database utilities
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Document Management
- `POST /api/upload-document` - Upload and process documents
- `POST /api/search` - Search documents
- `POST /api/chat` - Query documents with AI

### Testing
- `GET /api/test-connection` - Test OpenAI and Pinecone connections

## Technology Stack

- **Frontend**: Next.js 13, React 18, TypeScript
- **UI Components**: BaseWeb (Uber's design system)
- **AI/ML**: LangChain, OpenAI (via OpenRouter)
- **Vector Database**: Pinecone
- **Charts**: Recharts, Chart.js
- **Styling**: Styletron (CSS-in-JS)

## Troubleshooting

### Build Errors

**Issue**: TypeScript compilation errors
- **Solution**: Run `npm run typecheck` to identify specific errors
- Ensure all dependencies are installed: `npm install`

**Issue**: Missing environment variables
- **Solution**: Verify `.env.local` file exists and contains all required keys
- Check the `.env.local.example` file for reference

### Runtime Errors

**Issue**: "OpenRouter API key not configured"
- **Solution**: Ensure `OPENROUTER_API_KEY` is set in `.env.local`
- Restart the development server after adding environment variables

**Issue**: Pinecone connection errors
- **Solution**: Verify Pinecone credentials are correct
- Ensure the index exists and has the correct dimensions (1536)
- Check that the environment matches your Pinecone dashboard

**Issue**: Document upload fails
- **Solution**: Check file format (must be `.txt`)
- Verify Pinecone index is accessible
- Check browser console and server logs for specific errors

### Performance Issues

**Issue**: Slow embedding generation
- **Solution**: This is normal for large documents
- Consider reducing chunk size in `ai-util.ts`
- Upgrade to a faster OpenRouter model if needed

## Development

### Running in Development Mode

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Security Notes

⚠️ **Important**: This is a demo application with simplified authentication.

For production use:
- Implement proper session management
- Use secure password hashing (bcrypt, argon2)
- Add HTTPS/SSL certificates
- Implement rate limiting
- Add input validation and sanitization
- Use environment-specific configurations
- Never commit `.env.local` to version control

## Contributing

This is a sample application for learning purposes. Feel free to:
- Modify the code to suit your needs
- Add new features
- Improve the UI/UX
- Optimize performance

## Support

For issues related to:
- **OpenRouter**: Visit [OpenRouter Documentation](https://openrouter.ai/docs)
- **Pinecone**: Visit [Pinecone Documentation](https://docs.pinecone.io/)
- **LangChain**: Visit [LangChain Documentation](https://js.langchain.com/)
- **Next.js**: Visit [Next.js Documentation](https://nextjs.org/docs)

## License

MIT License - See the original README.md for more details.

## Acknowledgments

- Built with guidance from Nader Dabit's AI Semantic Search tutorial
- Original concept by Dylan Babbs
- UI components from Uber's BaseWeb design system
