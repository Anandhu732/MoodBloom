import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
  StatusBar,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomButton } from '../components/CustomButton';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { NavigationProps, Gender, RelationshipStatus } from '../types';
import { useAppState } from '../hooks/useAppState';
import { storageService } from '../services/storage';
import { userService } from '../services/supabase';
import { generateId, isValidName } from '../utils/helpers';

export const UserSetupScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const { setUser, setOnboarded } = useAppState();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender | null>(null);
  const [relationshipStatus, setRelationshipStatus] = useState<RelationshipStatus | null>(null);
  const [currentStep, setCurrentStep] = useState<'name' | 'gender' | 'relationship'>('name');
  const [loading, setLoading] = useState(false);

  const slideAnim = new Animated.Value(0);

  const handleNameSubmit = () => {
    if (!isValidName(name)) {
      Alert.alert('Invalid Name', 'Please enter a valid name (2-50 characters).');
      return;
    }
    setCurrentStep('gender');
    Animated.timing(slideAnim, {
      toValue: -width,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleGenderSelect = (selectedGender: Gender) => {
    setGender(selectedGender);
    if (selectedGender === 'male') {
      setCurrentStep('relationship');
      Animated.timing(slideAnim, {
        toValue: -width * 2,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // For females, skip relationship status and go to main app
      handleCompleteSetup(selectedGender);
    }
  };

  const handleRelationshipSelect = (status: RelationshipStatus) => {
    setRelationshipStatus(status);
    handleCompleteSetup(gender!, status);
  };

  const handleCompleteSetup = async (selectedGender: Gender, selectedRelationship?: RelationshipStatus) => {
    setLoading(true);

    try {
      const userData = {
        name: name.trim(),
        gender: selectedGender,
        relationshipStatus: selectedRelationship,
      };

      // Save to Supabase first (if configured)
      let finalUser;
      try {
        const cloudUser = await userService.createUser(userData);
        if (cloudUser) {
          console.log('User saved to cloud successfully');
          finalUser = cloudUser;
        } else {
          // Fallback to local user with generated ID
          const userId = generateId();
          finalUser = {
            id: userId,
            name: userData.name,
            gender: userData.gender,
            relationshipStatus: userData.relationshipStatus,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        }
      } catch (error) {
        console.log('Supabase error, using local storage only:', error);
        // Fallback to local user with generated ID
        const userId = generateId();
        finalUser = {
          id: userId,
          name: userData.name,
          gender: userData.gender,
          relationshipStatus: userData.relationshipStatus,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }

      // Save to local storage
      await storageService.saveUser(finalUser);

      // Update app state
      setUser(finalUser);
      setOnboarded(true);

      // Navigate to main app
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } catch (error) {
      console.error('Error setting up user:', error);
      Alert.alert('Error', 'Failed to set up your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderNameStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>What's your name?</Text>
      <Text style={styles.stepSubtitle}>We'd love to personalize your experience</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor={COLORS.textLight}
          autoFocus
          autoCapitalize="words"
          maxLength={50}
        />
      </View>

      <CustomButton
        title="Continue"
        onPress={handleNameSubmit}
        disabled={!name.trim()}
        style={styles.continueButton}
      />
    </View>
  );

  const renderGenderStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>What's your gender?</Text>
      <Text style={styles.stepSubtitle}>This helps us personalize your wellness features</Text>
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.optionButton,
            gender === 'male' ? styles.selectedOption : null,
          ]}
          onPress={() => setGender('male')}
          activeOpacity={0.8}
        >
          <Text style={styles.optionEmoji}>👨</Text>
          <Text style={[
            styles.optionText,
            gender === 'male' ? styles.selectedOptionText : null,
          ]}>
            Male
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.optionButton,
            gender === 'female' ? styles.selectedOption : null,
          ]}
          onPress={() => setGender('female')}
          activeOpacity={0.8}
        >
          <Text style={styles.optionEmoji}>👩</Text>
          <Text style={[
            styles.optionText,
            gender === 'female' ? styles.selectedOptionText : null,
          ]}>
            Female
          </Text>
        </TouchableOpacity>
      </View>
      <CustomButton
        title="Continue"
        onPress={() => gender && handleGenderSelect(gender)}
        disabled={!gender}
        style={styles.continueButton}
      />
    </View>
  );

  const renderRelationshipStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Are you in a relationship?</Text>
      <Text style={styles.stepSubtitle}>This helps us provide relevant wellness features</Text>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.optionButton,
            relationshipStatus === 'single' && styles.selectedOption,
          ]}
          onPress={() => handleRelationshipSelect('single')}
          activeOpacity={0.8}
        >
          <Text style={styles.optionEmoji}>💚</Text>
          <Text style={[
            styles.optionText,
            relationshipStatus === 'single' && styles.selectedOptionText,
          ]}>
            Single
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionButton,
            relationshipStatus === 'committed' && styles.selectedOption,
          ]}
          onPress={() => handleRelationshipSelect('committed')}
          activeOpacity={0.8}
        >
          <Text style={styles.optionEmoji}>💕</Text>
          <Text style={[
            styles.optionText,
            relationshipStatus === 'committed' && styles.selectedOptionText,
          ]}>
            In a Relationship
          </Text>
        </TouchableOpacity>
      </View>

      <CustomButton
        title="Back"
        onPress={() => {
          setCurrentStep('gender');
          Animated.timing(slideAnim, {
            toValue: -width,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }}
        variant="outline"
        style={styles.backButton}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.content,
              {
                transform: [{ translateX: slideAnim }],
              },
            ]}
          >
            {renderNameStep()}
            {renderGenderStep()}
            {renderRelationshipStep()}
          </Animated.View>
        </ScrollView>

        {loading && (
          <View style={styles.loadingOverlay}>
            <Text style={styles.loadingText}>Setting up your profile...</Text>
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

const { width } = Dimensions.get('window');
const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    width: width * 3, // 3 steps
  },
  stepContainer: {
    width: width,
    paddingHorizontal: SIZES.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: height * 0.7,
  },
  stepTitle: {
    fontSize: SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SIZES.sm,
  },
  stepSubtitle: {
    fontSize: SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.xl,
    lineHeight: 22,
  },
  inputContainer: {
    width: '100%',
    marginBottom: SIZES.xl,
  },
  textInput: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.md,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    fontSize: SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  optionsContainer: {
    width: '100%',
    marginBottom: SIZES.xl,
  },
  optionButton: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.md,
    paddingVertical: SIZES.lg,
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.secondary,
  },
  optionEmoji: {
    fontSize: SIZES.xl,
    marginBottom: SIZES.sm,
  },
  optionText: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  selectedOptionText: {
    color: COLORS.textPrimary,
  },
  continueButton: {
    width: '100%',
  },
  backButton: {
    width: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.background,
  },
  disabledOption: {
    opacity: 0.5,
  },
});