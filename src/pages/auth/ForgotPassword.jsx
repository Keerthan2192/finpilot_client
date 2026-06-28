import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, TextField, Typography, Button, Link } from '@mui/material';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { useSnackbar } from '../../context/SnackbarContext';
import logo from '../../assets/fp.jpg';

const schema = z.object({ email: z.string().email('Invalid email') });

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', data);
      setSent(true);
      showSnackbar('Reset link sent', 'success');
    } catch (err) { showSnackbar(err.response?.data?.message || 'Failed', 'error'); }
    finally { setLoading(false); }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #F4F8FF, #E0EDFF, #DBEAFE)' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Box sx={{ maxWidth: 400, width: '100%', p: 4, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(226,232,240,0.6)', boxShadow: '0 8px 32px rgba(37,99,235,0.06)' }}>
          <Box sx={{ textAlign: 'center', mb: 3.5 }}>
            <Box component="img" src={logo} alt="FinPilot AI" sx={{ width: 56, height: 56, borderRadius: 2, mb: 1.5, objectFit: 'cover' }} />
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Reset password</Typography>
            <Typography variant="body2" color="text.secondary">{sent ? 'Check your email for the reset link' : 'Enter your email to receive a reset link'}</Typography>
          </Box>
          {!sent ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField fullWidth label="Email" {...register('email')} error={!!errors.email} helperText={errors.email?.message} size="small"
                InputProps={{ startAdornment: <Box sx={{ mr: 1, display: 'flex' }}><FiMail size={16} color="#94A3B8" /></Box> }} sx={{ mb: 2.5 }} />
              <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ py: 1.3 }}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </form>
          ) : (
            <Button fullWidth variant="outlined" onClick={() => setSent(false)} sx={{ py: 1.3, borderRadius: 2 }}>Send Again</Button>
          )}
          <Box sx={{ textAlign: 'center', mt: 2.5 }}>
            <Link component={RouterLink} to="/login" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 600, color: '#2563EB', fontSize: '0.875rem' }}>
              <FiArrowLeft size={16} /> Back to login
            </Link>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
}
