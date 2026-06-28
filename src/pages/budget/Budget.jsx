import { useState, useEffect, useCallback } from 'react';
import {
  Box, TextField, MenuItem, Typography, LinearProgress, Chip, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Tooltip
} from '@mui/material';
import { FiPlus, FiEdit2, FiTrash2, FiCreditCard } from 'react-icons/fi';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { formatCurrency, getCurrentMonth } from '../../utils/helpers';
import { useSnackbar } from '../../context/SnackbarContext';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import GlassCard from '../../components/common/GlassCard';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import BudgetForm from './BudgetForm';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import dayjs from 'dayjs';

const statusColor = { green: '#10B981', yellow: '#F59E0B', red: '#EF4444' };

export default function Budget() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Copy budget state
  const [copyDialogOpen, setCopyDialogOpen] = useState(false);
  const [sourceMonth, setSourceMonth] = useState('');
  const [targetMonth, setTargetMonth] = useState(getCurrentMonth());
  const [copying, setCopying] = useState(false);
  const [confirmCopyOpen, setConfirmCopyOpen] = useState(false);

  const { showSnackbar } = useSnackbar();

  const fetchBudgets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/budget', { params: { month: selectedMonth } });
      setData(res.data.budgets);
      setSummary(res.data.summary);
      if (res.data.months) setMonths(res.data.months);
    } catch { showSnackbar('Failed to load budgets', 'error'); }
    finally { setLoading(false); }
  }, [selectedMonth]);

  useEffect(() => { fetchBudgets(); }, [fetchBudgets]);

  const handleDelete = async () => {
    try { await api.delete(`/budget/${deleteId}`); showSnackbar('Budget deleted', 'success'); setDeleteId(null); fetchBudgets(); }
    catch { showSnackbar('Delete failed', 'error'); }
  };

  const handleCopyClick = () => {
    setSourceMonth('');
    setTargetMonth(getCurrentMonth());
    setCopyDialogOpen(true);
  };

  const handleCopyConfirm = async () => {
    setCopying(true);
    try {
      await api.post('/budget/copy', { sourceMonth, targetMonth });
      showSnackbar('Budget copied successfully.', 'success');
      setCopyDialogOpen(false);
      setConfirmCopyOpen(false);
      setSelectedMonth(targetMonth);
      fetchBudgets();
    } catch (err) {
      showSnackbar(err.response?.data?.message || 'Failed to copy budget', 'error');
    } finally {
      setCopying(false);
    }
  };

  // Generate all months for copy dialog
  const allMonths = [];
  for (let i = 11; i >= 0; i--) {
    allMonths.push(dayjs().subtract(i, 'month').format('YYYY-MM'));
  }

  const hasBudgets = months.length > 0;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="Budget" subtitle="Set and track monthly budgets"
        action
        actionText="Set Budget"
        actionIcon={<FiPlus size={16} />}
        onAction={() => setFormOpen(true)}
        secondaryAction
        secondaryActionText="Copy Previous Budget"
        secondaryActionIcon={<ContentCopyRoundedIcon sx={{ fontSize: 18 }} />}
        onSecondaryAction={handleCopyClick}
        secondaryDisabled={!hasBudgets}
        secondaryTooltip={!hasBudgets ? 'No previous budgets available to copy.' : ''}
      />

      {summary && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 2.5, mb: 3 }}>
          <StatCard icon={<FiCreditCard size={20} />} label="Total Budget" value={summary.totalBudget} color="#2563EB" />
          <StatCard icon={<FiCreditCard size={20} />} label="Total Spent" value={summary.totalSpent} color="#EF4444" />
          <StatCard icon={<FiCreditCard size={20} />} label="Remaining" value={summary.totalRemaining} color="#10B981" />
        </Box>
      )}

      <GlassCard sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Category Budgets</Typography>
            <TextField select label="Month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} size="small" sx={{ minWidth: 150 }}>
              {months.map((m) => (<MenuItem key={m} value={m}>{dayjs(m + '-01').format('MMMM YYYY')}</MenuItem>))}
            </TextField>
          </Box>
        </Box>
        {loading ? <CardSkeleton count={4} /> : data.length === 0 ? (
          <EmptyState type="budget" actionText="Set Budget" onAction={() => setFormOpen(true)} />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {data.map((budget, idx) => (
              <motion.div key={budget.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.03 }}>
                <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#F8FAFC', border: '1px solid #F1F5F9' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, flexWrap: 'wrap', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '4px', bgcolor: budget.Category?.color || '#60A5FA', flexShrink: 0 }} />
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>{budget.Category?.name || 'Category'}</Typography>
                      <Chip label={`${budget.usedPercent}%`} size="small" sx={{ bgcolor: `${statusColor[budget.status]}18`, color: statusColor[budget.status], fontWeight: 600, borderRadius: 1.5, fontSize: '0.7rem' }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}><strong>{formatCurrency(budget.spent)}</strong> / {formatCurrency(budget.amount)}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8125rem', color: budget.remaining > 0 ? '#10B981' : '#EF4444' }}>{formatCurrency(budget.remaining)} left</Typography>
                      <IconButton size="small" onClick={() => { setEditItem(budget); setFormOpen(true); }} sx={{ color: '#2563EB' }}><FiEdit2 size={14} /></IconButton>
                      <IconButton size="small" onClick={() => setDeleteId(budget.id)} sx={{ color: '#EF4444' }}><FiTrash2 size={14} /></IconButton>
                    </Box>
                  </Box>
                  <LinearProgress variant="determinate" value={Math.min(budget.usedPercent, 100)}
                    sx={{ height: 6, borderRadius: 3, bgcolor: '#E2E8F0', '& .MuiLinearProgress-bar': { bgcolor: statusColor[budget.status], borderRadius: 3 } }} />
                </Box>
              </motion.div>
            ))}
          </Box>
        )}
      </GlassCard>

      {formOpen && <BudgetForm open={formOpen} onClose={(refetch) => { setFormOpen(false); setEditItem(null); if (refetch) fetchBudgets(); }} editItem={editItem} />}
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Budget" message="Are you sure?" />

      {/* ─── Copy Budget Dialog ─── */}
      <Dialog
        open={copyDialogOpen}
        onClose={() => setCopyDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', pb: 0.5 }}>
          Copy Budget
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontSize: '0.85rem' }}>
            Copy budget categories and amounts from an existing month into another month.
          </Typography>

          {/* Source Month */}
          <TextField
            select
            fullWidth
            label="Copy Budget From"
            value={sourceMonth}
            onChange={(e) => setSourceMonth(e.target.value)}
            size="small"
            sx={{ mb: 2.5 }}
            SelectProps={{
              displayEmpty: true,
              renderValue: (selected) => {
                if (!selected) return <Typography color="text.secondary">Select a month with existing budgets</Typography>;
                return dayjs(selected + '-01').format('MMMM YYYY');
              },
            }}
          >
            {allMonths.map((m) => {
              const hasBudget = months.includes(m);
              return (
                <MenuItem key={m} value={m} disabled={!hasBudget}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                    <Box sx={{
                      width: 8, height: 8, borderRadius: '50%',
                      bgcolor: hasBudget ? '#10B981' : '#CBD5E1',
                      flexShrink: 0,
                    }} />
                    <Box sx={{ flex: 1 }}>{dayjs(m + '-01').format('MMMM YYYY')}</Box>
                    {hasBudget && (
                      <Chip label="Has budget" size="small"
                        sx={{ height: 20, fontSize: '0.65rem', bgcolor: '#DCFCE7', color: '#16A34A', fontWeight: 600 }} />
                    )}
                    {!hasBudget && (
                      <Typography variant="caption" color="text.disabled">No budget</Typography>
                    )}
                  </Box>
                </MenuItem>
              );
            })}
          </TextField>

          {/* Target Month */}
          <TextField
            select
            fullWidth
            label="Copy Budget To"
            value={targetMonth}
            onChange={(e) => setTargetMonth(e.target.value)}
            size="small"
            sx={{ mb: 1 }}
            SelectProps={{
              displayEmpty: true,
              renderValue: (selected) => {
                if (!selected) return <Typography color="text.secondary">Select target month</Typography>;
                return dayjs(selected + '-01').format('MMMM YYYY');
              },
            }}
          >
            {allMonths.map((m) => {
              const isSource = sourceMonth && m === sourceMonth;
              const alreadyHasBudget = months.includes(m);
              const disabled = isSource || alreadyHasBudget;

              return (
                <MenuItem key={m} value={m} disabled={disabled}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                    <Box sx={{
                      width: 8, height: 8, borderRadius: '50%',
                      bgcolor: isSource ? '#F59E0B' : alreadyHasBudget ? '#EF4444' : '#10B981',
                      flexShrink: 0,
                    }} />
                    <Box sx={{ flex: 1 }}>{dayjs(m + '-01').format('MMMM YYYY')}</Box>
                    {isSource && <Typography variant="caption" color="text.disabled">Same as source</Typography>}
                    {alreadyHasBudget && !isSource && (
                      <Chip label="Budget exists" size="small"
                        sx={{ height: 20, fontSize: '0.65rem', bgcolor: '#FEE2E2', color: '#EF4444', fontWeight: 600 }} />
                    )}
                  </Box>
                </MenuItem>
              );
            })}
          </TextField>
          {months.includes(targetMonth) && targetMonth !== sourceMonth && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
              Budget already exists for this month.
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setCopyDialogOpen(false)}
            variant="outlined"
            color="inherit"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!sourceMonth || !targetMonth || sourceMonth === targetMonth || months.includes(targetMonth) || copying}
            onClick={() => setConfirmCopyOpen(true)}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Copy Budget
          </Button>
        </DialogActions>
      </Dialog>

      {/* ─── Confirmation Dialog ─── */}
      <Dialog
        open={confirmCopyOpen}
        onClose={() => setConfirmCopyOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
          Copy Budget?
        </DialogTitle>
        <DialogContent sx={{ pb: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
            This will copy all budget categories and their allocated amounts from{' '}
            <strong>{sourceMonth ? dayjs(sourceMonth + '-01').format('MMMM YYYY') : ''}</strong>{' '}
            to <strong>{targetMonth ? dayjs(targetMonth + '-01').format('MMMM YYYY') : ''}</strong>.
          </Typography>
          <Typography variant="body2" color="error" sx={{ mt: 2, fontSize: '0.85rem', fontWeight: 500 }}>
            This action cannot be automatically undone. Do you want to continue?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setConfirmCopyOpen(false)}
            variant="outlined"
            color="inherit"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={copying}
            onClick={handleCopyConfirm}
            sx={{ borderRadius: 2, px: 3 }}
          >
            {copying ? 'Copying...' : 'Copy Budget'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
