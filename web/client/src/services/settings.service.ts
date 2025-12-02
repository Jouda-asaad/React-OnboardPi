

class SettingsService {
    constructor() {
        // Initialize if needed
    }

    saveUserSetting(key: string, value: string): void {
        localStorage.setItem(key, value);
    }

    getUserSetting(key: string): string | null {
        return localStorage.getItem(key);
    }

    // Server-side settings if applicable
    // In the Angular app, some settings seemed to be local only, 
    // but if there are server settings we can add methods here using appSocket
}

export const settingsService = new SettingsService();
