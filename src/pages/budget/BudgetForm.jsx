import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../../services/api';
import { useSnackbar } from '../../context/SnackbarContext';
import { getCurrentMonth } from '../../utils/helpers';

const schema = z.object({
  month: z.string().min(1, 'Month is required'),
  categoryId: z.string().min(1, 'Category is required'),
  amount: z.string().min(1, 'Amount is required'),
  notes: z.string().optional(),
});

export default function BudgetForm({ open, onClose, editItem }) {
  const [categories, setCategories] = useState([]);
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { month: getCurrentMonth(), categoryId: '', amount: '', notes: '' },
  });

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
    if (editItem) {
      reset({ month: editItem.month, categoryId: String(editItem.categoryId), amount: String(editItem.amount), notes: editItem.notes || '' });
    } else {
      reset({ month: getCurrentMonth(), categoryId: '', amount: '', notes: '' });
    }
  }, [editItem, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, categoryId: parseInt(data.categoryId), amount: parseFloat(data.amount) };
      if (editItem) {
        await api.put(`/budget/${editItem.id}`, payload);
        showSnackbar('Budget updated', 'success');
      } else {
        await api.post('/budget', payload);
        showSnackbar('Budget created', 'success');
      }
      onClose(true);
    } catch (err) { showSnackbar(err.response?.data?.message || 'Failed', 'error'); }
  };

  return (
    <Dialog open={open} onClose={() => onClose(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', pb: 1 }}>{editItem ? 'Edit Budget' : 'Set Budget'}</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Month" type="month" {...register('month')} error={!!errors.month} helperText={errors.month?.message}
            InputLabelProps={{ shrink: true }} size="small" sx={{ mb: 2 }} />
          <TextField select fullWidth label="Category" {...register('categoryId')} error={!!errors.categoryId} helperText={errors.categoryId?.message} size="small" sx={{ mb: 2 }}>
            <MenuItem value="">Select Category</MenuItem>
            {categories.map((c) => (<MenuItem key={c.id} value={String(c.id)}>{c.name}</MenuItem>))}
          </TextField>
          <TextField fullWidth label="Amount (₹)" type="number" {...register('amount')} error={!!errors.amount} helperText={errors.amount?.message} size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Notes" multiline rows={2} {...register('notes')} size="small" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => onClose(false)} variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ borderRadius: 2, px: 3 }}>
            {isSubmitting ? 'Saving...' : editItem ? 'Update' : 'Set Budget'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
