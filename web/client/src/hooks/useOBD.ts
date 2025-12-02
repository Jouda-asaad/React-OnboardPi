import { useState, useEffect } from 'react';
import { obdService } from '../services/obd.service';
import type { ResponseSet } from '../types/obd.types';

export function useOBDData(commands: string[]) {
    const [data, setData] = useState<ResponseSet>({});

    useEffect(() => {
        if (commands.length === 0) return;

        obdService.watch(commands);

        const subscription = obdService.getWatching().subscribe((newData) => {
            setData((prev) => ({ ...prev, ...newData }));
        });

        return () => {
            obdService.unwatch(commands);
            subscription.unsubscribe();
        };
    }, [JSON.stringify(commands)]); // Deep compare commands array

    return data;
}

export function useOBDStatus() {
    const [status, setStatus] = useState<string>('Not Connected');
    const [isConnected, setIsConnected] = useState<boolean>(false);

    useEffect(() => {
        const statusSub = obdService.getStatus().subscribe(setStatus);
        const connectedSub = obdService.isConnected().subscribe(setIsConnected);

        return () => {
            statusSub.unsubscribe();
            connectedSub.unsubscribe();
        };
    }, []);

    return { status, isConnected };
}
