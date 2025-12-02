import { useState } from 'react';
import {
    Box,
    Typography,
    Switch,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Paper
} from '@mui/material';
import { obdService } from '../../services/obd.service';

export default function OAPInjector() {
    // This would ideally fetch state from backend
    const [enabled, setEnabled] = useState(false);

    const handleToggle = (checked: boolean) => {
        setEnabled(checked);
        if (checked) {
            obdService.enableInjector('OAP'); // Assuming 'OAP' is the type
        } else {
            obdService.disableInjector('OAP');
        }
    };

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" gutterBottom>OpenAuto Pro Injector</Typography>
            <Typography color="textSecondary" paragraph>
                Inject OBD data into OpenAuto Pro API.
            </Typography>

            <Paper>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="Enable Injection"
                            secondary="Allow OnBoardPi to send data to OpenAuto Pro"
                        />
                        <ListItemSecondaryAction>
                            <Switch
                                edge="end"
                                checked={enabled}
                                onChange={(e) => handleToggle(e.target.checked)}
                            />
                        </ListItemSecondaryAction>
                    </ListItem>
                </List>
            </Paper>
        </Box>
    );
}
