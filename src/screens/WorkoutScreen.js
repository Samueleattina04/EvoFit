import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { generateWeeklyWorkout } from '../data/workoutGenerator';
import { MUSCLE_GROUP_LABELS } from '../data/exercises';
import ExerciseCard from '../components/ExerciseCard';

const DAYS = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];

export default function WorkoutScreen() {
  const { userProfile, currentDayIndex } = useApp();
  const [selectedDay, setSelectedDay] = useState(currentDayIndex);
  const [refreshKey, setRefreshKey] = useState(0);

  const weeklyWorkout = useMemo(() => {
    if (!userProfile) return null;
    return generateWeeklyWorkout(userProfile.goal);
  }, [userProfile, refreshKey]);

  if (!userProfile || !weeklyWorkout) return null;

  const dayWorkout = weeklyWorkout[selectedDay];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Piano Allenamento</Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={() => setRefreshKey(k => k + 1)}>
          <Ionicons name="shuffle-outline" size={20} color={COLORS.accent} />
          <Text style={styles.refreshText}>Mescola</Text>
        </TouchableOpacity>
      </View>

      {/* Program name */}
      <View style={styles.programBadge}>
        <Ionicons name="calendar-outline" size={16} color={COLORS.primary} />
        <Text style={styles.programText}>{weeklyWorkout[0]?.splitName}</Text>
      </View>

      {/* Day selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
        {DAYS.map((day, idx) => {
          const dw = weeklyWorkout[idx];
          return (
            <TouchableOpacity
              key={idx}
              style={[styles.dayChip, idx === selectedDay && styles.dayChipActive]}
              onPress={() => setSelectedDay(idx)}>
              <Text style={[styles.dayText, idx === selectedDay && styles.dayTextActive]}>
                {day.slice(0, 3)}
              </Text>
              {dw.isRest && (
                <Ionicons
                  name="bed-outline"
                  size={12}
                  color={idx === selectedDay ? COLORS.textLight : COLORS.textSecondary}
                />
              )}
              {idx === currentDayIndex && <View style={styles.todayDot} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Day focus */}
      <View style={styles.focusCard}>
        <View style={styles.focusLeft}>
          <Ionicons
            name={dayWorkout.isRest ? 'bed-outline' : 'barbell-outline'}
            size={28}
            color={dayWorkout.isRest ? COLORS.info : COLORS.accent}
          />
          <View>
            <Text style={styles.focusDay}>{dayWorkout.day}</Text>
            <Text style={styles.focusName}>{dayWorkout.focus}</Text>
          </View>
        </View>
        {!dayWorkout.isRest && (
          <View style={styles.focusRight}>
            <Text style={styles.focusDuration}>{dayWorkout.totalDuration} min</Text>
            <Text style={styles.focusExCount}>{dayWorkout.exercises.length} esercizi</Text>
          </View>
        )}
      </View>

      {dayWorkout.isRest ? (
        <View style={styles.restCard}>
          <Ionicons name="leaf-outline" size={48} color={COLORS.primaryLight} />
          <Text style={styles.restTitle}>Giorno di riposo</Text>
          <Text style={styles.restText}>{dayWorkout.note}</Text>
          <View style={styles.restTips}>
            <Text style={styles.restTipTitle}>Attività consigliate:</Text>
            <Text style={styles.restTipItem}>- Passeggiata leggera 20-30 min</Text>
            <Text style={styles.restTipItem}>- Stretching e mobilità</Text>
            <Text style={styles.restTipItem}>- Yoga o meditazione</Text>
            <Text style={styles.restTipItem}>- Foam rolling</Text>
          </View>
        </View>
      ) : (
        <View style={styles.exercisesSection}>
          {/* Warm-up */}
          <View style={styles.warmupCard}>
            <Ionicons name="flame-outline" size={20} color={COLORS.accent} />
            <View style={styles.warmupInfo}>
              <Text style={styles.warmupTitle}>Riscaldamento (5 min)</Text>
              <Text style={styles.warmupText}>
                Corsa leggera sul posto, rotazioni articolari, jumping jacks leggeri
              </Text>
            </View>
          </View>

          {dayWorkout.exercises.map((exercise, idx) => (
            <ExerciseCard key={`${refreshKey}-${selectedDay}-${idx}`} exercise={exercise} index={idx} />
          ))}

          {/* Cooldown */}
          <View style={styles.warmupCard}>
            <Ionicons name="snow-outline" size={20} color={COLORS.info} />
            <View style={styles.warmupInfo}>
              <Text style={styles.warmupTitle}>Defaticamento (5 min)</Text>
              <Text style={styles.warmupText}>
                Stretching statico dei muscoli allenati, respirazione profonda
              </Text>
            </View>
          </View>
        </View>
      )}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.accent + '15',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  refreshText: {
    fontSize: 14,
    color: COLORS.accent,
    fontWeight: '600',
  },
  programBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginHorizontal: 20,
    marginBottom: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: COLORS.primary + '10',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  programText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  dayScroll: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  dayChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: 8,
    alignItems: 'center',
    gap: 2,
  },
  dayChipActive: {
    backgroundColor: COLORS.accent,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  dayTextActive: {
    color: COLORS.textLight,
  },
  todayDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 2,
  },
  focusCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  focusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  focusDay: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  focusName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  focusRight: {
    alignItems: 'flex-end',
  },
  focusDuration: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.accent,
  },
  focusExCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  exercisesSection: {
    paddingHorizontal: 20,
  },
  warmupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
  },
  warmupInfo: {
    flex: 1,
  },
  warmupTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  warmupText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  restCard: {
    margin: 20,
    padding: 24,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  restTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 8,
  },
  restText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  restTips: {
    marginTop: 16,
    padding: 14,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    width: '100%',
  },
  restTipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  restTipItem: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
