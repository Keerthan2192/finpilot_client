import { useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../../services/api';
import { useSnackbar } from '../../context/SnackbarContext';

const schema = z.object({
  source: z.string().min(1, 'Source is required'),
  amount: z.string().min(1, 'Amount is required'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().optional(),
});

export default function IncomeForm({ open, onClose, editItem }) {
  const { showSnackbar } = useSnackbar();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { source: '', amount: '', date: new Date().toISOString().split('T')[0], description: '' },
  });

  useEffect(() => {
    if (editItem) {
      reset({ source: editItem.source, amount: String(editItem.amount), date: editItem.date, description: editItem.description || '' });
    } else {
      reset({ source: '', amount: '', date: new Date().toISOString().split('T')[0], description: '' });
    }
  }, [editItem, reset]);

  const onSubmit = async (data) => {
    try {
      if (editItem) {
        await api.put(`/income/${editItem.id}`, data);
        showSnackbar('Income updated', 'success');
      } else {
        await api.post('/income', data);
        showSnackbar('Income added', 'success');
      }
      onClose(true);
    } catch (err) { showSnackbar(err.response?.data?.message || 'Failed', 'error'); }
  };

  return (
    <Dialog open={open} onClose={() => onClose(false)} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', pb: 1 }}>
        {editItem ? 'Edit Income' : 'Add Income'}
      </DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Source" {...register('source')} error={!!errors.source} helperText={errors.source?.message}
            placeholder="Salary, Freelance, etc." size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Amount (₹)" type="number" {...register('amount')} error={!!errors.amount} helperText={errors.amount?.message}
            size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Date" type="date" {...register('date')} error={!!errors.date} helperText={errors.date?.message}
            InputLabelProps={{ shrink: true }} size="small" sx={{ mb: 2 }} />
          <TextField fullWidth label="Description" multiline rows={2} {...register('description')} size="small" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => onClose(false)} variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ borderRadius: 2, px: 3 }}>
            {isSubmitting ? 'Saving...' : editItem ? 'Update' : 'Add Income'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
