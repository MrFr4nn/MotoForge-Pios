import { useAuth } from './useAuth'
import { PermissionService } from '../services/permission.service'

export function useAuthorization() {
  const { user } = useAuth()

  const checkPermission = (requiredPermission) => {
    return PermissionService.checkPermission(user?.role, requiredPermission)
  }

  const checkRole = (allowedRoles) => {
    return PermissionService.checkRoleAccess(user?.role, allowedRoles)
  }

  const hasAnyPermission = (permissions) => {
    return PermissionService.hasAnyPermission(user?.role, permissions)
  }

  const hasAllPermissions = (permissions) => {
    return PermissionService.hasAllPermissions(user?.role, permissions)
  }

  return {
    userRole: user?.role,
    checkPermission,
    checkRole,
    hasAnyPermission,
    hasAllPermissions
  }
}

export default useAuthorization
