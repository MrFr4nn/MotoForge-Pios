// src/services/storage.service.js
import { API_CONFIG } from '../config/api.config';

export const StorageService = {
  getToken: () => localStorage.getItem(API_CONFIG.JWT_STORAGE_KEY),
  
  setToken: (token) => {
    if (token) localStorage.setItem(API_CONFIG.JWT_STORAGE_KEY, token);
  },

  getUser: () => {
    const user = localStorage.getItem(API_CONFIG.USER_STORAGE_KEY);
    // ZAŠTITA: Ako je null ili string "undefined" ili "null"
    if (!user || user === "undefined" || user === "null") return null;
    
    try {
      return JSON.parse(user);
    } catch (e) {
      return null;
    }
  },

  setUser: (user) => {
    if (user) localStorage.setItem(API_CONFIG.USER_STORAGE_KEY, JSON.stringify(user));
  },

  clearAll: () => {
    localStorage.removeItem(API_CONFIG.JWT_STORAGE_KEY);
    localStorage.removeItem(API_CONFIG.USER_STORAGE_KEY);
  }
};