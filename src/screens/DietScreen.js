import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { generateWeeklyDiet } from '../data/dietGenerator';
import MealCard from '../components/MealCard';
import MacroBar from '../components/MacroBar';

const DAYS = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];

export default function DietScreen() {
  const { nutritionPlan, dietPreferences, currentDayIndex } = useApp();
  const [selectedDay, setSelectedDay] = useState(currentDayIndex);
  const [refreshKey, setRefreshKey] = useState(0);

  const weeklyDiet = useMemo(() => {
    if (!nutritionPlan) return null;
    return generateWeeklyDiet(
      nutritionPlan.dailyCalories,
      nutritionPlan.macros,
      dietPreferences
    );
  }, [nutritionPlan, dietPreferences, refreshKey]);

  const handleRegenerate = useCallback(() => {
    Alert.alert(
      'Cambia dieta',
      'Vuoi generare un nuovo piano alimentare?',
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Genera', onPress: () => setRefreshKey(k => k + 1) },
      ]
    );
  }, []);

  if (!nutritionPlan || !weeklyDiet) return null;

  const dayDiet = weeklyDiet[selectedDay];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Piano Alimentare</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRegenerate}>
          <Ionicons name="refresh-outline" size={20} color={COLORS.primary} />
          <Text style={styles.refreshText}>Cambia</Text>
        </TouchableOpacity>
      </View>

      {/* Day selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
        {DAYS.map((day, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.dayChip, idx === selectedDay && styles.dayChipActive]}
            onPress={() => setSelectedDay(idx)}>
            <Text style={[styles.dayText, idx === selectedDay && styles.dayTextActive]}>
              {day.slice(0, 3)}
            </Text>
            {idx === currentDayIndex && (
              <View style={styles.todayDot} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Daily totals */}
      <View style={styles.totalsCard}>
        <View style={styles.totalsHeader}>
          <Text style={styles.totalsTitle}>{dayDiet.day}</Text>
          <View style={styles.totalsCal}>
            <Text style={styles.totalsCalNumber}>{dayDiet.totals.calories}</Text>
            <Text style={styles.totalsCalUnit}>kcal</Text>
          </View>
        </View>
        <View style={styles.macrosRow}>
          <MacroBar
            label="Proteine"
            current={dayDiet.totals.protein}
            target={nutritionPlan.macros.protein}
            color={COLORS.protein}
          />
          <MacroBar
            label="Carboidrati"
            current={dayDiet.totals.carbs}
            target={nutritionPlan.macros.carbs}
            color={COLORS.carbs}
          />
          <MacroBar
            label="Grassi"
            current={dayDiet.totals.fat}
            target={nutritionPlan.macros.fat}
            color={COLORS.fat}
          />
        </View>
      </View>

      {/* Meals */}
      <View style={styles.mealsSection}>
        <Text style={styles.sectionTitle}>Pasti del giorno</Text>
        {dayDiet.meals.map((meal, idx) => (
          <MealCard key={`${refreshKey}-${selectedDay}-${idx}`} meal={meal} />
        ))}
      </View>

      {/* Tip */}
      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={20} color={COLORS.accent} />
        <Text style={styles.tipText}>
          Tocca ogni pasto per vedere i dettagli e i macro. Premi "Cambia" per generare un nuovo piano!
        </Text>
      </View>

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
    paddingBottom: 12,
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
    backgroundColor: COLORS.primary + '15',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  refreshText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  dayScroll: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  dayChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: 8,
    alignItems: 'center',
  },
  dayChipActive: {
    backgroundColor: COLORS.primary,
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
    backgroundColor: COLORS.accent,
    marginTop: 4,
  },
  totalsCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  totalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalsCal: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  totalsCalNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.calories,
  },
  totalsCalUnit: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  macrosRow: {
    gap: 4,
  },
  mealsSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 20,
    marginTop: 12,
    padding: 14,
    backgroundColor: COLORS.accent + '15',
    borderRadius: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});
