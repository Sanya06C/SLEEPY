import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const healthCheck = async () => {
    const response = await apiClient.get('/');
    return response.data;
};

export const getAvailableBrands = async () => {
    const response = await apiClient.get('/available-brands');
    return response.data;
};

export const analyzeBrand = async (brandId) => {
    const response = await apiClient.post(`/analyze-brand/${brandId}`);
    return response.data;
};

export const chatWithAI = async (message, sessionId = null) => {
    const response = await apiClient.post('/chat', {
        message,
        session_id: sessionId
    });
    return response.data;
};

export const runForecast = async (brandId = null, periods = 5) => {
    const response = await apiClient.post('/forecast/run', null, {
        params: { brand_id: brandId, periods }
    });
    return response.data;
};

export const getForecastResults = async () => {
    const response = await apiClient.get('/forecast/results');
    return response.data;
};

export default apiClient;

