import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BASE_URL } from '../utils/constants';
import { User } from '../types';

interface AuthContextType {
     user: User | null;
     token: string | null;
     login: (username: string, password: string) => Promise<void>;
     register: (username: string, password: string) => Promise<void>;
     logout: () => void;
     isLoading: boolean;
     error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
     const context = useContext(AuthContext);
     if (!context) {
          throw new Error('useAuth must be used within an AuthProvider');
     }
     return context;
};

interface AuthProviderProps {
     children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
     const [user, setUser] = useState<User | null>(null);
     const [token, setToken] = useState<string | null>(null);
     const [isLoading, setIsLoading] = useState(true);
     const [error, setError] = useState<string | null>(null);

     useEffect(() => {
          const storedToken = sessionStorage.getItem('auth_token');
          if (storedToken) {
               fetchCurrentUser(storedToken);
          } else {
               setIsLoading(false);
          }
     }, []);

     const fetchCurrentUser = async (authToken: string) => {
          try {
               const res = await fetch(`${BASE_URL}/protected/me`, {
                    headers: {
                         Authorization: `Bearer ${authToken}`,
                    },
               });

               if (!res.ok) throw new Error('Invalid token');

               const userData = await res.json();
               setUser(userData);
               setToken(authToken);
          } catch (err) {
               console.error('Failed to fetch user:', err);
               sessionStorage.removeItem('auth_token');
               setUser(null);
               setToken(null);
          } finally {
               setIsLoading(false);
          }
     };

     const register = async (username: string, password: string) => {
          setError(null);
          setIsLoading(true);
          try {
               const res = await fetch(`${BASE_URL}/auth/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password }),
               });

               if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || 'Registration failed');
               }

               await login(username, password);
          } catch (err) {
               const message = err instanceof Error ? err.message : 'Registration failed';
               setError(message);
               throw err;
          } finally {
               setIsLoading(false);
          }
     };

     const login = async (username: string, password: string) => {
          setError(null);
          setIsLoading(true);
          try {
               const res = await fetch(`${BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password }),
               });

               if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || 'Login failed');
               }

               const data = await res.json();
               const authToken = data.token || data.access_token;
               if (!authToken) throw new Error('No token received');

               sessionStorage.setItem('auth_token', authToken);
               setToken(authToken);
               await fetchCurrentUser(authToken);
          } catch (err) {
               const message = err instanceof Error ? err.message : 'Login failed';
               setError(message);
               throw err;
          } finally {
               setIsLoading(false);
          }
     };

     const logout = () => {
          sessionStorage.removeItem('auth_token');
          setUser(null);
          setToken(null);
          setError(null);
     };

     const value: AuthContextType = {
          user,
          token,
          login,
          register,
          logout,
          isLoading,
          error,
     };

     return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
