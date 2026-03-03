import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // เช็คข้อมูลตอนเปิดแอป
    const checkLoginStatus = async () => {
      try {
        const savedUser = await SecureStore.getItemAsync('user_data');
        if (savedUser) {
          setUser(JSON.parse(savedUser)); // แปลงกลับจาก String เป็น Object
        }
      } catch (e) {
        console.log("Error loading user data", e);
      } finally {
        setIsLoading(false);
      }
    };
    checkLoginStatus();
  }, []);

  // ฟังก์ชัน Login รับแค่ก้อนข้อมูล User จาก PHP
  const login = async (userData: any) => {
    setUser(userData);
    // บันทึกก้อนข้อมูลลงเครื่องถาวร
    await SecureStore.setItemAsync('user_data', JSON.stringify(userData));
  };

  const logout = async () => {
    setUser(null);
    await SecureStore.deleteItemAsync('user_data');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);