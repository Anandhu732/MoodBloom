
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useAppState } from '../hooks/useAppState';
import { periodService } from '../services/supabase';
import { PeriodEntry } from '../types';

// Simple calendar grid (replace with a real calendar for production)
const CalendarGrid = ({ periods }: { periods: PeriodEntry[] }) => {
  // Show current month days, highlight period days
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  // Find period days
  const periodDays = new Set<number>();
  periods.forEach(entry => {
    const start = new Date(entry.startDate);
    const end = entry.endDate ? new Date(entry.endDate) : new Date(start);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getMonth() === month) periodDays.add(d.getDate());
    }
  });
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 12 }}>
      {days.map(day => (
        <View key={day} style={{ width: '14.2%', alignItems: 'center', marginVertical: 2 }}>
          <View style={{
            backgroundColor: periodDays.has(day) ? '#E75480' : '#fff',
            borderRadius: 12,
            width: 24,
            height: 24,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ color: periodDays.has(day) ? '#fff' : '#E75480', fontSize: 12 }}>{day}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const PeriodScreen = () => {
  const { state } = useAppState();
  const user = state.user;
  const [loading, setLoading] = useState(true);
  const [periods, setPeriods] = useState<PeriodEntry[]>([]);

  useEffect(() => {
    if (!user) return;
    // Only show for women or committed males
    if (user.gender !== 'female' && user.relationshipStatus !== 'committed') {
      setLoading(false);
      return;
    }
    setLoading(true);
    (async () => {
      const entries = await periodService.getPeriodEntries(user.id);
      setPeriods(entries);
      setLoading(false);
    })();
  }, [user]);

  if (!user) {
    return <View style={styles.center}><Text style={styles.cardContent}>Please log in to see period tracking.</Text></View>;
  }
  if (user.gender !== 'female' && user.relationshipStatus !== 'committed') {
    return <View style={styles.center}><Text style={styles.cardContent}>Period tracking is only for women or committed males.</Text></View>;
  }
  if (loading) {
    return <ActivityIndicator color="#E75480" style={{ flex: 1 }} />;
  }

  // Predict next period (simple: last endDate + 28 days)
  let nextPeriod = 'No data yet.';
  if (periods.length > 0) {
    const last = periods[0];
    const lastEnd = last.endDate ? new Date(last.endDate) : new Date(last.startDate);
    const next = new Date(lastEnd);
    next.setDate(lastEnd.getDate() + 28);
    nextPeriod = next.toLocaleDateString();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cycle Tracker</Text>
      <CalendarGrid periods={periods} />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Upcoming Period</Text>
        <Text style={styles.cardContent}>{nextPeriod}</Text>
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

export default PeriodScreen;
