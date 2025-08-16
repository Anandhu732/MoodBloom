export type Gender = 'male' | 'female';
export type RelationshipStatus = 'single' | 'committed';
export type MoodType = 'very-happy' | 'happy' | 'neutral' | 'sad' | 'very-sad' | 'anxious' | 'excited' | 'tired' | 'stressed' | 'peaceful';

export interface User {
  id: string;
  name: string;
  gender: Gender;
  relationshipStatus?: RelationshipStatus;
  createdAt: string;
  updatedAt: string;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodType;
  intensity: number; // 1-10
  notes?: string;
  aiReflection?: string;
  activities?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface FitnessEntry {
  id: string;
  userId: string;
  type: 'strength' | 'cardio' | 'yoga' | 'steps' | 'nutrition' | 'wellness';
  value: number;
  unit: string;
  notes?: string;
  createdAt: string;
}

export interface PeriodEntry {
  id: string;
  userId: string;
  startDate: string;
  endDate?: string;
  symptoms?: string[];
  notes?: string;
  createdAt: string;
}

export interface AIReflection {
  id: string;
  moodEntryId: string;
  reflection: string;
  type: 'motivational' | 'analytical' | 'suggestive';
  createdAt: string;
}

export interface AppState {
  user: User | null;
  isOnboarded: boolean;
  currentMood: MoodEntry | null;
  theme: 'light' | 'dark';
}

export interface NavigationProps {
  navigation: any;
  route: any;
} 