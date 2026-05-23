import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setUnauthorizedHandler } from '../services/api.js';
import { login as loginRequest, register as registerRequest } from '../services/authService.js';
import { AUTH_CHANGE_EVENT, clearStoredSession, getStoredSession, setStoredSession } from '../services/authStorage.js';
import { getDashboardPath } from '../utils/roles.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [session, setSession] = useState(() => getStoredSession());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function syncSession() {
      setSession(getStoredSession());
    }

    syncSession();
    setReady(true);
    window.addEventListener('storage', syncSession);
    window.addEventListener(AUTH_CHANGE_EVENT, syncSession);

    setUnauthorizedHandler(() => {
      clearStoredSession();
      navigate('/login', { replace: true });
    });

    return () => {
      window.removeEventListener('storage', syncSession);
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSession);
      setUnauthorizedHandler(null);
    };
  }, [navigate]);

  const authUser = session.user;

  async function login(credentials) {
    const authResponse = await loginRequest(credentials);
    setStoredSession(authResponse);
    setSession(authResponse);
    navigate(getDashboardPath(authResponse?.user?.role), { replace: true });
    return authResponse;
  }

  async function register(payload) {
    const response = await registerRequest(payload);
    return response;
  }

  function logout() {
    clearStoredSession();
    setSession({ accessToken: null, user: null });
    navigate('/login', { replace: true });
  }

  const value = useMemo(
    () => ({
      ready,
      isAuthenticated: Boolean(session.accessToken && authUser),
      user: authUser,
      accessToken: session.accessToken,
      login,
      register,
      logout,
      getCurrentUser: () => authUser,
    }),
    [authUser, ready, session.accessToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
