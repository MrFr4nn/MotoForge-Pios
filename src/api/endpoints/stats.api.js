import apiClient from '../client'

export const statsAPI = {
  // Get dashboard statistics
  getDashboardStats: async (role) => {
    try {
      const response = await apiClient.get(`/stats/dashboard?role=${role}`)
      return response.data
    } catch (error) {
      console.warn('Stats API unavailable - returning zeros')
      return {
        myRegistrations: 0,
        myVehicles: 0,
        completedRaces: 0,
        activeEvents: 0,
        totalRegistrations: 0,
        approvedRegistrations: 0,
        totalUsers: 0,
        totalEvents: 0,
        allRegistrations: 0
      }
    }
  }
}

export default statsAPI
