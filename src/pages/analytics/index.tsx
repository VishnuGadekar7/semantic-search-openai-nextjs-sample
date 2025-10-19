import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { styled } from 'baseui';
import { Button } from 'baseui/button';
import { HeadingLarge, HeadingSmall, LabelSmall } from 'baseui/typography';
import { Card } from 'baseui/card';
import { Charts } from '../../components/charts';
import { mockAnalyticsData, DEMO_MODE } from '../../lib/mockData';

const Page = styled('div', ({ $theme }) => ({
  minHeight: '100vh',
  background: '#000000',
  display: 'flex',
  flexDirection: 'column',
}));

const Header = styled('div', ({ $theme }) => ({
  padding: '16px 24px',
  background: '#000000',
  borderBottom: '1px solid #2a2a2a',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const Content = styled('div', ({ $theme }) => ({
  flex: 1,
  padding: '32px 24px',
  maxWidth: '1600px',
  width: '100%',
  margin: '0 auto',
}));

const ChartsGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '20px',
  marginBottom: '32px',
  '@media screen and (min-width: 768px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
  },
  '@media screen and (min-width: 1200px)': {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
});

const StatsGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '20px',
  marginBottom: '32px',
});

const StatCard = styled('div', ({ $theme }) => ({
  padding: '24px',
  background: '#141414',
  borderRadius: '8px',
  border: '1px solid #2a2a2a',
  transition: 'all 0.3s ease',
  ':hover': {
    transform: 'translateY(-4px)',
    borderColor: '#e50914',
  },
}));

const StatLabel = styled('div', ({ $theme }) => ({
  fontSize: '14px',
  color: '#8c8c8c',
  marginBottom: '8px',
  fontWeight: '500',
}));

const StatValue = styled('div', ({ $theme }) => ({
  fontSize: '36px',
  fontWeight: '700',
  color: '#e5e5e5',
  marginBottom: '4px',
}));

export default function AnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const [categoryData] = useState(DEMO_MODE ? mockAnalyticsData.categoryData : [
    { category: 'Networking', count: 5 },
    { category: 'Software', count: 8 },
    { category: 'Hardware', count: 3 },
    { category: 'Security', count: 6 }
  ]);

  const [resolutionTimeData] = useState(DEMO_MODE ? mockAnalyticsData.resolutionTimeData : [
    { month: 'Jan', time: 30 },
    { month: 'Feb', time: 25 },
    { month: 'Mar', time: 35 },
    { month: 'Apr', time: 28 },
    { month: 'May', time: 32 }
  ]);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
      return;
    }
    setIsLoading(false);
  }, [router]);

  const handleBack = () => {
    router.push('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Calculate totals
  const totalTickets = categoryData.reduce((sum: number, item: any) => sum + item.count, 0);
  const avgResolutionTime = Math.round(
    resolutionTimeData.reduce((sum: number, item: any) => sum + item.time, 0) / resolutionTimeData.length
  );
  const highPriorityCount = mockAnalyticsData.priorityData?.find(p => p.priority === 'High')?.count || 42;
  const resolvedCount = mockAnalyticsData.recentTickets?.filter(t => t.status === 'Resolved').length || 4;

  return (
    <Page>
      <Head>
        <title>Analytics - IT Knowledge Dashboard</title>
      </Head>

      <Header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Button 
            onClick={handleBack} 
            size="compact" 
            overrides={{
              BaseButton: {
                style: {
                  color: '#e5e5e5',
                  background: 'transparent',
                  ':hover': {
                    background: '#1f1f1f',
                    color: '#e50914'
                  }
                }
              }
            }}
          >
            ← Back to Dashboard
          </Button>
          <div style={{ 
            fontSize: '28px', 
            fontWeight: '700',
            color: '#e5e5e5',
            letterSpacing: '-0.5px'
          }}>
            📊 Analytics Dashboard
          </div>
        </div>
        <Button 
          onClick={handleLogout} 
          size="compact"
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
        >
          Logout
        </Button>
      </Header>

      <Content>
        {/* Key Metrics */}
        <div style={{ marginBottom: '40px' }}>
          <HeadingSmall marginBottom="scale600" style={{ color: '#e5e5e5', fontSize: '24px', fontWeight: '600' }}>Key Metrics</HeadingSmall>
          <StatsGrid>
            <StatCard>
              <StatLabel>Total Tickets</StatLabel>
              <StatValue>{totalTickets}</StatValue>
              <LabelSmall color="#10B981">All categories</LabelSmall>
            </StatCard>
            <StatCard>
              <StatLabel>Avg Resolution Time</StatLabel>
              <StatValue>{avgResolutionTime}m</StatValue>
              <LabelSmall color="#10B981">↓ 15% this month</LabelSmall>
            </StatCard>
            <StatCard>
              <StatLabel>High Priority</StatLabel>
              <StatValue>{highPriorityCount}</StatValue>
              <LabelSmall color="#EF4444">Requires attention</LabelSmall>
            </StatCard>
            <StatCard>
              <StatLabel>Resolved Today</StatLabel>
              <StatValue>{resolvedCount}</StatValue>
              <LabelSmall color="#10B981">↑ 20% vs yesterday</LabelSmall>
            </StatCard>
          </StatsGrid>
        </div>

        {/* Charts */}
        <div style={{ marginBottom: '32px' }}>
          <HeadingSmall marginBottom="scale600" style={{ color: '#e5e5e5', fontSize: '24px', fontWeight: '600' }}>Detailed Analytics</HeadingSmall>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '20px',
            '@media screen and (min-width: 1024px)': {
              gridTemplateColumns: '2fr 1fr'
            }
          }}>
            <Card
              overrides={{
                Root: {
                  style: { 
                    height: '450px', 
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
                  📊 Issue Categories
                </HeadingSmall>
                <LabelSmall style={{ color: '#8c8c8c', marginTop: '4px' }}>
                  Distribution by category
                </LabelSmall>
              </div>
              <div style={{ flex: 1, padding: '20px' }}>
                <Charts.BarChart data={categoryData} />
              </div>
            </Card>

            <Card
              overrides={{
                Root: {
                  style: { 
                    height: '450px', 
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
                  📈 Resolution Time Trends
                </HeadingSmall>
                <LabelSmall style={{ color: '#8c8c8c', marginTop: '4px' }}>
                  Average time in minutes
                </LabelSmall>
              </div>
              <div style={{ flex: 1, padding: '20px' }}>
                <Charts.LineChart data={resolutionTimeData} />
              </div>
            </Card>
          </div>
        </div>

        {/* Priority Distribution */}
        {mockAnalyticsData.priorityData && (
          <div>
            <HeadingSmall marginBottom="scale600">Priority Distribution</HeadingSmall>
            <ChartsGrid>
              <Card>
                <div style={{ padding: '16px' }}>
                  {mockAnalyticsData.priorityData.map((item) => (
                    <div 
                      key={item.priority}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        marginBottom: '8px',
                        background: '#f9f9f9',
                        borderRadius: '8px',
                        borderLeft: `4px solid ${item.color}`
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '600', color: '#333' }}>{item.priority} Priority</div>
                        <LabelSmall color="#666">{item.count} tickets</LabelSmall>
                      </div>
                      <div style={{ 
                        fontSize: '24px', 
                        fontWeight: '600',
                        color: item.color
                      }}>
                        {item.count}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div style={{ padding: '16px' }}>
                  <HeadingSmall margin="0" marginBottom="scale600">Recent Activity</HeadingSmall>
                  {mockAnalyticsData.recentTickets?.slice(0, 5).map((ticket) => (
                    <div 
                      key={ticket.id}
                      style={{
                        padding: '12px',
                        marginBottom: '8px',
                        background: '#f9f9f9',
                        borderRadius: '8px',
                        borderLeft: `4px solid ${ticket.status === 'Resolved' ? '#10B981' : '#F59E0B'}`
                      }}
                    >
                      <div style={{ fontWeight: '600', fontSize: '14px', color: '#333' }}>
                        {ticket.title}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                        <LabelSmall color="#666">{ticket.id}</LabelSmall>
                        <LabelSmall color="#666">•</LabelSmall>
                        <LabelSmall color="#666">{ticket.category}</LabelSmall>
                        <LabelSmall color="#666">•</LabelSmall>
                        <LabelSmall style={{ color: ticket.status === 'Resolved' ? '#10B981' : '#F59E0B' }}>
                          {ticket.status}
                        </LabelSmall>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </ChartsGrid>
          </div>
        )}
      </Content>
    </Page>
  );
}
