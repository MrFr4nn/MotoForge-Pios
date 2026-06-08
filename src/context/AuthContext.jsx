import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth.api';

const AuthContext = createContext(null);

const TOKEN_KEY = 'motoforge_token';
const USER_KEY = 'motoforge_user';

/**
 * Parsira JWT payload bez vanjskih biblioteka.
 * Koristimo ga za ÄŤitanje role i expiry direktno iz tokena.
 */
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function isTokenExpired(token) {
  const payload = parseJwt(token);
  if (!payload?.exp) return true;
  return Date.now() >= payload.exp * 1000;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Hydrate iz localStorage na pokretanju
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (token && storedUser && !isTokenExpired(token)) {
      setUser(JSON.parse(storedUser));
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    setLoading(false);
  }, []);

  const saveSession = (responseData) => {
    const { token, email, firstName, lastName, role } = responseData;
    const normalizedRole = role ? role.charAt(0).toUpperCase() + role.slice(1).toLowerCase() : role; const userData = { email, firstName, lastName, role: normalizedRole };
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const login = useCallback(async (credentials) => {
    const { data } = await authApi.login(credentials);
    return saveSession(data);
  }, []);

  const register = useCallback(async (formData) => {
    const { data } = await authApi.register(formData);
    return saveSession(data);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const deleteAccount = useCallback(async () => {
    await authApi.deleteAccount();
    logout();
  }, [logout]);

  // Role helpers
  const isAdmin = user?.role === 'Admin';
  const isOrganizer = user?.role === 'Organizer' || user?.role === 'Admin';
  const isParticipant = !!user; // svaki ulogiran korisnik je minimalno Participant
  const isGuest = !user;

  const hasRole = useCallback((...roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  }, [user]);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    deleteAccount,
    isAdmin,
    isOrganizer,
    isParticipant,
    isGuest,
    hasRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth mora biti koriĹˇten unutar AuthProvider-a');
  }
  return context;
}
