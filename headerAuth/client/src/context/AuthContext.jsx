import { useEffect, useState } from "react";
import { getLogin, getMe, getProfile, getRegistration } from "../api/auth";
import { AuthContext } from "./auth-context";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authMessage, setAuthMessage] = useState({
    type: "",
    message: "",
  });

  const [userProfile, setUserProfile] = useState(null);

  const register = async (formData) => {
    try {
      const res = await getRegistration(formData);
      console.log(res.response.data);
      setAuthMessage({
        type: "success",
        message: "Registration successful!",
      });
    } catch (error) {
      setAuthMessage({
        type: "error",
        message: error?.response.data?.message || "Something went wrong!",
      });
    }
  };

  const login = async (formData) => {
    try {
      setLoading(true);
      const res = await getLogin(formData);
      localStorage.setItem("token", res.data.accessToken);
      setUser(res.data.user);
    } catch (error) {
      setAuthMessage({
        type: "error",
        message: error?.response.data?.message || "Something went wrong!",
      });
    } finally {
      setLoading(false);
    }
  };

  const logOut = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);

      return;
    }
    const getMeUser = async () => {
      try {
        const res = await getMe(token);
        setUser(res.data.user);
        console.log("refresh data", res.data.user);
      } catch (error) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getMeUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{ login, register, logOut, user, authMessage, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
