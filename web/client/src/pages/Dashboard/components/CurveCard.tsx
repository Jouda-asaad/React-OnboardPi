import { useEffect, useState } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { LineChart, Line, YAxis, ResponsiveContainer, Area } from 'recharts';
import type { Sensor } from '../../../types/dashboard.types';
import { useOBDData } from '../../../hooks/useOBD';

interface Props {
    card: Sensor;
}

interface DataPoint {
    time: number;
    value: number;
}

export default function CurveCard({ card }: Props) {
    const theme = useTheme();
    const data = useOBDData([card.command]);
    const [chartData, setChartData] = useState<DataPoint[]>([]);
    const maxPoints = 50;

    useEffect(() => {
        const response = data[card.command];
        if (response && response.value !== null) {
            const val = typeof response.value === 'number' ? response.value : parseFloat(response.value as string);

            if (!isNaN(val)) {
                setChartData(prev => {
                    const newData = [...prev, { time: Date.now(), value: val }];
                    if (newData.length > maxPoints) {
                        return newData.slice(newData.length - maxPoints);
                    }
                    return newData;
                });
            }
        }
    }, [data, card.command]);

    return (
        <Box sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            p: 1
        }}>
            <Typography variant="subtitle2" color="textSecondary" align="center">
                {card.command}
            </Typography>

            <Box sx={{ flexGrow: 1, width: '100%', minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <defs>
                            <linearGradient id={`gradient-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <YAxis hide domain={['auto', 'auto']} />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={theme.palette.primary.main}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="none"
                            fill={`url(#gradient-${card.id})`}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}
