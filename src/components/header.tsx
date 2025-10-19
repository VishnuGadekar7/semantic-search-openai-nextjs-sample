import { LabelSmall } from 'baseui/typography';
import Upload from 'baseui/icon/upload';
import { Button, KIND, SIZE } from 'baseui/button';
import { styled } from 'baseui';
import { useRouter } from 'next/router';

interface Document {
  id: string;
  name: string;
  text: string;
}

const Container = styled('div', ({ $theme }) => ({
  padding: '16px 20px',
  background: '#000000',
  borderBottom: '1px solid #2a2a2a',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  '@media screen and (min-width: 768px)': {
    flexDirection: 'row',
    padding: '16px 24px',
    alignItems: 'center',
    justifyContent: 'space-between',
  }
}));

const Group = styled('div', {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '4px',
  '@media screen and (min-width: 768px)': {
    gap: '8px',
    flexWrap: 'nowrap'
  }
});

export const Header = ({
  activeDocument,
  setUploadModalIsOpen,
  setAboutModalIsOpen,
  onShowSearch,
  onShowAnalytics,
}: {
  activeDocument: Document;
  setUploadModalIsOpen: (isOpen: boolean) => void;
  setAboutModalIsOpen: (isOpen: boolean) => void;
  onShowSearch?: () => void;
  onShowAnalytics?: () => void;
}) => {
  const router = useRouter();

  const handleAnalyticsClick = () => {
    router.push('/analytics');
  };

  return (
    <Container>
      <div style={{ 
        fontSize: '24px', 
        fontWeight: '700',
        color: '#e50914',
        letterSpacing: '-0.5px'
      }}>
        IT KNOWLEDGE
      </div>
      <Group>
        <Button 
          size={SIZE.compact} 
          kind={KIND.tertiary}
          onClick={handleAnalyticsClick}
          overrides={{
            BaseButton: {
              style: {
                color: '#e5e5e5',
                ':hover': {
                  background: '#1f1f1f',
                  color: '#e50914'
                }
              }
            }
          }}
        >
          📊 Analytics
        </Button>
        <Button
          size={SIZE.compact}
          kind={KIND.tertiary}
          onClick={() => setAboutModalIsOpen(true)}
          overrides={{
            BaseButton: {
              style: {
                color: '#e5e5e5',
                ':hover': {
                  background: '#1f1f1f',
                  color: '#e50914'
                }
              }
            }
          }}
        >
          About
        </Button>

        <Button
          startEnhancer={<Upload />}
          size={SIZE.compact}
          overrides={{
            BaseButton: {
              style: {
                background: '#e50914',
                color: '#ffffff',
                ':hover': {
                  background: '#f40612'
                }
              }
            }
          }}
          onClick={() => setUploadModalIsOpen(true)}
        >
          Upload Document
        </Button>
      </Group>
    </Container>
  );
};
