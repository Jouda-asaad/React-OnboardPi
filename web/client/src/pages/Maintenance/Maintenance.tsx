import { useEffect, useState } from 'react';
import {
    Box,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Typography,
    CircularProgress
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import type { MaintenanceRecord } from '../../types/maintenance.types';
import { crudService } from '../../services/crud.service';
import RecordForm from './RecordForm';
import { useActionStore } from '../../stores/actionStore';

export default function Maintenance() {
    const [records, setRecords] = useState<MaintenanceRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [formOpen, setFormOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState<MaintenanceRecord | null>(null);
    const { setAction, clearAction } = useActionStore();

    const fetchRecords = async () => {
        try {
            const data = await crudService.getItems();
            setRecords(data);
        } catch (err) {
            console.error(err);
            // Fallback for demo or if API fails
            setRecords([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();

        // Set header action to add record
        setAction('add', () => {
            setEditingRecord(null);
            setFormOpen(true);
        });

        return () => clearAction();
    }, [setAction, clearAction]);

    const handleSave = async (record: MaintenanceRecord) => {
        try {
            if (editingRecord && editingRecord.id) {
                await crudService.updateItem(editingRecord.id, record);
            } else {
                await crudService.createItem(record);
            }
            setFormOpen(false);
            fetchRecords();
        } catch (err) {
            console.error(err);
            alert('Failed to save record');
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            try {
                await crudService.deleteItem(id);
                fetchRecords();
            } catch (err) {
                console.error(err);
                alert('Failed to delete record');
            }
        }
    };

    const handleEdit = (record: MaintenanceRecord) => {
        setEditingRecord(record);
        setFormOpen(true);
    };

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ p: 2, height: '100%', overflow: 'auto' }}>
            {records.length === 0 ? (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <Typography color="textSecondary">No maintenance records found.</Typography>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        sx={{ mt: 2 }}
                        onClick={() => {
                            setEditingRecord(null);
                            setFormOpen(true);
                        }}
                    >
                        Add Record
                    </Button>
                </Box>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Date</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell align="right">Mileage</TableCell>
                                <TableCell align="right">Cost</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {records.map((record) => (
                                <TableRow key={record.id} hover>
                                    <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                                    <TableCell>{record.description}</TableCell>
                                    <TableCell align="right">{record.mileage}</TableCell>
                                    <TableCell align="right">
                                        {record.cost ? `$${record.cost.toFixed(2)}` : '-'}
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton size="small" onClick={() => handleEdit(record)}>
                                            <Edit fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" color="error" onClick={() => record.id && handleDelete(record.id)}>
                                            <Delete fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <RecordForm
                open={formOpen}
                record={editingRecord}
                onClose={() => setFormOpen(false)}
                onSave={handleSave}
            />
        </Box>
    );
}
