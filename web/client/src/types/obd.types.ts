// OBD-II TypeScript interfaces

export interface OBDCommand {
    name: string;
    desc: string;
    mode: number;
    pid: number;
    bytes: number;
    decoder?: string;
    ecu?: string;
    fast?: boolean;
}

export interface OBDResponse {
    value: number | string | null;
    unit: string;
    command: OBDCommand;
    time: number;
    is_null: boolean;
}

export interface ResponseSet {
    [commandName: string]: OBDResponse;
}

export interface Protocol {
    id: string;
    name: string;
}

export interface DTC {
    code: string;
    description: string;
}

export interface DTCResponse {
    stored: DTC[];
    pending: DTC[];
    permanent: DTC[];
}

export interface FreezeFrame {
    [key: string]: OBDResponse;
}
