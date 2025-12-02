import { Box, Typography, Button, Container, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDisplayStore } from '../../stores/displayStore';

export default function Demo() {
    const navigate = useNavigate();
    const { setShowDemo } = useDisplayStore();

    const startDemo = () => {
        setShowDemo(true);
        navigate('/dashboard');
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h4" gutterBottom>
                    OnBoardPi Demo
                </Typography>
                <Typography variant="body1" paragraph color="textSecondary">
                    Experience the dashboard interface without connecting to a real vehicle.
                    This mode simulates OBD-II data stream for testing and demonstration purposes.
                </Typography>

                <Box sx={{ mt: 4 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={startDemo}
                    >
                        Start Demo Mode
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
