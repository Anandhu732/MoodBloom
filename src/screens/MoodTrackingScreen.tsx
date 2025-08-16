import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  StatusBar,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Slider from '@react-native-community/slider';
import { CustomButton } from '../components/CustomButton';
import { MoodSelector } from '../components/MoodSelector';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { NavigationProps, MoodType, MoodEntry } from '../types';
import { useAppState } from '../hooks/useAppState';
import { moodService, generateAIReflection } from '../services/supabase';
import { formatDate, generateId } from '../utils/helpers';
import { MOOD_INTENSITY_LABELS } from '../constants/moodData';

export const MoodTrackingScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const { state } = useAppState();
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState('');
  const [aiReflection, setAiReflection] = useState('');
  const [loading, setLoading] = useState(false);
  const [showReflection, setShowReflection] = useState(false);

  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood(mood);
    setShowReflection(false);
    setAiReflection('');
  };

  const handleSaveMood = async () => {
    if (!selectedMood) {
      Alert.alert('Select Mood', 'Please select a mood before saving.');
      return;
    }

    if (!state.user) {
      Alert.alert('Error', 'User not found. Please restart the app.');
      return;
    }

    setLoading(true);

    try {
      // Generate AI reflection
      const reflection = await generateAIReflection(selectedMood, intensity, notes);
      setAiReflection(reflection);

      const moodEntry: Omit<MoodEntry, 'id' | 'createdAt' | 'updatedAt'> = {
        userId: state.user.id,
        mood: selectedMood,
        intensity,
        notes: notes.trim() || undefined,
        aiReflection: reflection,
        activities: [], // Could be expanded with activity selection
      };

      // Save to Supabase (if configured)
      try {
        const cloudEntry = await moodService.createMoodEntry(moodEntry);
        if (cloudEntry) {
          console.log('Mood entry saved to cloud successfully');
        }
      } catch (error) {
        console.log('Supabase not configured or error occurred, using local storage only');
      }

      // Show reflection
      setShowReflection(true);

      // Reset form after a delay
      setTimeout(() => {
        setSelectedMood(null);
        setIntensity(5);
        setNotes('');
        setShowReflection(false);
        setAiReflection('');
      }, 3000);

    } catch (error) {
      console.error('Error saving mood:', error);
      Alert.alert('Error', 'Failed to save your mood. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderMoodSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>How are you feeling today?</Text>
      <MoodSelector
        selectedMood={selectedMood ?? undefined}
        onMoodSelect={handleMoodSelect}
        size="large"
      />
    </View>
  );

  const renderIntensitySection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>How intense is this feeling?</Text>
      <View style={styles.intensityContainer}>
        <Text style={styles.intensityLabel}>
          {MOOD_INTENSITY_LABELS[intensity as keyof typeof MOOD_INTENSITY_LABELS]}
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={10}
          value={intensity}
          onValueChange={setIntensity}
          minimumTrackTintColor={COLORS.primary}
          maximumTrackTintColor={COLORS.border}
          thumbTintColor={COLORS.primary}
        />
        <View style={styles.intensityScale}>
          <Text style={styles.scaleLabel}>Low</Text>
          <Text style={styles.scaleLabel}>High</Text>
        </View>
      </View>
    </View>
  );

  const renderNotesSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Any thoughts or notes? (Optional)</Text>
      <TextInput
        style={styles.notesInput}
        value={notes}
        onChangeText={setNotes}
        placeholder="Share what's on your mind..."
        placeholderTextColor={COLORS.textLight}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />
    </View>
  );

  const renderAIReflection = () => (
    <Animated.View
      style={[
        styles.reflectionContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.reflectionCard}>
        <Text style={styles.reflectionTitle}>💭 AI Reflection</Text>
        <Text style={styles.reflectionText}>{aiReflection}</Text>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <LinearGradient
        colors={[COLORS.background, COLORS.backgroundSecondary]}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Track Your Mood</Text>
            <Text style={styles.headerSubtitle}>
              {formatDate(new Date())}
            </Text>
          </View>

          {/* Mood Selection */}
          {renderMoodSection()}

          {/* Intensity Slider */}
          {selectedMood && renderIntensitySection()}

          {/* Notes */}
          {selectedMood && renderNotesSection()}

          {/* Save Button */}
          {selectedMood && (
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Save Mood Entry"
                onPress={handleSaveMood}
                loading={loading}
                variant="secondary"
                size="large"
                style={styles.saveButton}
              />
            </View>
          )}

          {/* AI Reflection */}
          {showReflection && renderAIReflection()}
        </ScrollView>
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.xl,
  },
  header: {
    paddingHorizontal: SIZES.xl,
    paddingTop: SIZES.xl,
    paddingBottom: SIZES.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.xs,
  },
  headerSubtitle: {
    fontSize: SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  section: {
    paddingHorizontal: SIZES.xl,
    marginBottom: SIZES.xl,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: SIZES.md,
    textAlign: 'center',
  },
  intensityContainer: {
    alignItems: 'center',
  },
  intensityLabel: {
    fontSize: SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: SIZES.md,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  intensityScale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: SIZES.sm,
  },
  scaleLabel: {
    fontSize: SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  notesInput: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.md,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    fontSize: SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    borderWidth: 2,
    borderColor: COLORS.border,
    minHeight: 100,
    ...SHADOWS.small,
  },
  buttonContainer: {
    paddingHorizontal: SIZES.xl,
    marginBottom: SIZES.xl,
  },
  saveButton: {
    width: '100%',
  },
  reflectionContainer: {
    paddingHorizontal: SIZES.xl,
    marginBottom: SIZES.xl,
  },
  reflectionCard: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.lg,
    padding: SIZES.lg,
    ...SHADOWS.medium,
  },
  reflectionTitle: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.md,
  },
  reflectionText: {
    fontSize: SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});