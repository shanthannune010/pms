import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/data/dummyData';
import { workingSupabaseService, User as SupabaseUser } from '@/lib/workingSupabaseService';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Use Supabase login service
      const result = await workingSupabaseService.login({ email, password });
      
      if (result.success && result.user) {
        // Convert Supabase user to our User format
        const userData: User = {
          id: result.user.id,
          fullName: result.user.full_name,
          email: result.user.email,
          phone: result.user.phone,
          role: result.user.role as any, // Map to the role from database
          status: result.user.status ? 'active' : 'inactive',
          avatar: '', // Default avatar
          avatarColor: '#3B82F6', // Default color
          createdDate: result.user.created_at,
          lastLogin: new Date().toISOString(),
          passwordChangedDate: result.user.updated_at,
          assignedProperties: result.user.assigned_properties
        };
        
        setUser(userData);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
