import { useState, useEffect } from 'react';
import { Box, Typography, Button, Chip, CircularProgress, IconButton } from '@mui/material';
import { FiCpu, FiTrash2, FiCheckCircle, FiTrendingUp, FiTarget, FiZap, FiBarChart2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { formatDate } from '../../utils/helpers';
import { useSnackbar } from '../../context/SnackbarContext';
import PageHeader from '../../components/common/PageHeader';
import GlassCard from '../../components/common/GlassCard';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AiAdvisor() {
  const [reports, setReports] = useState([]);
  const [currentReport, setCurrentReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const { showSnackbar } = useSnackbar();

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('/ai/reports');
      setReports(res.data);
      if (res.data.length > 0 && !currentReport) setCurrentReport(res.data[0]);
    } catch { showSnackbar('Failed to load reports', 'error'); }
    finally { setFetching(false); }
  };

  const generateAdvice = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/advice');
      setCurrentReport(res.data.report);
      setReports((prev) => [res.data.report, ...prev]);
      showSnackbar('AI advice generated!', 'success');
    } catch { showSnackbar('Failed to generate advice. Check API key.', 'error'); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/ai/reports/${deleteId}`);
      setReports((prev) => prev.filter((r) => r.id !== deleteId));
      if (currentReport?.id === deleteId) setCurrentReport(reports.find((r) => r.id !== deleteId) || null);
      showSnackbar('Report deleted', 'success');
      setDeleteId(null);
    } catch { showSnackbar('Delete failed', 'error'); }
  };

  const aiData = currentReport?.reportData;

  const getHealthColor = (score) => {
    if (score >= 80) return '#10B981';
    if (score >= 60) return '#F59E0B';
    return '#EF4444';
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return '#10B981';
      case 'medium': return '#F59E0B';
      case 'high': return '#EF4444';
      default: return '#2563EB';
    }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="AI Advisor" subtitle="Get personalized financial insights"
        action actionText={loading ? 'Generating...' : 'Generate Advice'}
        actionIcon={loading ? <CircularProgress size={16} color="inherit" /> : <FiCpu size={16} />} onAction={generateAdvice} />

      {aiData ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 2.5 }}>
          {/* Health Score */}
          <GlassCard sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2.5, fontSize: '0.875rem' }}>Financial Health Score</Typography>
            <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
              <CircularProgress variant="determinate" value={aiData.financialHealthScore || 0} size={120} thickness={7}
                sx={{ color: getHealthColor(aiData.financialHealthScore || 0) }} />
              <Box sx={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 800, fontSize: '2rem' }}>{aiData.financialHealthScore || 0}</Typography>
              </Box>
            </Box>
            <Chip label={`Risk: ${(aiData.riskLevel || 'medium').toUpperCase()}`}
              sx={{ bgcolor: `${getRiskColor(aiData.riskLevel || 'medium')}18`, color: getRiskColor(aiData.riskLevel || 'medium'), fontWeight: 600, borderRadius: 1.5, mb: 2 }} />
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>{aiData.summary}</Typography>
          </GlassCard>

          {/* Recommendations */}
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2.5, fontSize: '0.875rem' }}>Recommendations</Typography>
            <Section icon={<FiBarChart2 size={16} />} title="Biggest Categories" items={aiData.biggestCategories} color="#EF4444" />
            <Section icon={<FiTarget size={16} />} title="Savings Opportunities" items={aiData.savingsOpportunities} color="#10B981" />
            <Section icon={<FiZap size={16} />} title="Expense Reduction Tips" items={aiData.expenseReductionTips} color="#F59E0B" />
            <Section icon={<FiTrendingUp size={16} />} title="Income Ideas" items={aiData.incomeIdeas} color="#2563EB" />
            <Section icon={<FiCheckCircle size={16} />} title="Action Plan" items={aiData.monthlyActionPlan} color="#8B5CF6" />
            <Section icon={<FiTarget size={16} />} title="Investment Suggestions" items={aiData.investmentSuggestions} color="#06B6D4" />
            <Box sx={{ mt: 2.5, p: 2.5, borderRadius: 2, bgcolor: '#F0F7FF', border: '1px solid #DBEAFE' }}>
              <Typography variant="subtitle2" sx={{ color: '#2563EB', fontWeight: 700, mb: 0.5, fontSize: '0.8125rem' }}>Personalized Advice</Typography>
              <Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>{aiData.personalizedAdvice}</Typography>
            </Box>
          </GlassCard>
        </Box>
      ) : (
        <GlassCard><EmptyState type="ai" actionText="Generate AI Advice" onAction={generateAdvice} /></GlassCard>
      )}

      {reports.length > 1 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>Previous Reports</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 1.5 }}>
            {reports.slice(1).map((report) => (
              <GlassCard key={report.id} sx={{ cursor: 'pointer' }} onClick={() => setCurrentReport(report)}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>{formatDate(report.createdAt)}</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500, fontSize: '0.8125rem' }}>Score: {report.reportData?.financialHealthScore || 'N/A'}</Typography>
                  </Box>
                  <IconButton size="small" onClick={(e) => { e.stopPropagation(); setDeleteId(report.id); }} sx={{ color: '#EF4444' }}>
                    <FiTrash2 size={14} />
                  </IconButton>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                  {report.reportData?.summary?.slice(0, 80)}...
                </Typography>
              </GlassCard>
            ))}
          </Box>
        </Box>
      )}

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Report" message="Are you sure?" />
    </Box>
  );
}

function Section({ icon, title, items, color }) {
  if (!items || items.length === 0) return null;
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Box sx={{ color }}>{icon}</Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>{title}</Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
        {items.map((item, idx) => (
          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: color, mt: 0.5, flexShrink: 0 }} />
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>{item}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
