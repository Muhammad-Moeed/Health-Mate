import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  InputBase,
  alpha,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import Sidebar from '../components/Sidebar.jsx';
import logo from '../assets/logo.png';
import { useThemeMode } from '../context/ThemeContext.jsx';
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import userImg from '../assets/user.png';

const Layout = ({ children, layout = true }) => {
  const { mode, toggleTheme } = useThemeMode();
  const { authUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleLogout = () => { logout(); handleMenuClose(); navigate('/'); };

  return (
    <Box sx={{ display: 'flex', width: '100%', minHeight: '100vh', bgcolor: (theme) => theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6' }}>
      {layout && <Sidebar />}

      <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Professional Header with Original Colors */}
        <AppBar
          position="fixed"
          sx={{
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f141b' : '#1f2937', 
            backgroundImage: 'none',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <Toolbar sx={{ 
            justifyContent: 'space-between',
            px: { xs: 2, sm: 3 },
            py: 1
          }}>
            {/* Left Section - Branding */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center',
              minWidth: 200
            }}>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ 
                  mr: 1, 
                  display: { md: 'none' },
                  color: '#ffb300'
                }}
              >
                <MenuIcon />
              </IconButton>
              
              <Box
                component="img"
                src={logo}
                alt="Asan Qarza Logo"
                sx={{ 
                  height: 40,
                  mr: 2,
                  display: { xs: 'none', sm: 'block' },
                  filter: 'drop-shadow(0 0 4px rgba(255, 179, 0, 0.3))'
                }}
              />
              
              <Typography
                variant="h6"
                noWrap
                sx={{
                  ml: 2,
                  fontWeight: 800,
                  letterSpacing: 0.5,
                  color: '#ffb300',  
                  display: { xs: 'none', sm: 'block' },
                  textShadow: '0 0 8px rgba(255, 179, 0, 0.3)'
                }}
              >
                Health Mate
              </Typography>
            </Box>

            {/* Center Section - Search */}
            <Box sx={{ 
              flexGrow: 1,
              maxWidth: 600,
              mx: { xs: 1, md: 3 },
              display: { xs: 'none', sm: 'block' }
            }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: alpha('#ffb300', 0.1),
                  borderRadius: 2,
                  px: 2,
                  py: 0.8,
                  width: '100%',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(255, 179, 0, 0.1)',
                  '&:hover': {
                    backgroundColor: alpha('#ffb300', 0.15)
                  },
                  '&:focus-within': {
                    backgroundColor: alpha('#ffb300', 0.2),
                    boxShadow: '0 0 0 2px rgba(255, 179, 0, 0.2)'
                  }
                }}
              >
                <SearchIcon sx={{ mr: 1, color: '#93c5fd', fontSize: 20 }} />
                <InputBase
                  placeholder="Search customers, loans..."
                  fullWidth
                  sx={{ 
                    color: 'inherit',
                    '& input::placeholder': {
                      color: alpha('#93c5fd', 0.6)
                    }
                  }}
                />
              </Box>
            </Box>

        {/* Right Section - Actions */}
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1, sm: 2 },
              minWidth: 240,
              justifyContent: 'flex-end'
            }}>
              {authUser && (
                <Box onClick={handleMenuOpen} sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}>
                  <Avatar src={userImg} sx={{ width: 30, height: 30 }} />
                  <Typography sx={{ fontWeight: 700, color: '#e5e7eb' }}>
                    {authUser.name?.toUpperCase()}
                  </Typography>
                </Box>
              )}
              <IconButton onClick={toggleTheme} sx={{ color: '#ffb300' }} title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                {mode === 'light' ? '🌙' : '🌞'}
              </IconButton>
            </Box>
          </Toolbar>

          {/* Mobile Search */}
          <Box sx={{ 
            px: 2, 
            pb: 1.5,
            display: { xs: 'block', sm: 'none' }
          }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: alpha('#ffb300', 0.1),
                borderRadius: 2,
                px: 2,
                py: 0.8,
                width: '100%',
                border: '1px solid rgba(255, 179, 0, 0.1)'
              }}
            >
              <SearchIcon sx={{ mr: 1, color: '#93c5fd', fontSize: 20 }} />
              <InputBase
                placeholder="Search..."
                fullWidth
                sx={{ 
                  color: 'inherit',
                  '& input::placeholder': {
                    color: alpha('#93c5fd', 0.6)
                  }
                }}
              />
            </Box>
          </Box>
        </AppBar>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          PaperProps={{ sx: { mt: 1.5, borderRadius: 2, backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#2a2f36' : '#ffffff' } }}
        >
          <Box sx={{ px: 2.5, py: 2, textAlign: 'center' }}>
            <Avatar src={userImg} sx={{ mx: 'auto', mb: 1, width: 64, height: 64 }} />
            <Typography sx={{ fontWeight: 800 }}>{authUser?.name?.toUpperCase()}</Typography>
            <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{authUser?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { handleMenuClose(); navigate('/profile'); }}>My Profile</MenuItem>
          <MenuItem onClick={handleLogout}>Sign out</MenuItem>
        </Menu>

        {/* Main Content */}
        <Box
          sx={{
            flex: 1,
            mt: { xs: 12, sm: 9 },
            px: layout ? { xs: 2, sm: 3 } : 0,
            py: layout ? 3 : 0,
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6'
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;