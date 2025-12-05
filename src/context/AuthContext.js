import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import client from "../api/client";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);

  // 🚀 Save token + user into storage
  const login = async (data) => {
    try {
      const { token, user } = data;

      if (!token || !user) {
        console.log("❌ Invalid login data:", data);
        return;
      }

      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));

      console.log("🔥 TOKEN SAVED:", token);

      setAuth({ token, user });
    } catch (err) {
      console.log("Login Save Error:", err.message);
    }
  };

  // 🚀 Load stored token on app start
  const loadStorageData = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const userJson = await AsyncStorage.getItem("user");
      const user = userJson ? JSON.parse(userJson) : null;

      if (token && user) {
        console.log("🔄 Loaded from Storage:", token);
        setAuth({ token, user });
      }
    } catch (err) {
      console.log("Storage Load Error:", err.message);
    }
  };

  // 🚀 Logout + Clear everything
  const logout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    setAuth(null);
  };

  useEffect(() => {
    loadStorageData();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        auth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
