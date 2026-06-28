import { Skeleton, Box, Card } from '@mui/material';

export function TableSkeleton({ rows = 5 }) {
  return (
    <Box>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={48} sx={{ mb: 1, borderRadius: 2 }} />
      ))}
    </Box>
  );
}

export function CardSkeleton({ count = 4 }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} sx={{ p: 3, borderRadius: 4 }}>
          <Skeleton variant="circular" width={48} height={48} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="60%" sx={{ mb: 1 }} />
          <Skeleton variant="text" width="80%" height={40} />
        </Card>
      ))}
    </Box>
  );
}

export function ChartSkeleton() {
  return (
    <Box sx={{ p: 3 }}>
      <Skeleton variant="rounded" height={300} sx={{ borderRadius: 4 }} />
    </Box>
  );
}

export function PageSkeleton() {
  return (
    <Box sx={{ p: 3 }}>
      <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
      <CardSkeleton />
      <Box sx={{ mt: 3 }}>
        <ChartSkeleton />
      </Box>
    </Box>
  );
}
