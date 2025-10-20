import React, { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  TextField,
  InputAdornment,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Pagination,
  Avatar
} from '@mui/material';
import {
  Search as SearchIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  SearchOff as SearchOffIcon
} from '@mui/icons-material';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

const UserManagement = () => {
  const theme = useTheme();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, user: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const { authUser } = useContext(AuthContext);
  
  // For API cancellation
  const abortControllerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Fetch users with cancellation support
  const fetchUsers = useCallback(async (page = 1, search = '') => {
    try {
      // Cancel previous request if exists
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();
      
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await axios.get(`http://localhost:5000/api/users?page=${page}&limit=10&search=${search}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: abortControllerRef.current.signal
      });

      setUsers(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
      setTotalUsers(response.data.pagination.totalUsers);
    } catch (error) {
      // Don't show error if request was cancelled
      if (error.name !== 'CanceledError' && error.name !== 'AbortError') {
        console.error('Error fetching users:', error);
        toast.error('Failed to fetch users');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete user
  const handleDeleteUser = async () => {
    try {
      const token = localStorage.getItem('authToken');
      console.log('Deleting user with ID:', deleteDialog.user._id); // Debug log
      await axios.delete(`http://localhost:5000/api/users/${deleteDialog.user._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('User deleted successfully');
      setDeleteDialog({ open: false, user: null });
      fetchUsers(currentPage, searchTerm);
    } catch (error) {
      console.error('Error deleting user:', error);
      console.error('Error response:', error.response?.data); // Debug log
      toast.error('Failed to delete user');
    }
  };

  // Search users with debouncing
  const handleSearch = useCallback((e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setCurrentPage(1);
    
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    // Show search loading if there's a value
    if (value.trim()) {
      setSearchLoading(true);
    } else {
      setSearchLoading(false);
    }
    
    // Set new timeout for debouncing (500ms delay)
    searchTimeoutRef.current = setTimeout(() => {
      fetchUsers(1, value);
      setSearchLoading(false);
    }, 500);
  }, [fetchUsers]);

  // Handle page change
  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    fetchUsers(page, searchTerm);
  };

  // Get role color
  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'error';
      case 'organizer': return 'warning';
      default: return 'primary';
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  useEffect(() => {
    fetchUsers();
    
    // Cleanup function to cancel requests and clear timeouts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [fetchUsers]);

  return (
    <Box sx={{ p: 3, minHeight: '100vh' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, color: (t) => t.palette.mode === 'dark' ? '#ffffff' : '#1e1e2f' }}>
          User Management
        </Typography>
        <Typography variant="body1" sx={{ color: (t) => t.palette.mode === 'dark' ? '#c7c7c7' : '#8f8d8d' }}>
          Manage all users in the system
        </Typography>
      </Box>

      {/* Search and Stats */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <TextField
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {searchLoading ? (
                  <CircularProgress size={20} />
                ) : searchTerm ? (
                  <SearchOffIcon sx={{ color: theme.palette.mode === 'dark' ? '#9ca3af' : '#666', fontSize: 20 }} />
                ) : null}
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 300 }}
        />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: (t) => t.palette.mode === 'dark' ? '#e5e7eb' : '#666' }}>
            Total Users: {totalUsers}
          </Typography>
        </Box>
      </Box>

      {/* Users Table */}
      <TableContainer component={Paper} sx={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)', backgroundColor: (t) => t.palette.mode === 'dark' ? '#1f242b' : '#fff' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: (t) => t.palette.mode === 'dark' ? '#111827' : '#1e1e2f' }}>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>User</TableCell>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>Email</TableCell>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>Role</TableCell>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>Joined</TableCell>
              <TableCell sx={{ color: (t) => t.palette.mode === 'dark' ? '#ffffff' : 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" sx={{ color: '#666' }}>
                    No users found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user._id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: '#ffb300', color: '#000' }}>
                        {user.profile?.avatar ? (
                          <img 
                            src={user.profile.avatar} 
                            alt={user.name} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <PersonIcon />
                        )}
                      </Avatar>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {user.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{user.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={user.role} 
                      color={getRoleColor(user.role)}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={user.isVerified ? 'Verified' : 'Pending'} 
                      color={user.isVerified ? 'success' : 'warning'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(user.createdAt)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {user._id !== authUser?.id && (
                        <IconButton 
                          size="small" 
                          color="error"
                          title="Delete User"
                          onClick={() => setDeleteDialog({ open: true, user })}
                        >
                          <DeleteIcon />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, user: null })}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete user <strong>{deleteDialog.user?.name}</strong>?
            This action cannot be undone and will also delete all their events.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, user: null })}>
            Cancel
          </Button>
          <Button onClick={handleDeleteUser} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;