import { useNavigate } from 'react-router-dom';
import {
    Grid,
    Card,
    CardContent,
    CardHeader,
    Icon,
    CardActionArea,
    useTheme,
    useMediaQuery
} from '@mui/material';

interface MenuRoute {
    name: string;
    icon: string;
    link: string;
}

const routes: MenuRoute[] = [
    { name: 'Dashboard', icon: 'dashboard', link: '/dashboard' },
    { name: 'Diagnostics', icon: 'build', link: '/diagnostics' },
    { name: 'Data Stream', icon: 'view_list', link: '/data-stream' },
    { name: 'Realtime Curves', icon: 'show_chart', link: '/realtime-curves' },
    { name: 'Maintenance', icon: 'history', link: '/maintenance' },
    { name: 'Settings', icon: 'settings', link: '/settings' }
];

export default function Menu() {
    const navigate = useNavigate();
    const theme = useTheme();
    const isPortrait = useMediaQuery('(orientation: portrait)');

    // Adjust grid columns based on orientation
    const cols = isPortrait ? 6 : 4; // Grid is 12 columns total. 6=2 items/row, 4=3 items/row

    return (
        <Grid container spacing={2} sx={{ p: 2 }}>
            {routes.map((route) => (
                <Grid item xs={cols} key={route.name}>
                    <Card
                        sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s',
                            '&:hover': {
                                transform: 'scale(1.02)'
                            }
                        }}
                    >
                        <CardActionArea
                            onClick={() => navigate(route.link)}
                            sx={{ height: '100%', p: 2 }}
                        >
                            <CardHeader
                                title={route.name}
                                titleTypographyProps={{ variant: 'h6' }}
                                sx={{ p: 0, mb: 2 }}
                            />
                            <CardContent sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                p: 0
                            }}>
                                <Icon sx={{ fontSize: 64, color: theme.palette.text.secondary }}>
                                    {route.icon}
                                </Icon>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}
