import { useState, useEffect, useCallback } from 'react';
import { Box, TextField, MenuItem, IconButton, Chip } from '@mui/material';
import { FiPlus, FiEdit2, FiTrash2, FiTrendingDown, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { formatCurrency, formatDate, getCurrentMonth } from '../../utils/helpers';
import { useSnackbar } from '../../context/SnackbarContext';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import GlassCard from '../../components/common/GlassCard';
import GlassTable from '../../components/common/GlassTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import ExpenseForm from './ExpenseForm';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import dayjs from 'dayjs';

export default function Expenses() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [orderBy, setOrderBy] = useState('date');
  const [order, setOrder] = useState('DESC');
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { showSnackbar } = useSnackbar();

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/expenses', { params: { month: selectedMonth, categoryId: selectedCategory || undefined, search, sortBy: orderBy, sortOrder: order } });
      setData(res.data.data);
      setSummary(res.data.summary);
      if (res.data.months) setMonths(res.data.months);
      if (res.data.categories) setCategories(res.data.categories);
    } catch { showSnackbar('Failed to load expenses', 'error'); }
    finally { setLoading(false); }
  }, [selectedMonth, selectedCategory, search, orderBy, order]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const handleDelete = async () => {
    try {
      await api.delete(`/expenses/${deleteId}`);
      showSnackbar('Expense deleted', 'success');
      setDeleteId(null);
      fetchExpenses();
    } catch { showSnackbar('Delete failed', 'error'); }
  };

  const columns = [
    { field: 'name', label: 'Name', sortable: true },
    { field: 'Category', label: 'Category', render: (_, row) => (
      <Chip label={row.Category?.name || 'Unknown'} size="small" sx={{ bgcolor: `${row.Category?.color || '#60A5FA'}18`, color: row.Category?.color || '#60A5FA', fontWeight: 600, borderRadius: 1.5, fontSize: '0.7rem' }} />
    )},
    { field: 'amount', label: 'Amount', sortable: true, render: (v) => <Chip label={formatCurrency(v)} color="error" size="small" variant="outlined" sx={{ fontWeight: 600, borderRadius: 1.5 }} /> },
    { field: 'date', label: 'Date', sortable: true, render: (v) => formatDate(v) },
    { field: 'paymentMethod', label: 'Payment', render: (v) => v || '-' },
  ];

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="Expenses" subtitle="Track your spending" action actionText="Add Expense" actionIcon={<FiPlus size={16} />} onAction={() => setFormOpen(true)} />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <StatCard icon={<FiTrendingDown size={20} />} label="Total" value={summary?.total || 0} color="#EF4444" />
        <StatCard icon={<FiTrendingDown size={20} />} label="Highest" value={summary?.highest || 0} color="#F59E0B" />
        <StatCard icon={<FiTrendingDown size={20} />} label="Lowest" value={summary?.lowest || 0} color="#10B981" />
        <StatCard icon={<FiTrendingDown size={20} />} label="Average" value={summary?.average || 0} color="#8B5CF6" />
      </Box>

      <GlassCard sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2.5, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField select label="Month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} size="small" sx={{ minWidth: 160 }}>
            {months.map((m) => (<MenuItem key={m} value={m}>{dayjs(m + '-01').format('MMMM YYYY')}</MenuItem>))}
          </TextField>
          <TextField select label="Category" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} size="small" sx={{ minWidth: 160 }}>
            <MenuItem value="">All Categories</MenuItem>
            {categories.map((c) => (<MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>))}
          </TextField>
          <TextField placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" sx={{ minWidth: 200 }}
            InputProps={{ startAdornment: <FiSearch size={14} style={{ marginRight: 8, color: '#94A3B8' }} /> }} />
        </Box>
        {loading ? <CardSkeleton count={3} /> : data.length === 0 ? (
          <EmptyState type="expense" actionText="Add Expense" onAction={() => setFormOpen(true)} />
        ) : (
          <GlassTable columns={columns} rows={data} order={order} orderBy={orderBy}
            onSort={(field, dir) => { setOrderBy(field); setOrder(dir); }}
            actions={(row) => (
              <Box>
                <IconButton size="small" onClick={() => { setEditItem(row); setFormOpen(true); }} sx={{ color: '#2563EB' }}><FiEdit2 size={15} /></IconButton>
                <IconButton size="small" onClick={() => setDeleteId(row.id)} sx={{ color: '#EF4444' }}><FiTrash2 size={15} /></IconButton>
              </Box>
            )} />
        )}
      </GlassCard>

      {formOpen && <ExpenseForm open={formOpen} onClose={(refetch) => { setFormOpen(false); setEditItem(null); if (refetch) fetchExpenses(); }} editItem={editItem} />}
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Expense" message="Are you sure?" />
    </Box>
  );
}
