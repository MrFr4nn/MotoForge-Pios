import { createContext, useEffect, useState } from 'react'
import { StorageService } from '../services/storage.service'

export const UserContext = createContext()

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize user on mount
  useEffect(() => {
    const user = StorageService.getUser()
    if (user) {
      setCurrentUser(user)
    }
    setIsLoading(false)
  }, [])

  const updateUser = (userData) => {
    setCurrentUser(userData)
    StorageService.setUser(userData)
  }

  const clearUser = () => {
    setCurrentUser(null)
    StorageService.removeUser()
  }

  return (
    <UserContext.Provider value={{ currentUser, updateUser, clearUser, isLoading }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider
