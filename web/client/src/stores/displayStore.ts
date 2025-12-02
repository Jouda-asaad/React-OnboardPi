import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DisplayState {
    theme: 'light' | 'dark';
    sidenavPosition: 'start' | 'end';
    showDemo: boolean;
    setTheme: (theme: 'light' | 'dark') => void;
    toggleSidenavPosition: () => void;
    setShowDemo: (show: boolean) => void;
}

export const useDisplayStore = create<DisplayState>()(
    persist(
        (set) => ({
            theme: 'dark', // Default to dark theme
            sidenavPosition: 'start',
            showDemo: false,
            setTheme: (theme) => set({ theme }),
            toggleSidenavPosition: () =>
                set((state) => ({
                    sidenavPosition: state.sidenavPosition === 'start' ? 'end' : 'start',
                })),
            setShowDemo: (show) => set({ showDemo: show }),
        }),
        {
            name: 'display-storage',
            partialize: (state) => ({ theme: state.theme, sidenavPosition: state.sidenavPosition }),
        }
    )
);
