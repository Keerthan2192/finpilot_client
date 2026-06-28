import { useState } from 'react';
import { Box, TextField, Button, Typography, Avatar, Divider, MenuItem } from '@mui/material';
import { FiSave } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from '../../context/SnackbarContext';
import PageHeader from '../../components/common/PageHeader';
import GlassCard from '../../components/common/GlassCard';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  currency: z.string().min(1, 'Currency is required'),
  monthlyIncomeGoal: z.string().optional(),
  savingsGoal: z.string().optional(),
});

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { showSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
      currency: user?.currency || 'INR',
      monthlyIncomeGoal: String(user?.monthlyIncomeGoal || ''),
      savingsGoal: String(user?.savingsGoal || ''),
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try { const res = await api.put('/auth/update-profile', data); updateUser(res.data.user); showSnackbar('Profile updated!', 'success'); }
    catch (err) { showSnackbar(err.response?.data?.message || 'Update failed', 'error'); }
    finally { setLoading(false); }
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
      <PageHeader title="Profile" subtitle="Manage your account settings" />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3 }}>
        {/* Sidebar */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
          <GlassCard sx={{ textAlign: 'center' }}>
            <Avatar sx={{ width: 88, height: 88, background: 'linear-gradient(135deg, #2563EB, #60A5FA)', fontSize: 32, fontWeight: 700, mx: 'auto', mb: 1.5 }}>
              {user?.name?.[0] || 'U'}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>{user?.name}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.8125rem' }}>{user?.email}</Typography>
            <Divider sx={{ my: 1.5 }} />
            <Box sx={{ textAlign: 'left', px: 1 }}>
              <Box sx={{ mb: 1.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>CURRENCY</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>{user?.currency || 'INR'}</Typography>
              </Box>
              <Box sx={{ mb: 1.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>MEMBER SINCE</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>{user?.createdAt?.slice(0, 10) || 'N/A'}</Typography>
              </Box>
            </Box>
          </GlassCard>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2.5, fontSize: '0.875rem' }}>Edit Profile</Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                <TextField fullWidth label="Full Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} size="small" />
                <TextField fullWidth label="Email" {...register('email')} error={!!errors.email} helperText={errors.email?.message} size="small" />
                <TextField fullWidth label="Phone" {...register('phone')} size="small" />
                <TextField select fullWidth label="Currency" {...register('currency')} defaultValue="INR" size="small">
                  {['INR', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'].map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
                </TextField>
                <TextField fullWidth label="Monthly Income Goal" type="number" {...register('monthlyIncomeGoal')} size="small" />
                <TextField fullWidth label="Savings Goal" type="number" {...register('savingsGoal')} size="small" />
              </Box>
              <Box sx={{ mt: 3, display: 'flex', gap: 1.5 }}>
                <Button type="submit" variant="contained" startIcon={<FiSave size={16} />} disabled={loading} sx={{ borderRadius: 2 }}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </form>
          </GlassCard>
        </motion.div>
      </Box>
    </Box>
  );
}
