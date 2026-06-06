import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );
  const [role, setRole] = useState(
    localStorage.getItem('userRole') || null
  );

  const login = (userData, selectedRole, token) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('userRole', selectedRole);
    localStorage.setItem('token', token);
    setUser(userData);
    setRole(selectedRole);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}