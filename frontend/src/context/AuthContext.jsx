import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authToken, setAuthToken] = useState(
    localStorage.getItem("authToken")
  );

  const login = (token, userId) => {
    localStorage.setItem("authToken", token);
    localStorage.setItem("loggedInUserId", userId);
    setAuthToken(token);
  };

  const logout = () => {
    localStorage.clear();
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ authToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
