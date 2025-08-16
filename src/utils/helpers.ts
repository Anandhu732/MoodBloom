import { MoodEntry, PeriodEntry } from '../types';

// Date utilities
export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatFullDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getDaysAgo = (date: Date | string): number => {
  const d = new Date(date);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - d.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const isToday = (date: Date | string): boolean => {
  const d = new Date(date);
  const today = new Date();
  return d.toDateString() === today.toDateString();
};

export const isYesterday = (date: Date | string): boolean => {
  const d = new Date(date);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return d.toDateString() === yesterday.toDateString();
};

export const getWeekDates = (): { start: Date; end: Date } => {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - 6);
  start.setHours(0, 0, 0, 0);
  
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  
  return { start, end };
};

export const getMonthDates = (): { start: Date; end: Date } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  
  return { start, end };
};

// Mood utilities
export const getAverageMood = (entries: MoodEntry[]): number => {
  if (entries.length === 0) return 0;
  
  const moodValues = {
    'very-happy': 10,
    'happy': 8,
    'neutral': 5,
    'sad': 3,
    'very-sad': 1,
    'anxious': 4,
    'excited': 9,
    'tired': 4,
    'stressed': 3,
    'peaceful': 7,
  };
  
  const total = entries.reduce((sum, entry) => {
    return sum + (moodValues[entry.mood] || 5);
  }, 0);
  
  return Math.round(total / entries.length);
};

export const getMoodTrend = (entries: MoodEntry[]): 'improving' | 'declining' | 'stable' => {
  if (entries.length < 2) return 'stable';
  
  const recentEntries = entries.slice(0, 7); // Last 7 entries
  const olderEntries = entries.slice(7, 14); // Previous 7 entries
  
  if (olderEntries.length === 0) return 'stable';
  
  const recentAvg = getAverageMood(recentEntries);
  const olderAvg = getAverageMood(olderEntries);
  
  const difference = recentAvg - olderAvg;
  
  if (difference > 1) return 'improving';
  if (difference < -1) return 'declining';
  return 'stable';
};

// Period tracking utilities
export const calculateNextPeriod = (lastPeriodDate: string, cycleLength: number = 28): Date => {
  const lastPeriod = new Date(lastPeriodDate);
  const nextPeriod = new Date(lastPeriod);
  nextPeriod.setDate(lastPeriod.getDate() + cycleLength);
  return nextPeriod;
};

export const isPeriodDue = (lastPeriodDate: string, cycleLength: number = 28): boolean => {
  const nextPeriod = calculateNextPeriod(lastPeriodDate, cycleLength);
  const today = new Date();
  const daysUntilPeriod = Math.ceil((nextPeriod.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return daysUntilPeriod <= 3 && daysUntilPeriod >= -3; // Within 3 days of expected period
};

export const getPeriodPhase = (lastPeriodDate: string, cycleLength: number = 28): string => {
  const lastPeriod = new Date(lastPeriodDate);
  const today = new Date();
  const daysSincePeriod = Math.ceil((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysSincePeriod <= 7) return 'menstrual';
  if (daysSincePeriod <= 14) return 'follicular';
  if (daysSincePeriod <= 21) return 'ovulatory';
  return 'luteal';
};

// Fitness utilities
export const calculateStepsGoal = (age: number, gender: 'male' | 'female'): number => {
  // Basic step goal calculation
  if (age < 18) return 10000;
  if (age < 65) return gender === 'male' ? 10000 : 8500;
  return 8000;
};

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
};

export const formatDistance = (meters: number): string => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)}km`;
  }
  return `${Math.round(meters)}m`;
};

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidName = (name: string): boolean => {
  return name.trim().length >= 2 && name.trim().length <= 50;
};

// Animation utilities
export const getMoodAnimation = (mood: string): string => {
  const animations = {
    'very-happy': 'bounce',
    'happy': 'pulse',
    'neutral': 'fadeIn',
    'sad': 'shake',
    'very-sad': 'shake',
    'anxious': 'tremble',
    'excited': 'bounce',
    'tired': 'fadeIn',
    'stressed': 'tremble',
    'peaceful': 'fadeIn',
  };
  
  return animations[mood as keyof typeof animations] || 'fadeIn';
};

// Color utilities
export const getMoodColor = (mood: string): string => {
  const colors = {
    'very-happy': '#FFD700',
    'happy': '#FFB6C1',
    'neutral': '#D3D3D3',
    'sad': '#87CEEB',
    'very-sad': '#4682B4',
    'anxious': '#DDA0DD',
    'excited': '#FF6347',
    'tired': '#F0E68C',
    'stressed': '#CD853F',
    'peaceful': '#98FB98',
  };
  
  return colors[mood as keyof typeof colors] || '#D3D3D3';
};

// Storage utilities
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}; 