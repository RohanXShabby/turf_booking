import apiService from './api.service';

export const statusService = {
    async getHealth(): Promise<{ status: string; timestamp: string; uptime: number }> {
        // The health endpoint is at /health in the backend (not under /api/v1)
        // But apiService uses BASE_URL which includes /api/v1
        // We might need a raw client or just use fetch for this
        const response = await fetch(`${apiService.getBaseUrl().replace('/api/v1', '')}/health`);
        return response.json();
    }
};
