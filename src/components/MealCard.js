import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';

export default function MealCard({ meal }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Ionicons name={meal.icon} size={22} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.mealType}>{meal.type}</Text>
            <Text style={styles.time}>{meal.time}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.calories}>{meal.totalCal} kcal</Text>
          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={COLORS.textSecondary}
          />
        </View>
      </View>

      {expanded && (
        <View style={styles.details}>
          {meal.items.map((item, idx) => (
            <View key={idx} style={styles.foodItem}>
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{item.name}</Text>
                <Text style={styles.foodPortion}>
                  {item.adjustedPortion ? `${item.adjustedPortion} ${item.unit}` : item.description}
                </Text>
              </View>
              <Text style={styles.foodCal}>{item.adjustedCal} kcal</Text>
            </View>
          ))}
          <View style={styles.macroRow}>
            <View style={[styles.macroBadge, { backgroundColor: COLORS.protein + '20' }]}>
              <Text style={[styles.macroText, { color: COLORS.protein }]}>
                P: {meal.totalProtein}g
              </Text>
            </View>
            <View style={[styles.macroBadge, { backgroundColor: COLORS.carbs + '20' }]}>
              <Text style={[styles.macroText, { color: COLORS.carbs }]}>
                C: {meal.totalCarbs}g
              </Text>
            </View>
            <View style={[styles.macroBadge, { backgroundColor: COLORS.fat + '20' }]}>
              <Text style={[styles.macroText, { color: COLORS.fat }]}>
                G: {meal.totalFat}g
              </Text>
            </View>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mealType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  time: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  calories: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.calories,
  },
  details: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
  foodPortion: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  foodCal: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 12,
  },
  macroRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  macroBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  macroText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
