import { createContext, useState, useEffect } from "react";
import { loginApi, signupApi, verifyOtpAPi } from "../services/authServices";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load profile on mount
  // useEffect(() => {
  //   getProfileApi()
  //     .then((profile) => setUser(profile))
  //     .catch(() => setUser(null));
  // }, []);

  const login = async (credentials) => {
    try {
      const data = await loginApi(credentials);
      setUser(data.user);
      return data;
    } catch (error) {
      console.log();
      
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


  return (
    <AuthContext.Provider value={{ signup, login, user, verifyOtp }}>
      {children}
    </AuthContext.Provider>
  );
};
