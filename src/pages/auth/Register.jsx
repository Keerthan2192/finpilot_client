import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Box, TextField, Typography, Button, Link, InputAdornment, IconButton } from '@mui/material';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from '../../context/SnackbarContext';
import logo from '../../assets/fp.jpg';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const { showSnackbar } = useSnackbar();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      showSnackbar('Account created! Welcome to FinPilot.', 'success');
      navigate('/dashboard');
    } catch (err) { showSnackbar(err.response?.data?.message || 'Registration failed', 'error'); }
    finally { setLoading(false); }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', background: 'linear-gradient(135deg, #F4F8FF 0%, #E0EDFF 50%, #DBEAFE 100%)', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)' }} />
      <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)' }} />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3, position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Box sx={{ maxWidth: 420, width: '100%', p: 4, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(226,232,240,0.6)', boxShadow: '0 8px 32px rgba(37,99,235,0.06)' }}>
            <Box sx={{ textAlign: 'center', mb: 3.5 }}>
              <Box component="img" src={logo} alt="FinPilot AI" sx={{ width: 56, height: 56, borderRadius: 2, mb: 1.5, objectFit: 'cover' }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Create account</Typography>
              <Typography variant="body2" color="text.secondary">Start your financial journey with FinPilot</Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField fullWidth label="Full Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} size="small"
                InputProps={{ startAdornment: <InputAdornment position="start"><FiUser size={16} color="#94A3B8" /></InputAdornment> }}
                sx={{ mb: 2 }} />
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
              <TextField fullWidth label="Confirm Password" type={showPassword ? 'text' : 'password'} {...register('confirmPassword')}
                error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} size="small"
                InputProps={{ startAdornment: <InputAdornment position="start"><FiLock size={16} color="#94A3B8" /></InputAdornment> }}
                sx={{ mb: 2.5 }} />
              <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ py: 1.3 }}>
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

            <Box sx={{ textAlign: 'center', mt: 2.5 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                Already have an account?{' '}
                <Link component={RouterLink} to="/login" sx={{ fontWeight: 700, color: '#2563EB' }}>Sign in</Link>
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
