import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to='/login' state={{ from: location }} replace />;
  return children;
}

export function RoleRoute({ children, roles }) {
  const { user, hasRole } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to='/login' state={{ from: location }} replace />;
  if (roles && !hasRole(...roles)) return <Navigate to='/unauthorized' replace />;
  return children;
}

export function GuestRoute({ children }) {
  const { user } = useAuth();
  if (user) return <Navigate to='/events' replace />;
  return children;
}
