import { createContext, useState } from "react";
import { loginUser } from "../api/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(false);

  const login = async (data) => {
    setLoading(true);
    try {
      const res = await loginUser(data);
      setUser(res.data);

      if (res.status === 200) {
        console.log("logged in successfully", res.data);
      }

      return res.data;
    } catch (error) {
      console.log(error.message || "something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
