import { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch user profile data
  const fetchUserProfile = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.user;
    } catch (err) {
      console.error("Profile fetch error:", err);
      throw err;
    }
  };

  // Load user from localStorage token
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          // First try to get basic user info from /me endpoint
          const res = await axios.get('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          
          // Then fetch complete profile data
          const profileData = await fetchUserProfile(token);
          
          // Merge basic info with profile data
          const userData = {
            ...res.data.user,
            ...profileData
          };
          
          setAuthUser(userData);
          console.log('User data loaded:', userData);
        } catch (err) {
          console.error("Auth load error:", err);
          localStorage.removeItem('authToken');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const logout = () => {
    localStorage.removeItem('authToken');
    setAuthUser(null);
  };

  // Function to update user data (for profile updates)
  const updateUserData = (newData) => {
    setAuthUser(prev => ({ ...prev, ...newData }));
  };

  return (
    <AuthContext.Provider value={{ 
      authUser, 
      setAuthUser, 
      logout, 
      loading, 
      fetchUserProfile,
      updateUserData 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
