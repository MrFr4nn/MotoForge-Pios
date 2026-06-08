import apiClient from '../client'
import { API_ENDPOINTS } from '../../config/api.config'

export const authAPI = {
  register: (data) => apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data),
  login: (data) => apiClient.post(API_ENDPOINTS.AUTH.LOGIN, data),
  deleteAccount: () => apiClient.delete(API_ENDPOINTS.AUTH.DELETE_ACCOUNT)
}

export default authAPI
