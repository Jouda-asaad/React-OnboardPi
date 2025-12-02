import { useEffect, useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    Typography,
    LinearProgress
} from '@mui/material';
import { appSocket } from '../../services/socket';

interface SystemData {
    cpu: {
        currentLoad: number;
        avgLoad: number;
        temp: number;
    };
    mem: {
        total: number;
        free: number;
        used: number;
        active: number;
        available: number;
    };
    fs: {
        size: number;
        used: number;
        use: number;
    }[];
}

export default function SystemStream() {
    const [data, setData] = useState<SystemData | null>(null);

    useEffect(() => {
        // Subscribe to system info updates
        const handleSysInfo = (info: SystemData) => {
            setData(info);
        };

        appSocket.on('sys_info', handleSysInfo);

        // Request initial data
        appSocket.emit('get_sys_info');

        return () => {
            appSocket.off('sys_info', handleSysInfo);
        };
    }, []);

    if (!data) {
        return <LinearProgress />;
    }

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <Box sx={{ p: 2, height: '100%', overflow: 'auto' }}>
            <Typography variant="h6" gutterBottom>CPU</Typography>
            <TableContainer component={Paper} sx={{ mb: 3 }}>
                <Table size="small">
                    <TableBody>
                        <TableRow>
                            <TableCell component="th" scope="row">Load</TableCell>
                            <TableCell align="right">{data.cpu.currentLoad.toFixed(1)}%</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell component="th" scope="row">Temperature</TableCell>
                            <TableCell align="right">{data.cpu.temp}°C</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>

            <Typography variant="h6" gutterBottom>Memory</Typography>
            <TableContainer component={Paper} sx={{ mb: 3 }}>
                <Table size="small">
                    <TableBody>
                        <TableRow>
                            <TableCell component="th" scope="row">Total</TableCell>
                            <TableCell align="right">{formatBytes(data.mem.total)}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell component="th" scope="row">Used</TableCell>
                            <TableCell align="right">{formatBytes(data.mem.used)}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell component="th" scope="row">Free</TableCell>
                            <TableCell align="right">{formatBytes(data.mem.free)}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>

            <Typography variant="h6" gutterBottom>Storage</Typography>
            <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Mount</TableCell>
                            <TableCell align="right">Size</TableCell>
                            <TableCell align="right">Used</TableCell>
                            <TableCell align="right">%</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.fs.map((fs, i) => (
                            <TableRow key={i}>
                                <TableCell component="th" scope="row">Root</TableCell>
                                <TableCell align="right">{formatBytes(fs.size)}</TableCell>
                                <TableCell align="right">{formatBytes(fs.used)}</TableCell>
                                <TableCell align="right">{fs.use}%</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
