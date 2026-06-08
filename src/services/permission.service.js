import { ROLE_PERMISSIONS } from '../config/roles.config'

export const PermissionService = {
  checkPermission: (userRole, requiredPermission) => {
    if (!userRole) return false
    
    const permissions = ROLE_PERMISSIONS[userRole] || []
    return permissions.includes('*') || permissions.includes(requiredPermission)
  },

  checkRoleAccess: (userRole, allowedRoles) => {
    if (!userRole) return false
    return allowedRoles.includes(userRole)
  },

  hasAnyPermission: (userRole, permissions) => {
    return permissions.some(permission => 
      PermissionService.checkPermission(userRole, permission)
    )
  },

  hasAllPermissions: (userRole, permissions) => {
    return permissions.every(permission => 
      PermissionService.checkPermission(userRole, permission)
    )
  }
}

export default PermissionService
