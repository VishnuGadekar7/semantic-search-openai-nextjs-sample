import { styled, useStyletron } from 'baseui';
import { ParagraphSmall, LabelSmall } from 'baseui/typography';
import { Button, KIND, SIZE } from 'baseui/button';

const Container = styled('div', ({ $theme }) => ({ padding: '12px', overflow: 'auto', height: '100%', background: $theme.colors.backgroundPrimary }));
const Item = styled('div', { marginBottom: '12px', padding: '8px', borderRadius: '6px', background: 'rgba(0,0,0,0.02)' });

export const ResultsList = ({ results, onSelect }: { results: any[], onSelect: (item: any) => void }) => {
  const [css, theme] = useStyletron();
  return (
    <Container>
      <h3>Results</h3>
      {results.length === 0 && <ParagraphSmall>No results</ParagraphSmall>}
      {results.map((r, idx) => (
        <Item key={r.id || idx}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <LabelSmall>{r.metadata?.documentName || 'unknown'}</LabelSmall>
              <div style={{ fontSize: 12, color: theme.colors.contentSecondary }}>{r.metadata?.pageContent?.slice(0, 200)}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12 }}>Category: {r.metadata?.ticketCategory || '-'}</div>
                <div style={{ fontSize: 12 }}>Priority: {r.metadata?.priority || '-'}</div>
                <div style={{ fontSize: 12 }}>Resolution: {r.metadata?.resolutionTime || '-'} mins</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button size={SIZE.compact} onClick={() => onSelect(r)}>Open</Button>
                <Button size={SIZE.compact} kind={KIND.tertiary}>Helpful</Button>
                <Button size={SIZE.compact} kind={KIND.tertiary}>Not helpful</Button>
              </div>
            </div>
          </div>
        </Item>
      ))}
    </Container>
  );
};
