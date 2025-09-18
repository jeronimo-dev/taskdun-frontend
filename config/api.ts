// config/api.ts
const API_URL = 'https://taskdun-api-v2-158123750676.us-central1.run.app';

export const api = {
  async testConnection() {
    try {
      const response = await fetch(`${API_URL}/`);
      return await response.json();
    } catch (error) {
      console.error('Connection failed:', error);
      return { status: 'offline' };
    }
  },

  async startPipeline(data: any) {
    try {
      const response = await fetch(`${API_URL}/api/v1/pipeline/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await response.json();
    } catch (error) {
      console.error('Pipeline error:', error);
      throw error;
    }
  },

  async getClients() {
    try {
      const response = await fetch(`${API_URL}/api/v1/data/clients`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching clients:', error);
      return [];
    }
  }
};

export default api;