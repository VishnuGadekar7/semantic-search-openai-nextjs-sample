import { FC } from 'react';

// Types for chart data
interface CategoryData {
  category: string;
  count: number;
}

interface TimeData {
  month: string;
  time: number;
}

// Base chart props
interface ChartProps<T> {
  data: T[];
  width?: number | string;
  height?: number;
}

// Specific chart props
export interface BarChartProps extends ChartProps<CategoryData> { }
export interface LineChartProps extends ChartProps<TimeData> { }

// Chart component types
export interface Chart {
  BarChart: FC<BarChartProps>;
  LineChart: FC<LineChartProps>;
}