import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';
import GlassCard from '../common/GlassCard';
import { Box, Typography } from '@mui/material';
import { formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{ bgcolor: 'white', p: 1.5, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '1px solid #E2E8F0' }}>
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>{label}</Typography>
        {payload.map((p, i) => (
          <Typography key={i} variant="body2" sx={{ color: p.color }}>
            {p.name}: {formatCurrency(p.value)}
          </Typography>
        ))}
      </Box>
    );
  }
  return null;
};

export default function LineChartCard({ data, title, lines, height = 300, area = false }) {
  const defaultLines = [{ dataKey: 'value', stroke: '#2563EB', name: 'Amount' }];
  const Chart = area ? AreaChart : LineChart;

  return (
    <GlassCard>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>{title}</Typography>
      <ResponsiveContainer width="100%" height={height}>
        <Chart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          {(lines || defaultLines).map((line, idx) => {
            if (area) {
              return (
                <Area key={idx} type="monotone" dataKey={line.dataKey} stroke={line.stroke} fill={line.stroke}
                  fillOpacity={0.1} strokeWidth={3} name={line.name} dot={{ r: 4, fill: line.stroke }} />
              );
            }
            return (
              <Line key={idx} type="monotone" dataKey={line.dataKey} stroke={line.stroke} strokeWidth={3}
                name={line.name} dot={{ r: 4, fill: line.stroke }} />
            );
          })}
        </Chart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
