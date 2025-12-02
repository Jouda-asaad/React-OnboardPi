import { useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Box, Paper, IconButton, Fab, useTheme } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon } from '@mui/icons-material';
import { useDashboardStore } from '../../stores/dashboardStore';
import type { Sensor } from '../../types/dashboard.types';
import GaugeCard from './components/GaugeCard';
import NumericCard from './components/NumericCard';
import CurveCard from './components/CurveCard';
import CardForm from './components/CardForm';

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function Dashboard() {
    const theme = useTheme();
    const { cards, numCols, rowHeight, addCard, updateCard, removeCard } = useDashboardStore();
    const [isDraggable] = useState(true);
    const [formOpen, setFormOpen] = useState(false);
    const [editingCard, setEditingCard] = useState<Sensor | null>(null);

    // Convert cards to layout format
    const layout = cards.map((card, index) => ({
        i: card.id,
        x: (index * 2) % numCols, // Simple initial layout logic
        y: Math.floor((index * 2) / numCols) * 2,
        w: card.cols || 2,
        h: card.rows || 2,
    }));

    const renderCard = (card: Sensor) => {
        switch (card.type) {
            case 'gauge.semi':
            case 'gauge.full':
            case 'gauge.arch':
                return <GaugeCard card={card} />;
            case 'numeric':
                return <NumericCard card={card} />;
            case 'curve':
                return <CurveCard card={card} />;
            default:
                return <div>Unknown Card Type</div>;
        }
    };

    const onLayoutChange = () => {
        // In a real implementation, we would update the store with new positions
        // For now, we just rely on the store's order
    };

    const handleSave = (card: Sensor) => {
        if (editingCard) {
            updateCard(card.id, card);
        } else {
            addCard(card);
        }
        setFormOpen(false);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this card?')) {
            removeCard(id);
            setFormOpen(false);
        }
    };

    return (
        <Box sx={{ p: 1, height: '100%', overflow: 'auto' }}>
            <ResponsiveGridLayout
                className="layout"
                layouts={{ lg: layout }}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: numCols, md: numCols, sm: numCols, xs: 2, xxs: 2 }}
                rowHeight={rowHeight}
                isDraggable={isDraggable}
                isResizable={false}
                margin={[10, 10]}
                onLayoutChange={onLayoutChange}
            >
                {cards.map((card) => (
                    <Paper
                        key={card.id}
                        elevation={2}
                        sx={{
                            height: '100%',
                            overflow: 'hidden',
                            position: 'relative',
                            bgcolor: theme.palette.background.paper,
                            borderRadius: 2,
                            '&:hover .card-actions': {
                                opacity: 1
                            }
                        }}
                    >
                        {renderCard(card)}

                        {/* Edit overlay */}
                        <Box
                            className="card-actions"
                            sx={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                p: 0.5,
                                opacity: 0,
                                transition: 'opacity 0.2s',
                                bgcolor: 'rgba(0,0,0,0.1)',
                                borderBottomLeftRadius: 8
                            }}
                        >
                            <IconButton size="small" onClick={() => {
                                setEditingCard(card);
                                setFormOpen(true);
                            }}>
                                <EditIcon fontSize="small" />
                            </IconButton>
                        </Box>
                    </Paper>
                ))}
            </ResponsiveGridLayout>

            <Fab
                color="primary"
                aria-label="add"
                sx={{ position: 'fixed', bottom: 16, right: 16 }}
                onClick={() => {
                    setEditingCard(null);
                    setFormOpen(true);
                }}
            >
                <AddIcon />
            </Fab>

            <CardForm
                open={formOpen}
                card={editingCard}
                onClose={() => setFormOpen(false)}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </Box>
    );
}
