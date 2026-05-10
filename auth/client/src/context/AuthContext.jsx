import { createContext, useEffect, useState } from "react";
import { loginUser, registerUser, getMeUser } from "../api/authapi";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getMe = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await getMeUser();
      setUser(res.data);
      setLoading(true);
      console.log("get me user called and dat is", res.data);
    } catch (error) {
      localStorage.removeItem("token");
      setUser(null);
      console.log(
        "getMe failed:",
        error.response?.data?.message || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  const login = async (data) => {
    try {
      const res = await loginUser(data);
      const token = res.data.token;
      localStorage.setItem("token", token);
      console.log("after loged in data is =>", res.data);
      setUser(res.data);
      return res.data;
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  const register = async (data) => {
    try {
      const res = await registerUser(data);
      console.log("after registration response is", res);
      return res.data;
    } catch (error) {
      console.log(error.response.data.message);
    }
  };
  const logout = () => {
    setUser(null); // user state clear
    localStorage.removeItem("user"); // agar store kiya hai
  };

  return (
    <AuthContext.Provider value={{ user, login, register, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
