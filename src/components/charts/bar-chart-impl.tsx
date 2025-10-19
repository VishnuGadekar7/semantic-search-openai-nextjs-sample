import React from 'react';
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface CategoryData {
  category: string;
  count: number;
}

interface Props {
  data: CategoryData[];
}

const BarChartImpl = ({ data }: Props) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#276EF1" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartImpl;