import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { FC } from 'react';

interface TimeData {
  month: string;
  time: number;
}

interface Props {
  data: TimeData[];
}

const LineChartComponent: FC<Props> = ({ data }) => (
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

export default LineChartComponent;