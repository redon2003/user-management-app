import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const storedUsers = await AsyncStorage.getItem('@users');
      
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
        setLoading(false);
      } else {
        await fetchInitialUsers();
      }
    } catch (error) {
      console.log('Error loading users:', error);
      await fetchInitialUsers();
    }
  };

  const fetchInitialUsers = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setUsers(data);
      setLoading(false);
      await AsyncStorage.setItem('@users', JSON.stringify(data));
    } catch (error) {
      console.log('Error fetching users:', error);
      setLoading(false);
    }
  };

  const addUser = async (newUser) => {
    const updatedUsers = [newUser, ...users];
    setUsers(updatedUsers);
    await AsyncStorage.setItem('@users', JSON.stringify(updatedUsers));
  };

  const updateUser = async (userId, updatedData) => {
    const updatedUsers = users.map(user => 
      user.id === userId ? { ...user, ...updatedData } : user
    );
    setUsers(updatedUsers);
    await AsyncStorage.setItem('@users', JSON.stringify(updatedUsers));
  };


  return (
    <UserContext.Provider value={{ 
      users, 
      loading, 
      addUser, 
      updateUser 
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};