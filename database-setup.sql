-- MoodBloom Database Setup Script
-- Run this in your Supabase SQL Editor to create all required tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  gender VARCHAR(10) NOT NULL CHECK (gender IN ('male', 'female')),
  relationship_status VARCHAR(20) CHECK (relationship_status IN ('single', 'committed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Mood Entries Table
CREATE TABLE IF NOT EXISTS mood_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  mood VARCHAR(20) NOT NULL CHECK (mood IN (
    'very-happy', 'happy', 'neutral', 'sad', 'very-sad', 
    'anxious', 'excited', 'tired', 'stressed', 'peaceful'
  )),
  intensity INTEGER NOT NULL CHECK (intensity >= 1 AND intensity <= 10),
  notes TEXT,
  ai_reflection TEXT,
  activities TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fitness Entries Table
CREATE TABLE IF NOT EXISTS fitness_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL CHECK (type IN (
    'strength', 'cardio', 'yoga', 'steps', 'nutrition', 'wellness'
  )),
  value NUMERIC NOT NULL,
  unit VARCHAR(20) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Period Entries Table
CREATE TABLE IF NOT EXISTS period_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE,
  symptoms TEXT[],
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Reflections Table
CREATE TABLE IF NOT EXISTS ai_reflections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mood_entry_id UUID REFERENCES mood_entries(id) ON DELETE CASCADE,
  reflection TEXT NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('motivational', 'analytical', 'suggestive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_mood_entries_user_id ON mood_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_mood_entries_created_at ON mood_entries(created_at);
CREATE INDEX IF NOT EXISTS idx_mood_entries_mood ON mood_entries(mood);
CREATE INDEX IF NOT EXISTS idx_fitness_entries_user_id ON fitness_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_fitness_entries_type ON fitness_entries(type);
CREATE INDEX IF NOT EXISTS idx_period_entries_user_id ON period_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_period_entries_start_date ON period_entries(start_date);
CREATE INDEX IF NOT EXISTS idx_ai_reflections_mood_entry_id ON ai_reflections(mood_entry_id);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitness_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE period_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_reflections ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for development)
-- In production, you should use proper authentication
CREATE POLICY "Allow all operations on users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all operations on mood_entries" ON mood_entries FOR ALL USING (true);
CREATE POLICY "Allow all operations on fitness_entries" ON fitness_entries FOR ALL USING (true);
CREATE POLICY "Allow all operations on period_entries" ON period_entries FOR ALL USING (true);
CREATE POLICY "Allow all operations on ai_reflections" ON ai_reflections FOR ALL USING (true);

-- Create function for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic timestamp updates
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_mood_entries_updated_at ON mood_entries;
CREATE TRIGGER update_mood_entries_updated_at 
    BEFORE UPDATE ON mood_entries 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO users (id, name, gender, relationship_status) VALUES 
  ('550e8400-e29b-41d4-a716-446655440000', 'Test User', 'female', 'single')
ON CONFLICT (id) DO NOTHING;

-- Sample mood entries
INSERT INTO mood_entries (user_id, mood, intensity, notes, ai_reflection) VALUES 
  ('550e8400-e29b-41d4-a716-446655440000', 'happy', 8, 'Had a great day!', 'Your positive energy is contagious! Keep spreading that joy! 🌟'),
  ('550e8400-e29b-41d4-a716-446655440000', 'peaceful', 7, 'Meditation was wonderful', 'Your inner peace is beautiful. Cherish this moment! 🕊️')
ON CONFLICT DO NOTHING;

-- Verify tables were created
SELECT 
  table_name, 
  column_name, 
  data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name IN ('users', 'mood_entries', 'fitness_entries', 'period_entries', 'ai_reflections')
ORDER BY table_name, ordinal_position; 