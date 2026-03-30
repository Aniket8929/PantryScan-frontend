import { createContext, useState } from "react";
import api from "../services/axios";

export const AuthContext = createContext();

function AuthContextProvider({ children }) {
  const [user, setUser] = useState(()=> localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null);

  const sendOtp = async (email) => {
    try {
      const res = await api.post("/auth/send-otp", { email });
      return res.data;
    } catch (error) {
      console.error("Send OTP Error:", error);
      throw error;
    }
  };

  // ✅ Verify OTP
  const verifyOtp = async (email, otp) => {
    try {
      const res = await api.post("/auth/verify-otp", { email, otp });
      localStorage.setItem("token", JSON.stringify(res?.data));
      setUser(res?.data);
      return res.data;
    } catch (error) {
      console.error("Verify OTP Error:", error);
      throw error;
    }
  };


  // ✅ Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };
  const isLoggedIn = !!user;
  const value = {
    user,
    setUser,
    isLoggedIn,
    sendOtp,
    verifyOtp,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContextProvider;
