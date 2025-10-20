import React, { useState, useEffect } from 'react';
import {
  Box, Button, TextField, Typography, InputAdornment, IconButton,
  Container, Paper, Divider
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import Logo from '../assets/logo.png';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';


const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  });

  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => {
    // Remove context dependency - you may need to implement alternative authentication check
    // if (user && !loading) navigate('/dashboard');
  }, [navigate]);

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const togglePasswordVisibility = () => setShowPassword((p) => !p);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    toast.error("Passwords do not match!");
    return;
  }

  setLoading(true);

  try {
    const res = await axios.post("http://localhost:5000/api/auth/signup", {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      password: formData.password,
    });

    toast.success("Signup successful!");
    setEmailSent(true);

    // Optional: Redirect after delay
    setTimeout(() => navigate("/login"), 2000);
  } catch (err) {
    const errorMsg =
      err.response?.data?.message || "Signup failed. Please try again.";
    toast.error(errorMsg);
  }

  setLoading(false);
};


  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        overflow: 'hidden'
      }}
    >

      <Container maxWidth="sm" disableGutters>
        <Paper elevation={8} sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff',
          color: theme.palette.text.primary,
          border: `1px solid ${theme.palette.mode === 'dark' ? '#1f2937' : '#e5e7eb'}`,
        }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <img src={Logo} alt="Logo" style={{ width: 70 }} />
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
              Create Account
            </Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />

          <form onSubmit={handleSubmit}>
            <TextField
              name="firstName"
              label="First Name"
              fullWidth
              margin="normal"
              variant="outlined"
              value={formData.firstName}
              onChange={handleChange}
              InputProps={{ sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' } }}
              InputLabelProps={{}}
            />

            <TextField
              name="lastName"
              label="Last Name"
              fullWidth
              margin="normal"
              variant="outlined"
              value={formData.lastName}
              onChange={handleChange}
              InputProps={{ sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' } }}
              InputLabelProps={{}}
            />

            <TextField
              name="email"
              label="Email"
              fullWidth
              margin="normal"
              variant="outlined"
              value={formData.email}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="primary" />
                  </InputAdornment>
                ),
                sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' },
              }}
              InputLabelProps={{}}
            />

            <TextField
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              margin="normal"
              variant="outlined"
              value={formData.password}
              onChange={handleChange}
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
                sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' },
              }}
              InputLabelProps={{}}
            />

            <TextField
              name="confirmPassword"
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              margin="normal"
              variant="outlined"
              value={formData.confirmPassword}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="primary" />
                  </InputAdornment>
                ),
                sx: { bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' },
              }}
              InputLabelProps={{}}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 2,
                py: 1.2,
                fontWeight: 600,
              }}
            >
              {loading ? 'Signing Up...' : 'Sign Up'}
            </Button>
          </form>

          {emailSent && (
            <Typography sx={{ mt: 2, color: '#13d68a', textAlign: 'center' }}>
              🎉 Signup successful! Please check your email to confirm your account.
            </Typography>
          )}

          <Typography sx={{ mt: 2, color: '#ccc', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#FFD700', textDecoration: 'none' }}>
              Login
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignUp;
