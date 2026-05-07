import { useState, useEffect, useCallback } from 'react';
import { getUsers, saveUsers, getSession, setSession, clearSession } from '../utils/storage';

export default function useAuth() {
  const [user, setUser] = useState(() => getSession());

  useEffect(() => {
    // Keep state in sync with storage
    const stored = getSession();
    if (stored && !user) setUser(stored);
  }, []);

  const signup = useCallback((email, password) => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser = { email, password, createdAt: Date.now() };
    saveUsers([...users, newUser]);
    setSession({ email });
    setUser({ email });
    return { success: true };
  }, []);

  const login = useCallback((email, password) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      return { success: false, error: 'Invalid email or password' };
    }
    setSession({ email });
    setUser({ email });
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  return { user, signup, login, logout, isLoggedIn: !!user };
}
