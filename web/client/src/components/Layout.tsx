import {
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    ListItemButton,
    useMediaQuery,
    useTheme,
    Button
} from '@mui/material';
import {
    ChevronLeft,
    DirectionsCar,
    Dashboard as DashboardIcon,
    Timeline as TimelineIcon,
    Build as BuildIcon,
    Settings as SettingsIcon,
    ShowChart as ShowChartIcon,
    History as HistoryIcon
} from '@mui/icons-material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDisplayStore } from '../stores/displayStore';
import { useActionStore } from '../stores/actionStore';

const DRAWER_WIDTH = 240;

export default function Layout() {
    const theme = useTheme();
    const isPortrait = useMediaQuery('(orientation: portrait)');
    // const isHandset = useMediaQuery(theme.breakpoints.down('sm')); // Unused

    const navigate = useNavigate();
    const location = useLocation();

    const {
        sidenavPosition,
        showDemo,
        setShowDemo,
        // toggleSidenavPosition // Unused
    } = useDisplayStore();

    const { icon: actionIcon, action: actionCallback } = useActionStore();
    // const { status } = useOBDStatus(); // Unused

    const isDrawerOpen = !isPortrait;
    const isRouteActive = location.pathname !== '/';

    const handleBack = () => {
        const pathSegments = location.pathname.split('/').filter(Boolean);
        if (pathSegments.length > 0) {
            pathSegments.pop();
            navigate('/' + pathSegments.join('/'));
        }
    };

    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
        { text: 'Diagnostics', icon: <BuildIcon />, path: '/diagnostics' },
        { text: 'Data Stream', icon: <TimelineIcon />, path: '/data-stream' },
        { text: 'Realtime Curves', icon: <ShowChartIcon />, path: '/realtime-curves' },
        { text: 'Maintenance', icon: <HistoryIcon />, path: '/maintenance' },
        { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
    ];

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {isPortrait && <Toolbar />} {/* Spacer for AppBar */}
            <List>
                {isRouteActive && (
                    <ListItem disablePadding>
                        <ListItemButton onClick={handleBack}>
                            <ListItemIcon sx={{ color: 'inherit' }}>
                                <ChevronLeft />
                            </ListItemIcon>
                            <ListItemText primary="Back" />
                        </ListItemButton>
                    </ListItem>
                )}

                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton onClick={() => navigate(item.path)}>
                            <ListItemIcon sx={{ color: 'inherit' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}

                {/* Action Button in Sidenav */}
                {actionIcon && actionCallback && (
                    <ListItem disablePadding sx={{ mt: 'auto' }}>
                        <ListItemButton onClick={actionCallback}>
                            <ListItemIcon sx={{ color: 'inherit' }}>
                                <span className="material-icons">{actionIcon}</span>
                            </ListItemIcon>
                            <ListItemText primary="Action" />
                        </ListItemButton>
                    </ListItem>
                )}
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            {/* Toolbar - Only visible in portrait or demo mode */}
            {(isPortrait || showDemo) && (
                <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                    <Toolbar>
                        {isRouteActive && !showDemo && (
                            <IconButton
                                color="inherit"
                                aria-label="back"
                                onClick={handleBack}
                                edge="start"
                                sx={{ mr: 2 }}
                            >
                                <ChevronLeft />
                            </IconButton>
                        )}

                        {showDemo && <DirectionsCar sx={{ mr: 2 }} />}

                        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                            {/* Title could go here */}
                        </Typography>

                        {actionIcon && actionCallback && (
                            <IconButton color="inherit" onClick={actionCallback}>
                                <span className="material-icons">{actionIcon}</span>
                            </IconButton>
                        )}

                        {showDemo && (
                            <Button
                                color="secondary"
                                variant="contained"
                                onClick={() => {
                                    setShowDemo(false);
                                    navigate('/');
                                }}
                            >
                                Try the demo &#8594;
                            </Button>
                        )}
                    </Toolbar>
                </AppBar>
            )}

            {/* Sidenav */}
            {!showDemo && (
                <Box
                    component="nav"
                    sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}
                >
                    {/* Mobile Drawer */}
                    <Drawer
                        variant="temporary"
                        anchor={sidenavPosition === 'start' ? 'left' : 'right'}
                        open={isDrawerOpen && isPortrait}
                        onClose={() => { }} // Handle close if needed
                        ModalProps={{
                            keepMounted: true, // Better open performance on mobile.
                        }}
                        sx={{
                            display: { xs: 'block', sm: 'none' },
                            '& .MuiDrawer-paper': {
                                boxSizing: 'border-box',
                                width: DRAWER_WIDTH,
                                backgroundColor: theme.palette.primary.main,
                                color: theme.palette.primary.contrastText,
                            },
                        }}
                    >
                        {drawer}
                    </Drawer>

                    {/* Desktop Drawer */}
                    <Drawer
                        variant="permanent"
                        anchor={sidenavPosition === 'start' ? 'left' : 'right'}
                        sx={{
                            display: { xs: 'none', sm: 'block' },
                            '& .MuiDrawer-paper': {
                                boxSizing: 'border-box',
                                width: DRAWER_WIDTH,
                                backgroundColor: theme.palette.primary.main,
                                color: theme.palette.primary.contrastText,
                                border: 'none'
                            },
                        }}
                        open
                    >
                        {drawer}
                    </Drawer>
                </Box>
            )}

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: !showDemo ? 1 : 0,
                    mt: (isPortrait || showDemo) ? 8 : 0, // Adjust for AppBar
                    height: '100%',
                    overflow: 'auto',
                    position: 'relative',
                    width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` }
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}
