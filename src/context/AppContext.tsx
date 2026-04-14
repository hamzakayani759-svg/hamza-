import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, User } from '../types';
import { mockProperties, mockUsers } from '../data/mockData';

interface AppContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  properties: Property[];
  addProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  toggleFavorite: (propertyId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [properties, setProperties] = useState<Property[]>(mockProperties);

  // Load from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('estatehub_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedProps = localStorage.getItem('estatehub_properties_v5');
    if (storedProps) setProperties(JSON.parse(storedProps));
  }, []);

  // Save properties to local storage
  useEffect(() => {
    localStorage.setItem('estatehub_properties_v5', JSON.stringify(properties));
  }, [properties]);

  const login = (email: string) => {
    // Mock login: find user or create a regular one
    let foundUser = mockUsers.find(u => u.email === email);
    if (!foundUser) {
      foundUser = { id: `u${Date.now()}`, name: email.split('@')[0], email, role: 'user', favorites: [] };
    }
    setUser(foundUser);
    localStorage.setItem('estatehub_user', JSON.stringify(foundUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('estatehub_user');
  };

  const addProperty = (property: Property) => {
    setProperties(prev => [property, ...prev]);
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const toggleFavorite = (propertyId: string) => {
    if (!user) return;
    
    const updatedUser = { ...user };
    if (updatedUser.favorites.includes(propertyId)) {
      updatedUser.favorites = updatedUser.favorites.filter(id => id !== propertyId);
    } else {
      updatedUser.favorites.push(propertyId);
    }
    
    setUser(updatedUser);
    localStorage.setItem('estatehub_user', JSON.stringify(updatedUser));
  };

  return (
    <AppContext.Provider value={{ user, login, logout, properties, addProperty, deleteProperty, toggleFavorite }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
