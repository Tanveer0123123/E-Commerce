import { createContext, useState, useEffect } from "react";
import { loginApi, signupApi, verifyOtpAPi, getProfileApi } from "../services/authServices";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const data = await getProfileApi();
          setUser(data.user);
        } catch (error) {
          // Token might be invalid, so we clear it
          localStorage.removeItem("token");
          setUser(null);
        }
      }
    };
    loadProfile();
  }, []);

  const login = async (credentials) => {
    try {
      const data = await loginApi(credentials);
      setUser(data.user);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const signup = async (credentials) => {
    const res = await signupApi(credentials);
    return res;
  };

  const verifyOtp = async(credentials) => {
    const res = await verifyOtpAPi(credentials);
    return res;
  }

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };


  return (
    <AuthContext.Provider value={{ signup, login, user, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
