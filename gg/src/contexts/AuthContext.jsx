import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [adminToken, setAdminToken] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [adminEmail, setAdminEmail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored tokens on mount
    const storedUserToken = localStorage.getItem('userToken');
    const storedAdminToken = localStorage.getItem('adminToken');
    const storedUserEmail = localStorage.getItem('userEmail');
    const storedAdminEmail = localStorage.getItem('adminEmail');

    if (storedUserToken) {
      setUserToken(storedUserToken);
      setUserEmail(storedUserEmail);
    }
    if (storedAdminToken) {
      setAdminToken(storedAdminToken);
      setAdminEmail(storedAdminEmail);
    }
    setIsLoading(false);
  }, []);

  const loginUser = (token, email) => {
    setUserToken(token);
    setUserEmail(email);
    localStorage.setItem('userToken', token);
    localStorage.setItem('userEmail', email);
  };

  const loginAdmin = (token, email) => {
    setAdminToken(token);
    setAdminEmail(email);
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminEmail', email);
  };

  const logoutUser = () => {
    setUserToken(null);
    setUserEmail(null);
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    setAdminEmail(null);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
  };

  const value = {
    userToken,
    adminToken,
    userEmail,
    adminEmail,
    isLoading,
    loginUser,
    loginAdmin,
    logoutUser,
    logoutAdmin,
    isUserLoggedIn: !!userToken,
    isAdminLoggedIn: !!adminToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
