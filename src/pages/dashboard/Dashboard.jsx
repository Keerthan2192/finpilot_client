import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Chip, Avatar, List, ListItem, ListItemText, ListItemAvatar, Grid } from '@mui/material';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiPieChart, FiPlus, FiCpu, FiArrowUp, FiArrowDown, FiCreditCard } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import StatCard from '../../components/common/StatCard';
import GlassCard from '../../components/common/GlassCard';
import LineChartCard from '../../components/charts/LineChartCard';
import BarChartCard from '../../components/charts/BarChartCard';
import DonutChartCard from '../../components/charts/DonutChartCard';
import { CardSkeleton, ChartSkeleton } from '../../components/common/LoadingSkeleton';

const cardGrid = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
  gap: 2.5,
  mb: 3,
};

const chartGrid = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
  gap: 2.5,
  mb: 3,
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => { fetchDashboard(); }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/dashboard');
      setData(res.data);
    } catch (err) {
      console.error('Dashboard error:', err);
    } finally { setLoading(false); }
  };

  if (loading) return <Box><CardSkeleton /><ChartSkeleton /></Box>;
  if (!data) return null;

  const combinedTrend = data.monthlyComparison?.map((d) => ({
    name: d.month?.slice(-2) + '/' + d.month?.slice(0, 4),
    Income: d.income,
    Expenses: d.expense,
  })) || [];

  const topCategoriesData = data.topCategories?.map((c) => ({
    name: c.name || c.Category?.name || 'Unknown',
    value: parseFloat(c.total),
    color: c.color || c.Category?.color || '#60A5FA',
  })) || [];

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      {/* Welcome Card */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard sx={{ mb: 3, background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)', color: 'white', border: 'none' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 2, alignItems: 'center' }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, fontSize: '1.25rem' }}>
                Welcome back, {user?.name || 'User'}
              </Typography>
              <Typography sx={{ opacity: 0.85, mb: 2, fontSize: '0.875rem' }}>
                Here's your financial overview for this month.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="contained" startIcon={<FiPlus size={16} />} onClick={() => navigate('/income')}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, borderRadius: 2 }}>
                  Add Income
                </Button>
                <Button size="small" variant="contained" startIcon={<FiPlus size={16} />} onClick={() => navigate('/expenses')}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, borderRadius: 2 }}>
                  Add Expense
                </Button>
              </Box>
            </Box>
            <Box sx={{ textAlign: { md: 'right' } }}>
              <Typography variant="body2" sx={{ opacity: 0.7, fontSize: '0.75rem' }}>Current Balance</Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, fontSize: '2rem', mt: 0.25 }}>
                {formatCurrency(data.currentBalance)}
              </Typography>
              <Chip label={`Savings: ${formatCurrency(data.savings)}`} size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white', mt: 0.5, fontSize: '0.7rem', borderRadius: 1.5 }} />
            </Box>
          </Box>
        </GlassCard>
      </motion.div>

      {/* Stats Cards - 4 per row on desktop, 2 on mobile */}
      <Box sx={cardGrid}>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <StatCard icon={<FiTrendingUp size={22} />} label="Monthly Income" value={data.monthlyIncome}
            subtext={data.prevIncome > 0 ? `${data.monthlyIncome > data.prevIncome ? '+' : ''}${(((data.monthlyIncome - data.prevIncome) / data.prevIncome) * 100).toFixed(1)}% vs last month` : 'This month'} color="#10B981" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <StatCard icon={<FiTrendingDown size={22} />} label="Monthly Expenses" value={data.monthlyExpense}
            subtext={data.prevExpense > 0 ? `${data.monthlyExpense > data.prevExpense ? '+' : ''}${(((data.monthlyExpense - data.prevExpense) / data.prevExpense) * 100).toFixed(1)}% vs last month` : 'This month'} color="#EF4444" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <StatCard icon={<FiCreditCard size={22} />} label="Total Savings" value={data.totalSavings} color="#2563EB" subtext="All time savings" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <StatCard icon={<FiPieChart size={22} />} label="Budget Used" value={`${data.budgetUsedPercent || 0}%`}
            subtext={`${formatCurrency(data.budgetRemaining)} remaining`} color="#F59E0B" disableCurrency />
        </motion.div>
      </Box>

      {/* Charts - 2 per row on desktop */}
      <Box sx={chartGrid}>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <LineChartCard data={combinedTrend} title="Income vs Expenses"
            lines={[{ dataKey: 'Income', stroke: '#10B981', name: 'Income' }, { dataKey: 'Expenses', stroke: '#EF4444', name: 'Expenses' }]}
            area height={280} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <DonutChartCard data={topCategoriesData} title="Top Categories" dataKey="value" height={280} />
        </motion.div>
      </Box>

      {/* Bottom Row */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5 }}>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>Recent Transactions</Typography>
            {data.latestTransactions?.length > 0 ? (
              <List dense disablePadding>
                {data.latestTransactions.map((tx, idx) => (
                  <ListItem key={idx} sx={{ px: 0, py: 0.75, borderBottom: idx < data.latestTransactions.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                    <ListItemAvatar sx={{ minWidth: 44 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: tx.amount > 0 ? '#DCFCE7' : '#FEE2E2', color: tx.amount > 0 ? '#16A34A' : '#DC2626' }}>
                        {tx.amount > 0 ? <FiArrowUp size={14} /> : <FiArrowDown size={14} />}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={tx.source || tx.name || 'Transaction'} secondary={formatDate(tx.date)}
                      primaryTypographyProps={{ fontWeight: 600, fontSize: '0.8125rem' }}
                      secondaryTypographyProps={{ fontSize: '0.75rem' }} />
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8125rem', color: tx.amount > 0 ? '#16A34A' : '#DC2626' }}>
                      {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                    </Typography>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No transactions yet</Typography>
            )}
          </GlassCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>AI Insights</Typography>
              <Button size="small" variant="text" onClick={() => navigate('/ai-advisor')} sx={{ color: '#2563EB', fontSize: '0.75rem' }}>View All</Button>
            </Box>
            {data.recentAiReports?.length > 0 ? (
              <Box>
                {data.recentAiReports.map((report, idx) => (
                  <Box key={idx} sx={{ p: 1.5, mb: 1, borderRadius: 2, bgcolor: '#F8FAFC', border: '1px solid #F1F5F9' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#2563EB', flexShrink: 0 }} />
                      <Typography variant="caption" color="text.secondary">{formatDate(report.createdAt)}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>{report.summary?.slice(0, 100)}...</Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <FiCpu size={28} color="#CBD5E1" />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 1.5, fontSize: '0.8125rem' }}>Generate AI advice to see insights</Typography>
                <Button size="small" variant="contained" onClick={() => navigate('/ai-advisor')} sx={{ borderRadius: 2 }}>Get AI Advice</Button>
              </Box>
            )}
          </GlassCard>
        </motion.div>
      </Box>
    </Box>
  );
}
