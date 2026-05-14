import React, { createContext, useContext, useEffect, useReducer } from 'react';
import AuthService from '../services/auth.service';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  isLoading: true,   // checking stored tokens on startup
  isAuthenticated: false,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'RESTORE':
      return { ...state, user: action.user, isAuthenticated: !!action.user, isLoading: false };
    case 'LOGIN':
      return { ...state, user: action.user, isAuthenticated: true, error: null };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, error: null };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.user } };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // On app launch: check if tokens exist and fetch user
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const hasTokens = await AuthService.hasTokens();
        if (hasTokens) {
          const user = await AuthService.getMe();
          dispatch({ type: 'RESTORE', user });
        } else {
          dispatch({ type: 'RESTORE', user: null });
        }
      } catch {
        dispatch({ type: 'RESTORE', user: null });
      }
    };
    restoreSession();
  }, []);

  const register = async (name, email, password) => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const user = await AuthService.register(name, email, password);
      dispatch({ type: 'LOGIN', user });
    } catch (err) {
      // ADD THESE 3 LINES
      console.log('=== REGISTER ERROR ===');
      console.log('err.message:', err.message);
      console.log('err.response:', JSON.stringify(err.response?.data));
      console.log('err.code:', err.code);
      console.log('=====================');
      const message = err.response?.data?.message || 'Registration failed';
      dispatch({ type: 'SET_ERROR', error: message });
      throw err;
    }
  };

  const login = async (email, password) => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const user = await AuthService.login(email, password);
      dispatch({ type: 'LOGIN', user });
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      dispatch({ type: 'SET_ERROR', error: message });
      throw err;
    }
  };

  const logout = async () => {
    await AuthService.logout();
    dispatch({ type: 'LOGOUT' });
  };

  const updateUser = (user) => dispatch({ type: 'UPDATE_USER', user });
  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout, updateUser, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
