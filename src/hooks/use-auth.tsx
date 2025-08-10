import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLocalStorageItem, setLocalStorageItem } from './use-local-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: { name: string; email: string; password: string; phone?: string }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}

// Mock user database - stored in localStorage
const USERS_KEY = 'akriti_users';

function getUsersFromStorage(): User[] {
  return getLocalStorageItem(USERS_KEY, []);
}

function saveUsersToStorage(users: User[]): void {
  setLocalStorageItem(USERS_KEY, users);
}

function generateId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = getUsersFromStorage();
        const user = users.find(u => u.email === email);
        
        if (user) {
          // For demo purposes, any password works
          set({ user, isAuthenticated: true });
          return true;
        }
        
        return false;
      },

      signup: async (userData) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = getUsersFromStorage();
        const existingUser = users.find(u => u.email === userData.email);
        
        if (existingUser) {
          return false; // User already exists
        }
        
        const newUser: User = {
          id: generateId(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
        };
        
        users.push(newUser);
        saveUsersToStorage(users);
        
        set({ user: newUser, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: (userData) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        const updatedUser = { ...currentUser, ...userData };
        const users = getUsersFromStorage();
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        
        if (userIndex >= 0) {
          users[userIndex] = updatedUser;
          saveUsersToStorage(users);
        }
        
        set({ user: updatedUser });
      },
    }),
    {
      name: 'akriti_auth',
    }
  )
);