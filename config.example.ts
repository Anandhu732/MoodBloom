// MoodBloom Configuration Example
// Copy this file to config.ts and fill in your actual values

export const CONFIG = {
  // Supabase Configuration
  SUPABASE_URL: 'your_supabase_project_url_here',
  SUPABASE_ANON_KEY: 'your_supabase_anon_key_here',
  
  // Optional: OpenAI API Key for enhanced AI reflections
  OPENAI_API_KEY: 'your_openai_api_key_here',
  
  // App Configuration
  APP_ENV: 'development',
  DEBUG: true,
  
  // Feature Flags
  ENABLE_AI_REFLECTIONS: true,
  ENABLE_FITNESS_TRACKING: true,
  ENABLE_PERIOD_TRACKING: true,
  ENABLE_NOTIFICATIONS: true,
}; 