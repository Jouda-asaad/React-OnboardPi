import { create } from 'zustand';

interface ActionState {
    icon: string | null;
    action: (() => void) | null;
    setAction: (icon: string, action: () => void) => void;
    clearAction: () => void;
}

export const useActionStore = create<ActionState>((set) => ({
    icon: null,
    action: null,
    setAction: (icon, action) => set({ icon, action }),
    clearAction: () => set({ icon: null, action: null }),
}));
