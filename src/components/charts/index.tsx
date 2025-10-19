import React from 'react';
import dynamic from 'next/dynamic';
import { BarChartProps, LineChartProps } from './chart-types';

const DynamicBarChart = dynamic(
  () => import('./bar-chart-impl'),
  { ssr: false }
);

const DynamicLineChart = dynamic(
  () => import('./line-chart-impl'),
  { ssr: false }
);

export const Charts = {
  BarChart: DynamicBarChart,
  LineChart: DynamicLineChart
};