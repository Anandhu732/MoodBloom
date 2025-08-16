import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar, View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import { useAppState } from '../hooks/useAppState';

// Screens
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { UserSetupScreen } from '../screens/UserSetupScreen';
import { MoodTrackingScreen } from '../screens/MoodTrackingScreen';
import { DebugInfo } from '../components/DebugInfo';
import InsightScreen from '../screens/InsightScreen';
import FitnessScreen from '../screens/FitnessScreen';
import PeriodScreen from '../screens/PeriodScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Create navigators
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Placeholder screens for other tabs
const PlaceholderScreen = ({ title }: { title: string }) => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>{title}</Text>
    <Text style={styles.placeholderSubtitle}>Coming soon...</Text>
  </View>
);

// Create proper screen components
import { DatabaseTest } from '../components/DatabaseTest';

const InsightsScreen = InsightScreen;
// FitnessScreen, PeriodScreen, ProfileScreen are now imported directly

// Main Tab Navigator

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 10,
          paddingTop: 10,
          height: 80,
        },
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: 'System',
        },
        headerStyle: {
          backgroundColor: COLORS.background,
          borderBottomColor: COLORS.border,
          borderBottomWidth: 1,
        },
      }}
    >
      <Tab.Screen
        name="Mood"
        component={MoodTrackingScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={require('../assets/icons/icon.png')}
              style={{ width: size, height: size, tintColor: focused ? COLORS.secondary : COLORS.textLight, opacity: focused ? 1 : 0.7 }}
              resizeMode="contain"
            />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={require('../assets/icons/icon.png')}
                style={{ width: 32, height: 32, marginRight: 10 }}
                resizeMode="contain"
              />
              <Text style={{ fontFamily: 'FjallaOne-Regular', fontSize: 22, color: COLORS.textPrimary }}>
                MoodBloom
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={require('../assets/icons/favicon.png')}
              style={{ width: size, height: size, tintColor: focused ? COLORS.secondary : COLORS.textLight, opacity: focused ? 1 : 0.7 }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Fitness"
        component={FitnessScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={require('../assets/icons/icon.png')}
              style={{ width: size, height: size, tintColor: focused ? COLORS.secondary : COLORS.textLight, opacity: focused ? 1 : 0.7 }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Period"
        component={PeriodScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={require('../assets/icons/favicon.png')}
              style={{ width: size, height: size, tintColor: focused ? COLORS.secondary : COLORS.textLight, opacity: focused ? 1 : 0.7 }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={require('../assets/icons/icon.png')}
              style={{ width: size, height: size, tintColor: focused ? COLORS.secondary : COLORS.textLight, opacity: focused ? 1 : 0.7 }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Main App Navigator
export const AppNavigator = () => {
  const { state } = useAppState();

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <Stack.Navigator>
        {!state.isOnboarded ? (
          // Onboarding flow
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UserSetup" component={UserSetupScreen} options={{ headerShown: false }} />
          </>
        ) : (
          // Main app
          <>
            <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerTitle: 'Settings', headerShown: true }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.xl,
  },
  placeholderTitle: {
    fontSize: SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.md,
    textAlign: 'center',
  },
  placeholderSubtitle: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});