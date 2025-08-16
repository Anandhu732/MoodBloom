<div align="center">
  <img src="src/assets/icons/icon.png" alt="MoodBloom Icon" width="120" height="120" />
</div>

# 🌸 MoodBloom – Mind & Wellness Tracker

A beautiful and comprehensive mobile app that helps users track their daily moods, monitor wellness patterns, and receive AI-driven reflections. Built with React Native and Expo for cross-platform compatibility.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- For APK builds: `npm install -g eas-cli`

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd MoodBloom

# Install dependencies
npm install

# Set up environment variables
cp config.example.ts config.ts
# Edit config.ts with your Supabase credentials

# Start the development server
npx expo start
```

### Building APK

```bash
# Login to Expo
eas login

# Build Android APK
eas build --platform android
```

## 🛠️ Tech Stack

- **Frontend**: React Native + Expo SDK 53
- **Backend**: Supabase (PostgreSQL + Auth)
- **Navigation**: React Navigation v6
- **Styling**: Custom theme with premium UI components
- **Fonts**: FjallaOne, NotoSans Variable
- **Development**: TypeScript, Metro bundler

## ✨ Features

### 🎯 Core Features

- **Mood Tracking**: Emoji-based mood selection with intensity levels
- **AI Reflections**: Personalized motivational messages based on mood
- **Wellness Insights**: Track mood trends and patterns over time
- **Personalized Experience**: Gender and relationship-based feature adaptation

### 🎨 Design & Theme

- **Soft Light Pink & White Theme**: Calming and gentle color scheme
- **Animated Emojis**: High-quality, subtle animations for mood tracking
- **Modern UI**: Clean, minimal design with beautiful gradients
- **Responsive Design**: Optimized for all screen sizes

### 🚀 User Flow

1. **Welcome Screen**: Beautiful introduction with app features
2. **User Setup**: Name, gender, and relationship status collection
3. **Mood Tracking**: Daily mood logging with AI reflections
4. **Personalized Features**: Conditional features based on user profile

### 📱 Platform Support

- iOS (iPhone & iPad)
- Android
- Web (coming soon)

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: React Context + useReducer
- **Database**: Supabase (PostgreSQL)
- **Storage**: Expo SecureStore
- **UI Components**: Custom components with React Native
- **Animations**: React Native Animated API
- **Styling**: StyleSheet with custom theme system

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd MoodBloom
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Supabase (Optional)**

   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Update `src/services/supabase.ts` with your project URL and anon key
   - Set up the database tables (see Database Schema below)

4. **Start the development server**

   ```bash
   npm start
   ```

5. **Run on device/simulator**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 🗄 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  gender VARCHAR(10) NOT NULL CHECK (gender IN ('male', 'female')),
  relationship_status VARCHAR(20) CHECK (relationship_status IN ('single', 'committed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Mood Entries Table

```sql
CREATE TABLE mood_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  mood VARCHAR(20) NOT NULL,
  intensity INTEGER NOT NULL CHECK (intensity >= 1 AND intensity <= 10),
  notes TEXT,
  ai_reflection TEXT,
  activities TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Fitness Entries Table

```sql
CREATE TABLE fitness_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL,
  value NUMERIC NOT NULL,
  unit VARCHAR(20) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Period Entries Table

```sql
CREATE TABLE period_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE,
  symptoms TEXT[],
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### AI Reflections Table

```sql
CREATE TABLE ai_reflections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mood_entry_id UUID REFERENCES mood_entries(id) ON DELETE CASCADE,
  reflection TEXT NOT NULL,
  type VARCHAR(20) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎯 Project Structure

```
MoodBloom/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CustomButton.tsx
│   │   └── MoodSelector.tsx
│   ├── constants/           # App constants and theme
│   │   ├── theme.ts
│   │   └── moodData.ts
│   ├── hooks/              # Custom React hooks
│   │   └── useAppState.ts
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/            # App screens
│   │   ├── WelcomeScreen.tsx
│   │   ├── UserSetupScreen.tsx
│   │   └── MoodTrackingScreen.tsx
│   ├── services/           # API and external services
│   │   ├── supabase.ts
│   │   └── storage.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   └── utils/              # Utility functions
│       └── helpers.ts
├── assets/                 # Images, fonts, etc.
├── App.tsx                 # Main app component
└── package.json
```

## 🎨 Customization

### Theme Colors

Update `src/constants/theme.ts` to customize the app's color scheme:

```typescript
export const COLORS = {
  primary: "#FFE5F1", // Main pink color
  secondary: "#FF69B4", // Accent pink
  background: "#FFFFFF", // Background white
  // ... more colors
};
```

### Mood Types

Add or modify mood types in `src/constants/moodData.ts`:

```typescript
export const MOOD_DATA = {
  "new-mood": {
    type: "new-mood",
    emoji: "😊",
    label: "New Mood",
    description: "Description here",
    color: "#COLOR_CODE",
    animation: "bounce",
  },
  // ... existing moods
};
```

## 🚀 Deployment

### Expo Build

```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```

### EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure EAS
eas build:configure

# Build for platforms
eas build --platform ios
eas build --platform android
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React Native community for the amazing framework
- Expo team for the development tools
- Supabase for the backend infrastructure
- All contributors and supporters

## 📞 Support

For support, email support@moodbloom.app or create an issue in this repository.

---

**Made with ❤️ for better mental health and wellness**
