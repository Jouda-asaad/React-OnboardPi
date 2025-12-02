import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Sensor } from '../types/dashboard.types';

interface DashboardState {
    cards: Sensor[];
    numCols: number;
    rowHeight: number;
    addCard: (card: Sensor) => void;
    removeCard: (id: string) => void;
    updateCard: (id: string, updates: Partial<Sensor>) => void;
    reorderCards: (startIndex: number, endIndex: number) => void;
    setNumCols: (cols: number) => void;
}

const DEFAULT_CARDS: Sensor[] = [
    { id: '1', command: 'RPM', type: 'gauge.semi', cols: 2, rows: 2 },
    { id: '2', command: 'SPEED', type: 'gauge.arch', cols: 2, rows: 2 },
    { id: '3', command: 'COOLANT_TEMP', type: 'numeric', cols: 1, rows: 1 },
    { id: '4', command: 'ENGINE_LOAD', type: 'numeric', cols: 1, rows: 1 },
];

export const useDashboardStore = create<DashboardState>()(
    persist(
        (set) => ({
            cards: DEFAULT_CARDS,
            numCols: 6,
            rowHeight: 100,
            addCard: (card) => set((state) => ({ cards: [...state.cards, card] })),
            removeCard: (id) => set((state) => ({ cards: state.cards.filter((c) => c.id !== id) })),
            updateCard: (id, updates) =>
                set((state) => ({
                    cards: state.cards.map((c) => (c.id === id ? { ...c, ...updates } : c)),
                })),
            reorderCards: (startIndex, endIndex) =>
                set((state) => {
                    const result = Array.from(state.cards);
                    const [removed] = result.splice(startIndex, 1);
                    result.splice(endIndex, 0, removed);
                    return { cards: result };
                }),
            setNumCols: (cols) => set({ numCols: cols }),
        }),
        {
            name: 'dashboard-storage',
        }
    )
);
