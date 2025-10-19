import React from 'react';
import { styled } from 'baseui';
import { DocumentView } from '../document-view';
import { ChatView } from '../chat-view';
import { Search } from 'baseui/icon';
import { StatefulInput } from 'baseui/input';
import { HeadingSmall, HeadingXSmall } from 'baseui/typography';
import { Card } from 'baseui/card';
import { Notification } from 'baseui/notification';

const Container = styled('div', ({ $theme }) => ({
  height: 'calc(100% - 53px)',
  width: '100%',
  display: 'grid',
  gridTemplateColumns: '380px 1fr',
  gap: $theme.sizing.scale600,
  padding: $theme.sizing.scale600,
  background: $theme.colors.backgroundSecondary,
}));

const LeftPanel = styled('div', ({ $theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: $theme.sizing.scale600,
  height: '100%',
  background: $theme.colors.backgroundPrimary,
  borderRadius: $theme.borders.radius400,
  padding: $theme.sizing.scale600,
  boxShadow: $theme.lighting.shadow400,
}));

const MainPanel = styled('div', ({ $theme }) => ({
  display: 'grid',
  gridTemplateRows: '1fr 350px',
  gap: $theme.sizing.scale600,
  height: '100%',
}));

const SearchInput = styled(StatefulInput, ({ $theme }) => ({
  marginBottom: $theme.sizing.scale600,
}));

const DocumentList = styled('div', ({ $theme }) => ({
  flex: 1,
  overflowY: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: $theme.sizing.scale300,
  '::-webkit-scrollbar': {
    width: '8px',
  },
  '::-webkit-scrollbar-track': {
    background: $theme.colors.backgroundTertiary,
    borderRadius: '4px',
  },
  '::-webkit-scrollbar-thumb': {
    background: $theme.colors.primary,
    borderRadius: '4px',
  },
}));

const StyledCard = ({ children, isActive, onClick }: {
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}) => (
  <div onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
    <Card
      overrides={{
        Root: {
          style: ({ $theme }) => ({
            marginBottom: 0,
            backgroundColor: isActive
              ? $theme.colors.backgroundTertiary
              : $theme.colors.backgroundPrimary,
            border: isActive
              ? `2px solid ${$theme.colors.primary}`
              : '2px solid transparent',
            transition: 'all 0.2s',
            ...(onClick && {
              ':hover': {
                transform: 'translateY(-2px)',
                boxShadow: $theme.lighting.shadow500,
              },
            }),
          }),
        },
      }}
    >
      {children}
    </Card>
  </div>
);

interface DashboardContentProps {
  documents: Array<{ id: string; name: string; text: string; }>;
  results: any[];
  activeDocument: { id: string; name: string; text: string; } | null;
  messages: any[];
  input: string;
  highlightedText: string;
  setInput: (input: string) => void;
  runSearch: (query: string) => void;
  selectDocument: (doc: any) => void;
  sendQuery: () => void;
}

export default function DashboardContent({
  documents,
  results,
  activeDocument,
  messages,
  input,
  highlightedText,
  setInput,
  runSearch,
  selectDocument,
  sendQuery,
}: DashboardContentProps) {
  return (
    <Container>
      <LeftPanel>
        <div>
          <HeadingSmall marginTop="0" marginBottom="scale300">
            Documents
          </HeadingSmall>
          <SearchInput
            endEnhancer={<Search size={24} />}
            placeholder="Search documents..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                const target = e.target as HTMLInputElement;
                runSearch(target.value);
              }
            }}
          />
          {documents.length === 0 && !results.length && (
            <Notification kind="info">
              No documents yet. Click "Upload" to add some!
            </Notification>
          )}
        </div>

        <DocumentList>
          {results.map((result, index) => (
            <StyledCard
              key={index}
              isActive={activeDocument?.id === result.id}
              onClick={() => selectDocument(result)}
            >
              <HeadingXSmall marginTop="0" marginBottom="scale100">
                {result.name}
              </HeadingXSmall>
              <div
                style={{
                  fontSize: '14px',
                  color: '#666',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {result.text.substring(0, 150)}...
              </div>
            </StyledCard>
          ))}
        </DocumentList>
      </LeftPanel>

      <MainPanel>
        <StyledCard>
          <DocumentView activeDocument={activeDocument} highlightedText={highlightedText} />
        </StyledCard>
        <StyledCard>
          <ChatView
            messages={messages}
            input={input}
            setInput={setInput}
            sendQuery={sendQuery}
            activeDocument={activeDocument}
          />
        </StyledCard>
      </MainPanel>
    </Container>
  );
}