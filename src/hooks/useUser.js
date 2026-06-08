import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

export function useUser() {
  const context = useContext(UserContext)
  
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  
  return {
    currentUser: context.currentUser,
    updateUser: context.updateUser,
    clearUser: context.clearUser,
    isLoading: context.isLoading
  }
}

export default useUser
