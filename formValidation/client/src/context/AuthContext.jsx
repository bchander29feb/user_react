import { createContext, useState } from "react";
import { loginUser, registerUser } from "../api/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [loginSuccess, setLoginSuccess] = useState(null);
  const [registerSuccess, setRegisterSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [registerError, setRegisterError] = useState(null);
  const [user, setUser] = useState(null);

  // 🔹 LOGIN
  const login = async (data) => {
    setLoading(true);
    try {
      const res = await loginUser(data);

      localStorage.setItem("token", res.data.token);

      setLoginSuccess(res.data.message || "Logged in successfully");
      setLoginError(null);
      setUser(res.data);

      return res.data;
    } catch (error) {
      setLoginSuccess(null);
      setLoginError(error?.response?.data?.message || "Something went wrong");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 REGISTER
  const register = async (data) => {
    setLoading(true);
    try {
      const res = await registerUser(data);

      setRegisterSuccess(res.data.message || "User Registered Successfully");
      setRegisterError(null);

      return res.data;
    } catch (error) {
      setRegisterSuccess(null);
      setRegisterError(
        error?.response?.data?.message || "Something went wrong",
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        login,
        register,
        user,
        loginError,
        registerError,
        loginSuccess,
        registerSuccess,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
