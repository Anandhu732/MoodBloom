import { MoodType } from '../types';

export { MoodType } from '../types';
import { COLORS } from './theme';

export interface MoodData {
  type: MoodType;
  emoji: string;
  label: string;
  description: string;
  color: string;
  animation: string;
}

export const MOOD_DATA: Record<MoodType, MoodData> = {
  'very-happy': {
    type: 'very-happy',
    emoji: '😄',
    label: 'Very Happy',
    description: 'Feeling amazing and joyful!',
    color: COLORS.veryHappy,
    animation: 'bounce',
  },
  'happy': {
    type: 'happy',
    emoji: '😊',
    label: 'Happy',
    description: 'Feeling good and content',
    color: COLORS.happy,
    animation: 'pulse',
  },
  'neutral': {
    type: 'neutral',
    emoji: '😐',
    label: 'Neutral',
    description: 'Feeling okay, neither good nor bad',
    color: COLORS.neutral,
    animation: 'fadeIn',
  },
  'sad': {
    type: 'sad',
    emoji: '😔',
    label: 'Sad',
    description: 'Feeling down or blue',
    color: COLORS.sad,
    animation: 'shake',
  },
  'very-sad': {
    type: 'very-sad',
    emoji: '😢',
    label: 'Very Sad',
    description: 'Feeling really down or depressed',
    color: COLORS.verySad,
    animation: 'shake',
  },
  'anxious': {
    type: 'anxious',
    emoji: '😰',
    label: 'Anxious',
    description: 'Feeling worried or nervous',
    color: COLORS.anxious,
    animation: 'tremble',
  },
  'excited': {
    type: 'excited',
    emoji: '🤩',
    label: 'Excited',
    description: 'Feeling enthusiastic and thrilled',
    color: COLORS.excited,
    animation: 'bounce',
  },
  'tired': {
    type: 'tired',
    emoji: '😴',
    label: 'Tired',
    description: 'Feeling exhausted or sleepy',
    color: COLORS.tired,
    animation: 'fadeIn',
  },
  'stressed': {
    type: 'stressed',
    emoji: '😤',
    label: 'Stressed',
    description: 'Feeling overwhelmed or pressured',
    color: COLORS.stressed,
    animation: 'tremble',
  },
  'peaceful': {
    type: 'peaceful',
    emoji: '😌',
    label: 'Peaceful',
    description: 'Feeling calm and at peace',
    color: COLORS.peaceful,
    animation: 'fadeIn',
  },
};

export const MOOD_INTENSITY_LABELS = {
  1: 'Very Low',
  2: 'Low',
  3: 'Somewhat Low',
  4: 'Below Average',
  5: 'Average',
  6: 'Above Average',
  7: 'Somewhat High',
  8: 'High',
  9: 'Very High',
  10: 'Extreme',
};

export const ACTIVITIES = [
  'Exercise',
  'Meditation',
  'Reading',
  'Music',
  'Socializing',
  'Work',
  'Sleep',
  'Eating',
  'Walking',
  'Gaming',
  'Shopping',
  'Cooking',
  'Cleaning',
  'Studying',
  'Traveling',
  'Nature',
  'Art',
  'Writing',
  'Dancing',
  'Yoga',
];