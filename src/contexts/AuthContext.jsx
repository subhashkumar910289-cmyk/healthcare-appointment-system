import React, { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(null);

// Mock users for frontend-only demo
const MOCK_USERS = {
  'patient@demo.com': { uid: 'patient1', email: 'patient@demo.com', displayName: 'John Doe', role: 'patient', photoURL: null },
  'doctor@demo.com': { uid: 'doctor1', email: 'doctor@demo.com', displayName: 'Dr. Sarah Johnson', role: 'doctor', approvalStatus: 'approved', photoURL: 'https://randomuser.me/api/portraits/women/44.jpg' },
  'admin@demo.com': { uid: 'admin1', email: 'admin@demo.com', displayName: 'Admin User', role: 'admin', photoURL: null },
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const authLoading = false;

  const login = (email, password) => {
    const user = MOCK_USERS[email];
    if (user && password.length >= 6) {
      setCurrentUser({ uid: user.uid, email: user.email });
      setUserProfile(user);
      return { success: true, user };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const register = (email, password, displayName, role) => {
    const newUser = {
      uid: 'new_' + Date.now(),
      email,
      displayName,
      role,
      photoURL: null,
      approvalStatus: role === 'doctor' ? 'pending' : undefined,
    };
    setCurrentUser({ uid: newUser.uid, email });
    setUserProfile(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setUserProfile(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, userProfile, authLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
