import React, { createContext, useContext, useState, useCallback } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isFirstTime: boolean;
  login: (email: string, password: string) => Promise<void>;
   register: (name: string, email: string, password: string, role: UserRole, profileData?: {
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   }) => Promise<void>;
  logout: () => void;
  completeWalkthrough: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
  'worker@demo.com': {
    id: '1',
    name: 'John Worker',
    email: 'worker@demo.com',
    password: 'demo123',
    role: 'worker',
    skills: ['Carpentry', 'Painting', 'Plumbing'],
    rating: 4.8,
    createdAt: new Date(),
  },
  'provider@demo.com': {
    id: '2',
    name: 'Sarah Provider',
    email: 'provider@demo.com',
    password: 'demo123',
    role: 'provider',
    rating: 4.9,
    createdAt: new Date(),
  },
  'admin@demo.com': {
    id: '3',
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date(),
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isFirstTime, setIsFirstTime] = useState(true);

  const login = useCallback(async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = mockUsers[email.toLowerCase()];
    if (foundUser && foundUser.password === password) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsFirstTime(true);
    } else {
      throw new Error('Invalid email or password');
    }
  }, []);

   const register = useCallback(async (name: string, email: string, password: string, role: UserRole, profileData?: {
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   }) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (mockUsers[email.toLowerCase()]) {
      throw new Error('Email already exists');
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
       bio: profileData?.bio,
       location: profileData?.location,
       phone: profileData?.phone,
       skills: profileData?.skills,
      createdAt: new Date(),
    };

    setUser(newUser);
    setIsFirstTime(true);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsFirstTime(true);
  }, []);

  const completeWalkthrough = useCallback(() => {
    setIsFirstTime(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isFirstTime,
        login,
        register,
        logout,
        completeWalkthrough,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
