import { useState, useEffect } from 'react';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Box
} from '@mui/material';
import type { MaintenanceRecord } from '../../types/maintenance.types';

interface Props {
    open: boolean;
    record?: MaintenanceRecord | null;
    onClose: () => void;
    onSave: (record: MaintenanceRecord) => void;
}

export default function RecordForm({ open, record, onClose, onSave }: Props) {
    const [formData, setFormData] = useState<MaintenanceRecord>({
        date: new Date().toISOString().split('T')[0],
        description: '',
        cost: 0,
        mileage: 0,
        notes: ''
    });

    useEffect(() => {
        if (record) {
            setFormData({
                ...record,
                date: record.date.split('T')[0] // Ensure date format for input
            });
        } else {
            setFormData({
                date: new Date().toISOString().split('T')[0],
                description: '',
                cost: 0,
                mileage: 0,
                notes: ''
            });
        }
    }, [record, open]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'cost' || name === 'mileage' ? parseFloat(value) : value
        }));
    };

    const handleSubmit = () => {
        onSave(formData);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{record ? 'Edit Record' : 'New Record'}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField
                        label="Date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Cost"
                        type="number"
                        name="cost"
                        value={formData.cost}
                        onChange={handleChange}
                        fullWidth
                        InputProps={{ startAdornment: '$' }}
                    />
                    <TextField
                        label="Mileage"
                        type="number"
                        name="mileage"
                        value={formData.mileage}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        label="Notes"
                        name="notes"
                        value={formData.notes || ''}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={3}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}
