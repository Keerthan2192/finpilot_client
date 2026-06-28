import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Box, TextField, Typography, Button, Link, InputAdornment, IconButton, Checkbox, FormControlLabel } from '@mui/material';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from '../../context/SnackbarContext';
import logo from '../../assets/fp.jpg';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      showSnackbar('Welcome back!', 'success');
      navigate('/dashboard');
    } catch (err) {
      showSnackbar(err.response?.data?.message || 'Login failed', 'error');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', background: 'linear-gradient(135deg, #F4F8FF 0%, #E0EDFF 50%, #DBEAFE 100%)', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)' }} />
      <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)' }} />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3, position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Box sx={{ maxWidth: 420, width: '100%', p: 4, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(226,232,240,0.6)', boxShadow: '0 8px 32px rgba(37,99,235,0.06)' }}>
            <Box sx={{ textAlign: 'center', mb: 3.5 }}>
              <Box
                component="img"
                src={logo}
                alt="FinPilot AI"
                sx={{ width: 56, height: 56, borderRadius: 2, mb: 1.5, objectFit: 'cover' }}
              />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Welcome back</Typography>
              <Typography variant="body2" color="text.secondary">Sign in to your FinPilot account</Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField fullWidth label="Email" {...register('email')} error={!!errors.email} helperText={errors.email?.message} size="small"
                InputProps={{ startAdornment: <InputAdornment position="start"><FiMail size={16} color="#94A3B8" /></InputAdornment> }}
                sx={{ mb: 2 }} />
              <TextField fullWidth label="Password" type={showPassword ? 'text' : 'password'} {...register('password')}
                error={!!errors.password} helperText={errors.password?.message} size="small"
                InputProps={{
                  startAdornment: <InputAdornment position="start"><FiLock size={16} color="#94A3B8" /></InputAdornment>,
                  endAdornment: <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">{showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}</IconButton>
                  </InputAdornment>,
                }}
                sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                <FormControlLabel control={<Checkbox size="small" />} label={<Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>Remember me</Typography>} />
                <Link component={RouterLink} to="/forgot-password" variant="body2" sx={{ fontWeight: 600, color: '#2563EB', fontSize: '0.8125rem' }}>
                  Forgot password?
                </Link>
              </Box>
              <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ py: 1.3 }}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <Box sx={{ textAlign: 'center', mt: 2.5 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                Don't have an account?{' '}
                <Link component={RouterLink} to="/register" sx={{ fontWeight: 700, color: '#2563EB' }}>Sign up</Link>
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
