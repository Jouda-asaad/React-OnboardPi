// Dashboard TypeScript interfaces

export type CardType = 'gauge.semi' | 'gauge.full' | 'gauge.arch' | 'curve' | 'numeric';

export interface Sensor {
    id: string;
    command: string;
    type: CardType;
    cols?: number;
    rows?: number;
}

export interface GaugeConfig {
    min?: number;
    max?: number;
    type?: 'semi' | 'full' | 'arch';
    thresholds?: {
        [key: string]: { color: string };
    };
}
