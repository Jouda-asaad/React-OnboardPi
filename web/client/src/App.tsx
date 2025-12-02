import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lightTheme, darkTheme } from './theme';
import { useDisplayStore } from './stores/displayStore';
import Layout from './components/Layout';

import Demo from './pages/Demo/Demo';
import Menu from './pages/Menu/Menu';
import Dashboard from './pages/Dashboard/Dashboard';
import DataStream from './pages/DataStream/DataStream';
import Diagnostics from './pages/Diagnostics/Diagnostics';
import FreezeData from './pages/Diagnostics/FreezeData';
import RealtimeCurves from './pages/RealtimeCurves/RealtimeCurves';
import MaintenancePage from './pages/Maintenance/Maintenance';
import SettingsPage from './pages/Settings/Settings';

function App() {
    const { theme: themeMode } = useDisplayStore();
    const theme = themeMode === 'light' ? lightTheme : darkTheme;

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Menu />} />
                        <Route path="demo" element={<Demo />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="data-stream" element={<DataStream />} />
                        <Route path="diagnostics" element={<Diagnostics />} />
                        <Route path="diagnostics/freeze-data" element={<FreezeData />} />
                        <Route path="realtime-curves" element={<RealtimeCurves />} />
                        <Route path="maintenance" element={<MaintenancePage />} />
                        <Route path="settings/*" element={<SettingsPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
