import { Card, CardContent, styled } from '@mui/material';

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(226,232,240,0.6)',
  boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
  transition: 'all 0.2s ease',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(37,99,235,0.08)',
    transform: 'translateY(-1px)',
  },
}));

export default function GlassCard({ children, sx, ...props }) {
  return (
    <StyledCard sx={sx} {...props}>
      <CardContent sx={{ p: '20px !important', '&:last-child': { pb: '20px !important' } }}>
        {children}
      </CardContent>
    </StyledCard>
  );
}
