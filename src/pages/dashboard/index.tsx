import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { styled } from 'baseui';
import { Header } from '../../components/header';
import { DocumentView } from '../../components/document-view';
import { DocumentUploadModal } from '../../components/document-upload-modal';
import { ChatView } from '../../components/chat-view';
import { Search } from 'baseui/icon';
import { Input, StatefulInput } from 'baseui/input';
import { HeadingSmall, HeadingXSmall, LabelMedium, LabelSmall } from 'baseui/typography';
import { Card } from 'baseui/card';
import { ProgressBar } from 'baseui/progress-bar';
import { Tag } from 'baseui/tag';
import { Notification, KIND } from 'baseui/notification';
import { mockDocuments, mockAnalyticsData, DEMO_MODE } from '../../lib/mockData';

export const NAV_HEIGHT = 53;

const Page = styled('div', ({ $theme }) => ({
  position: 'absolute',
  background: '#000000',
  height: '100%',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
}));

const MainLayout = styled('div', ({ $theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gridTemplateRows: 'auto auto auto',
  gap: '16px',
  padding: '16px',
  height: 'auto',
  minHeight: 'calc(100vh - 60px)',
  background: '#000000',
  '@media screen and (min-width: 768px)': {
    padding: '20px',
    gridTemplateColumns: '280px 1fr',
    gridTemplateRows: '1fr auto',
    gap: '20px',
  },
  '@media screen and (min-width: 1024px)': {
    gridTemplateColumns: '320px 1fr 280px',
  },
}));

const LeftPanel = styled('div', ({ $theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  background: '#141414',
  borderRadius: '8px',
  padding: '20px',
  border: '1px solid #2a2a2a',
  '@media screen and (min-width: 768px)': {
    padding: '24px',
  },
  '@media screen and (max-width: 767px)': {
    order: 1,
    maxHeight: '300px',
    overflowY: 'auto'
  }
}));

const ContentArea = styled('div', ({ $theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: $theme.sizing.scale600,
}));

const StatusPanel = styled('div', ({ $theme }) => ({
  background: '#141414',
  borderRadius: '8px',
  padding: '24px',
  border: '1px solid #2a2a2a',
}));

const ResultItem = styled('div', ({ $theme }) => ({
  padding: '16px',
  borderBottom: '1px solid #2a2a2a',
  cursor: 'pointer',
  borderRadius: '6px',
  marginBottom: '8px',
  transition: 'all 0.3s ease',
  ':hover': {
    background: '#1f1f1f',
    transform: 'scale(1.02)',
    borderColor: '#e50914',
  },
}));

import DashboardContent from '../../components/dashboard/DashboardContent';

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [documents, setDocuments] = useState<Array<{ id: string; name: string; text: string; }>>([]);
  const [uploadModalIsOpen, setUploadModalIsOpen] = useState(false);
  const [activeDocument, setActiveDocument] = useState<{ id: string; name: string; text: string; } | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [highlightedText, setHighlightedText] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);


  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
      return;
    }
    
    // Load demo documents
    if (DEMO_MODE) {
      setDocuments(mockDocuments as any);
      setResults(mockDocuments.slice(0, 3) as any);
      setActiveDocument(mockDocuments[0] as any);
    }
    
    setIsLoading(false);
  }, [router]);

  const sendQuery = async () => {
    if (!input.trim()) return;
    
    // Add user message immediately
    const userMessage = { role: 'user', content: input };
    const loadingMessage = { role: 'assistant', content: '', isLoading: true };
    setMessages([...messages, userMessage, loadingMessage]);
    setInput('');
    
    try {
      const apiEndpoint = DEMO_MODE ? '/api/chat-demo' : '/api/chat';
      const res = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          activeDocument: activeDocument?.text,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch');
      }

      const json = await res.json();
      setHighlightedText(json.highlightedText || '');
      setMessages([...messages, userMessage, { role: 'assistant', content: json.message }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages([...messages, userMessage, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    }
  };

  const selectDocument = (doc: { id: string; name: string; text: string; }) => {
    setActiveDocument(doc);
    setHighlightedText('');
  };

  const runSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      const apiEndpoint = DEMO_MODE ? '/api/search-demo' : '/api/search';
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });
      
      if (!response.ok) {
        throw new Error('Search failed');
      }
      
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Error during search:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Page>
      <Header
        activeDocument={activeDocument}
        setUploadModalIsOpen={setUploadModalIsOpen}
        setAboutModalIsOpen={() => { }}
        onShowSearch={() => setShowAnalytics(false)}
        onShowAnalytics={() => setShowAnalytics(true)}
      />
      <DocumentUploadModal
        isOpen={uploadModalIsOpen}
        setIsOpen={setUploadModalIsOpen}
        setActiveDocument={(doc) => setActiveDocument(doc as any)}
      />
      <MainLayout>
        <LeftPanel>
          <div>
            <div style={{ marginBottom: '12px' }}>
              <HeadingSmall marginTop="0" marginBottom="4px" style={{ color: '#e5e5e5', fontWeight: '600' }}>
                🔍 Search Knowledge Base
              </HeadingSmall>
              <LabelSmall style={{ color: '#8c8c8c' }}>
                Find IT support documents
              </LabelSmall>
            </div>
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              endEnhancer={<Search size={24} />}
              placeholder="Try: VPN, password, printer..."
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  runSearch(searchQuery);
                }
              }}
            />
          </div>

          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '12px',
              paddingBottom: '8px',
              borderBottom: '1px solid #2a2a2a'
            }}>
              <HeadingXSmall margin="0" style={{ color: '#e5e5e5', fontWeight: '600' }}>
                Search Results
              </HeadingXSmall>
              <LabelSmall style={{ 
                background: '#e50914', 
                padding: '6px 12px', 
                borderRadius: '4px',
                color: '#ffffff',
                fontWeight: '700'
              }}>
                {results.length}
              </LabelSmall>
            </div>
            <div style={{ overflowY: 'auto', flex: 1, maxHeight: '400px' }}>
              {isSearching ? (
                <Notification kind={KIND.info}>Searching...</Notification>
              ) : (
                results.map((result, index) => (
                  <ResultItem 
                    key={result.id || index} 
                    onClick={() => selectDocument(result)}
                    style={{
                      background: activeDocument?.id === result.id ? '#e50914' : 'transparent'
                    }}
                  >
                    <LabelMedium marginBottom="scale100" style={{ color: '#e5e5e5', fontWeight: '500' }}>
                      {result.name}
                    </LabelMedium>
                    <p style={{ margin: '8px 0', fontSize: '13px', color: '#8c8c8c' }}>
                      {result.text.substring(0, 80)}...
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <Tag closeable={false} kind="accent">{result.metadata?.ticketCategory || 'General'}</Tag>
                      <Tag closeable={false} kind={result.metadata?.priority === 'High' ? 'negative' : result.metadata?.priority === 'Medium' ? 'warning' : 'positive'}>
                        {result.metadata?.priority || 'Medium'}
                      </Tag>
                    </div>
                  </ResultItem>
                ))
              )}
              {!isSearching && results.length === 0 && (
                <Notification kind={KIND.info}>
                  {`No results found. Try searching for VPN, password, or printer.`}
                </Notification>
              )}
            </div>
          </div>
        </LeftPanel>

        <ContentArea>
          <Card
            overrides={{
              Root: {
                style: { 
                  height: '500px', 
                  marginBottom: 0,
                  overflow: 'hidden',
                  background: '#141414',
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px'
                }
              },
              Contents: {
                style: {
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 0
                }
              }
            }}
          >
            <div style={{ 
              padding: '20px', 
              borderBottom: '1px solid #2a2a2a',
              background: '#1a1a1a'
            }}>
              <HeadingSmall margin="0" style={{ color: '#e5e5e5', fontWeight: '600' }}>
                📄 Document Viewer
              </HeadingSmall>
              {activeDocument && (
                <LabelSmall style={{ color: '#8c8c8c', marginTop: '4px' }}>
                  {activeDocument.name}
                </LabelSmall>
              )}
            </div>
            <div style={{ flex: 1, overflow: 'auto' }}>
              <DocumentView activeDocument={activeDocument} highlightedText={highlightedText} />
            </div>
          </Card>
          
          <Card
            overrides={{
              Root: {
                style: { 
                  height: '400px', 
                  marginBottom: 0,
                  overflow: 'hidden',
                  background: '#141414',
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px'
                }
              },
              Contents: {
                style: {
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 0
                }
              }
            }}
          >
            <div style={{ 
              padding: '20px', 
              borderBottom: '1px solid #2a2a2a',
              background: '#1a1a1a'
            }}>
              <HeadingSmall margin="0" style={{ color: '#e5e5e5', fontWeight: '600' }}>
                🤖 AI Assistant
              </HeadingSmall>
              <LabelSmall style={{ color: '#8c8c8c', marginTop: '4px' }}>
                Ask questions about the document
              </LabelSmall>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <ChatView 
                messages={messages}
                input={input}
                setInput={setInput}
                sendQuery={sendQuery}
                activeDocument={activeDocument as any}
              />
            </div>
          </Card>
        </ContentArea>

        <StatusPanel>
          <div style={{ 
            marginBottom: '16px',
            paddingBottom: '12px',
            borderBottom: '1px solid #2a2a2a'
          }}>
            <HeadingSmall margin="0" marginBottom="4px" style={{ color: '#e5e5e5', fontWeight: '600' }}>
              📊 Quick Stats
            </HeadingSmall>
            <LabelSmall style={{ color: '#8c8c8c' }}>
              Dashboard metrics
            </LabelSmall>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <LabelSmall style={{ color: '#8c8c8c' }}>Total Documents</LabelSmall>
              <HeadingSmall margin="0" style={{ color: '#e5e5e5' }}>{documents.length}</HeadingSmall>
            </div>
            <div>
              <LabelSmall style={{ color: '#8c8c8c' }}>Active Document</LabelSmall>
              <LabelMedium margin="0" style={{ fontSize: '12px', color: '#e5e5e5' }}>
                {activeDocument?.name ? activeDocument.name.substring(0, 30) + '...' : 'None'}
              </LabelMedium>
            </div>
            <div>
              <LabelSmall style={{ color: '#8c8c8c' }}>Search Results</LabelSmall>
              <HeadingSmall margin="0" style={{ color: '#e5e5e5' }}>{results.length}</HeadingSmall>
            </div>
            <div>
              <LabelSmall style={{ color: '#8c8c8c' }}>Chat Messages</LabelSmall>
              <HeadingSmall margin="0" style={{ color: '#e5e5e5' }}>{messages.length}</HeadingSmall>
            </div>
          </div>
          
          {selectedFiles.length > 0 && (
            <div style={{ marginTop: '16px' }}>
              <LabelMedium marginBottom="scale300">Uploading...</LabelMedium>
              {selectedFiles.map((file, i) => (
                <div key={i} style={{ marginBottom: '12px' }}>
                  <LabelSmall marginBottom="scale100">
                    {file.name}
                  </LabelSmall>
                  <ProgressBar value={75} successValue={100} />
                </div>
              ))}
            </div>
          )}
        </StatusPanel>
      </MainLayout>
    </Page>
  );
}