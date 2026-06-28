import { useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, Box } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  color: z.string().min(1, 'Color is required'),
  icon: z.string().min(1, 'Icon is required'),
  description: z.string().optional(),
});

const iconOptions = [
  { value: 'FiShoppingBag', label: 'Food & Dining', icon: <RestaurantRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiShoppingCart', label: 'Shopping', icon: <ShoppingBagRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiTruck', label: 'Transport', icon: <DirectionsCarRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiFileText', label: 'Bills & Utilities', icon: <ReceiptRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiHeart', label: 'Healthcare', icon: <LocalHospitalRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiBook', label: 'Education', icon: <SchoolRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiFilm', label: 'Entertainment', icon: <MovieRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiMapPin', label: 'Travel', icon: <FlightRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiHome', label: 'Rent', icon: <HomeRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiTrendingUp', label: 'Investment', icon: <TrendingUpRoundedIcon sx={{ fontSize: 18 }} /> },
  { value: 'FiMoreHorizontal', label: 'Others', icon: <CategoryRoundedIcon sx={{ fontSize: 18 }} /> },
];

const colorOptions = [
  '#FF6B6B', '#4ECDC4', '#FFD93D', '#FF8A5C', '#A8E6CF',
  '#DDA0DD', '#87CEEB', '#98D8C8', '#B8A9C9', '#F7DC6F',
  '#95A5A6', '#2563EB', '#10B981', '#F59E0B',
];

export default function CategoryForm({ open, onClose, editItem }) {
  const { showSnackbar } = useSnackbar();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', color: '#60A5FA', icon: 'FiFolder', description: '' },
  });

  useEffect(() => {
    if (editItem) {
      reset({ name: editItem.name, color: editItem.color, icon: editItem.icon, description: editItem.description || '' });
    } else {
      reset({ name: '', color: '#60A5FA', icon: 'FiFolder', description: '' });
    }
  }, [editItem, reset]);

  const onSubmit = async (data) => {
    try {
      if (editItem) {
        await api.put(`/categories/${editItem.id}`, data);
        showSnackbar('Category updated', 'success');
      } else {
        await api.post('/categories', data);
        showSnackbar('Category created', 'success');
      }
      onClose(true);
    } catch (err) { showSnackbar(err.response?.data?.message || 'Failed', 'error'); }
  };

  return (
    <Dialog open={open} onClose={() => onClose(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', pb: 1 }}>
        {editItem ? 'Edit Category' : 'Add Category'}
      </DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Category Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} size="small" sx={{ mb: 2 }} />
          <TextField select fullWidth label="Icon" {...register('icon')} error={!!errors.icon} helperText={errors.icon?.message} size="small" sx={{ mb: 2 }}
            SelectProps={{
              renderValue: (selected) => {
                const opt = iconOptions.find((o) => o.value === selected);
                return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>{opt?.icon} {opt?.label || selected}</Box>;
              },
            }}>
            {iconOptions.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>{opt.icon} {opt.label}</Box>
              </MenuItem>
            ))}
          </TextField>
          <TextField select fullWidth label="Color" {...register('color')} error={!!errors.color} helperText={errors.color?.message} size="small" sx={{ mb: 2 }}
            SelectProps={{
              renderValue: (selected) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 20, height: 20, borderRadius: '4px', bgcolor: selected, flexShrink: 0 }} />{selected}
                </Box>
              ),
            }}>
            {colorOptions.map((c) => (
              <MenuItem key={c} value={c}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ width: 18, height: 18, borderRadius: '4px', bgcolor: c, flexShrink: 0 }} /><span>{c}</span>
                </Box>
              </MenuItem>
            ))}
          </TextField>
          <TextField fullWidth label="Description" multiline rows={2} {...register('description')} size="small" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => onClose(false)} variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ borderRadius: 2, px: 3 }}>
            {isSubmitting ? 'Saving...' : editItem ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
