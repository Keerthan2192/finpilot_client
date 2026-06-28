import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import GlassCard from '../common/GlassCard';
import { Box, Typography } from '@mui/material';
import { formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{ bgcolor: 'white', p: 1.5, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{payload[0].name}</Typography>
        <Typography variant="body2" color="text.secondary">{formatCurrency(payload[0].value)}</Typography>
      </Box>
    );
  }
  return null;
};

export default function DonutChartCard({ data, title, dataKey = 'value', nameKey = 'name', height = 300, centerText }) {
  return (
    <GlassCard sx={{ position: 'relative' }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>{title}</Typography>
      <Box sx={{ position: 'relative' }}>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie data={data} dataKey={dataKey} nameKey={nameKey} cx="50%" cy="50%" innerRadius={80} outerRadius={120}
              paddingAngle={3}>
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color || ['#2563EB', '#60A5FA', '#93C5FD', '#BFDBFE', '#DBEAFE'][idx % 5]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
        {centerText && (
          <Box sx={{ position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{centerText}</Typography>
          </Box>
        )}
      </Box>
    </GlassCard>
  );
}
