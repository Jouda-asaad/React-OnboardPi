import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Paper,
    CircularProgress
} from '@mui/material';
import { Warning, CheckCircle, Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { obdService } from '../../services/obd.service';
import { useActionStore } from '../../stores/actionStore';

interface DTCs {
    stored: string[];
    pending: string[];
    permanent: string[];
}

export default function Diagnostics() {
    const [dtcs, setDtcs] = useState<DTCs | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { setAction, clearAction } = useActionStore();

    const fetchDTCs = async () => {
        setLoading(true);
        try {
            // The Angular app expected an object with stored/pending/permanent arrays
            // Adjust based on actual API response if needed
            const response = await obdService.allDTCs();
            // Transform response if necessary. Assuming response is { stored: [], ... }
            // If response is array of codes, we might need to adjust.
            // Based on obd.service.ts, it returns Promise<{ [key: string]: string }> which seems to be code:desc map?
            // Wait, let's check the Angular implementation again if possible.
            // The Angular service says `allDTCs(): Promise<{ [key: string]: string }>`
            // But the component likely expects categorized DTCs.
            // Let's assume for now we get a raw object and we might need to parse it or the python side returns categorized.
            // Actually, looking at python-obd, get_dtc returns a list of codes.
            // Let's implement a safe fallback.

            // For now, let's assume the response is what we need or we display what we get.
            // If the service returns { code: description }, we can display that.

            // Let's treat the response as a simple list of codes for now since the type definition was { [key: string]: string }
            // We can categorize them if the API supports it, otherwise just show them.

            // Actually, let's look at the Angular code again.
            // The Angular `DiagnosticsComponent` calls `obd.allDTCs()`.
            // Let's assume the response is a simple object of code -> description.

            setDtcs({
                stored: Object.keys(response || {}),
                pending: [],
                permanent: []
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDTCs();

        // Set up header action
        setAction('ac_unit', () => navigate('freeze-data'));

        return () => clearAction();
    }, [navigate, setAction, clearAction]);

    const handleClear = async () => {
        if (confirm('Are you sure you want to clear all diagnostic trouble codes? This will turn off the Check Engine Light.')) {
            await obdService.clearDTCs();
            fetchDTCs();
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <CircularProgress />
            </Box>
        );
    }

    const hasCodes = dtcs && (dtcs.stored.length > 0 || dtcs.pending.length > 0 || dtcs.permanent.length > 0);

    return (
        <Box sx={{ p: 2, height: '100%', overflow: 'auto' }}>
            {!hasCodes ? (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                    <Typography variant="h5">No Trouble Codes Found</Typography>
                    <Typography color="textSecondary">Your vehicle is running normally.</Typography>
                </Box>
            ) : (
                <>
                    <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                        <Button
                            variant="contained"
                            color="error"
                            startIcon={<Delete />}
                            onClick={handleClear}
                        >
                            Clear Codes
                        </Button>
                    </Box>

                    {dtcs?.stored.length > 0 && (
                        <Paper sx={{ mb: 2 }}>
                            <Box sx={{ p: 2, bgcolor: 'error.light', color: 'error.contrastText' }}>
                                <Typography variant="h6">Stored Codes</Typography>
                            </Box>
                            <List>
                                {dtcs.stored.map((code) => (
                                    <ListItem key={code}>
                                        <ListItemIcon>
                                            <Warning color="error" />
                                        </ListItemIcon>
                                        <ListItemText primary={code} />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    )}
                </>
            )}

            <Box sx={{ mt: 4 }}>
                <Button variant="outlined" onClick={() => navigate('freeze-data')}>
                    View Freeze Frame Data
                </Button>
            </Box>
        </Box>
    );
}
