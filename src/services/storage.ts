import * as SecureStore from 'expo-secure-store';
import { User, AppState } from '../types';

const STORAGE_KEYS = {
  USER: 'moodbloom_user',
  APP_STATE: 'moodbloom_app_state',
  ONBOARDED: 'moodbloom_onboarded',
  THEME: 'moodbloom_theme',
  NOTIFICATIONS: 'moodbloom_notifications',
  PERIOD_REMINDERS: 'moodbloom_period_reminders',
} as const;

export const storageService = {
  // User data
  async saveUser(user: User): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  async getUser(): Promise<User | null> {
    try {
      const userData = await SecureStore.getItemAsync(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async clearUser(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  },

  // App state
  async saveAppState(appState: Partial<AppState>): Promise<void> {
    try {
      const currentState = await this.getAppState();
      const newState = { ...currentState, ...appState };
      await SecureStore.setItemAsync(STORAGE_KEYS.APP_STATE, JSON.stringify(newState));
    } catch (error) {
      console.error('Error saving app state:', error);
    }
  },

  async getAppState(): Promise<Partial<AppState>> {
    try {
      const stateData = await SecureStore.getItemAsync(STORAGE_KEYS.APP_STATE);
      return stateData ? JSON.parse(stateData) : {};
    } catch (error) {
      console.error('Error getting app state:', error);
      return {};
    }
  },

  // Onboarding
  async setOnboarded(value: boolean): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.ONBOARDED, JSON.stringify(value));
    } catch (error) {
      console.error('Error setting onboarded:', error);
    }
  },

  async isOnboarded(): Promise<boolean> {
    try {
      const onboarded = await SecureStore.getItemAsync(STORAGE_KEYS.ONBOARDED);
      return onboarded ? JSON.parse(onboarded) : false;
    } catch (error) {
      console.error('Error getting onboarded status:', error);
      return false;
    }
  },

  // Theme
  async saveTheme(theme: 'light' | 'dark'): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  },

  async getTheme(): Promise<'light' | 'dark'> {
    try {
      const theme = await SecureStore.getItemAsync(STORAGE_KEYS.THEME);
      return (theme as 'light' | 'dark') || 'light';
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'light';
    }
  },

  // Notifications
  async saveNotificationSettings(settings: {
    enabled: boolean;
    moodReminders: boolean;
    periodReminders: boolean;
    fitnessReminders: boolean;
  }): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving notification settings:', error);
    }
  },

  async getNotificationSettings(): Promise<{
    enabled: boolean;
    moodReminders: boolean;
    periodReminders: boolean;
    fitnessReminders: boolean;
  }> {
    try {
      const settings = await SecureStore.getItemAsync(STORAGE_KEYS.NOTIFICATIONS);
      return settings ? JSON.parse(settings) : {
        enabled: true,
        moodReminders: true,
        periodReminders: true,
        fitnessReminders: true,
      };
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return {
        enabled: true,
        moodReminders: true,
        periodReminders: true,
        fitnessReminders: true,
      };
    }
  },

  // Period reminders
  async savePeriodReminders(reminders: {
    enabled: boolean;
    cycleLength: number;
    lastPeriodDate: string;
  }): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.PERIOD_REMINDERS, JSON.stringify(reminders));
    } catch (error) {
      console.error('Error saving period reminders:', error);
    }
  },

  async getPeriodReminders(): Promise<{
    enabled: boolean;
    cycleLength: number;
    lastPeriodDate: string;
  }> {
    try {
      const reminders = await SecureStore.getItemAsync(STORAGE_KEYS.PERIOD_REMINDERS);
      return reminders ? JSON.parse(reminders) : {
        enabled: false,
        cycleLength: 28,
        lastPeriodDate: '',
      };
    } catch (error) {
      console.error('Error getting period reminders:', error);
      return {
        enabled: false,
        cycleLength: 28,
        lastPeriodDate: '',
      };
    }
  },

  // Clear all data
  async clearAllData(): Promise<void> {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(STORAGE_KEYS.USER),
        SecureStore.deleteItemAsync(STORAGE_KEYS.APP_STATE),
        SecureStore.deleteItemAsync(STORAGE_KEYS.ONBOARDED),
        SecureStore.deleteItemAsync(STORAGE_KEYS.THEME),
        SecureStore.deleteItemAsync(STORAGE_KEYS.NOTIFICATIONS),
        SecureStore.deleteItemAsync(STORAGE_KEYS.PERIOD_REMINDERS),
      ]);
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  },
}; 