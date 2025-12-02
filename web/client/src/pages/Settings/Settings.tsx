import { useNavigate, Routes, Route } from 'react-router-dom';
import {
    Box,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    ListSubheader,
    Switch,
    ListItemSecondaryAction,
    Divider
} from '@mui/material';
import {
    DirectionsCar,
    Search,
    SettingsInputComponent,
    Brightness4,
    SwapHoriz,
    Straighten
} from '@mui/icons-material';
import { useDisplayStore } from '../../stores/displayStore';
import OBDConnection from './OBDConnection';
import CommandLookup from './CommandLookup';
import OAPInjector from './OAPInjector';

function SettingsList() {
    const navigate = useNavigate();
    const {
        theme,
        setTheme,
        sidenavPosition,
        toggleSidenavPosition
    } = useDisplayStore();

    return (
        <Box sx={{ p: 0 }}>
            <List subheader={<ListSubheader>OBD & Vehicle</ListSubheader>}>
                <ListItem button onClick={() => navigate('obd-connection')}>
                    <ListItemIcon><DirectionsCar /></ListItemIcon>
                    <ListItemText primary="OBD Connection" secondary="Port, protocol and status" />
                </ListItem>
                <ListItem button onClick={() => navigate('command-lookup')}>
                    <ListItemIcon><Search /></ListItemIcon>
                    <ListItemText primary="Command Lookup" secondary="Browse available PIDs" />
                </ListItem>
                <ListItem button onClick={() => navigate('oap-injector')}>
                    <ListItemIcon><SettingsInputComponent /></ListItemIcon>
                    <ListItemText primary="OpenAuto Pro Injector" secondary="Configure value injection" />
                </ListItem>
            </List>

            <Divider />

            <List subheader={<ListSubheader>Application</ListSubheader>}>
                <ListItem>
                    <ListItemIcon><Brightness4 /></ListItemIcon>
                    <ListItemText primary="Dark Mode" />
                    <ListItemSecondaryAction>
                        <Switch
                            edge="end"
                            checked={theme === 'dark'}
                            onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
                        />
                    </ListItemSecondaryAction>
                </ListItem>

                <ListItem>
                    <ListItemIcon><SwapHoriz /></ListItemIcon>
                    <ListItemText primary="Sidenav Position" secondary={sidenavPosition === 'start' ? 'Left' : 'Right'} />
                    <ListItemSecondaryAction>
                        <Switch
                            edge="end"
                            checked={sidenavPosition === 'end'}
                            onChange={toggleSidenavPosition}
                        />
                    </ListItemSecondaryAction>
                </ListItem>

                <ListItem>
                    <ListItemIcon><Straighten /></ListItemIcon>
                    <ListItemText primary="Use Metric Units" />
                    <ListItemSecondaryAction>
                        <Switch
                            edge="end"
                            checked={true}
                            disabled
                        />
                    </ListItemSecondaryAction>
                </ListItem>
            </List>
        </Box>
    );
}

export default function Settings() {
    return (
        <Routes>
            <Route index element={<SettingsList />} />
            <Route path="obd-connection" element={<OBDConnection />} />
            <Route path="command-lookup" element={<CommandLookup />} />
            <Route path="oap-injector" element={<OAPInjector />} />
        </Routes>
    );
}
