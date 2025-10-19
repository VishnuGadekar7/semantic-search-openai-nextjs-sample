import { useEffect, useState } from 'react';
import { styled } from 'baseui';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, PointElement, LineElement, TimeScale, Tooltip, Legend } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, PointElement, LineElement, TimeScale, Tooltip, Legend);

const Container = styled('div', ({ $theme }) => ({
  padding: '12px',
  background: $theme.colors.backgroundPrimary,
  height: '100%',
  overflow: 'auto',
}));

export const AnalyticsPanel = ({ sampleData }: { sampleData?: any }) => {
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [resolutionSeries, setResolutionSeries] = useState<{ labels: string[], data: number[] }>({ labels: [], data: [] });

  useEffect(() => {
    // For demo, accept sampleData (array of {metadata}) or use static sample
    const data = sampleData || [
      { metadata: { ticketCategory: 'Networking', resolutionTime: 45 } },
      { metadata: { ticketCategory: 'Email', resolutionTime: 30 } },
      { metadata: { ticketCategory: 'KnowledgeBase', resolutionTime: 0 } },
      { metadata: { ticketCategory: 'Networking', resolutionTime: 60 } },
    ];

    const counts: Record<string, number> = {};
    const byDay: Record<string, { total: number, count: number }> = {};

    data.forEach((d: any, i: number) => {
      const cat = d.metadata?.ticketCategory || 'Unknown';
      counts[cat] = (counts[cat] || 0) + 1;

      // mock day labels by index
      const day = `Day ${Math.floor(i / 1) + 1}`;
      byDay[day] = byDay[day] || { total: 0, count: 0 };
      const rt = Number(d.metadata?.resolutionTime) || 0;
      byDay[day].total += rt;
      byDay[day].count += 1;
    });

    setCategoryCounts(counts);
    setResolutionSeries({
      labels: Object.keys(byDay),
      data: Object.values(byDay).map((v) => (v.count ? v.total / v.count : 0)),
    });
  }, [sampleData]);

  const barData = {
    labels: Object.keys(categoryCounts),
    datasets: [{ label: 'Ticket category frequency', data: Object.values(categoryCounts), backgroundColor: 'rgba(75,192,192,0.6)' }],
  };

  const lineData = {
    labels: resolutionSeries.labels,
    datasets: [{ label: 'Avg resolution time (mins)', data: resolutionSeries.data, borderColor: 'rgba(53,162,235,0.8)', tension: 0.3 }],
  };

  return (
    <Container>
      <h3>Analytics</h3>
      <div style={{ height: 200 }}>
        <Bar data={barData} />
      </div>
      <div style={{ height: 200, marginTop: 12 }}>
        <Line data={lineData} />
      </div>
    </Container>
  );
};
