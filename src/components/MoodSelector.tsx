import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { MOOD_DATA, MoodType } from '../constants/moodData';

interface MoodSelectorProps {
  selectedMood?: MoodType;
  onMoodSelect: (mood: MoodType) => void;
  showLabels?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const { width } = Dimensions.get('window');

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMood,
  onMoodSelect,
  showLabels = true,
  size = 'medium',
}) => {
  const [animations] = useState(() =>
    Object.keys(MOOD_DATA).reduce((acc, mood) => {
      acc[mood] = new Animated.Value(1);
      return acc;
    }, {} as Record<string, Animated.Value>)
  );

  const animateMood = (mood: MoodType) => {
    const animation = MOOD_DATA[mood as keyof typeof MOOD_DATA].animation;

    switch (animation) {
      case 'bounce':
        Animated.sequence([
          Animated.timing(animations[mood], {
            toValue: 1.2,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      case 'pulse':
        Animated.sequence([
          Animated.timing(animations[mood], {
            toValue: 1.1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      case 'shake':
        Animated.sequence([
          Animated.timing(animations[mood], {
            toValue: 1.05,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 0.95,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      case 'tremble':
        Animated.sequence([
          Animated.timing(animations[mood], {
            toValue: 1.02,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 0.98,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 1.02,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(animations[mood], {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      default:
        Animated.timing(animations[mood], {
          toValue: 1.05,
          duration: 200,
          useNativeDriver: true,
        }).start(() => {
          Animated.timing(animations[mood], {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }).start();
        });
    }
  };

  const getMoodSize = () => {
    switch (size) {
      case 'small':
        return 40;
      case 'medium':
        return 50;
      case 'large':
        return 60;
      default:
        return 50;
    }
  };

  const getContainerStyle = () => {
    const moodSize = getMoodSize();
    const containerWidth = (width - SIZES.xl * 2 - SIZES.md * 4) / 5; // 5 moods per row

    return {
      width: containerWidth,
      height: moodSize + (showLabels ? 30 : 0),
      marginHorizontal: SIZES.xs,
      marginVertical: SIZES.sm,
    };
  };

  const handleMoodPress = (mood: MoodType) => {
    animateMood(mood);
    onMoodSelect(mood);
  };

  return (
    <View style={styles.container}>
      <View style={styles.moodGrid}>
        {Object.values(MOOD_DATA).map((moodData) => {
          const isSelected = selectedMood === moodData.type;
          const moodSize = getMoodSize();

          return (
            <TouchableOpacity
              key={moodData.type}
              style={[styles.moodContainer, getContainerStyle()]}
              onPress={() => handleMoodPress(moodData.type)}
              activeOpacity={0.8}
            >
              <Animated.View
                style={[
                  styles.moodButton,
                  {
                    width: moodSize,
                    height: moodSize,
                    borderRadius: moodSize / 2,
                    backgroundColor: isSelected ? moodData.color : COLORS.backgroundSecondary,
                    borderColor: isSelected ? moodData.color : COLORS.border,
                    transform: [{ scale: animations[moodData.type] }],
                  },
                ]}
              >
                <Text style={[styles.moodEmoji, { fontSize: moodSize * 0.5 }]}>
                  {moodData.emoji}
                </Text>
              </Animated.View>

              {showLabels && (
                <Text style={[styles.moodLabel, { fontSize: SIZES.xs }]}>
                  {moodData.label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.md,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    ...SHADOWS.small,
  },
  moodEmoji: {
    textAlign: 'center',
  },
  moodLabel: {
    marginTop: SIZES.xs,
    textAlign: 'center',
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
});