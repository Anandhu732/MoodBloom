// WelcomeScreen.tsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { CustomButton } from '../components/CustomButton';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { NavigationProps } from '../types';

const { width } = Dimensions.get('window');

// Small reusable feature component
const FeatureItem = ({ emoji, text }: { emoji: string; text: string }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureEmoji}>{emoji}</Text>
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

export const WelcomeScreen: React.FC<NavigationProps> = ({ navigation }) => {
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.navigate('UserSetup');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary, COLORS.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
            },
          ]}
        >
          {/* Logo with Glassmorphism */}
          <View style={styles.logoContainer}>
            <BlurView intensity={60} tint="light" style={styles.logo}>
              <Image
                source={require('../assets/icons/icon.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </BlurView>
          </View>

          {/* App Title */}
          <Text style={styles.title}>MoodBloom</Text>
          <Text style={styles.subtitle}>Mind & Wellness Tracker</Text>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <FeatureItem emoji="😊" text="Mood Tracking" />
            <FeatureItem emoji="🧘‍♀️" text="Wellness Insights" />
            <FeatureItem emoji="💝" text="Personalized Care" />
          </View>

          {/* Get Started Button */}
          <View style={styles.buttonContainer}>
            <CustomButton
              title="Get Started"
              onPress={handleGetStarted}
              variant="secondary"
              size="large"
              style={styles.getStartedButton}
            />
          </View>

          {/* Footer Tagline */}
          <Text style={styles.footerText}>
            “Grow a happier mind, one day at a time 🌱”
          </Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.xl,
    width: '100%',
  },
  logoContainer: {
    marginBottom: SIZES.xl,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.large,
  },
  logoImage: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: SIZES.xxxl + 4,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.sm,
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.medium,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SIZES.xl,
    textAlign: 'center',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: SIZES.xxl,
    paddingHorizontal: SIZES.lg,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: SIZES.sm,
  },
  featureEmoji: {
    fontSize: SIZES.xxl,
    marginBottom: SIZES.sm,
  },
  featureText: {
    fontSize: SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginBottom: SIZES.lg,
  },
  getStartedButton: {
    width: '100%',
  },
  footerText: {
    fontSize: SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: SIZES.md,
    opacity: 0.8,
  },
});
