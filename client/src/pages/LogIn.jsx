import React, { useState, useEffect, useContext } from 'react';
import { Box, Button, TextField, Typography, InputAdornment, IconButton, Paper, Divider, Chip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Visibility, VisibilityOff, AdminPanelSettings, Person } from '@mui/icons-material';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import Logo from '../assets/logo.png';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';

const LogIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: 'moeed@mailinator.com', password: '123456' });
  const [error, setError] = useState(null);
  const [currentUserType, setCurrentUserType] = useState('user'); // Track current user type
  const { setAuthUser, fetchUserProfile, authUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const theme = useTheme();

  // Admin credentials
  const adminCredentials = {
    email: 'm.moeedq497@gmail.com',
    password: 'admin@123'
  };

  // User credentials
  const userCredentials = {
    email: 'moeed@mailinator.com',
    password: '123456'
  };

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Handle admin login
  const handleAdminLogin = () => {
    setFormData(adminCredentials);
    setCurrentUserType('admin');
    toast.info("Admin credentials filled!");
  };

  // Handle user login
  const handleUserLogin = () => {
    setFormData(userCredentials);
    setCurrentUserType('user');
    toast.info("User credentials filled!");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      console.log('Attempting login with:', formData.email);
      
      const res = await axios.post('http://localhost:5000/api/auth/signin', {
        email: formData.email,
        password: formData.password,
      });

      const { token, user } = res.data;
      console.log('Login response:', { token: !!token, user });

      // ✅ Save token in localStorage
      localStorage.setItem('authToken', token);
      
      // ✅ Fetch complete user profile data
      const profileData = await fetchUserProfile(token);
      
      // ✅ Set complete user data in AuthContext
      const completeUserData = {
        ...user,
        ...profileData
      };
      setAuthUser(completeUserData);
      console.log('Complete user data set in AuthContext:', completeUserData);

      toast.success("Login successful!");

      // ✅ Navigate based on user role
      console.log('User role:', user.role);
      if (user.role === 'admin') {
        console.log('Navigating to /admin');
        navigate('/admin');
      } else {
        console.log('Navigating to /dashboard');
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      const msg = err.response?.data?.message || "Login failed. Please try again.";
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6',
        display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2,
        overflow: 'hidden'
      }}
    >
      <Paper elevation={8} sx={{
        p: { xs: 3, sm: 4 }, width: '100%', maxWidth: 520,
        borderRadius: 3,
        bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff',
        color: theme.palette.text.primary,
        border: `1px solid ${theme.palette.mode === 'dark' ? '#1f2937' : '#e5e7eb'}`,
      }}>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <img src={Logo} alt="Logo" style={{ width: 64, filter: theme.palette.mode === 'dark' ? 'brightness(1.1)' : 'none' }} />
          <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
            Welcome back
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Sign in to continue to your dashboard
          </Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />

        {/* Quick Login Options */}
        <Box sx={{ mb: 2, display: 'flex', gap: 1, justifyContent: 'center' }}>
          {currentUserType === 'admin' ? (
            <Chip
              icon={<Person />}
              label="Login with User"
              onClick={handleUserLogin}
              variant="outlined"
              color="primary"
              sx={{ cursor: 'pointer' }}
            />
          ) : (
            <Chip
              icon={<AdminPanelSettings />}
              label="Login with Admin"
              onClick={handleAdminLogin}
              variant="outlined"
              color="warning"
              sx={{ cursor: 'pointer' }}
            />
          )}
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            name="email"
            label="Email"
            fullWidth margin="normal" variant="outlined"
            value={formData.email} onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="primary" />
                </InputAdornment>
              ),
              sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }
            }}
            InputLabelProps={{}}
          />

          <TextField
            name="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            fullWidth margin="normal" variant="outlined"
            value={formData.password} onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="primary" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={togglePasswordVisibility}>
                    {showPassword ? <Visibility color="primary" /> : <VisibilityOff color="primary" />}
                  </IconButton>
                </InputAdornment>
              ),
              sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }
            }}
            InputLabelProps={{}}
          />

          {error && <Typography sx={{ color: 'red', textAlign: 'center' }}>{error}</Typography>}

          <Button
            type="submit" fullWidth variant="contained"
            sx={{
              mt: 2, py: 1.2, fontWeight: 600
            }}
          >
            Login
          </Button>
        </form>

        <Typography sx={{ mt: 2, color: theme.palette.text.secondary, textAlign: 'center' }}>
          Don't have an account? <Link to="/signup" style={{ color: theme.palette.primary.main, textDecoration: 'none' }}>Sign Up</Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default LogIn;
