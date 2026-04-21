import { useState } from 'react';
import AuthContext from './AuthContextDef';
import { apiLogin, apiRegister, apiLogout } from '../api/auth';

// Read initial user from localStorage synchronously
function getInitialUser() {
  try {
    const stored = localStorage.getItem('crypto_user');
    const token = localStorage.getItem('crypto_token');
    if (stored && token) return JSON.parse(stored);
    return null;
  } catch {
    localStorage.removeItem('crypto_user');
    localStorage.removeItem('crypto_token');
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);

  const login = async (email, password) => {
    try {
      const data = await apiLogin(email, password);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await apiRegister(name, email, password);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    apiLogout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
