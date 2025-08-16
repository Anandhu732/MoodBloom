
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useAppState } from '../hooks/useAppState';
import { fitnessService } from '../services/supabase';
import { FitnessEntry } from '../types';

const FitnessScreen = () => {
  const { state } = useAppState();
  const user = state.user;
  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState<FitnessEntry[]>([]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    (async () => {
      let type;
      if (user.gender === 'male') type = 'strength';
      else if (user.gender === 'female') type = 'yoga';
      // For committed males, show period/nutrition as well (handled in PeriodScreen)
      const logs = await fitnessService.getFitnessEntries(user.id, type);
      setEntries(logs);
      setLoading(false);
    })();
  }, [user]);

  if (!user) {
    return <View style={styles.center}><Text style={styles.cardContent}>Please log in to see fitness logs.</Text></View>;
  }
  if (loading) {
    return <ActivityIndicator color="#E75480" style={{ flex: 1 }} />;
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fitness & Wellness</Text>
      {entries.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>No activity logged yet.</Text>
          <Text style={styles.cardContent}>Start moving! 🏃‍♀️</Text>
        </View>
      ) : (
        entries.map(entry => (
          <View key={entry.id} style={styles.card}>
            <Text style={styles.cardTitle}>{entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}</Text>
            <Text style={styles.cardContent}>{entry.value} {entry.unit} {entry.notes ? `- ${entry.notes}` : ''}</Text>
            <Text style={styles.cardContentSmall}>{new Date(entry.createdAt).toLocaleDateString()}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F6',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'FjallaOne-Regular',
    color: '#E75480',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 12,
    shadowColor: '#E75480',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'FjallaOne-Regular',
    color: '#E75480',
    marginBottom: 8,
  },
  cardContent: {
    fontSize: 16,
    fontFamily: 'NotoSans-VariableFont_wdth,wght',
    color: '#333',
  },
  cardContentSmall: {
    fontSize: 12,
    fontFamily: 'NotoSans-VariableFont_wdth,wght',
    color: '#E75480',
    marginTop: 4,
    textAlign: 'right',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF0F6',
  },
});

export default FitnessScreen;
