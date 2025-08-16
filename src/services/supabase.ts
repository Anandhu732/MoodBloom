import { createClient } from '@supabase/supabase-js';
import { User, MoodEntry, FitnessEntry, PeriodEntry, AIReflection } from '../types';
import { SUPABASE_CONFIG, isSupabaseEnabled } from '../config/supabase';

// Create Supabase client if enabled
export const supabase = isSupabaseEnabled()
  ? createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY)
  : null;

// Helper function to check if Supabase is configured
const checkSupabase = () => {
  if (!supabase) {
    console.log('Supabase not configured, skipping cloud operation');
    return false;
  }
  return true;
};

// User operations
export const userService = {
  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud save');
      return null;
    }

    // Convert camelCase to snake_case for database
    const dbUserData = {
      name: userData.name,
      gender: userData.gender,
      relationship_status: userData.relationshipStatus || null,
    };

    const { data, error } = await supabase
      .from('users')
      .insert([dbUserData])
      .select()
      .single();

    if (error) {
      console.error('Error creating user:', error);
      return null;
    }

    // Convert snake_case back to camelCase
    return {
      id: data.id,
      name: data.name,
      gender: data.gender,
      relationshipStatus: data.relationship_status,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },

  async getUser(userId: string): Promise<User | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return null;
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching user:', error);
      return null;
    }

    // Convert snake_case to camelCase
    return {
      id: data.id,
      name: data.name,
      gender: data.gender,
      relationshipStatus: data.relationship_status,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud update');
      return null;
    }

    // Convert camelCase to snake_case for database
    const dbUpdates: any = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.gender !== undefined) dbUpdates.gender = updates.gender;
    if (updates.relationshipStatus !== undefined) dbUpdates.relationship_status = updates.relationshipStatus;

    const { data, error } = await supabase
      .from('users')
      .update(dbUpdates)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user:', error);
      return null;
    }

    // Convert snake_case back to camelCase
    return {
      id: data.id,
      name: data.name,
      gender: data.gender,
      relationshipStatus: data.relationship_status,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },
};

// Mood operations
export const moodService = {
  async createMoodEntry(moodData: Omit<MoodEntry, 'id' | 'createdAt' | 'updatedAt'>): Promise<MoodEntry | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud save');
      return null;
    }

    const { data, error } = await supabase
      .from('mood_entries')
      .insert([moodData])
      .select()
      .single();

    if (error) {
      console.error('Error creating mood entry:', error);
      return null;
    }

    return data;
  },

  async getMoodEntries(userId: string, limit = 30): Promise<MoodEntry[]> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return [];
    }

    const { data, error } = await supabase
      .from('mood_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching mood entries:', error);
      return [];
    }

    return data || [];
  },

  async getMoodEntriesByDateRange(userId: string, startDate: string, endDate: string): Promise<MoodEntry[]> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return [];
    }

    const { data, error } = await supabase
      .from('mood_entries')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate)
      .lte('created_at', endDate)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching mood entries by date range:', error);
      return [];
    }

    return data || [];
  },

  async updateMoodEntry(entryId: string, updates: Partial<MoodEntry>): Promise<MoodEntry | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud update');
      return null;
    }

    const { data, error } = await supabase
      .from('mood_entries')
      .update(updates)
      .eq('id', entryId)
      .select()
      .single();

    if (error) {
      console.error('Error updating mood entry:', error);
      return null;
    }

    return data;
  },
};

// Fitness operations
export const fitnessService = {
  async createFitnessEntry(fitnessData: Omit<FitnessEntry, 'id' | 'createdAt'>): Promise<FitnessEntry | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud save');
      return null;
    }

    const { data, error } = await supabase
      .from('fitness_entries')
      .insert([fitnessData])
      .select()
      .single();

    if (error) {
      console.error('Error creating fitness entry:', error);
      return null;
    }

    return data;
  },

  async getFitnessEntries(userId: string, type?: string): Promise<FitnessEntry[]> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return [];
    }

    let query = supabase
      .from('fitness_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching fitness entries:', error);
      return [];
    }

    return data || [];
  },
};

// Period tracking operations
export const periodService = {
  async createPeriodEntry(periodData: Omit<PeriodEntry, 'id' | 'createdAt'>): Promise<PeriodEntry | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud save');
      return null;
    }

    const { data, error } = await supabase
      .from('period_entries')
      .insert([periodData])
      .select()
      .single();

    if (error) {
      console.error('Error creating period entry:', error);
      return null;
    }

    return data;
  },

  async getPeriodEntries(userId: string): Promise<PeriodEntry[]> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return [];
    }

    const { data, error } = await supabase
      .from('period_entries')
      .select('*')
      .eq('user_id', userId)
      .order('start_date', { ascending: false });

    if (error) {
      console.error('Error fetching period entries:', error);
      return [];
    }

    return data || [];
  },

  async updatePeriodEntry(entryId: string, updates: Partial<PeriodEntry>): Promise<PeriodEntry | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud update');
      return null;
    }

    const { data, error } = await supabase
      .from('period_entries')
      .update(updates)
      .eq('id', entryId)
      .select()
      .single();

    if (error) {
      console.error('Error updating period entry:', error);
      return null;
    }

    return data;
  },
};

// AI Reflection operations
export const aiReflectionService = {
  async createAIReflection(reflectionData: Omit<AIReflection, 'id' | 'createdAt'>): Promise<AIReflection | null> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud save');
      return null;
    }

    const { data, error } = await supabase
      .from('ai_reflections')
      .insert([reflectionData])
      .select()
      .single();

    if (error) {
      console.error('Error creating AI reflection:', error);
      return null;
    }

    return data;
  },

  async getAIReflections(moodEntryId: string): Promise<AIReflection[]> {
    if (!supabase) {
      console.log('Supabase not configured, skipping cloud fetch');
      return [];
    }

    const { data, error } = await supabase
      .from('ai_reflections')
      .select('*')
      .eq('mood_entry_id', moodEntryId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching AI reflections:', error);
      return [];
    }

    return data || [];
  },
};

// Generate AI reflection based on mood
export const generateAIReflection = async (mood: string, intensity: number, notes?: string): Promise<string> => {
  // This is a simple AI reflection generator
  // In a real app, you'd integrate with OpenAI or another AI service

  const reflections = {
    'very-happy': [
      "Your radiant energy is contagious! Keep spreading that joy! 🌟",
      "What a beautiful day to be alive! Your happiness is well-deserved! ✨",
      "Your positive vibes are making the world a better place! 🌈",
    ],
    'happy': [
      "You're doing great! Keep up the positive momentum! 😊",
      "Your contentment is a sign of inner peace. Well done! 🌸",
      "Happiness looks good on you! Keep shining! ⭐",
    ],
    'neutral': [
      "It's okay to have neutral days. Tomorrow brings new possibilities! 🌅",
      "Sometimes stillness is exactly what we need. Be gentle with yourself! 🍃",
      "Every day is a fresh start. What would make you smile? 🌱",
    ],
    'sad': [
      "It's okay to feel sad. Your feelings are valid and temporary. 💙",
      "Remember, this too shall pass. You're stronger than you know! 🌧️",
      "Be kind to yourself today. You deserve compassion! 🤗",
    ],
    'very-sad': [
      "I'm here for you. You don't have to go through this alone. 💜",
      "Your feelings matter. Consider reaching out to someone you trust. 🤝",
      "You're not alone in this. Tomorrow is a new day with new hope! 🌅",
    ],
    'anxious': [
      "Take deep breaths. You're safe in this moment. 🧘‍♀️",
      "Anxiety is temporary. Focus on what you can control right now. 🌸",
      "You've got this! One step at a time. 💪",
    ],
    'excited': [
      "Your enthusiasm is electric! Channel that energy into something amazing! ⚡",
      "Excitement is a gift! Use it to create something wonderful! 🎉",
      "Your passion is inspiring! Keep that fire burning! 🔥",
    ],
    'tired': [
      "Rest is not a luxury, it's a necessity. Take care of yourself! 😴",
      "Your body is asking for rest. Listen to it with kindness. 🌙",
      "Tomorrow is another day. Rest well, you deserve it! 💤",
    ],
    'stressed': [
      "Stress is temporary. Take it one moment at a time. 🧘‍♂️",
      "You're handling this better than you think. Be proud of yourself! 💪",
      "Remember to breathe. You've overcome challenges before! 🌊",
    ],
    'peaceful': [
      "Your inner peace is beautiful. Cherish this moment! 🕊️",
      "Peace is a superpower. You're radiating calm energy! 🌸",
      "This tranquility is well-earned. Enjoy it! ✨",
    ],
  };

  const moodReflections = reflections[mood as keyof typeof reflections] || reflections.neutral;
  const randomReflection = moodReflections[Math.floor(Math.random() * moodReflections.length)];

  return randomReflection;
};