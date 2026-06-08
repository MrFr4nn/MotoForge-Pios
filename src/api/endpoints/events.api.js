// src/api/endpoints/events.api.js
import apiClient from '../client'
import { API_ENDPOINTS } from '../../config/api.config'

export const eventsAPI = {
  getAll: (filters) => apiClient.get(API_ENDPOINTS.EVENTS.GET_ALL, { params: filters }),
  getById: (id) => apiClient.get(API_ENDPOINTS.EVENTS.GET_BY_ID(id)),
  getMy: () => apiClient.get(API_ENDPOINTS.EVENTS.GET_MY),
  create: (data) => apiClient.post(API_ENDPOINTS.EVENTS.CREATE, data),
  update: (id, data) => apiClient.put(API_ENDPOINTS.EVENTS.UPDATE(id), data),
  delete: (id) => apiClient.delete(API_ENDPOINTS.EVENTS.DELETE(id))
}

export default eventsAPI