import dynamic from 'next/dynamic';
import React, { FC } from 'react';

interface CategoryData {
  category: string;
  count: number;
}

interface TimeData {
  month: string;
  time: number;
}

interface BarChartProps {
  data: CategoryData[];
}

interface LineChartProps {
  data: TimeData[];
}

const NoSSRBarChart = dynamic(
  () => import('../../components/charts/bar-chart-impl'),
  { ssr: false }
);

const NoSSRLineChart = dynamic(
  () => import('../../components/charts/line-chart-impl'),
  { ssr: false }
);

export const DynamicBarChart: React.FC<BarChartProps> = ({ data }) => {
  return <NoSSRBarChart data={data} />;
};

export const DynamicLineChart: React.FC<LineChartProps> = ({ data }) => {
  return <NoSSRLineChart data={data} />;
};

// Default export required for Next.js pages
export default function DynamicChartsPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Dynamic Charts</h1>
      <p>This page is not meant to be accessed directly.</p>
    </div>
  );
}