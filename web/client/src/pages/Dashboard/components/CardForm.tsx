import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    Box,
    Autocomplete
} from '@mui/material';
import type { Sensor, CardType } from '../../../types/dashboard.types';
import { obdService } from '../../../services/obd.service';
import type { OBDCommand } from '../../../types/obd.types';

interface Props {
    open: boolean;
    card?: Sensor | null;
    onClose: () => void;
    onSave: (card: Sensor) => void;
    onDelete?: (id: string) => void;
}

const CARD_TYPES: { value: CardType; label: string }[] = [
    { value: 'gauge.semi', label: 'Semi-Circle Gauge' },
    { value: 'gauge.full', label: 'Full-Circle Gauge' },
    { value: 'gauge.arch', label: 'Arch Gauge' },
    { value: 'numeric', label: 'Numeric Display' },
    { value: 'curve', label: 'Real-time Curve' },
];

export default function CardForm({ open, card, onClose, onSave, onDelete }: Props) {
    const [commands, setCommands] = useState<OBDCommand[]>([]);
    const [formData, setFormData] = useState<Partial<Sensor>>({
        type: 'gauge.semi',
        cols: 2,
        rows: 2
    });

    useEffect(() => {
        obdService.allCommands().then(cmdGroups => {
            setCommands(cmdGroups.flat().filter(c => c));
        });
    }, []);

    useEffect(() => {
        if (card) {
            setFormData(card);
        } else {
            setFormData({
                type: 'gauge.semi',
                cols: 2,
                rows: 2,
                command: ''
            });
        }
    }, [card, open]);

    const handleSave = () => {
        if (formData.command && formData.type) {
            onSave({
                id: card?.id || Date.now().toString(),
                command: formData.command,
                type: formData.type,
                cols: formData.cols || 2,
                rows: formData.rows || 2
            });
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{card ? 'Edit Card' : 'Add Card'}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <Autocomplete
                        options={commands}
                        getOptionLabel={(option) => option.name}
                        value={commands.find(c => c.name === formData.command) || null}
                        onChange={(_, newValue) => {
                            setFormData(prev => ({ ...prev, command: newValue?.name || '' }));
                        }}
                        renderInput={(params) => (
                            <TextField {...params} label="OBD Command" required />
                        )}
                    />

                    <FormControl fullWidth>
                        <InputLabel>Card Type</InputLabel>
                        <Select
                            value={formData.type}
                            label="Card Type"
                            onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as CardType }))}
                        >
                            {CARD_TYPES.map(type => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            label="Columns (Width)"
                            type="number"
                            value={formData.cols}
                            onChange={(e) => setFormData(prev => ({ ...prev, cols: parseInt(e.target.value) }))}
                            fullWidth
                            inputProps={{ min: 1, max: 6 }}
                        />
                        <TextField
                            label="Rows (Height)"
                            type="number"
                            value={formData.rows}
                            onChange={(e) => setFormData(prev => ({ ...prev, rows: parseInt(e.target.value) }))}
                            fullWidth
                            inputProps={{ min: 1, max: 4 }}
                        />
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions>
                {card && onDelete && (
                    <Button onClick={() => onDelete(card.id)} color="error" sx={{ mr: 'auto' }}>
                        Delete
                    </Button>
                )}
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    onClick={handleSave}
                    variant="contained"
                    disabled={!formData.command}
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}
