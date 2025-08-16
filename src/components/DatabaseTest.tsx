import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import { userService, moodService } from '../services/supabase';
import { isSupabaseEnabled } from '../config/supabase';

export const DatabaseTest: React.FC = () => {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`]);
  };

  const testDatabaseConnection = async () => {
    setIsLoading(true);
    setTestResults([]);
    
    try {
      // Test 1: Check if Supabase is enabled
      addResult(`Supabase Enabled: ${isSupabaseEnabled() ? 'Yes' : 'No'}`);
      
      if (!isSupabaseEnabled()) {
        addResult('❌ Supabase is not configured properly');
        return;
      }

      // Test 2: Try to create a test user
      addResult('Testing user creation...');
      const testUser = await userService.createUser({
        name: 'Test User',
        gender: 'female',
        relationshipStatus: 'single',
      });
      
      if (testUser) {
        addResult('✅ User created successfully');
        
        // Test 3: Try to create a mood entry
        addResult('Testing mood entry creation...');
        const testMood = await moodService.createMoodEntry({
          userId: testUser.id,
          mood: 'happy',
          intensity: 8,
          notes: 'Test mood entry',
          aiReflection: 'Test reflection',
          activities: ['test'],
        });
        
        if (testMood) {
          addResult('✅ Mood entry created successfully');
        } else {
          addResult('❌ Failed to create mood entry');
        }
      } else {
        addResult('❌ Failed to create user');
      }
      
    } catch (error) {
      addResult(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Database Connection Test</Text>
      
      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={testDatabaseConnection}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Testing...' : 'Test Database Connection'}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsTitle}>Test Results:</Text>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.resultText}>
            {result}
          </Text>
        ))}
      </View>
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
    marginBottom: SIZES.md,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SIZES.md,
    borderRadius: SIZES.sm,
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontFamily: FONTS.medium,
    fontSize: SIZES.md,
  },
  resultsContainer: {
    backgroundColor: COLORS.background,
    padding: SIZES.sm,
    borderRadius: SIZES.xs,
  },
  resultsTitle: {
    fontSize: SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: SIZES.xs,
  },
  resultText: {
    fontSize: SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: SIZES.xs,
  },
}); 