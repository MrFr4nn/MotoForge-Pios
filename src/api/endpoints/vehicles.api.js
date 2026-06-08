import apiClient from '../client'
import { API_ENDPOINTS } from '../../config/api.config'
import { mockVehicles } from '../../services/mock-data'

export const vehiclesAPI = {
  getMy: async () => {
    try {
      return await apiClient.get(API_ENDPOINTS.VEHICLES.GET_MY)
    } catch (error) {
      console.warn('Using mock vehicles data - backend not available')
      return { data: mockVehicles }
    }
  },
  create: (data) => apiClient.post(API_ENDPOINTS.VEHICLES.CREATE, data),
  delete: (id) => apiClient.delete(API_ENDPOINTS.VEHICLES.DELETE(id))
}

export default vehiclesAPI
