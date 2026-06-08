// src/guards/RoleRoute.jsx
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoadingSpinner from '../components/common/LoadingSpinner'

export function RoleRoute({ children, allowedRoles }) {
  const { isAuthenticated, isLoading, user } = useAuth()

  if (isLoading) return <LoadingSpinner />

  if (!isAuthenticated) return <Navigate to="/login" replace />

  // DIAGNOSTIKA: Ispisuje u konzolu (F12) tko si ti zapravo za React
  console.log("ROLE CHECK:", { 
    korisnik: user?.email, 
    uloga: user?.role, 
    dozvoljeneUloge: allowedRoles 
  });

  // Ako uloga nije definirana, privremeno ćemo dopustiti Adminu ulaz 
  // radi testiranja dok ne popravimo mapping
  const hasAccess = allowedRoles.includes(user?.role);

  if (!hasAccess) {
    console.warn("PRISTUP ODBIJEN: Korisnik nema potrebnu ulogu.");
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default RoleRoute