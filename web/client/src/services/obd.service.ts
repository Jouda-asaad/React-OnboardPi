import { Observable, firstValueFrom, fromEvent, merge } from 'rxjs';
import { filter, map, scan, shareReplay, take, timeout } from 'rxjs/operators';
import { obdSocket } from './socket';
import type { OBDCommand, OBDResponse, Protocol, ResponseSet } from '../types/obd.types';

class OBDService {
    private _watching$: Observable<ResponseSet> | null = null;
    private _status$: Observable<string> | null = null;
    private _isConnected$: Observable<boolean> | null = null;
    private _watchList: Set<string> = new Set<string>();

    constructor() {
        obdSocket.on('unwatch', () => this.watch([...this._watchList]));

        obdSocket.on('obd_closed', () => {
            this.isConnected();
            this.getStatus();
        });

        obdSocket.on('obd_connecting', () => {
            this.getStatus();
            this.isConnected();
        });

        obdSocket.on('disconnect', () => {
            // Reset observables on disconnect if needed
        });

        obdSocket.on('connect', () => {
            this.getStatus();
            this.isConnected();
        });
    }

    // Helper to get one-time event as Promise
    private fromOneTimeEvent<T>(eventName: string): Promise<T> {
        return firstValueFrom(fromEvent<T>(obdSocket, eventName).pipe(take(1)));
    }

    async waitForConnection(): Promise<boolean> {
        try {
            const isConnected = await firstValueFrom(
                this.isConnected().pipe(
                    filter((v) => v === true),
                    timeout(5000)
                )
            );
            return isConnected;
        } catch (err) {
            return false;
        }
    }

    connect(): Promise<boolean> {
        obdSocket.emit('connect_obd');
        return this.fromOneTimeEvent<boolean>('connect_obd');
    }

    disconnect(): void {
        obdSocket.emit('close');
    }

    getStatus(): Observable<string> {
        obdSocket.emit('status');
        if (!this._status$) {
            const statusEvent$ = fromEvent<string>(obdSocket, 'status');
            const disconnect$ = fromEvent(obdSocket, 'disconnect').pipe(map(() => 'Not Connected'));

            this._status$ = merge(statusEvent$, disconnect$).pipe(
                shareReplay(1)
            );
        }
        return this._status$;
    }

    isConnected(): Observable<boolean> {
        obdSocket.emit('is_connected');
        if (!this._isConnected$) {
            const connectedEvent$ = fromEvent<boolean>(obdSocket, 'is_connected');
            const disconnect$ = fromEvent(obdSocket, 'disconnect').pipe(map(() => false));

            this._isConnected$ = merge(connectedEvent$, disconnect$).pipe(
                shareReplay(1)
            );
        }
        return this._isConnected$;
    }

    watch(cmds: string[]): void {
        cmds.forEach((c) => this._watchList.add(c));
        obdSocket.emit('watch', cmds);
    }

    unwatch(cmds: string[]): void {
        cmds.forEach((c) => this._watchList.delete(c));
        obdSocket.emit('unwatch', cmds);
    }

    query(cmd: string): Promise<OBDResponse> {
        obdSocket.emit('query', cmd);
        return this.fromOneTimeEvent<OBDResponse>('query');
    }

    getWatching(): Observable<ResponseSet> {
        if (!this._watching$) {
            this._watching$ = fromEvent<OBDResponse>(obdSocket, 'watching').pipe(
                scan((acc: ResponseSet, val: OBDResponse) => {
                    return { ...acc, [val.command.name]: val };
                }, {}),
                shareReplay(1)
            );
        }
        return this._watching$;
    }

    getCommand(cmd: string): Promise<OBDCommand> {
        obdSocket.emit('get_command', cmd);
        return this.fromOneTimeEvent<OBDCommand>('get_command');
    }

    supports(cmd: OBDCommand): Promise<boolean> {
        obdSocket.emit('supports', cmd.name);
        return this.fromOneTimeEvent<boolean>('supports');
    }

    getSupported(): Promise<OBDCommand[]> {
        obdSocket.emit('supported_commands');
        return this.fromOneTimeEvent<OBDCommand[]>('supported_commands');
    }

    allDTCs(): Promise<{ [key: string]: string }> {
        obdSocket.emit('all_dtcs');
        return this.fromOneTimeEvent<{ [key: string]: string }>('all_dtcs');
    }

    clearDTCs(): Promise<any> {
        return new Promise((resolve) => obdSocket.emit('clear_dtc', resolve));
    }

    allProtocols(): Promise<Protocol[]> {
        obdSocket.emit('all_protocols');
        return this.fromOneTimeEvent<Protocol[]>('all_protocols');
    }

    allCommands(): Promise<OBDCommand[][]> {
        obdSocket.emit('all_commands');
        return this.fromOneTimeEvent<OBDCommand[][]>('all_commands');
    }

    getProtocolName(): Promise<string> {
        obdSocket.emit('protocol_name');
        return this.fromOneTimeEvent<string>('protocol_name');
    }

    getPortName(): Promise<string> {
        obdSocket.emit('port_name');
        return this.fromOneTimeEvent<string>('port_name');
    }

    getAvailablePorts(): Promise<string[]> {
        obdSocket.emit('available_ports');
        return this.fromOneTimeEvent<string[]>('available_ports');
    }

    getInjectorState(injectorType: string): Promise<any> {
        obdSocket.emit('injector_state', injectorType);
        return this.fromOneTimeEvent<any>('injector_state');
    }

    setLoggerLevel(loggerName: string, level: string) {
        obdSocket.emit('set_logger_level', loggerName, level);
    }

    enableInjector(injectorType: string) {
        obdSocket.emit('enable_injector', injectorType);
    }

    disableInjector(injectorType: string) {
        obdSocket.emit('disable_injector', injectorType);
    }
}

export const obdService = new OBDService();
