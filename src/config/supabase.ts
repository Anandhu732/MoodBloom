// Supabase Configuration
// This file contains your Supabase project credentials

export const SUPABASE_CONFIG = {
  // Your Supabase project URL
  URL: 'https://noueqnluwglgddcrupgj.supabase.co',
  
  // Your Supabase anon/public key
  ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5vdWVxbmx1d2dsZ2RkY3J1cGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzNTc0NjksImV4cCI6MjA3MDkzMzQ2OX0.UbtAw35_DIv7W-x64wsXRjb1SNVNnlFIUheyvCTJhyI',
  
  // Set to true to enable Supabase, false to use local storage only
  ENABLED: true,
};

// Helper function to check if Supabase is enabled and configured
export const isSupabaseEnabled = () => {
  return SUPABASE_CONFIG.ENABLED && 
         SUPABASE_CONFIG.URL && 
         SUPABASE_CONFIG.URL !== 'YOUR_SUPABASE_URL' &&
         SUPABASE_CONFIG.ANON_KEY && 
         SUPABASE_CONFIG.ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY';
};

// Helper function to get Supabase URL
export const getSupabaseUrl = () => {
  return SUPABASE_CONFIG.URL;
};

// Helper function to get Supabase anon key
export const getSupabaseAnonKey = () => {
  return SUPABASE_CONFIG.ANON_KEY;
}; 