import { Box, Typography } from '@mui/material';
import type { Sensor } from '../../../types/dashboard.types';
import { useOBDData } from '../../../hooks/useOBD';

interface Props {
    card: Sensor;
}

export default function NumericCard({ card }: Props) {
    const data = useOBDData([card.command]);
    const response = data[card.command];

    const value = response?.value ?? '--';
    const unit = response?.unit ?? '';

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
            <Typography variant="subtitle2" color="textSecondary">
                {card.command}
            </Typography>

            <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', my: 1 }}>
                {value}
            </Typography>

            <Typography variant="caption" color="textSecondary">
                {unit}
            </Typography>
        </Box>
    );
}
