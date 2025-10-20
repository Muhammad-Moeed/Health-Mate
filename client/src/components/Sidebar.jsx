import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Toolbar,
  Box,
  Collapse,
  Badge,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  RequestQuote as LoanRequestIcon,
  RealEstateAgent as NewLoanIcon,
  Person as ProfileIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Logout as LogoutIcon,
  ExpandMore,
  ExpandLess,
  ChevronLeft,
  ChevronRight,
  AdminPanelSettings as AdminIcon,
  People as UsersIcon
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import routes from '../routes/index';
import { AuthContext } from '../context/AuthContext';
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';

const Sidebar = ({ drawerWidth = 280, collapsedWidth = 80, isMobile, toggleSidebar }) => {
  const [activePath, setActivePath] = useState('');
  const [openSubmenu, setOpenSubmenu] = useState({});
  const [collapsed, setCollapsed] = useState(true);
  const location = useLocation();
  const theme = useTheme();
  const primaryColor = theme.palette.primary.main;
  const { authUser, logout } = useContext(AuthContext);
  
  // Use authUser data from context
  const userData = {
    fullName: authUser?.name || 'User',
    avatarUrl: '',
    role: authUser?.role || 'user'
  };

  useEffect(() => {
    setActivePath(location.pathname);
    console.log('Current path:', location.pathname);
    console.log('Active path set to:', location.pathname);
  }, [location]);

  // Log user data for debugging
  useEffect(() => {
    console.log('AuthUser in Sidebar:', authUser);
    console.log('UserData in Sidebar:', userData);
  }, [authUser, userData]);

  // Toggle submenu
  const handleSubmenuToggle = (path) => {
    setOpenSubmenu(prev => ({ ...prev, [path]: !prev[path] }));
  };

  // Toggle sidebar collapse
  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  // Filter routes based on role
  const filteredRoutes = routes.filter(route => {
    if (!route.showInSidebar) return false;
    
    // Show admin routes only to admin users
    if (route.adminOnly === true) {
      return userData.role === 'admin';
    }
    
    // Show user routes only to regular users (not admin)
    return userData.role !== 'admin';
  });

  // Icon mappings
  const iconMap = {
    dashboard: <DashboardIcon sx={{ color: activePath === '/dashboard' ? primaryColor : 'inherit' }} />,
    profile: <ProfileIcon sx={{ color: activePath === '/profile' ? primaryColor : 'inherit' }} />,
    admin: <AdminIcon sx={{ color: activePath.startsWith('/admin') ? primaryColor : 'inherit' }} />,
    users: <UsersIcon sx={{ color: activePath === '/admin/users' ? primaryColor : 'inherit' }} />,
    notifications: <NotificationsIcon />,
    settings: <SettingsIcon />,
    help: <HelpIcon />,
    logout: <LogoutIcon />
  };

  // Drawer styles
  const StyledDrawer = styled(Drawer)(({ theme }) => ({
    width: collapsed ? collapsedWidth : drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    '& .MuiDrawer-paper': {
      width: collapsed ? collapsedWidth : drawerWidth,
      overflowX: 'hidden',
      backgroundColor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff',
      borderRight: 'none',
      backgroundImage: 'none',
      boxShadow: theme.palette.mode === 'dark' ? '0px 0px 20px rgba(0,0,0,0.35)' : '0px 0px 20px rgba(31, 41, 55, 0.08)',
      transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    },
  }));

  // Removed user profile header from sidebar

  // Nav item component
  const NavItem = ({ route }) => {
    const isActive = activePath === route.path || 
                   (route.subRoutes && route.subRoutes.some(sub => sub.path === activePath));
    
    const button = (
      <ListItem 
          disablePadding 
          sx={{ 
            display: 'block',
            mb: 0.5
          }}
        >
          <ListItemButton
            component={route.subRoutes ? 'div' : Link}
            to={!route.subRoutes ? route.path : undefined}
            onClick={() => route.subRoutes && handleSubmenuToggle(route.path)}
            sx={{
              minHeight: 48,
              justifyContent: collapsed ? 'center' : 'initial',
              px: 2.5,
              borderRadius: 1,
              mx: 1,
            backgroundColor: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
            color: isActive ? primaryColor : (theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.78)' : '#111827'),
            borderLeft: isActive ? `3px solid ${primaryColor}` : 'none',
              '&:hover': {
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
              color: primaryColor,
              },
              '& .MuiListItemIcon-root': {
                minWidth: 0,
                mr: collapsed ? 'auto' : 3,
                justifyContent: 'center',
              color: isActive ? primaryColor : (theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : '#4b5563'),
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <ListItemIcon>
              {route.adminOnly ? (
                <Badge badgeContent="ADMIN" color="success">
                  {iconMap[route.sidebarIcon]}
                </Badge>
              ) : (
                iconMap[route.sidebarIcon]
              )}
            </ListItemIcon>
            {!collapsed && (
              <>
                <ListItemText 
                  primary={route.sidebarText} 
                  primaryTypographyProps={{ 
                    variant: 'body2',
                    fontWeight: isActive ? 600 : 400,
                    fontSize: '0.9rem'
                  }} 
                />
                {route.subRoutes && (
                  openSubmenu[route.path] ? 
                    <ExpandLess sx={{ color: isActive ? primaryColor : 'rgba(255, 255, 255, 0.7)' }} /> : 
                    <ExpandMore sx={{ color: isActive ? primaryColor : 'rgba(255, 255, 255, 0.7)' }} />
                )}
              </>
            )}
          </ListItemButton>
        </ListItem>
    );
    
    return (
      <>
        {collapsed ? (
          <Tooltip title={route.sidebarText} placement="right" arrow>
            <Box>{button}</Box>
          </Tooltip>
        ) : (
          button
        )}
        
        {route.subRoutes && !collapsed && (
          <Collapse in={openSubmenu[route.path]} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {route.subRoutes.map((subRoute) => (
                <ListItemButton
                  key={subRoute.path}
                  component={Link}
                  to={subRoute.path}
                  sx={{
                    pl: 6,
                    py: 0.75,
                    borderRadius: 1,
                    mx: 1,
                    mb: 0.5,
                    backgroundColor: activePath === subRoute.path ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
                    color: activePath === subRoute.path ? primaryColor : 'rgba(255, 255, 255, 0.7)',
                    '&:hover': {
                      backgroundColor: 'rgba(59, 130, 246, 0.08)',
                    },
                  }}
                >
                  <ListItemText 
                    primary={subRoute.sidebarText} 
                    primaryTypographyProps={{ 
                      variant: 'body2',
                      fontWeight: activePath === subRoute.path ? 500 : 400,
                      fontSize: '0.85rem'
                    }} 
                  />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        )}
      </>
    );
  };

  return (
    <StyledDrawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={!isMobile || !collapsed}
      onClose={toggleSidebar}
    >
      <Toolbar />
      <Box sx={{ flexGrow: 1, overflow: 'auto', p: 1, pt: 3 }}>
        <List>
          {filteredRoutes.map((route) => (
            <NavItem key={`${route.path}-${route.adminOnly ? 'admin' : 'user'}`} route={route} />
          ))}
        </List>
      </Box>
      {/* Logout removed from sidebar; available in header menu */}
      <Box sx={{ 
        p: 1, 
        borderTop: (theme) => theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0, 0, 0, 0.12)', 
        display: 'flex', 
        justifyContent: 'center' 
      }}>
        <IconButton
          onClick={toggleCollapse}
          sx={{
            color: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
            '&:hover': {
              color: '#ffb300',
              backgroundColor: 'rgba(255, 235, 59, 0.1)'
            }
          }}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
      </Box>
    </StyledDrawer>
  );
};

export default Sidebar;