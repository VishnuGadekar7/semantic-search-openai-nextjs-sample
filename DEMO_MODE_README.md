# 🎯 Demo Mode - IT Knowledge Dashboard

This application is currently running in **DEMO MODE** - a fully functional prototype that works **without any API keys or external services**.

## ✨ Features Available in Demo Mode

### 📚 Pre-loaded Knowledge Base
- **5 IT Support Documents** covering:
  - VPN Connection Troubleshooting
  - Microsoft Office 365 Installation
  - Printer Setup & Configuration
  - Password Security Best Practices
  - Email Configuration (Outlook)

### 🔍 Smart Search
- Search across all documents by keywords, categories, or tags
- Try searching for: `VPN`, `password`, `printer`, `email`, `office`
- Results include priority levels and category tags

### 💬 AI Assistant (Simulated)
- Ask questions about any loaded document
- Get intelligent, context-aware responses
- Responses include step-by-step instructions and troubleshooting tips
- Example questions:
  - "How do I fix VPN connection issues?"
  - "What are the password requirements?"
  - "How do I setup a printer?"

### 📊 Analytics Dashboard
- **Issue Categories Chart**: Visual breakdown of ticket categories
- **Resolution Time Trends**: Track average resolution times over months
- **Quick Stats Panel**: Real-time metrics on documents, searches, and chats

### 📤 Document Upload (Simulated)
- Upload interface for .txt, .json, .csv files
- Metadata fields: Category, Priority, Resolution Time, Tags
- Simulated processing with realistic delays

## 🎨 Professional UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Styling**: Clean, professional interface using BaseUI components
- **Real-time Updates**: Live search results and chat responses
- **Loading States**: Smooth animations and loading indicators
- **Color-coded Tags**: Priority levels (High/Medium/Low) with visual indicators
- **Interactive Charts**: Beautiful data visualizations

## 🚀 How to Use for Presentation

### 1. Login
- Username: `admin` or `user`
- Password: `password`
- Role-based access (admin sees admin dashboard)

### 2. Search Demo
1. Type a search query (e.g., "VPN")
2. Press Enter to see filtered results
3. Click on any result to view the full document

### 3. AI Chat Demo
1. Select a document from search results
2. Type a question in the AI Assistant panel
3. Watch the AI generate a contextual response
4. Try different questions to see varied responses

### 4. Analytics Demo
- Scroll down to see the analytics charts
- View issue category distribution
- Check resolution time trends

### 5. Upload Demo
1. Click "Upload Document" in the header
2. Select a file (.txt, .json, or .csv)
3. Fill in metadata fields
4. Click Upload to see the simulation

## 📸 Perfect for Screenshots

The demo mode provides:
- ✅ Realistic data and interactions
- ✅ Professional visual design
- ✅ No error messages or API failures
- ✅ Consistent, predictable behavior
- ✅ Multiple use cases demonstrated

## 🔧 Switching to Production Mode

When you have API keys, simply change in `src/lib/mockData.ts`:

```typescript
export const DEMO_MODE = false; // Change to false
```

Then add your API keys to `.env.local`:
```
OPENAI_API_KEY=your_key_here
PINECONE_API_KEY=your_key_here
PINECONE_INDEX_NAME=your_index
PINECONE_ENVIRONMENT=your_environment
```

## 📋 Mock Data Details

### Documents (5 total)
1. **VPN Troubleshooting** - High Priority, Networking
2. **Office 365 Installation** - Medium Priority, Software
3. **Printer Setup** - Low Priority, Hardware
4. **Password Security** - High Priority, Security
5. **Email Configuration** - Medium Priority, Software

### Analytics Data
- **Categories**: Networking (45), Software (35), Hardware (28), Security (25), Access (17)
- **Resolution Times**: Trending downward from 32min to 18min over 6 months
- **Priority Distribution**: High (42), Medium (68), Low (40)

## 🎓 Use Cases Demonstrated

1. **Knowledge Base Search** - Find relevant IT documentation quickly
2. **AI-Powered Support** - Get instant answers from documentation
3. **Document Management** - Upload and categorize support documents
4. **Analytics & Insights** - Track support metrics and trends
5. **User Experience** - Clean, intuitive interface for IT staff

## 💡 Tips for Best Presentation

1. **Start with Search**: Show how easy it is to find information
2. **Demonstrate AI**: Ask a question and show the intelligent response
3. **Highlight Analytics**: Show the visual insights and trends
4. **Show Upload Flow**: Demonstrate how new documents are added
5. **Emphasize Speed**: Point out the instant responses (no API delays)

---

**Note**: All data is simulated and stored in memory. Refreshing the page will reset to initial state. Perfect for consistent, repeatable demonstrations!
