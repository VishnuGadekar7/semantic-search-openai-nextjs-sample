# 🎨 NoteGPT / AI Diagram Tool Prompts

## 📊 System Architecture Diagram Prompt

### **Prompt for NoteGPT:**

```
Create a professional system architecture diagram for an IT Knowledge Dashboard with Semantic Search. 

The system has 3 main layers:

LAYER 1 - FRONTEND (Top):
- Next.js + React application
- Components: Login Page, Dashboard, Analytics Page, Search Component, Upload Modal, AI Chat Component
- Color: Light Blue (#3B82F6)
- Style: Rounded rectangles

LAYER 2 - API LAYER (Middle):
- Next.js API Routes
- Three main endpoints: /api/search-demo, /api/upload-document-demo, /api/chat-demo
- Color: Green (#10B981)
- Style: Rounded rectangles
- Show HTTP arrows connecting from Frontend to API

LAYER 3 - EXTERNAL SERVICES (Bottom):
Split into 3 boxes:

Box 1 - OpenAI API:
- Contains: Embeddings API (text-embedding-ada-002) and GPT-4 Chat Model
- Color: Orange (#F59E0B)

Box 2 - Pinecone Vector Database:
- Functions: Stores document embeddings, Performs similarity search, Returns relevant documents
- Color: Purple (#8B5CF6)

Box 3 - OpenRouter (Optional):
- Alternative LLM provider, Fallback for chat
- Color: Gray (#6B7280)

CONNECTIONS:
- Frontend → API Layer: Solid arrows labeled "HTTP Requests"
- API Layer → OpenAI: Arrows labeled "Generate Embeddings" and "Chat Requests"
- API Layer → Pinecone: Arrows labeled "Store/Query Vectors"
- API Layer → OpenRouter: Dashed arrow labeled "Fallback"

STYLE:
- Modern, clean design
- Use rounded corners
- Add icons: 🔐 for auth, 🔍 for search, 📤 for upload, 💬 for chat
- Professional color scheme
- Clear labels and hierarchy
```

---

## 🔄 Data Flow Diagram Prompt

### **Prompt for NoteGPT:**

```
Create a data flow diagram showing how semantic search works in an AI-powered knowledge base system.

FLOW SEQUENCE (Left to Right):

STEP 1 - USER INPUT:
- Box: "User Query"
- Example text: "VPN connection issues"
- Icon: 👤
- Color: Blue

↓ Arrow labeled "Submit"

STEP 2 - TEXT PROCESSING:
- Box: "Query Processing"
- Text: "Text preprocessing & cleaning"
- Color: Light Blue

↓ Arrow labeled "Send to API"

STEP 3 - EMBEDDING GENERATION:
- Box: "OpenAI Embeddings API"
- Text: "text-embedding-ada-002"
- Sub-text: "Converts text → 1536-dim vector"
- Example: "[0.123, -0.456, 0.789, ...]"
- Color: Orange

↓ Arrow labeled "Vector"

STEP 4 - VECTOR SEARCH:
- Box: "Pinecone Database"
- Text: "Similarity Search"
- Sub-text: "Cosine similarity comparison"
- Color: Purple

↓ Arrow labeled "Top K matches"

STEP 5 - RANKING:
- Box: "Result Ranking"
- Text: "Sort by relevance score"
- Example scores: "0.92, 0.85, 0.78"
- Color: Green

↓ Arrow labeled "Ranked results"

STEP 6 - DISPLAY:
- Box: "Frontend Display"
- Text: "Show results to user"
- List: "1. VPN Guide (92%), 2. Network Setup (85%), 3. Security Docs (78%)"
- Color: Blue

STYLE:
- Horizontal flow (left to right)
- Use gradient arrows
- Add small icons for each step
- Show example data in each box
- Professional and clean
```

---

## 💬 AI Chat Flow Diagram Prompt

### **Prompt for NoteGPT:**

```
Create a sequence diagram for AI-powered chat assistant in a document knowledge base.

PARTICIPANTS (Vertical columns):
1. User (Left) - Icon: 👤
2. Frontend (Chat UI) - Color: Blue
3. API Route (/api/chat) - Color: Green
4. OpenAI GPT-4 - Color: Orange
5. Response (Right) - Color: Purple

SEQUENCE FLOW (Top to Bottom):

1. User → Frontend: "Types question: 'How to configure VPN?'"
   Arrow: Solid, labeled "Input"

2. Frontend → API Route: "POST request with message + document context"
   Arrow: Solid, labeled "HTTP Request"

3. API Route → OpenAI GPT-4: "Send conversation history + document text"
   Arrow: Solid, labeled "API Call"

4. OpenAI GPT-4 (Internal): "Process: Analyze question, Reference document, Generate answer"
   Box: Dashed border, labeled "AI Processing"

5. OpenAI GPT-4 → API Route: "Stream response tokens"
   Arrow: Dashed, labeled "Streaming"

6. API Route → Frontend: "Forward response stream"
   Arrow: Dashed, labeled "Real-time"

7. Frontend → User: "Display AI answer with formatting"
   Arrow: Solid, labeled "Render"

STYLE:
- Vertical sequence diagram
- Use different arrow styles (solid vs dashed)
- Add timing indicators
- Show data payload examples
- Professional UML-style
```

---

## 📤 Document Upload Flow Prompt

### **Prompt for NoteGPT:**

```
Create a flowchart for document upload and processing in a semantic search system.

START: User selects file

DECISION 1: "Valid file type?"
- YES → Continue
- NO → Show error "Invalid file type"

PROCESS 1: "Extract text from document"
- Box: "Text Extraction"
- Supports: .txt, .pdf, .doc

PROCESS 2: "Generate embeddings"
- Box: "OpenAI Embeddings API"
- Convert text → vector (1536 dimensions)

PROCESS 3: "Store in database"
- Box: "Pinecone Vector DB"
- Store: Document ID, Vector, Metadata

DECISION 2: "Upload successful?"
- YES → Show success message
- NO → Show error and retry option

END: Document available for search

STYLE:
- Traditional flowchart
- Use standard shapes: Rectangle (process), Diamond (decision), Oval (start/end)
- Color code: Blue (process), Yellow (decision), Green (success), Red (error)
- Add icons for each step
- Clear arrows with labels
```

---

## 🏗️ Technology Stack Diagram Prompt

### **Prompt for NoteGPT:**

```
Create a technology stack visualization showing all technologies used in the IT Knowledge Dashboard.

LAYOUT: Horizontal layers (bottom to top)

LAYER 1 - INFRASTRUCTURE (Bottom):
- Vercel (Deployment)
- Node.js Runtime
- Color: Dark Gray

LAYER 2 - BACKEND:
- Next.js API Routes
- TypeScript
- Color: Green

LAYER 3 - FRONTEND:
- Next.js Framework
- React 18
- Base Web UI Components
- Styled Components
- Color: Blue

LAYER 4 - AI/ML SERVICES:
- OpenAI GPT-4
- OpenAI Embeddings (text-embedding-ada-002)
- OpenRouter (Alternative)
- Color: Orange

LAYER 5 - DATABASE:
- Pinecone Vector Database
- Color: Purple

LAYER 6 - FEATURES (Top):
- Semantic Search
- AI Chat Assistant
- Document Upload
- Analytics Dashboard
- Color: Light Blue

STYLE:
- Pyramid or layered stack
- Each layer shows technology logos
- Add version numbers
- Use modern, flat design
- Show connections between layers
```

---

## 🔐 Authentication Flow Prompt

### **Prompt for NoteGPT:**

```
Create a simple authentication flow diagram for a Next.js application.

FLOW (Top to Bottom):

START: User opens application

STEP 1: "Login Page"
- Input fields: Username, Password
- Button: Login

DECISION: "Credentials valid?"
- Check: username === "admin" && password === "admin123"

IF YES:
→ Store user in localStorage
→ Redirect to /dashboard
→ Show success message

IF NO:
→ Show error message
→ Stay on login page
→ Allow retry

PROTECTED ROUTES:
- Dashboard: Check localStorage for user
- Analytics: Check localStorage for user
- If no user → Redirect to login

LOGOUT:
- Clear localStorage
- Redirect to login page

STYLE:
- Simple flowchart
- Use green for success paths
- Use red for error paths
- Add icons: 🔐 for login, ✅ for success, ❌ for error
- Clean and minimal
```

---

## 📊 Performance Metrics Diagram Prompt

### **Prompt for NoteGPT:**

```
Create an infographic-style diagram showing system performance metrics.

LAYOUT: Dashboard style with metric cards

CARD 1 - Search Performance:
- Icon: 🔍
- Metric: "0.3 seconds"
- Label: "Average search time"
- Trend: ↓ 40% improvement
- Color: Green

CARD 2 - AI Response:
- Icon: 🤖
- Metric: "0.8 seconds"
- Label: "AI chat response time"
- Trend: ↓ 35% improvement
- Color: Blue

CARD 3 - Document Processing:
- Icon: 📄
- Metric: "1.2 seconds"
- Label: "Upload & embedding time"
- Trend: ↓ 25% improvement
- Color: Orange

CARD 4 - Accuracy:
- Icon: 🎯
- Metric: "94%"
- Label: "Query accuracy rate"
- Trend: ↑ 8% improvement
- Color: Purple

CARD 5 - Uptime:
- Icon: ✅
- Metric: "99.9%"
- Label: "System availability"
- Trend: Stable
- Color: Green

CARD 6 - Users:
- Icon: 👥
- Metric: "500+"
- Label: "Concurrent users supported"
- Trend: ↑ 150% capacity
- Color: Blue

STYLE:
- Modern dashboard cards
- Large numbers
- Small trend indicators
- Icons for visual appeal
- Professional color scheme
```

---

## 🎯 Quick Tips for NoteGPT:

### **Best Practices:**

1. **Be Specific:** Mention exact colors, shapes, and layouts
2. **Use Examples:** Include sample data/text in boxes
3. **Specify Style:** Modern, professional, clean, minimal
4. **Add Icons:** Emojis or icon names for visual appeal
5. **Define Connections:** Describe arrow types and labels
6. **Color Code:** Assign colors to different components
7. **Add Context:** Explain what each component does

### **Alternative Tools:**

If NoteGPT doesn't work well, try:
- **Mermaid Live Editor** (mermaid.live)
- **Draw.io** (app.diagrams.net)
- **Excalidraw** (excalidraw.com)
- **Lucidchart** (lucidchart.com)
- **Figma** (figma.com)

---

## 📋 Copy-Paste Ready Prompts:

### **For Quick System Architecture:**

```
Create a 3-layer system architecture diagram: 
1) Frontend (Next.js/React - Blue) with Login, Dashboard, Search, Upload, Chat components
2) API Layer (Next.js API Routes - Green) with /api/search, /api/upload, /api/chat endpoints
3) External Services (Orange/Purple) with OpenAI API, Pinecone Vector DB, and OpenRouter
Show arrows connecting layers with labels. Use modern, professional style with rounded corners.
```

### **For Quick Data Flow:**

```
Create a horizontal data flow diagram showing: User Query → Text Processing → OpenAI Embeddings (vector generation) → Pinecone Search (similarity matching) → Result Ranking → Display Results. Use different colors for each step, add example data, and show arrows between steps.
```

---

**Copy any of these prompts directly into NoteGPT, ChatGPT, Claude, or any AI diagram tool!** 🎨✨

They're optimized for generating professional diagrams for your PPT presentation! 🚀
