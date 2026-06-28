import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../../services/api';
import { useSnackbar } from '../../context/SnackbarContext';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  amount: z.string().min(1, 'Amount is required'),
  date: z.string().min(1, 'Date is required'),
  categoryId: z.string().min(1, 'Category is required'),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
});

export default function ExpenseForm({ open, onClose, editItem }) {
  const [categories, setCategories] = useState([]);
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', amount: '', date: new Date().toISOString().split('T')[0], categoryId: '', paymentMethod: 'Credit Card', notes: '' },
  });

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
    if (editItem) {
      reset({ name: editItem.name, amount: String(editItem.amount), date: editItem.date, categoryId: String(editItem.categoryId), paymentMethod: editItem.paymentMethod || 'Credit Card', notes: editItem.notes || '' });
    } else {
      reset({ name: '', amount: '', date: new Date().toISOString().split('T')[0], categoryId: '', paymentMethod: 'Credit Card', notes: '' });
    }
  }, [editItem, reset]);

  const onSubmit = async (data) => {
    try {
      if (editItem) {
        await api.put(`/expenses/${editItem.id}`, { ...data, categoryId: parseInt(data.categoryId) });
        showSnackbar('Expense updated', 'success');
      } else {
        await api.post('/expenses', { ...data, categoryId: parseInt(data.categoryId) });
        showSnackbar('Expense added', 'success');
      }
      onClose(true);
    } catch (err) { showSnackbar(err.response?.data?.message || 'Failed', 'error'); }
  };

  return (
    <Dialog open={open} onClose={() => onClose(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', pb: 1 }}>{editItem ? 'Edit Expense' : 'Add Expense'}</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Amount (₹)" type="number" {...register('amount')} error={!!errors.amount} helperText={errors.amount?.message} size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Date" type="date" {...register('date')} error={!!errors.date} helperText={errors.date?.message}
            InputLabelProps={{ shrink: true }} size="small" sx={{ mb: 2 }} />
          <TextField select fullWidth label="Category" {...register('categoryId')} error={!!errors.categoryId} helperText={errors.categoryId?.message} size="small" sx={{ mb: 2 }}>
            <MenuItem value="">Select Category</MenuItem>
            {categories.map((c) => (<MenuItem key={c.id} value={String(c.id)}>{c.name}</MenuItem>))}
          </TextField>
          <TextField select fullWidth label="Payment Method" {...register('paymentMethod')} size="small" sx={{ mb: 2 }}>
            {['Credit Card', 'Debit Card', 'Cash', 'UPI', 'Bank Transfer'].map((m) => (<MenuItem key={m} value={m}>{m}</MenuItem>))}
          </TextField>
          <TextField fullWidth label="Notes" multiline rows={2} {...register('notes')} size="small" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => onClose(false)} variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ borderRadius: 2, px: 3 }}>
            {isSubmitting ? 'Saving...' : editItem ? 'Update' : 'Add Expense'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
