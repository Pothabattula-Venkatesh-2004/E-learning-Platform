import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const { data } = await axios.post("http://localhost:5000/api/auth/login", { email, password });
    setUser(data.user);
    localStorage.setItem("token", data.token);
  };

  const signup = async (name, email, password) => {
    const { data } = await axios.post("http://localhost:5000/api/auth/signup", { name, email, password });
    setUser(data.user);
    localStorage.setItem("token", data.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
};
