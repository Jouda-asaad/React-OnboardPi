import { useEffect, useState } from 'react';
import {
    Box,
    Autocomplete,
    TextField,
    Chip,
    useTheme
} from '@mui/material';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import { obdService } from '../../services/obd.service';
import type { OBDCommand } from '../../types/obd.types';
import { useOBDData } from '../../hooks/useOBD';

interface DataPoint {
    time: string;
    [key: string]: number | string;
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088fe', '#00C49F'];

export default function RealtimeCurves() {
    const theme = useTheme();
    const [availableCommands, setAvailableCommands] = useState<OBDCommand[]>([]);
    const [selectedCommands, setSelectedCommands] = useState<OBDCommand[]>([]);
    const [chartData, setChartData] = useState<DataPoint[]>([]);

    // Load available commands
    useEffect(() => {
        obdService.allCommands().then(cmdGroups => {
            const allCmds = cmdGroups.flat().filter(cmd => cmd);
            setAvailableCommands(allCmds);

            // Select default commands if none selected (e.g., RPM, Speed)
            if (selectedCommands.length === 0) {
                const defaults = allCmds.filter(c => ['RPM', 'SPEED'].includes(c.name));
                setSelectedCommands(defaults);
            }
        });
    }, []);

    // Subscribe to selected commands
    const commandNames = selectedCommands.map(c => c.name);
    const liveData = useOBDData(commandNames);

    // Update chart data
    useEffect(() => {
        if (selectedCommands.length === 0) return;

        const now = new Date();
        const timeStr = now.toLocaleTimeString();

        const newDataPoint: DataPoint = { time: timeStr };
        let hasData = false;

        selectedCommands.forEach(cmd => {
            const response = liveData[cmd.name];
            if (response && response.value !== null) {
                const val = typeof response.value === 'number' ? response.value : parseFloat(response.value as string);
                if (!isNaN(val)) {
                    newDataPoint[cmd.name] = val;
                    hasData = true;
                }
            }
        });

        if (hasData) {
            setChartData(prev => {
                const newData = [...prev, newDataPoint];
                if (newData.length > 50) { // Keep last 50 points
                    return newData.slice(newData.length - 50);
                }
                return newData;
            });
        }
    }, [liveData, selectedCommands]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
            <Box sx={{ mb: 2 }}>
                <Autocomplete
                    multiple
                    options={availableCommands}
                    getOptionLabel={(option) => option.name}
                    value={selectedCommands}
                    onChange={(_, newValue) => {
                        setSelectedCommands(newValue);
                        setChartData([]); // Clear chart on selection change
                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="outlined"
                            label="Select Parameters"
                            placeholder="Add parameter..."
                        />
                    )}
                    renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                            <Chip
                                label={option.name}
                                {...getTagProps({ index })}
                                style={{ backgroundColor: COLORS[index % COLORS.length], color: '#fff' }}
                            />
                        ))
                    }
                />
            </Box>

            <Box sx={{ flexGrow: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                        <XAxis dataKey="time" stroke={theme.palette.text.secondary} />
                        <YAxis stroke={theme.palette.text.secondary} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: theme.palette.background.paper,
                                borderColor: theme.palette.divider,
                                color: theme.palette.text.primary
                            }}
                        />
                        <Legend />
                        {selectedCommands.map((cmd, index) => (
                            <Line
                                key={cmd.name}
                                type="monotone"
                                dataKey={cmd.name}
                                stroke={COLORS[index % COLORS.length]}
                                strokeWidth={2}
                                dot={false}
                                isAnimationActive={false}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}
