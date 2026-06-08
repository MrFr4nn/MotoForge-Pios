import apiClient from '../client'

export const usersAPI = {
  // Get all users (ADMIN only)
  getAll: async () => {
    try {
      const response = await apiClient.get('/users')
      return response.data
    } catch (error) {
      console.warn('Users API unavailable - returning empty list')
      return []
    }
  },

  // Get user by ID
  getById: (id) => apiClient.get(`/users/${id}`),

  // Update user
  update: (id, data) => apiClient.put(`/users/${id}`, data),

  // Delete user
  delete: (id) => apiClient.delete(`/users/${id}`),

  // Change user role
  changeRole: (id, role) => apiClient.patch(`/users/${id}/role`, { role })
}

export default usersAPI
