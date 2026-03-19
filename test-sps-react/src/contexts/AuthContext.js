import React, { createContext, useContext, useState, useCallback } from "react";
import AuthService from "../services/AuthService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("@sps:user");
    return stored ? JSON.parse(stored) : null;
  });

  const signIn = useCallback(async (email, password) => {
    const { token, user: userData } = await AuthService.login(email, password);
    localStorage.setItem("@sps:token", token);
    localStorage.setItem("@sps:user", JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem("@sps:token");
    localStorage.removeItem("@sps:user");
    setUser(null);
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
