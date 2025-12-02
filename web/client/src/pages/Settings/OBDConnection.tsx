import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Paper
} from '@mui/material';
import { obdService } from '../../services/obd.service';
import { useOBDStatus } from '../../hooks/useOBD';

export default function OBDConnection() {
    const { status, isConnected } = useOBDStatus();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Data loading logic removed as it was unused
    }, []);

    const handleConnect = async () => {
        setLoading(true);
        try {
            await obdService.connect();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDisconnect = () => {
        obdService.disconnect();
    };

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" gutterBottom>OBD Connection</Typography>

            <Paper sx={{ p: 3, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ mr: 2 }}>Status:</Typography>
                    <Typography
                        variant="h6"
                        color={isConnected ? 'success.main' : 'error.main'}
                    >
                        {status}
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleConnect}
                        disabled={isConnected || loading}
                    >
                        {loading ? <CircularProgress size={24} /> : 'Connect'}
                    </Button>

                    <Button
                        variant="outlined"
                        color="error"
                        onClick={handleDisconnect}
                        disabled={!isConnected}
                    >
                        Disconnect
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}
