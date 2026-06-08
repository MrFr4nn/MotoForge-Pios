import axios from 'axios';
import { StorageService } from '../services/storage.service';

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: import.meta.env.VITE_API_TIMEOUT
});

instance.interceptors.request.use((config) => {
  const token = StorageService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;