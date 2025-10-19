import { LineChart as RechartsLineChart, Line as RechartsLine } from 'recharts';
import { CartesianGrid as RechartsCartesianGrid } from 'recharts';
import { XAxis as RechartsXAxis, YAxis as RechartsYAxis } from 'recharts';
import { Tooltip as RechartsTooltip } from 'recharts';
import { ResponsiveContainer as RechartsResponsiveContainer } from 'recharts';
import { FC } from 'react';

interface TimeData {
  month: string;
  time: number;
}

interface Props {
  data: TimeData[];
}

export const LineChartComponent: FC<Props> = ({ data }) => (
  <RechartsResponsiveContainer width="100%" height={400}>
    <RechartsLineChart data={data}>
      <RechartsCartesianGrid strokeDasharray="3 3" />
      <RechartsXAxis dataKey="month" />
      <RechartsYAxis />
      <RechartsTooltip />
      <RechartsLine type="monotone" dataKey="time" stroke="#276EF1" />
    </RechartsLineChart>
  </RechartsResponsiveContainer>
);