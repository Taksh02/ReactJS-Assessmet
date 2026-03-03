import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const login = (jwt, expiry) => {
    localStorage.setItem("token", jwt);
    localStorage.setItem("expiry", Date.now() + expiry * 1000);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
  };

  const isAuthenticated = () => {
    const expiry = localStorage.getItem("expiry");
    if (!expiry) return false;
    return Date.now() < expiry;
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);