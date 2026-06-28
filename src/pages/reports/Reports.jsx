import { useState, useEffect } from 'react';
import { Box, Typography, TextField, MenuItem, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { FiDownload, FiPrinter, FiFileText } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { formatCurrency } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import GlassCard from '../../components/common/GlassCard';
import BarChartCard from '../../components/charts/BarChartCard';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import dayjs from 'dayjs';

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('monthly');
  const [startDate, setStartDate] = useState(dayjs().subtract(1, 'month').format('YYYY-MM-DD'));
  const [endDate, setEndDate] = useState(dayjs().format('YYYY-MM-DD'));

  useEffect(() => { fetchReports(); }, [period]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const params = { period };
      if (period === 'custom') { params.startDate = startDate; params.endDate = endDate; }
      const res = await api.get('/reports', { params });
      setData(res.data);
    } catch (err) { console.error('Reports error:', err); }
    finally { setLoading(false); }
  };

  const handlePrint = () => window.print();
  const downloadCSV = () => {
    if (!data) return;
    const rows = [['Category', 'Amount', 'Percentage'].join(',')];
    data.topCategories?.forEach((c) => rows.push([c.name, c.total.toFixed(2), ((c.total / data.summary.totalExpense) * 100).toFixed(1) + '%'].join(',')));
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `finpilot-report-${period}.csv`; a.click();
  };

  if (loading) return <Box><PageHeader title="Reports" subtitle="Generate financial reports" /><CardSkeleton /></Box>;
  if (!data) return null;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="Reports" subtitle="Generate financial reports" />

      <GlassCard sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField select label="Period" value={period} onChange={(e) => setPeriod(e.target.value)} size="small" sx={{ minWidth: 150 }}>
            <MenuItem value="monthly">Monthly</MenuItem>
            <MenuItem value="yearly">Yearly</MenuItem>
            <MenuItem value="custom">Custom Range</MenuItem>
          </TextField>
          {period === 'custom' && (
            <>
              <TextField type="date" label="Start" value={startDate} onChange={(e) => setStartDate(e.target.value)} size="small" InputLabelProps={{ shrink: true }} />
              <TextField type="date" label="End" value={endDate} onChange={(e) => setEndDate(e.target.value)} size="small" InputLabelProps={{ shrink: true }} />
              <Button variant="contained" size="small" onClick={fetchReports} sx={{ borderRadius: 2 }}>Apply</Button>
            </>
          )}
          <Box sx={{ flex: 1 }} />
          <Button variant="outlined" startIcon={<FiDownload size={15} />} onClick={downloadCSV} size="small" sx={{ borderRadius: 2 }}>CSV</Button>
          <Button variant="outlined" startIcon={<FiPrinter size={15} />} onClick={handlePrint} size="small" sx={{ borderRadius: 2 }}>Print</Button>
        </Box>
      </GlassCard>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <StatCard icon={<FiFileText size={20} />} label="Total Income" value={data.summary?.totalIncome} color="#10B981" />
        <StatCard icon={<FiFileText size={20} />} label="Total Expenses" value={data.summary?.totalExpense} color="#EF4444" />
        <StatCard icon={<FiFileText size={20} />} label="Savings" value={data.summary?.savings} color="#2563EB" />
        <StatCard icon={<FiFileText size={20} />} label="Avg Spending" value={data.summary?.avgSpending} color="#8B5CF6" />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5 }}>
        <BarChartCard data={data.topCategories?.map((c) => ({ name: c.name, Amount: c.total, color: c.color })) || []}
          title="Top Categories" bars={[{ dataKey: 'Amount', fill: '#2563EB', name: 'Amount' }]} height={280} />
        <GlassCard>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>Budget Performance</Typography>
          {data.budgetPerformance?.length > 0 ? (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Category</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Budgeted</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Spent</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.budgetPerformance.map((b, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontWeight: 500, fontSize: '0.8125rem' }}>{b.categoryName}</TableCell>
                      <TableCell align="right" sx={{ fontSize: '0.8125rem' }}>{formatCurrency(b.budgeted)}</TableCell>
                      <TableCell align="right" sx={{ fontSize: '0.8125rem' }}>{formatCurrency(b.spent)}</TableCell>
                      <TableCell align="right"><Chip label={`${b.percentage}%`} size="small" color={b.percentage > 100 ? 'error' : b.percentage > 80 ? 'warning' : 'success'} sx={{ borderRadius: 1.5, fontWeight: 600 }} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No budget data</Typography>
          )}
        </GlassCard>
      </Box>
    </Box>
  );
}
