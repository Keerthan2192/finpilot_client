import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  IconButton, Typography, useMediaQuery, useTheme, AppBar, Toolbar, Avatar,
  Menu, MenuItem, Divider, Button
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import logo from '../assets/fp.jpg';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <DashboardRoundedIcon /> },
  { path: '/income', label: 'Income', icon: <AccountBalanceWalletRoundedIcon /> },
  { path: '/expenses', label: 'Expenses', icon: <ReceiptLongRoundedIcon /> },
  { path: '/categories', label: 'Categories', icon: <CategoryRoundedIcon /> },
  { path: '/budget', label: 'Budget', icon: <SavingsRoundedIcon /> },
  { path: '/reports', label: 'Reports', icon: <AssessmentRoundedIcon /> },
  { path: '/analytics', label: 'Analytics', icon: <AnalyticsRoundedIcon /> },
  { path: '/ai-advisor', label: 'AI Advisor', icon: <SmartToyRoundedIcon /> },
];

const DRAWER_WIDTH = 260;
const DRAWER_COLLAPSED = 72;

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, logout } = useAuth();
  const { showSnackbar } = useSnackbar();

  const drawerWidth = isMobile ? DRAWER_WIDTH : (collapsed ? DRAWER_COLLAPSED : DRAWER_WIDTH);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    handleCloseMenu();
    navigate(path);
  };

  const handleLogoutFromMenu = () => {
    handleCloseMenu();
    // Show snackbar BEFORE clearing auth state so it persists through the redirect
    showSnackbar('Logged out successfully', 'success');
    logout();
    navigate('/');
  };

  const handleLogoutFromSidebar = () => {
    showSnackbar('Logged out successfully', 'success');
    logout();
    navigate('/');
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'rgba(255,255,255,0.95)' }}>
      {/* Logo Section */}
      <Box sx={{
        p: collapsed && !isMobile ? 1.5 : 2,
        display: 'flex', alignItems: 'center', gap: 2,
        justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
        minHeight: 64,
        borderBottom: '1px solid rgba(226,232,240,0.5)',
      }}>
        <Box component="img" src={logo} alt="FinPilot AI" sx={{ width: 40, height: 40, borderRadius: 1.5, objectFit: 'cover', flexShrink: 0 }} />
        {(!collapsed || isMobile) && (
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#1E293B', lineHeight: 1.2 }}>
              FinPilot AI
            </Typography>
            <Typography sx={{ fontSize: '0.6rem', color: '#94A3B8', fontWeight: 500 }}>
              Smart Personal Finance Manager
            </Typography>
          </Box>
        )}
      </Box>

      {/* Navigation */}
      <List sx={{ flex: 1, px: collapsed && !isMobile ? 1 : 1.5, py: 1.5 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.25 }}>
              <ListItemButton
                onClick={() => { navigate(item.path); if (isMobile) setMobileOpen(false); }}
                sx={{
                  borderRadius: 2,
                  py: 1.1,
                  px: collapsed && !isMobile ? 1.5 : 2,
                  minHeight: 44,
                  background: isActive ? 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)' : 'transparent',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    background: isActive ? 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)' : 'rgba(37,99,235,0.06)',
                  },
                  justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
                }}
              >
                <ListItemIcon sx={{
                  color: isActive ? '#fff' : '#64748B',
                  minWidth: collapsed && !isMobile ? 0 : 36,
                  '& .MuiSvgIcon-root': { fontSize: 22 },
                  transition: 'color 0.15s ease',
                }}>
                  {item.icon}
                </ListItemIcon>
                {(!collapsed || isMobile) && (
                  <ListItemText
                    primary={item.label}
                    sx={{
                      '& .MuiListItemText-primary': {
                        fontSize: '0.875rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? '#fff' : '#475569',
                      },
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Bottom Section */}
      <Box sx={{ borderTop: '1px solid rgba(226,232,240,0.5)', px: collapsed && !isMobile ? 1 : 1.5, py: 1 }}>
        <ListItem disablePadding sx={{ mb: 0.25 }}>
          <ListItemButton
            onClick={() => navigate('/profile')}
            sx={{
              borderRadius: 2, py: 1.1, px: collapsed && !isMobile ? 1.5 : 2, minHeight: 44,
              justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
              '&:hover': { background: 'rgba(37,99,235,0.06)' },
            }}
          >
            <ListItemIcon sx={{
              color: location.pathname === '/profile' ? '#2563EB' : '#64748B',
              minWidth: collapsed && !isMobile ? 0 : 36,
              '& .MuiSvgIcon-root': { fontSize: 22 },
            }}>
              <AccountCircleRoundedIcon />
            </ListItemIcon>
            {(!collapsed || isMobile) && (
              <ListItemText primary="Profile" sx={{
                '& .MuiListItemText-primary': { fontSize: '0.875rem', fontWeight: 500, color: '#475569' },
              }} />
            )}
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleLogoutFromSidebar}
            sx={{
              borderRadius: 2, py: 1.1, px: collapsed && !isMobile ? 1.5 : 2, minHeight: 44,
              justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
              '&:hover': { background: 'rgba(239,68,68,0.06)' },
            }}
          >
            <ListItemIcon sx={{
              color: '#EF4444',
              minWidth: collapsed && !isMobile ? 0 : 36,
              '& .MuiSvgIcon-root': { fontSize: 22 },
            }}>
              <LogoutRoundedIcon />
            </ListItemIcon>
            {(!collapsed || isMobile) && (
              <ListItemText primary="Logout" sx={{
                '& .MuiListItemText-primary': { fontSize: '0.875rem', fontWeight: 500, color: '#EF4444' },
              }} />
            )}
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F4F8FF' }}>
      {/* Sidebar */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none' } }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              border: 'none',
              borderRight: '1px solid rgba(226,232,240,0.5)',
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(16px)',
              transition: 'width 0.25s ease',
              overflowX: 'hidden',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Minimal Header */}
        <AppBar position="sticky" elevation={0} sx={{
          background: 'rgba(244,248,255,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(226,232,240,0.5)',
        }}>
          <Toolbar sx={{ gap: 1.5, minHeight: '64px !important', px: { xs: 2, md: 3 }, justifyContent: 'flex-end' }}>
            <IconButton
              onClick={() => isMobile ? setMobileOpen(!mobileOpen) : setCollapsed(!collapsed)}
              sx={{ color: '#64748B', mr: 'auto' }}
              size="small"
              aria-label="Toggle sidebar"
            >
              <MenuRoundedIcon />
            </IconButton>

            {/* User Info - Button element for proper Menu anchor */}
            <Button
              onClick={handleOpenMenu}
              disableRipple
              sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                textTransform: 'none', p: 0.75, borderRadius: 2,
                minWidth: 0, minHeight: 0,
                color: 'inherit', background: 'transparent',
                '&:hover': { background: 'rgba(0,0,0,0.02)' },
              }}
              aria-haspopup="true"
              aria-expanded={menuOpen ? 'true' : undefined}
              aria-controls={menuOpen ? 'profile-menu' : undefined}
            >
              <Avatar
                sx={{
                  width: 36, height: 36,
                  background: 'linear-gradient(135deg, #2563EB, #60A5FA)',
                  fontWeight: 600, fontSize: '0.875rem',
                  boxShadow: '0 2px 8px rgba(37,99,235,0.2)',
                  flexShrink: 0,
                }}
              >
                {user?.name?.[0] || 'U'}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'left' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#1E293B', lineHeight: 1.2 }}>
                  {user?.name || 'User'}
                </Typography>
                <Typography variant="caption" sx={{ color: '#2563EB', fontWeight: 500, fontSize: '0.7rem' }}>
                  Premium User
                </Typography>
              </Box>
            </Button>

            {/* Profile Dropdown Menu */}
            <Menu
              id="profile-menu"
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleCloseMenu}
              onClick={handleCloseMenu}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: {
                  borderRadius: 2,
                  mt: 0.5,
                  minWidth: 220,
                  p: 0.5,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                },
              }}
              MenuListProps={{
                'aria-labelledby': 'profile-menu-button',
                dense: true,
              }}
            >
              <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #F1F5F9' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {user?.name || 'User'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user?.email || ''}
                </Typography>
              </Box>
              <MenuItem
                onClick={() => handleNavigation('/profile')}
                sx={{ borderRadius: 1.5, my: 0.25, py: 1 }}
              >
                <AccountCircleRoundedIcon sx={{ fontSize: 20, mr: 1.5 }} />
                Profile
              </MenuItem>
              <Divider sx={{ my: 0.5 }} />
              <MenuItem
                onClick={handleLogoutFromMenu}
                sx={{ borderRadius: 1.5, color: '#EF4444', py: 1 }}
              >
                <LogoutRoundedIcon sx={{ fontSize: 20, mr: 1.5 }} />
                Logout
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Box sx={{ flex: 1, p: { xs: 2, md: 3 }, overflow: 'auto' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </Box>
      </Box>
    </Box>
  );
}
