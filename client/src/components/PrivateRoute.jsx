import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children, allowedRoles, redirectIfLoggedIn, redirectTo }) => {
  const { authUser, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  // If redirectIfLoggedIn is true and user is logged in, redirect them
  if (redirectIfLoggedIn && authUser) {
    const defaultRedirect = authUser.role === 'admin' ? '/admin' : '/dashboard';
    return <Navigate to={redirectTo || defaultRedirect} replace />;
  }

  // If user is not logged in and this is a protected route, redirect to login
  if (!authUser && !redirectIfLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // If allowedRoles is specified and user doesn't have the required role
  if (allowedRoles && authUser && !allowedRoles.includes(authUser.role)) {
    // Redirect admin to admin dashboard, regular users to home
    const redirectPath = authUser.role === 'admin' ? '/admin' : '/';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default PrivateRoute;
