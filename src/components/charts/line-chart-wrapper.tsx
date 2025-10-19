import dynamic from 'next/dynamic';

export const LineChartComponent = dynamic(() => import('./line-chart-impl'), { ssr: false });