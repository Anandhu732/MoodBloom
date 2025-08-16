
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useAppState } from '../hooks/useAppState';
import { moodService, aiReflectionService } from '../services/supabase';

// Placeholder for chart - replace with a real chart library if available
const MoodBarChart = ({ data }: { data: { date: string; mood: number }[] }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 16 }}>
    {data.map((entry, idx) => (
      <View key={entry.date} style={{ alignItems: 'center', flex: 1 }}>
        <View style={{
          height: entry.mood * 20,
          width: 18,
          backgroundColor: '#E75480',
          borderRadius: 8,
          marginBottom: 4,
        }} />
        <Text style={{ fontSize: 10, color: '#E75480' }}>{entry.date.slice(5)}</Text>
      </View>
    ))}
  </View>
);

const InsightScreen = () => {
  const { state } = useAppState();
  const userId = state.user?.id;
  const [loading, setLoading] = useState(true);
  const [moodData, setMoodData] = useState<{ date: string; mood: number }[]>([]);
  const [reflection, setReflection] = useState<string>('');

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    (async () => {
      // Get last 7 days
      const now = new Date();
      const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(now);
        d.setDate(now.getDate() - (6 - i));
        return d.toISOString().slice(0, 10);
      });
      const entries = await moodService.getMoodEntries(userId, 7);
      // Map to chart data
      const chartData = days.map(date => {
        const entry = entries.find(e => e.createdAt?.slice(0, 10) === date);
        // If mood is a string, try to convert to a number (fallback to 0)
        let moodValue = 0;
        if (entry) {
          if (typeof entry.mood === 'number') moodValue = entry.mood;
          else if (!isNaN(Number(entry.mood))) moodValue = Number(entry.mood);
        }
        return { date, mood: moodValue };
      });
      setMoodData(chartData);
      // Get latest mood entry for reflection
      if (entries[0]) {
        const ai = await aiReflectionService.getAIReflections(entries[0].id);
        setReflection(ai[0]?.reflection || 'No reflection yet.');
      } else {
        setReflection('No mood data yet.');
      }
      setLoading(false);
    })();
  }, [userId]);

  if (!userId) {
    return <View style={styles.center}><Text style={styles.cardContent}>Please log in to see insights.</Text></View>;
  }
  if (loading) {
    return <ActivityIndicator color="#E75480" style={{ flex: 1 }} />;
  }
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mood Trends (7 Days)</Text>
      <MoodBarChart data={moodData} />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI Reflections</Text>
        <Text style={styles.cardContent}>{reflection}</Text>
      </View>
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
    // TODO: Add animation styles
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF0F6',
  },
});

export default InsightScreen;
