import apiClient from '../client'
import { API_ENDPOINTS } from '../../config/api.config'

export const adminAPI = {
  getUsers: () => apiClient.get(API_ENDPOINTS.ADMIN.GET_USERS),
  changeRole: (data) => apiClient.put(API_ENDPOINTS.ADMIN.CHANGE_ROLE, data),
  deleteUser: (id) => apiClient.delete(API_ENDPOINTS.ADMIN.DELETE_USER(id))
}

export default adminAPI
