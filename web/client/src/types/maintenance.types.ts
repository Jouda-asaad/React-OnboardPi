// Maintenance record TypeScript interfaces

export interface MaintenanceRecord {
    id?: number;
    date: string;
    description: string;
    cost?: number;
    mileage?: number;
    notes?: string;
}
