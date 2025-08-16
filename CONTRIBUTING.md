# Contributing to MoodBloom

## Development Setup

1. **Clone and install**:
   ```bash
   git clone <repo-url>
   cd MoodBloom
   npm install
   ```

2. **Environment setup**:
   ```bash
   cp config.example.ts config.ts
   # Edit config.ts with your Supabase credentials
   ```

3. **Start development**:
   ```bash
   npx expo start
   ```

## Database Setup

1. Create a Supabase project at https://supabase.com
2. Run the SQL from `database-setup.sql` in your Supabase SQL editor
3. Update `config.ts` with your project URL and anon key

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # App screens
├── navigation/     # Navigation configuration
├── services/       # API and data services
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
└── utils/          # Helper functions
```

## Building

- **Development**: `npx expo start`
- **Web**: `npx expo export --platform web`
- **APK**: `eas build --platform android`

## Code Style

- Use TypeScript for all new code
- Follow React Native best practices
- Use the existing theme and styling patterns
- Add proper error handling and loading states
