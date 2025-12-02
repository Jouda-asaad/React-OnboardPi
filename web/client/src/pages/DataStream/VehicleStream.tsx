import { useEffect, useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TextField,
    Box,
    InputAdornment
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { obdService } from '../../services/obd.service';
import type { OBDCommand } from '../../types/obd.types';
import { useOBDData } from '../../hooks/useOBD';

export default function VehicleStream() {
    const [commands, setCommands] = useState<OBDCommand[]>([]);
    const [filter, setFilter] = useState('');

    // Load all available commands on mount
    useEffect(() => {
        obdService.allCommands().then(cmdGroups => {
            // Flatten command groups (Mode 1 is usually index 0)
            const allCmds = cmdGroups.flat().filter(cmd => cmd); // Filter nulls
            setCommands(allCmds);
        });
    }, []);

    // Filter commands based on search
    const filteredCommands = commands.filter(cmd =>
        cmd.name.toLowerCase().includes(filter.toLowerCase()) ||
        cmd.desc.toLowerCase().includes(filter.toLowerCase())
    );

    // Subscribe to all visible commands
    const commandNames = filteredCommands.map(c => c.name);
    const data = useOBDData(commandNames);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
            <TextField
                fullWidth
                variant="outlined"
                placeholder="Filter PIDs..."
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

            <TableContainer component={Paper} sx={{ flexGrow: 1 }}>
                <Table stickyHeader size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell align="right">Value</TableCell>
                            <TableCell align="right">Unit</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredCommands.map((cmd) => {
                            const response = data[cmd.name];
                            return (
                                <TableRow key={cmd.name} hover>
                                    <TableCell component="th" scope="row" sx={{ fontWeight: 'bold' }}>
                                        {cmd.name}
                                    </TableCell>
                                    <TableCell>{cmd.desc}</TableCell>
                                    <TableCell align="right">
                                        {response?.value ?? '--'}
                                    </TableCell>
                                    <TableCell align="right">
                                        {response?.unit ?? ''}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
