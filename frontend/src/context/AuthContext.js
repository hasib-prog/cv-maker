"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem("careercv_token");
    const storedUser = localStorage.getItem("careercv_user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const saveSession = (session) => {
    localStorage.setItem("careercv_token", session.token);
    localStorage.setItem("careercv_user", JSON.stringify(session.user));
    setToken(session.token);
    setUser(session.user);
  };

  const signup = async (payload) => {
    const session = await authApi.signup(payload);
    saveSession(session);
    router.push("/dashboard");
  };

  const login = async (payload) => {
    const session = await authApi.login(payload);
    saveSession(session);
    router.push("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("careercv_token");
    localStorage.removeItem("careercv_user");
    setToken(null);
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
