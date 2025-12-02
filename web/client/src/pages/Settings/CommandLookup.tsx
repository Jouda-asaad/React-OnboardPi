import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    List,
    ListItem,
    ListItemText,
    Paper,
    InputAdornment
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { obdService } from '../../services/obd.service';
import type { OBDCommand } from '../../types/obd.types';

export default function CommandLookup() {
    const [commands, setCommands] = useState<OBDCommand[]>([]);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        obdService.allCommands().then(cmdGroups => {
            const allCmds = cmdGroups.flat().filter(cmd => cmd);
            setCommands(allCmds);
        });
    }, []);

    const filteredCommands = commands.filter(cmd =>
        cmd.name.toLowerCase().includes(filter.toLowerCase()) ||
        cmd.desc.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h5" gutterBottom>Command Lookup</Typography>

            <TextField
                fullWidth
                variant="outlined"
                placeholder="Search commands..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                sx={{ mb: 2 }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search />
                        </InputAdornment>
                    ),
                }}
            />

            <Paper sx={{ flexGrow: 1, overflow: 'auto' }}>
                <List>
                    {filteredCommands.map((cmd) => (
                        <ListItem key={cmd.name} divider>
                            <ListItemText
                                primary={
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="subtitle1" component="span" fontWeight="bold">
                                            {cmd.name}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            Mode {cmd.mode} PID {cmd.pid}
                                        </Typography>
                                    </Box>
                                }
                                secondary={cmd.desc}
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Box>
    );
}
