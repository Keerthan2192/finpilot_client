import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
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

export default function BarChartCard({ data, title, bars, height = 300, stack = false }) {
  const defaultBars = [{ dataKey: 'value', fill: '#2563EB', name: 'Amount' }];

  return (
    <GlassCard>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>{title}</Typography>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} barSize={stack ? undefined : 30}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          {(bars || defaultBars).map((bar, idx) => (
            <Bar key={idx} dataKey={bar.dataKey} fill={bar.fill} name={bar.name} stackId={stack ? 'stack' : undefined}
              radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
