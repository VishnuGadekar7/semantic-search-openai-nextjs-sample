import React from 'react';
import dynamic from 'next/dynamic';

interface TimeData {
  month: string;
  time: number;
}

interface Props {
  data: TimeData[];
}

// Load recharts components lazily to avoid SSR issues
const ChartComponent = ({ data }: Props) => {
  const {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
  } = require('recharts');

  if (!ResponsiveContainer) return null; // Handle loading state

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="time" stroke="#276EF1" />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Use dynamic import to avoid SSR issues
const NoSSRLineChart = dynamic(
  () => Promise.resolve(ChartComponent),
  { ssr: false }
);

export default NoSSRLineChart;