// src/api/client.js
import axios from 'axios';
import { StorageService } from '../services/storage.service';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5062',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request Interceptor: Inject JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = StorageService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error Handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response ? error.response.status : null;

    if (status === 401) {
      // Token expired or invalid
      StorageService.clearAll();
      window.location.href = '/login?expired=true';
    }

    if (status === 403) {
      console.error("Access forbidden: Insufficient permissions.");
    }

    return Promise.reject(error);
  }
);

export default apiClient;