import React, { useEffect, useState, useContext } from 'react';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  AdminPanelSettings as AdminIcon
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Profile = () => {
  const { authUser, updateUserData } = useContext(AuthContext);
  const theme = useTheme();
  const [profile, setProfile] = useState({
    name: '',
    email: ''
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tempProfile, setTempProfile] = useState({});
  

  // Fetch user profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get('http://localhost:5000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const userData = response.data.user;
        setProfile({
          name: userData.name || '',
          email: userData.email || ''
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleEdit = () => {
    setTempProfile({ ...profile });
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setTempProfile({});
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.put('http://localhost:5000/api/auth/profile', {
        name: tempProfile.name
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProfile(tempProfile);
      setEditing(false);
      setTempProfile({});
      
      // Update AuthContext with new data
      updateUserData({ name: tempProfile.name });
      
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field, value) => {
    setTempProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Photo upload removed

  if (loading) return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh' 
    }}>
      <CircularProgress size={60} />
    </Box>
  );

  return (
    <Box sx={{ p: 3, backgroundColor: theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937', fontWeight: 'bold', mb: 3 }}>
        My Profile
      </Typography>
      
      <Card sx={{ maxWidth: 600, mx: 'auto', boxShadow: theme.palette.mode === 'dark' ? '0 6px 20px rgba(0,0,0,0.35)' : '0 4px 12px rgba(17,24,39,0.08)', bgcolor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}>
        <CardContent sx={{ p: 4 }}>
          {/* Avatar Section removed */}

          {/* Profile Info */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#6b7280', mb: 1 }}>
                Full Name
              </Typography>
              {editing ? (
                <TextField
                  fullWidth
                  value={tempProfile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  variant="outlined"
                  size="small"
                />
              ) : (
                <Typography variant="body1" sx={{ fontSize: 16, fontWeight: 500, color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937' }}>
                  {profile.name}
                </Typography>
              )}
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#6b7280', mb: 1 }}>
                Email Address
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#6b7280', fontSize: 20 }} />
                <Typography variant="body1" sx={{ fontSize: 16, color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937' }}>
                  {profile.email}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#6b7280', mb: 1 }}>
                Role
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {authUser?.role === 'admin' ? (
                  <AdminIcon sx={{ color: theme.palette.primary.main, fontSize: 20 }} />
                ) : (
                  <PersonIcon sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#6b7280', fontSize: 20 }} />
                )}
                <Chip 
                  label={authUser?.role === 'admin' ? 'Administrator' : 'User'}
                  color={authUser?.role === 'admin' ? 'success' : 'primary'}
                  size="small"
                />
              </Box>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            {editing ? (
              <>
                <Button 
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSave}
                  disabled={saving}
                  color="primary"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button 
                  variant="outlined"
                  startIcon={<CancelIcon />}
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button 
                variant="contained"
                startIcon={<EditIcon />}
                onClick={handleEdit}
                color="primary"
              >
                Edit Profile
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Upload dialog removed */}
    </Box>
  );
};

export default Profile;