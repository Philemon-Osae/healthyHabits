import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userName, setUserName] = useState('');
  const [profile, setProfile] = useState({
    dueDate: '',
    week: 20,
    daysSince: 0,
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const [savedName, savedProfile] = await Promise.all([
      AsyncStorage.getItem('userName'),
      AsyncStorage.getItem('userProfile'),
    ]);
    if (savedName) setUserName(savedName);
    if (savedProfile) setProfile(JSON.parse(savedProfile));
  };

  const saveName = async (name) => {
    setUserName(name);
    await AsyncStorage.setItem('userName', name);
  };

  const saveProfile = async (updates) => {
    const next = { ...profile, ...updates };
    setProfile(next);
    await AsyncStorage.setItem('userProfile', JSON.stringify(next));
  };

  return (
    <UserContext.Provider value={{ userName, profile, saveName, saveProfile, loadProfile }}>
      {children}
    </UserContext.Provider>
  );
};