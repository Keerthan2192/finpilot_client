import { Box, Typography } from '@mui/material';
import GlassCard from './GlassCard';
import CountUp from './CountUp';
import { formatCurrency } from '../../utils/helpers';

export default function StatCard({ icon, label, value, subtext, color = '#2563EB', disableCurrency = false }) {
  const formattedValue = !disableCurrency && (typeof value === 'number' || !isNaN(parseFloat(value)))
    ? formatCurrency(value)
    : value;

  return (
    <GlassCard sx={{ height: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            color: '#fff',
            background: `linear-gradient(135deg, ${color}, ${color}cc)`,
            flexShrink: 0,
            boxShadow: `0 4px 10px ${color}30`,
          }}
        >
          {icon}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 0.25 }}>
            {label}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#1E293B', lineHeight: 1.2, fontSize: '1.25rem' }}>
            {value !== undefined && value !== null ? formattedValue : '₹0'}
          </Typography>
          {subtext && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block', lineHeight: 1.4 }}>
              {subtext}
            </Typography>
          )}
        </Box>
      </Box>
    </GlassCard>
  );
}
