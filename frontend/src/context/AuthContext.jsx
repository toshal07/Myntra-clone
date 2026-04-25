import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import api from "@/services/api";
const AuthContext = createContext(void 0);
const getErrorMessage = (error) => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = error;
    return response.response?.data?.message || "Request failed";
  }
  if (error instanceof Error) return error.message;
  return "Request failed";
};
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("myntra_token"));
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("myntra_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
      }
    }
  }, []);
  const persist = (t, u) => {
    localStorage.setItem("myntra_token", t);
    localStorage.setItem("myntra_user", JSON.stringify(u));
    setToken(t);
    setUser(u);
  };
  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      persist(data.token, data.user);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      persist(data.token, data.user);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem("myntra_token");
    localStorage.removeItem("myntra_user");
    setToken(null);
    setUser(null);
  };
  return /* @__PURE__ */ jsx(AuthContext.Provider, { value: { user, token, loading, login, register, logout }, children });
};
const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
export {
  AuthProvider,
  useAuth
};
