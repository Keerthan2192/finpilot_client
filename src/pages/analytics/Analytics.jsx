import { useState, useEffect } from 'react';
import { Box, Typography, TextField, MenuItem } from '@mui/material';
import { FiTrendingUp, FiTrendingDown, FiBarChart2, FiAward } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { formatCurrency } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import LineChartCard from '../../components/charts/LineChartCard';
import BarChartCard from '../../components/charts/BarChartCard';
import PieChartCard from '../../components/charts/PieChartCard';
import { ChartSkeleton, CardSkeleton } from '../../components/common/LoadingSkeleton';
import dayjs from 'dayjs';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('monthly');

  useEffect(() => { fetchAnalytics(); }, [period]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await api.get('/analytics', { params: { period } });
      setData(res.data);
    } catch (err) { console.error('Analytics error:', err); }
    finally { setLoading(false); }
  };

  if (loading) return <Box><PageHeader title="Analytics" subtitle="Detailed financial analysis" /><CardSkeleton /><ChartSkeleton /></Box>;
  if (!data) return null;

  const incomeExpenseData = data.incomeVsExpense?.map((d) => ({
    name: d.month?.slice(-2) + '/' + d.month?.slice(0, 4),
    Income: d.income,
    Expenses: d.expense,
  })) || [];

  const categoryData = data.categorySpending?.map((c) => ({
    name: c.name || 'Unknown',
    value: parseFloat(c.total),
    color: c.color || '#60A5FA',
  })) || [];

  const savingsData = data.savingsTrend?.map((d) => ({
    name: d.month?.slice(-2) + '/' + d.month?.slice(0, 4),
    Savings: d.savings,
  })) || [];

  const dailyData = data.dailyExpenses?.map((d) => ({
    name: d.date?.slice(-5),
    Spending: parseFloat(d.total),
  })) || [];

  const { insights } = data;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="Analytics" subtitle="Detailed financial analysis" />
      <Box sx={{ mb: 3 }}>
        <TextField select label="Period" value={period} onChange={(e) => setPeriod(e.target.value)} size="small" sx={{ minWidth: 150 }}>
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="yearly">Yearly</MenuItem>
          <MenuItem value="weekly">Weekly</MenuItem>
        </TextField>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <StatCard icon={<FiTrendingUp size={20} />} label="Best Month" value={insights?.bestMonth ? dayjs(insights.bestMonth + '-01').format('MMM YYYY') : '-'} color="#10B981" />
        <StatCard icon={<FiTrendingDown size={20} />} label="Worst Month" value={insights?.worstMonth ? dayjs(insights.worstMonth + '-01').format('MMM YYYY') : '-'} color="#EF4444" />
        <StatCard icon={<FiBarChart2 size={20} />} label="Avg Monthly Expense" value={insights?.avgMonthlyExpense} color="#F59E0B" />
        <StatCard icon={<FiAward size={20} />} label="Highest Savings" value={formatCurrency(insights?.highestSaving)} color="#8B5CF6" />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
        <BarChartCard data={incomeExpenseData} title="Income vs Expenses" height={280}
          bars={[{ dataKey: 'Income', fill: '#10B981', name: 'Income' }, { dataKey: 'Expenses', fill: '#EF4444', name: 'Expenses' }]} />
        <PieChartCard data={categoryData} title="Category Spending" dataKey="value" height={300} />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5 }}>
        <LineChartCard data={savingsData} title="Savings Trend" area height={280}
          lines={[{ dataKey: 'Savings', stroke: '#10B981', name: 'Savings' }]} />
        <BarChartCard data={dailyData} title="Daily Spending" height={280}
          bars={[{ dataKey: 'Spending', fill: '#2563EB', name: 'Spending' }]} />
      </Box>
    </Box>
  );
}
