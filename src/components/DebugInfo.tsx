import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import { isSupabaseEnabled } from '../config/supabase';

export const DebugInfo: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Information</Text>
      <Text style={styles.info}>Supabase Enabled: {isSupabaseEnabled() ? 'Yes' : 'No'}</Text>
      <Text style={styles.info}>App Version: 1.0.0</Text>
      <Text style={styles.info}>React Native: Working</Text>
      <Text style={styles.info}>Navigation: Working</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SIZES.md,
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: SIZES.sm,
    margin: SIZES.sm,
  },
  title: {
    fontSize: SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.sm,
  },
  info: {
    fontSize: SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: SIZES.xs,
  },
}); 