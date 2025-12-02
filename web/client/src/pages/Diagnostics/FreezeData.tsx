import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    CircularProgress
} from '@mui/material';
import { useActionStore } from '../../stores/actionStore';

export default function FreezeData() {
    const [data] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { clearAction } = useActionStore();

    useEffect(() => {
        // Clear any header action
        clearAction();

        const fetchFreezeFrame = async () => {
            try {
                // Placeholder for fetching freeze frame data
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchFreezeFrame();
    }, [clearAction]);

    if (loading) {
        return <CircularProgress />;
    }

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" gutterBottom>Freeze Frame Data</Typography>
            <Typography color="textSecondary">
                Snapshot of vehicle parameters when the trouble code was stored.
            </Typography>

            {!data && (
                <Box sx={{ mt: 4, textAlign: 'center' }}>
                    <Typography>No freeze frame data available.</Typography>
                </Box>
            )}
        </Box>
    );
}
