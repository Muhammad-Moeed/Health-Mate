import Signup from '../pages/SignUp.jsx';
import Login from '../pages/LogIn.jsx';
import Dashboard from '../pages/Dashboard.jsx';
// import NewEvent from '../pages/NewEvent.jsx';
import Profile from '../pages/Profile';
import ErrorPage from '../pages/ErrorPage';
import LandingPage from '../pages/LandingPage.jsx';
import PrivateRoute from '../components/PrivateRoute';
import CompleteProfile from '../pages/CompleteProfile.jsx';
import VerifyEmail from '../pages/VerifyEmail.jsx';
import AdminDashboard from '../pages/Admin/Dashboard.jsx';
import UserManagement from '../pages/Admin/UserManagement.jsx';
import UploadReport from '../pages/HealthMate/UploadReport.jsx';
import Vitals from '../pages/HealthMate/Vitals.jsx';
import ReportViewer from '../pages/HealthMate/ReportViewer.jsx';



const routes = [
  {
    path: '/',
    element: <LandingPage />,
    showInSidebar: false,
    layout: false,
  },
  {
    path: '/signup',
    element: (
      <PrivateRoute redirectIfLoggedIn={true} redirectTo="/dashboard">
        <Signup />
      </PrivateRoute>
    ),
    showInSidebar: false,
    layout: false,
  },
  {
    path: '/verify-email',
    element: <VerifyEmail />,
    showInSidebar: false,
    layout: false,
  },
  {
    path: '/complete-profile',
    element: <CompleteProfile />,
    showInSidebar: false,
    layout: false
  },
  {
    path: '/login',
    element: (
      <PrivateRoute redirectIfLoggedIn={true} redirectTo="/dashboard">
        <Login />
      </PrivateRoute>
    ),
    showInSidebar: false,
    layout: false,
  },

  {
    path: '/admin',
    element: (
      <PrivateRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </PrivateRoute>
    ),
    showInSidebar: true,
    sidebarIcon: 'dashboard',
    sidebarText: 'Admin Dashboard',
    adminOnly: true
  },
   {
    path: '/admin/users',
    element:(
      <PrivateRoute allowedRoles={['admin']}>
      <UserManagement />
      </PrivateRoute>),
    showInSidebar: true,
    sidebarText: 'Manage Users',
    sidebarIcon: 'users', 
    adminOnly: true
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute allowedRoles={['user']}>
        <Dashboard />
      </PrivateRoute>
    ),
    showInSidebar: true,
    sidebarText: 'Dashboard',
    sidebarIcon: 'dashboard',
    layout: true,
  },
  // New Event removed from app and sidebar
  {
    path: '/profile',
    element: (
      <PrivateRoute >
        <Profile />
      </PrivateRoute>
    ),
    showInSidebar: false,
    sidebarText: 'My Profile',
    sidebarIcon: 'profile',
    layout: true,
  },
  // HealthMate Routes
  {
    path: '/healthmate/upload',
    element: (
      <PrivateRoute>
        <UploadReport />
      </PrivateRoute>
    ),
    showInSidebar: false,
    layout: true,
  },
  {
    path: '/healthmate/vitals',
    element: (
      <PrivateRoute>
        <Vitals />
      </PrivateRoute>
    ),
    showInSidebar: false,
    layout: true,
  },
  {
    path: '/healthmate/report/:fileId',
    element: (
      <PrivateRoute>
        <ReportViewer />
      </PrivateRoute>
    ),
    showInSidebar: false,
    layout: true,
  },
  {
    path: '*',
    element: <ErrorPage />,
    showInSidebar: false,
    layout: false
  }
];

export default routes;
