import { useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import VehicleStream from './VehicleStream';
import SystemStream from './SystemStream';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
            style={{ height: '100%', overflow: 'hidden' }}
        >
            {value === index && (
                <Box sx={{ height: '100%' }}>
                    {children}
                </Box>
            )}
        </div>
    );
}

export default function DataStream() {
    const [value, setValue] = useState(0);

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={value} onChange={handleChange} aria-label="data stream tabs">
                    <Tab label="Vehicle" />
                    <Tab label="System" />
                </Tabs>
            </Box>
            <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
                <TabPanel value={value} index={0}>
                    <VehicleStream />
                </TabPanel>
                <TabPanel value={value} index={1}>
                    <SystemStream />
                </TabPanel>
            </Box>
        </Box>
    );
}
