import { useState, useEffect } from 'react';
import { Box, IconButton, Chip, Typography } from '@mui/material';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import DirectionsCarRoundedIcon from '@mui/icons-material/DirectionsCarRounded';
import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import MovieRoundedIcon from '@mui/icons-material/MovieRounded';
import ReceiptRoundedIcon from '@mui/icons-material/ReceiptRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import FlightRoundedIcon from '@mui/icons-material/FlightRounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import api from '../../services/api';
import { useSnackbar } from '../../context/SnackbarContext';
import PageHeader from '../../components/common/PageHeader';
import GlassCard from '../../components/common/GlassCard';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import CategoryForm from './CategoryForm';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';

const iconMap = {
  FiShoppingBag: <ShoppingBagRoundedIcon />,
  FiTruck: <DirectionsCarRoundedIcon />,
  FiShoppingCart: <ShoppingBagRoundedIcon />,
  FiHeart: <LocalHospitalRoundedIcon />,
  FiBook: <SchoolRoundedIcon />,
  FiFilm: <MovieRoundedIcon />,
  FiFileText: <ReceiptRoundedIcon />,
  FiHome: <HomeRoundedIcon />,
  FiTrendingUp: <TrendingUpRoundedIcon />,
  FiMapPin: <FlightRoundedIcon />,
  FiMoreHorizontal: <CategoryRoundedIcon />,
  FiFolder: <CategoryRoundedIcon />,
};

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { showSnackbar } = useSnackbar();

  const fetchCategories = async () => {
    try { const res = await api.get('/categories'); setCategories(res.data); }
    catch { showSnackbar('Failed to load categories', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleDelete = async () => {
    try { await api.delete(`/categories/${deleteId}`); showSnackbar('Category deleted', 'success'); setDeleteId(null); fetchCategories(); }
    catch (err) { showSnackbar(err.response?.data?.message || 'Delete failed', 'error'); }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <PageHeader title="Categories" subtitle="Manage expense categories" action actionText="Add Category" actionIcon={<FiPlus size={16} />} onAction={() => setFormOpen(true)} />

      {loading ? <CardSkeleton count={6} /> : categories.length === 0 ? (
        <GlassCard><EmptyState type="category" actionText="Add Category" onAction={() => setFormOpen(true)} /></GlassCard>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr', lg: '1fr 1fr 1fr 1fr' }, gap: 2.5 }}>
          {categories.map((cat, idx) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  <Box sx={{
                    width: 44, height: 44, borderRadius: 2,
                    background: `linear-gradient(135deg, ${cat.color}25, ${cat.color}08)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: cat.color,
                    '& .MuiSvgIcon-root': { fontSize: 24 },
                  }}>
                    {iconMap[cat.icon] || <CategoryRoundedIcon />}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.25 }}>
                    {!cat.isDefault && <IconButton size="small" onClick={() => { setEditItem(cat); setFormOpen(true); }} sx={{ color: '#2563EB' }}><FiEdit2 size={14} /></IconButton>}
                    {!cat.isDefault && <IconButton size="small" onClick={() => setDeleteId(cat.id)} sx={{ color: '#EF4444' }}><FiTrash2 size={14} /></IconButton>}
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.25, fontSize: '0.875rem' }}>{cat.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>{cat.description || 'No description'}</Typography>
                {cat.isDefault && <Chip label="Default" size="small" sx={{ mt: 1, bgcolor: '#DBEAFE', color: '#2563EB', fontWeight: 600, borderRadius: 1.5, fontSize: '0.65rem', height: 22 }} />}
              </GlassCard>
            </motion.div>
          ))}
        </Box>
      )}

      {formOpen && <CategoryForm open={formOpen} onClose={(refetch) => { setFormOpen(false); setEditItem(null); if (refetch) fetchCategories(); }} editItem={editItem} />}
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Category" message="Are you sure? Default categories cannot be deleted." />
    </Box>
  );
}
