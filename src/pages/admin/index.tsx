import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { styled } from 'baseui';
import { Button } from 'baseui/button';
import { HeadingLarge, HeadingSmall, LabelMedium, LabelSmall } from 'baseui/typography';
import { Card } from 'baseui/card';
import { Tag } from 'baseui/tag';
import { Notification, KIND } from 'baseui/notification';
import { DEMO_MODE, mockAnalyticsData } from '../../lib/mockData';

const Page = styled('div', ({ $theme }) => ({
  minHeight: '100vh',
  background: $theme.colors.backgroundPrimary,
  padding: $theme.sizing.scale800,
}));

const Header = styled('div', ({ $theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: $theme.sizing.scale800,
}));

const StatsGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '20px',
  marginBottom: '40px',
});

const StatsCard = styled('div', ({ $theme }) => ({
  padding: $theme.sizing.scale800,
  background: $theme.colors.backgroundSecondary,
  borderRadius: $theme.borders.radius300,
  boxShadow: $theme.lighting.shadow400,
  transition: 'transform 0.2s, box-shadow 0.2s',
  ':hover': {
    transform: 'translateY(-4px)',
    boxShadow: $theme.lighting.shadow600,
  },
}));

const StatTitle = styled('div', ({ $theme }) => ({
  fontSize: $theme.typography.LabelMedium.fontSize,
  color: $theme.colors.contentSecondary,
  marginBottom: $theme.sizing.scale300,
}));

const StatValue = styled('div', ({ $theme }) => ({
  fontSize: $theme.typography.HeadingLarge.fontSize,
  color: $theme.colors.contentPrimary,
}));

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDocuments: 0,
    totalQueries: 0,
    activeUsers: 0,
  });
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in and is admin
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    // Fetch stats (enhanced demo data)
    setStats({
      totalUsers: 48,
      totalDocuments: 156,
      totalQueries: 2847,
      activeUsers: 23,
    });
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Page>
      <Head>
        <title>IT Knowledge Dashboard - Admin</title>
      </Head>

      <Header>
        <HeadingLarge>Admin Dashboard</HeadingLarge>
        <Button onClick={handleLogout}>
          Logout
        </Button>
      </Header>

      <StatsGrid>
        <StatsCard>
          <StatTitle>Total Users</StatTitle>
          <StatValue>{stats.totalUsers}</StatValue>
          <LabelSmall color="#10B981">↑ 12% this month</LabelSmall>
        </StatsCard>
        <StatsCard>
          <StatTitle>Active Users</StatTitle>
          <StatValue>{stats.activeUsers}</StatValue>
          <LabelSmall color="#10B981">↑ 8% this week</LabelSmall>
        </StatsCard>
        <StatsCard>
          <StatTitle>Total Documents</StatTitle>
          <StatValue>{stats.totalDocuments}</StatValue>
          <LabelSmall color="#10B981">↑ 15 new this week</LabelSmall>
        </StatsCard>
        <StatsCard>
          <StatTitle>Total Queries</StatTitle>
          <StatValue>{stats.totalQueries}</StatValue>
          <LabelSmall color="#10B981">↑ 234 today</LabelSmall>
        </StatsCard>
      </StatsGrid>

      <div style={{ marginBottom: '40px' }}>
        <HeadingSmall marginBottom="scale600">Recent Activity</HeadingSmall>
        <Card>
          {mockAnalyticsData.recentTickets.map((ticket, index) => (
            <div
              key={ticket.id}
              style={{
                padding: '16px',
                borderBottom: index < mockAnalyticsData.recentTickets.length - 1 ? '1px solid #e0e0e0' : 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ flex: 1, minWidth: '200px' }}>
                <LabelMedium marginBottom="scale100">{ticket.title}</LabelMedium>
                <LabelSmall color="#666">{ticket.id} • {ticket.date}</LabelSmall>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Tag closeable={false} kind="accent">{ticket.category}</Tag>
                <Tag 
                  closeable={false} 
                  kind={ticket.priority === 'High' ? 'negative' : ticket.priority === 'Medium' ? 'warning' : 'positive'}
                >
                  {ticket.priority}
                </Tag>
                <Tag closeable={false} kind={ticket.status === 'Resolved' ? 'positive' : 'warning'}>
                  {ticket.status}
                </Tag>
              </div>
              <LabelSmall color="#666" style={{ minWidth: '80px', textAlign: 'right' }}>
                {ticket.time}
              </LabelSmall>
            </div>
          ))}
        </Card>
      </div>

      <div>
        <HeadingSmall marginBottom="scale600">System Health</HeadingSmall>
        <StatsGrid>
          <StatsCard>
            <StatTitle>API Response Time</StatTitle>
            <StatValue style={{ fontSize: '32px' }}>124ms</StatValue>
            <LabelSmall color="#10B981">Excellent</LabelSmall>
          </StatsCard>
          <StatsCard>
            <StatTitle>Database Status</StatTitle>
            <StatValue style={{ fontSize: '32px' }}>✓</StatValue>
            <LabelSmall color="#10B981">Healthy</LabelSmall>
          </StatsCard>
          <StatsCard>
            <StatTitle>Storage Used</StatTitle>
            <StatValue style={{ fontSize: '32px' }}>68%</StatValue>
            <LabelSmall color="#F59E0B">Monitor</LabelSmall>
          </StatsCard>
          <StatsCard>
            <StatTitle>Uptime</StatTitle>
            <StatValue style={{ fontSize: '32px' }}>99.9%</StatValue>
            <LabelSmall color="#10B981">Excellent</LabelSmall>
          </StatsCard>
        </StatsGrid>
      </div>
    </Page>
  );
}