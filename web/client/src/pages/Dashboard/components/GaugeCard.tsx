import GaugeComponent from 'react-gauge-component';
import { Box, Typography, useTheme } from '@mui/material';
import { useOBDData } from '../../../hooks/useOBD';
import type { Sensor, GaugeConfig } from '../../../types/dashboard.types';

// Configuration for specific commands
const GAUGE_CONFIG: { [cmd: string]: GaugeConfig } = {
    'RPM': {
        min: 0,
        max: 8000,
        thresholds: {
            '6000': { color: '#f44336' }, // Red
            '0': { color: '#ffc107' },    // Goldenrod/Amber
        }
    },
    'THROTTLE_POS': {
        thresholds: {
            '66': { color: '#f44336' },
            '50': { color: '#ff9800' },
            '33': { color: '#ffc107' },
            '0': { color: '#4caf50' },
        }
    },
    'SPEED': {
        min: 0,
        max: 180,
        type: 'arch',
    }
};

interface Props {
    card: Sensor;
}

export default function GaugeCard({ card }: Props) {
    const theme = useTheme();
    const data = useOBDData([card.command]);
    const value = data[card.command]?.value;

    // Parse value to number, default to 0
    const numericValue = typeof value === 'number' ? value : parseFloat(value as string) || 0;

    const config = GAUGE_CONFIG[card.command] || {};
    const min = config.min || 0;
    const max = config.max || 100;

    // Map thresholds to react-gauge-component format
    // react-gauge-component expects arc.subArcs

    return (
        <Box sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 1
        }}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                {card.command}
            </Typography>

            <Box sx={{ width: '100%', flexGrow: 1, display: 'flex', alignItems: 'center' }}>
                <GaugeComponent
                    value={numericValue}
                    minValue={min}
                    maxValue={max}
                    type="semicircle"
                    arc={{
                        colorArray: ['#5BE12C', '#EA4228'],
                        subArcs: [],
                        padding: 0.02,
                        width: 0.3
                    }}
                    pointer={{
                        type: "needle",
                        elastic: true,
                        animationDelay: 0
                    }}
                    labels={{
                        valueLabel: {
                            style: { fill: theme.palette.text.primary, textShadow: 'none' }
                        },
                        tickLabels: {
                            type: "outer",
                            ticks: [
                                { value: min },
                                { value: max }
                            ]
                        }
                    }}
                />
            </Box>
        </Box>
    );
}
