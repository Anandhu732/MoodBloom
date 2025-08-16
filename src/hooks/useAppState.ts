import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, User } from '../types';
import { storageService } from '../services/storage';

interface AppAction {
  type: 'SET_USER' | 'SET_ONBOARDED' | 'SET_CURRENT_MOOD' | 'SET_THEME' | 'CLEAR_STATE';
  payload?: any;
}

const initialState: AppState = {
  user: null,
  isOnboarded: false,
  currentMood: null,
  theme: 'light',
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_ONBOARDED':
      return { ...state, isOnboarded: action.payload };
    case 'SET_CURRENT_MOOD':
      return { ...state, currentMood: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'CLEAR_STATE':
      return initialState;
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  setUser: (user: User | null) => void;
  setOnboarded: (onboarded: boolean) => void;
  setCurrentMood: (mood: any) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  clearState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial state from storage
  useEffect(() => {
    const loadInitialState = async () => {
      try {
        const [user, onboarded, theme] = await Promise.all([
          storageService.getUser(),
          storageService.isOnboarded(),
          storageService.getTheme(),
        ]);

        if (user) {
          dispatch({ type: 'SET_USER', payload: user });
        }
        if (onboarded) {
          dispatch({ type: 'SET_ONBOARDED', payload: onboarded });
        }
        if (theme) {
          dispatch({ type: 'SET_THEME', payload: theme });
        }
      } catch (error) {
        console.error('Error loading initial state:', error);
      }
    };

    loadInitialState();
  }, []);

  // Save state changes to storage
  useEffect(() => {
    const saveState = async () => {
      try {
        await Promise.all([
          state.user ? storageService.saveUser(state.user) : Promise.resolve(),
          storageService.setOnboarded(state.isOnboarded),
          storageService.saveTheme(state.theme),
        ]);
      } catch (error) {
        console.error('Error saving state:', error);
      }
    };

    saveState();
  }, [state.user, state.isOnboarded, state.theme]);

  const setUser = (user: User | null) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const setOnboarded = (onboarded: boolean) => {
    dispatch({ type: 'SET_ONBOARDED', payload: onboarded });
  };

  const setCurrentMood = (mood: any) => {
    dispatch({ type: 'SET_CURRENT_MOOD', payload: mood });
  };

  const setTheme = (theme: 'light' | 'dark') => {
    dispatch({ type: 'SET_THEME', payload: theme });
  };

  const clearState = () => {
    dispatch({ type: 'CLEAR_STATE' });
  };

  const value: AppContextType = {
    state,
    setUser,
    setOnboarded,
    setCurrentMood,
    setTheme,
    clearState,
  };

  return React.createElement(AppContext.Provider, { value }, children);
};

export const useAppState = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
}; 