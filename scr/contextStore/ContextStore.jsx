import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const StoreContext = createContext();

const StoreContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userId, setUserId] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Load session when app starts
  useEffect(() => {
    const loadSession = async () => {
      try {
        const session = await AsyncStorage.getItem("userSession");

        if (session) {
          const parsed = JSON.parse(session);

          setToken(parsed.token || null);
          setUserRole(parsed.role || null);
          setUserId(parsed.id || null);
          setStatus(parsed.status || null);
        }
      } catch (error) {
        console.log("Error loading session:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, []);

  // 🔹 Save session (Login)
  const saveSession = async (sessionData) => {
    try {
      await AsyncStorage.setItem("userSession", JSON.stringify(sessionData));

      setToken(sessionData.token);
      setUserRole(sessionData.role);
      setUserId(sessionData.id);
      setStatus(sessionData.status);
    } catch (error) {
      console.log("Error saving session:", error);
    }
  };

  // 🔹 Logout
  const logout = async () => {
    await AsyncStorage.removeItem("userSession");

    setToken(null);
    setUserRole(null);
    setUserId(null);
    setStatus(null);
  };

  const contextValue = {
    token,
    userRole,
    userId,
    status,
    loading,
    saveSession,
    logout,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
