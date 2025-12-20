// Importing required modules
import React, { createContext, useContext, useState, useEffect } from "react";
import { getProfile, logout as logoutAPI } from "../utils/api";

// Creating AuthContext to manage authentication state globally
const AuthContext = createContext();

/**
 * Custom hook to access authentication context
 * @returns {Object} Auth context value containing user, loading, login, logout functions
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

/**
 * AuthProvider component that wraps the app and provides authentication state
 * @param {Object} props - Component props
 * @param {ReactNode} props.children - Child components
 */
export const AuthProvider = ({ children }) => {
  // State to store the current user data
  const [user, setUser] = useState(null);
  
  // State to track if authentication check is in progress
  const [loading, setLoading] = useState(true);

  /**
   * Function to check if user is authenticated by fetching profile
   * Called on component mount and when user logs in
   */
  const checkAuth = async () => {
    try {
      const response = await getProfile();
      if (response.user) {
        setUser(response.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      // If profile fetch fails, user is not authenticated
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Function to set user data after successful login
   * @param {Object} userData - User data from login response
   */
  const login = (userData) => {
    setUser(userData);
  };

  /**
   * Function to log out the user
   * Clears user state and calls logout API
   */
  const logout = async () => {
    try {
      await logoutAPI();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  // Check authentication status when component mounts
  useEffect(() => {
    checkAuth();
  }, []);

  // Context value containing user state and auth functions
  const value = {
    user,
    loading,
    login,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

