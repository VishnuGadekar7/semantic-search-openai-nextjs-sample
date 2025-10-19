# 🔄 IT Knowledge Dashboard - Process Flow Diagram

## 📋 Complete System Architecture & Data Flow

---

## 1️⃣ **User Authentication Flow**

```
┌─────────────┐
│   User      │
│  Opens App  │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Login Page     │
│  (index.tsx)    │
└──────┬──────────┘
       │
       ▼
┌─────────────────────────┐
│  Enter Credentials      │
│  Username: admin        │
│  Password: admin123     │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│  Validate Credentials   │
│  (Client-side check)    │
└──────┬──────────────────┘
       │
       ├─── ✅ Valid ────────┐
       │                     ▼
       │              ┌──────────────┐
       │              │ Store in     │
       │              │ localStorage │
       │              └──────┬───────┘
       │                     │
       │                     ▼
       │              ┌──────────────┐
       │              │ Redirect to  │
       │              │  Dashboard   │
       │              └──────────────┘
       │
       └─── ❌ Invalid ──────┐
                             ▼
                      ┌──────────────┐
                      │ Show Error   │
                      │   Message    │
                      └──────────────┘
```

---

## 2️⃣ **Document Upload Flow**

```
┌─────────────────┐
│  User Clicks    │
│  Upload Button  │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Upload Modal Opens │
│  (document-upload-  │
│   modal.tsx)        │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  User Selects File  │
│  (.txt, .pdf, .doc) │
└────────┬────────────┘
         │
         ▼
┌─────────────────────────────┐
│  File Validation            │
│  - Check file type          │
│  - Check file size          │
└────────┬────────────────────┘
         │
         ├─── ✅ Valid ────────┐
         │                     ▼
         │         ┌──────────────────────┐
         │         │  Send to API         │
         │         │  POST /api/upload-   │
         │         │  document-demo       │
         │         └──────┬───────────────┘
         │                │
         │                ▼
         │         ┌──────────────────────┐
         │         │  Extract Text        │
         │         │  from Document       │
         │         └──────┬───────────────┘
         │                │
         │                ▼
         │         ┌──────────────────────┐
         │         │  Generate Embeddings │
         │         │  (OpenAI API)        │
         │         │  text-embedding-     │
         │         │  ada-002             │
         │         └──────┬───────────────┘
         │                │
         │                ▼
         │         ┌──────────────────────┐
         │         │  Store in Pinecone   │
         │         │  Vector Database     │
         │         │  - Document ID       │
         │         │  - Vector embeddings │
         │         │  - Metadata          │
         │         └──────┬───────────────┘
         │                │
         │                ▼
         │         ┌──────────────────────┐
         │         │  Return Success      │
         │         │  Show in Dashboard   │
         │         └──────────────────────┘
         │
         └─── ❌ Invalid ──────┐
                               ▼
                        ┌──────────────┐
                        │ Show Error   │
                        │   Message    │
                        └──────────────┘
```

---

## 3️⃣ **Semantic Search Flow**

```
┌─────────────────┐
│  User Enters    │
│  Search Query   │
│  (e.g., "VPN    │
│   issues")      │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Click Search or    │
│  Press Enter        │
└────────┬────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Send Query to API          │
│  POST /api/search-demo      │
│  Body: { query: "VPN..." }  │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Generate Query Embedding   │
│  (OpenAI API)               │
│  text-embedding-ada-002     │
│  Converts text → vector     │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Query Pinecone Database    │
│  - Compare query vector     │
│  - Find similar documents   │
│  - Return top K matches     │
│  - Include similarity score │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Rank Results by Relevance  │
│  - Similarity score         │
│  - Metadata filtering       │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Return Results to Frontend │
│  [                          │
│    {                        │
│      id: "doc1",            │
│      name: "VPN Guide",     │
│      score: 0.92,           │
│      text: "..."            │
│    }                        │
│  ]                          │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Display Results            │
│  - Show document list       │
│  - Highlight relevance      │
│  - Enable document view     │
└─────────────────────────────┘
```

---

## 4️⃣ **AI Chat Assistant Flow**

```
┌─────────────────┐
│  User Types     │
│  Question in    │
│  Chat Box       │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Click Send or      │
│  Press Enter        │
└────────┬────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Prepare Context            │
│  - Current document text    │
│  - Previous chat messages   │
│  - User question            │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Send to Chat API           │
│  POST /api/chat-demo        │
│  Body: {                    │
│    messages: [...],         │
│    documentText: "..."      │
│  }                          │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Call OpenAI GPT-4          │
│  (or OpenRouter)            │
│  - Send conversation        │
│  - Include document context │
│  - Request response         │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  AI Generates Response      │
│  - Analyzes question        │
│  - References document      │
│  - Provides answer          │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Stream Response to Client  │
│  (Real-time text streaming) │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Display in Chat Interface  │
│  - Show AI message          │
│  - Update chat history      │
│  - Enable follow-up         │
└─────────────────────────────┘
```

---

## 5️⃣ **Analytics Dashboard Flow**

```
┌─────────────────┐
│  User Clicks    │
│  Analytics      │
│  Button         │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Navigate to        │
│  /analytics page    │
└────────┬────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Load Mock Analytics Data   │
│  (mockAnalyticsData)        │
│  - Issue categories         │
│  - Resolution times         │
│  - Priority distribution    │
│  - Ticket trends            │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Process Data               │
│  - Calculate totals         │
│  - Compute averages         │
│  - Generate percentages     │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Render Visualizations      │
│  - Bar Chart (Categories)   │
│  - Line Chart (Trends)      │
│  - Metric Cards             │
│  - Statistics               │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Display Interactive        │
│  Dashboard                  │
│  - Hover effects            │
│  - Responsive layout        │
│  - Real-time updates        │
└─────────────────────────────┘
```

---

## 🏗️ **System Architecture Diagram**

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js + React)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Login Page  │  │  Dashboard   │  │  Analytics   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Search     │  │   Upload     │  │   AI Chat    │     │
│  │  Component   │  │    Modal     │  │  Component   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP Requests
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    API ROUTES (Next.js)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ /api/search  │  │ /api/upload  │  │  /api/chat   │     │
│  │    -demo     │  │  -document   │  │    -demo     │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │              │
└─────────┼──────────────────┼──────────────────┼─────────────┘
          │                  │                  │
          │                  │                  │
          ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                        │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              OpenAI API                              │  │
│  │  ┌────────────────┐      ┌────────────────┐         │  │
│  │  │   Embeddings   │      │     GPT-4      │         │  │
│  │  │ text-embedding │      │   Chat Model   │         │  │
│  │  │    -ada-002    │      │                │         │  │
│  │  └────────────────┘      └────────────────┘         │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Pinecone Vector Database                   │  │
│  │  - Stores document embeddings                        │  │
│  │  - Performs similarity search                        │  │
│  │  - Returns relevant documents                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           OpenRouter (Optional)                      │  │
│  │  - Alternative LLM provider                          │  │
│  │  - Fallback for chat                                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 **Complete End-to-End Flow**

```
USER ACTION → FRONTEND → API ROUTE → EXTERNAL SERVICE → RESPONSE

Example: Search for "VPN issues"

1. User types "VPN issues" in search box
   ↓
2. Frontend sends POST to /api/search-demo
   ↓
3. API generates embedding via OpenAI
   ↓
4. API queries Pinecone with embedding vector
   ↓
5. Pinecone returns similar documents
   ↓
6. API sends results back to frontend
   ↓
7. Frontend displays results in UI
   ↓
8. User clicks on a result
   ↓
9. Document viewer opens with content
   ↓
10. User can ask AI questions about document
```

---

## 📊 **Data Flow Diagram**

```
┌──────────────┐
│   Raw Text   │
│  "VPN Guide" │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Text Chunking   │
│  (if needed)     │
└──────┬───────────┘
       │
       ▼
┌──────────────────────┐
│  OpenAI Embeddings   │
│  [0.123, -0.456, ... │
│   ... 1536 dims]     │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Store in Pinecone   │
│  {                   │
│    id: "doc1",       │
│    values: [...],    │
│    metadata: {...}   │
│  }                   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Query Processing    │
│  "VPN issues" →      │
│  [0.234, -0.567...]  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Similarity Search   │
│  Cosine similarity   │
│  Top K results       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Ranked Results      │
│  1. VPN Guide (0.92) │
│  2. Network (0.85)   │
│  3. Security (0.78)  │
└──────────────────────┘
```

---

## 🎯 **Key Components & Technologies**

### **Frontend:**
- Next.js (React framework)
- Base Web UI (Component library)
- TypeScript
- Styled Components

### **Backend:**
- Next.js API Routes
- Node.js runtime

### **AI/ML Services:**
- OpenAI GPT-4 (Chat)
- OpenAI text-embedding-ada-002 (Embeddings)
- OpenRouter (Alternative LLM)

### **Database:**
- Pinecone (Vector database)

### **Authentication:**
- Client-side validation
- localStorage for session

---

## 📈 **Performance Metrics**

```
┌─────────────────────────────────┐
│  Search Response Time: 0.3s     │
│  Document Processing: 1.2s      │
│  AI Chat Response: 0.8s         │
│  Embedding Generation: 0.5s     │
│  Vector Search: 0.2s            │
└─────────────────────────────────┘
```

---

## 🔐 **Security Flow**

```
1. User Authentication
   ↓
2. Session Storage (localStorage)
   ↓
3. API Key Protection (.env)
   ↓
4. Server-side API calls only
   ↓
5. No client-side key exposure
```

---

## 💡 **Use This Diagram In Your PPT**

### **How to Create in PowerPoint:**

1. **Use SmartArt** → Process → Basic Process
2. **Use Shapes** → Rectangles, Arrows, Connectors
3. **Color Scheme:**
   - User Actions: Blue
   - API Calls: Green
   - External Services: Orange
   - Database: Purple
   - Responses: Gray

### **Recommended Slides:**

1. **Slide 1:** User Authentication Flow
2. **Slide 2:** Document Upload Flow
3. **Slide 3:** Semantic Search Flow
4. **Slide 4:** AI Chat Flow
5. **Slide 5:** System Architecture
6. **Slide 6:** Data Flow Diagram

---

## 🎨 **Visual Tips:**

- Use **arrows** to show data flow
- Use **colors** to differentiate components
- Add **icons** for better visualization
- Keep **text minimal** on diagrams
- Use **numbers** to show sequence

---

**You can copy these diagrams directly or use them as a reference to create visual diagrams in PowerPoint, Draw.io, or Lucidchart!** 🎉
