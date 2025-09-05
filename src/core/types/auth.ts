export type UserRole = 'Agent' | 'Employee' | 'Manager' | 'Admin' | 'SuperAdmin'

export type EndUserRole = 'Agent' | 'Employee' | 'Manager'
export type AdminRole = 'Admin' | 'SuperAdmin'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  isAuthenticated: boolean
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
}

export const isEndUser = (role: UserRole): role is EndUserRole => {
  return ['Agent', 'Employee', 'Manager'].includes(role)
}

export const isAdmin = (role: UserRole): role is AdminRole => {
  return ['Admin', 'SuperAdmin'].includes(role)
}

export const canAccessUserPortal = (user: User | null): boolean => {
  return user?.isAuthenticated === true && user.role && isEndUser(user.role)
}

export const canAccessAdminPortal = (user: User | null): boolean => {
  return user?.isAuthenticated === true && user.role && isAdmin(user.role)
}