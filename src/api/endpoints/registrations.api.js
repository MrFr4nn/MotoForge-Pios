import apiClient from '../client'
import { API_ENDPOINTS } from '../../config/api.config'

export const registrationsAPI = {
  create: (data) => apiClient.post(API_ENDPOINTS.REGISTRATIONS.CREATE, data),
  getMy: () => apiClient.get(API_ENDPOINTS.REGISTRATIONS.GET_MY),
  withdraw: (id) => apiClient.patch(API_ENDPOINTS.REGISTRATIONS.WITHDRAW(id)),
  updateStatus: (id, data) => apiClient.patch(API_ENDPOINTS.REGISTRATIONS.UPDATE_STATUS(id), data),
  getByEvent: (eventId) => apiClient.get(API_ENDPOINTS.REGISTRATIONS.GET_BY_EVENT(eventId))
}

export default registrationsAPI
