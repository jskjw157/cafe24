import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  memberId: string;
  address?: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  phone?: string;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'haar-auth';

// Demo user for development
const DEMO_USER: User = {
  id: '1',
  email: 'jskjw157@gmail.com',
  firstName: 'JIWON',
  lastName: 'JEONG',
  memberId: '5U86MTZ6D3A3NL3G',
  address: {
    addressLine1: 'ssdfsdf sdfs sdf',
    addressLine2: '302ho',
    city: 'wyodfosjf',
    state: '13213',
    postalCode: '16954',
    country: 'Korea, Republic of'
  },
  phone: '821082048235'
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Load from localStorage on mount
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
      } catch (error) {
        console.error('Failed to load auth from localStorage:', error);
        return null;
      }
    }
    return null;
  });

  // Save to localStorage whenever user changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        if (user) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch (error) {
        console.error('Failed to save auth to localStorage:', error);
      }
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    // Demo login - in production, this would call an API
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(DEMO_USER);
        resolve();
      }, 500);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    // Demo registration - in production, this would call an API
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: Date.now().toString(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          memberId: Math.random().toString(36).substring(2, 15).toUpperCase()
        };
        setUser(newUser);
        resolve();
      }, 500);
    });
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  const isLoggedIn = useMemo(() => user !== null, [user]);

  const value = useMemo<AuthContextType>(() => ({
    user,
    isLoggedIn,
    login,
    logout,
    register,
    updateProfile
  }), [user, isLoggedIn, login, logout, register, updateProfile]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
