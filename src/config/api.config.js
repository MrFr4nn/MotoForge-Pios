// src/config/api.config.js
export const API_CONFIG = {
  BASE_URL: 'http://localhost:5062', // Hardkodirano za sada da eliminiramo .env bugove
  TIMEOUT: 10000,
  JWT_STORAGE_KEY: 'motoforge_token',
  USER_STORAGE_KEY: 'motoforge_user'
}

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    DELETE_ACCOUNT: '/api/auth/account'
  },
  EVENTS: {
    GET_ALL: '/api/events',
    GET_BY_ID: (id) => `/api/events/${id}`,
    GET_MY: '/api/events/my',
    CREATE: '/api/events',
    UPDATE: (id) => `/api/events/${id}`,
    DELETE: (id) => `/api/events/${id}`,
    UPDATE_STATUS: (id) => `/api/events/${id}/status`
  },
  REGISTRATIONS: {
    CREATE: '/api/registrations',
    GET_MY: '/api/registrations/my',
    WITHDRAW: (id) => `/api/registrations/${id}/withdraw`,
    UPDATE_STATUS: (id) => `/api/registrations/${id}/status`,
    GET_BY_EVENT: (eventId) => `/api/registrations/event/${eventId}`
  },
  VEHICLES: {
    GET_MY: '/api/vehicles/my',
    CREATE: '/api/vehicles',
    DELETE: (id) => `/api/vehicles/${id}`
  },
  ADMIN: {
    GET_USERS: '/api/admin/users',
    CHANGE_ROLE: '/api/admin/users/role',
    DELETE_USER: (id) => `/api/admin/users/${id}`
  }
}