import apiClient from '../client'

export const competitionsAPI = {
  getByEvent: (eventId) => apiClient.get(`/api/events/${eventId}/competitions`),
  create: (eventId, data) => apiClient.post(`/api/events/${eventId}/competitions`, data),
  delete: (eventId, id) => apiClient.delete(`/api/events/${eventId}/competitions/${id}`)
}

export default competitionsAPI
