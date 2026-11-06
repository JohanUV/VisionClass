"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiFetch, SESSION_EXPIRED_EVENT } from "../lib/api";

type AuthContextType = {
  token: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<string>;
  setTokenValue: (accessToken: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "jwt_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(STORAGE_KEY);
  });
  const [loading] = useState(false);

  const login = async (username: string, password: string) => {
    const data = await apiFetch<{ access: string; refresh: string }>("/api/auth/token/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    setTokenValue(data.access);
    return data.access;
  };

  const setTokenValue = (accessToken: string) => {
    setToken(accessToken);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, accessToken);
    }
  };

  const logout = () => {
    setToken(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Si el servidor rechaza el token (expirado o inválido), se cierra la sesión local
  // y se informa al usuario en la pantalla de acceso.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleExpired = () => {
      localStorage.removeItem(STORAGE_KEY);
      if (!window.location.pathname.startsWith("/login")) {
        // Navegación completa: el estado en memoria se descarta y se muestra el aviso en /login.
        window.location.replace("/login?sesion=expirada");
      } else {
        setToken(null);
      }
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, []);

  return (
    <AuthContext.Provider value={{ token, loading, login, setTokenValue, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
