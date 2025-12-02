import type { MaintenanceRecord } from '../types/maintenance.types';

const API_URL = '/api/maintenance';

class CRUDService {
    async getItems(): Promise<MaintenanceRecord[]> {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch records');
        return response.json();
    }

    async createItem(item: MaintenanceRecord): Promise<MaintenanceRecord> {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item),
        });
        if (!response.ok) throw new Error('Failed to create record');
        return response.json();
    }

    async updateItem(id: number, item: MaintenanceRecord): Promise<MaintenanceRecord> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item),
        });
        if (!response.ok) throw new Error('Failed to update record');
        return response.json();
    }

    async deleteItem(id: number): Promise<void> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete record');
    }
}

export const crudService = new CRUDService();
