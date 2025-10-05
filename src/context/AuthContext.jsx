import React, { useState, useEffect, createContext, useContext } from 'react';
import firebaseAuth from '../services/firebase';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = firebaseAuth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await firebaseAuth.getUserById(firebaseUser.uid);
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadAllUsers();
    }
  }, [user]);

  const loadAllUsers = async () => {
    const users = await firebaseAuth.getAllUsers();
    setAllUsers(users);
  };

  const signUp = async (email, password, userType, userData) => {
    const newUser = await firebaseAuth.signUp(email, password, userType, userData);
    setUser(newUser);
    await loadAllUsers();
    return newUser;
  };

  const signIn = async (email, password) => {
    const loggedUser = await firebaseAuth.signIn(email, password);
    setUser(loggedUser);
    await loadAllUsers();
    return loggedUser;
  };

  const signOut = async () => {
    await firebaseAuth.signOut();
    setUser(null);
    setAllUsers([]);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      signUp, 
      signIn, 
      signOut, 
      loading, 
      mockUsers: allUsers,
      refreshUsers: loadAllUsers
    }}>
      {children}
    </AuthContext.Provider>
  );
};