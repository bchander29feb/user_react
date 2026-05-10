import { createContext, useState, type ReactNode } from "react";
import { loginUser, registerUser } from "../api/auth";

export const AuthContext = createContext<any>(null);

interface ChildNodeType {
  children: ReactNode;
}

const AuthProvider = ({ children }: ChildNodeType) => {
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState(null);
  const [registerError, setRegisterError] = useState(null);

  const login = async (data: any) => {
    try {
      let res = await loginUser(data);
      let token = res.data.token;
      localStorage.setItem("token", token);
      setUser(res.data);
      return res.data;
    } catch (error) {
      setLoginError(error?.response?.data?.message);
    }
  };

  const register = async (data: any) => {
    try {
      let res = await registerUser(data);
      let token = res.data.token;
      localStorage.setItem("token", token);
      setUser(res.data);
      return res.data;
    } catch (error) {
      // Keep error visible in UI for debugging
      console.log("REGISTER_ERROR:", error?.response?.data || error);
      setRegisterError(
        error?.response?.data?.message || "Registration failed (400)"
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, loginError, registerError }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
