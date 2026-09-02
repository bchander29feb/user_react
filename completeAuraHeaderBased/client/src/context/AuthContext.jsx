import { createContext, useEffect, useState } from "react";
import {
  authMe,
  userLogin,
  userUpdateProfile,
  userLogout,
  userRegister,
} from "../api/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authMesg, setAuthMesg] = useState({
    type: "",
    message: "",
  });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const register = async (formData) => {
    try {
      const res = await userRegister(formData);

      console.log("SUCCESS:", res);

      setAuthMesg({
        type: "success",
        message: res.data.message,
      });
    } catch (error) {
      console.log("ERROR:", error.response?.data);

      setAuthMesg({
        type: "error",
        message: error.response?.data?.message || "Registered Failed",
      });
    }
  };

  const login = async (formData) => {
    try {
      const res = await userLogin(formData);
      setUser(res.data);
      localStorage.setItem("token", res.data.accessToken);
    } catch (error) {
      setAuthMesg({
        type: "error",
        message: error.response.data.message || "Loged In failed",
      });

      setLoading(false);
    }
  };

  const logOut = async () => {
    try {
      const res = await userLogout(token);
      setUser(null);
      localStorage.removeItem("token");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const getMeUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setUser(null);
          return;
        }
        const res = await authMe(token);
        setUser(res.data.user);
      } catch (error) {
        setUser(null);
        localStorage.removeItem("token");
        setAuthMesg({
          type: "error",
          message: error.response.data.message || "Loged In failed",
        });
      } finally {
        setLoading(false);
      }
    };

    getMeUser();
  }, []);

  const updateProfile = async (formData) => {
    try {
      const res = await userUpdateProfile(token, formData);
      setUser(res.data.user);
      console.log("updated user data is", res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        register,
        login,
        user,
        authMesg,
        loading,
        logOut,
        updateProfile,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
