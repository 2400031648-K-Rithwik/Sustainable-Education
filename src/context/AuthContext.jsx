import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Mock authentication for testing
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [userName, setUserName] = useState('');

  const login = (email, password) => {
    // Mock login logic
    setIsAuthenticated(true);
    if (email.includes('admin')) {
      setRole('admin');
      setUserName('Admin User');
    } else {
      setRole('user');
      setUserName('Student User');
    }
    return true; // Simulate success
  };

  const register = (name, email, password) => {
    setIsAuthenticated(true);
    setRole('user');
    setUserName(name);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserName('');
    setRole('user');
  };

  const toggleRole = () => {
    setRole((prevRole) => (prevRole === 'user' ? 'admin' : 'user'));
    setUserName((prevRole) => (prevRole === 'user' ? 'Admin User' : 'Student User'));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, userName, login, register, logout, toggleRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
