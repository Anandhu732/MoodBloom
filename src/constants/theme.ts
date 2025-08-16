export const COLORS = {
  // Primary colors - soft light pink theme
  primary: '#FFE5F1',
  primaryLight: '#FFF0F8',
  primaryDark: '#FFB6D1',
  
  // Secondary colors
  secondary: '#FF69B4',
  secondaryLight: '#FFB6C1',
  secondaryDark: '#FF1493',
  
  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#FFF8FC',
  backgroundTertiary: '#FFF0F8',
  
  // Text colors
  textPrimary: '#2D3748',
  textSecondary: '#718096',
  textLight: '#A0AEC0',
  
  // Status colors
  success: '#48BB78',
  warning: '#ED8936',
  error: '#F56565',
  info: '#4299E1',
  
  // Mood colors
  veryHappy: '#FFD700',
  happy: '#FFB6C1',
  neutral: '#D3D3D3',
  sad: '#87CEEB',
  verySad: '#4682B4',
  anxious: '#DDA0DD',
  excited: '#FF6347',
  tired: '#F0E68C',
  stressed: '#CD853F',
  peaceful: '#98FB98',
  
  // Border and shadow
  border: '#E2E8F0',
  shadow: 'rgba(255, 182, 209, 0.1)',
  
  // Transparent colors
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const SIZES = {
  // Font sizes
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  
  // Spacing
  // Spacing
  spacingXs: 4,
  spacingSm: 8,
  spacingMd: 16,
  spacingLg: 24,
  spacingXl: 32,
  spacingXxl: 48,
  
  // Border radius
  radiusXs: 4,
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 24,
  radiusRound: 50,
  
  // Icon sizes
  iconXs: 16,
  iconSm: 20,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  large: {
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
}; 