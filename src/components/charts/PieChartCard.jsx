import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import GlassCard from '../common/GlassCard';
import { Box, Typography } from '@mui/material';
import { formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{ bgcolor: 'white', p: 1.5, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '1px solid #E2E8F0' }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{payload[0].name}</Typography>
        <Typography variant="body2" color="text.secondary">{formatCurrency(payload[0].value)}</Typography>
      </Box>
    );
  }
  return null;
};

export default function PieChartCard({ data, title, dataKey = 'value', nameKey = 'name', colors, height = 300 }) {
  return (
    <GlassCard>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>{title}</Typography>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey={dataKey} nameKey={nameKey} cx="50%" cy="50%" outerRadius={100} innerRadius={60}
            paddingAngle={3}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.color || colors?.[idx % colors?.length] || '#60A5FA'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
        </PieChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
