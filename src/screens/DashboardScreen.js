import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { GOAL_LABELS } from '../data/foods';
import MacroBar from '../components/MacroBar';
import { calculateIdealWeight } from '../utils/calculations';

export default function DashboardScreen({ navigation }) {
  const { userProfile, nutritionPlan, currentDayIndex } = useApp();

  if (!userProfile || !nutritionPlan) return null;

  const days = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
  const bmiCategory =
    nutritionPlan.bmi < 18.5 ? 'Sottopeso' :
    nutritionPlan.bmi < 25 ? 'Normopeso' :
    nutritionPlan.bmi < 30 ? 'Sovrappeso' : 'Obesità';

  const idealWeight = calculateIdealWeight(userProfile.height, userProfile.gender);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Ciao, {userProfile.name}!</Text>
          <Text style={styles.goalText}>
            Obiettivo: {GOAL_LABELS[userProfile.goal]}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profilo')}>
          <Ionicons name="person-circle-outline" size={36} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Giorno corrente */}
      <View style={styles.dayRow}>
        {days.map((day, idx) => (
          <View
            key={idx}
            style={[styles.dayChip, idx === currentDayIndex && styles.dayChipActive]}>
            <Text style={[styles.dayText, idx === currentDayIndex && styles.dayTextActive]}>
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calorie Card */}
      <View style={styles.calorieCard}>
        <View style={styles.calorieCircle}>
          <Text style={styles.calorieNumber}>{nutritionPlan.dailyCalories}</Text>
          <Text style={styles.calorieUnit}>kcal/giorno</Text>
        </View>
        <View style={styles.calorieInfo}>
          <Text style={styles.calorieLabel}>Il tuo fabbisogno</Text>
          <Text style={styles.tdeeText}>TDEE: {nutritionPlan.tdee} kcal</Text>
          <Text style={styles.deficitText}>
            {userProfile.goal === 'lose' ? `Deficit: -${nutritionPlan.tdee - nutritionPlan.dailyCalories} kcal` :
             userProfile.goal === 'gain' ? `Surplus: +${nutritionPlan.dailyCalories - nutritionPlan.tdee} kcal` :
             userProfile.goal === 'tone' ? `Deficit leggero: -${nutritionPlan.tdee - nutritionPlan.dailyCalories} kcal` :
             'Mantenimento'}
          </Text>
        </View>
      </View>

      {/* Macros */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Macronutrienti giornalieri</Text>
        <View style={styles.card}>
          <MacroBar
            label="Proteine"
            current={nutritionPlan.macros.protein}
            target={nutritionPlan.macros.protein}
            color={COLORS.protein}
          />
          <MacroBar
            label="Carboidrati"
            current={nutritionPlan.macros.carbs}
            target={nutritionPlan.macros.carbs}
            color={COLORS.carbs}
          />
          <MacroBar
            label="Grassi"
            current={nutritionPlan.macros.fat}
            target={nutritionPlan.macros.fat}
            color={COLORS.fat}
          />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Le tue statistiche</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="body-outline" size={24} color={COLORS.info} />
            <Text style={styles.statValue}>{nutritionPlan.bmi}</Text>
            <Text style={styles.statLabel}>BMI</Text>
            <Text style={styles.statSub}>{bmiCategory}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="water-outline" size={24} color={COLORS.water} />
            <Text style={styles.statValue}>{(nutritionPlan.water / 1000).toFixed(1)}L</Text>
            <Text style={styles.statLabel}>Acqua</Text>
            <Text style={styles.statSub}>al giorno</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trophy-outline" size={24} color={COLORS.accent} />
            <Text style={styles.statValue}>{idealWeight}kg</Text>
            <Text style={styles.statLabel}>Peso ideale</Text>
            <Text style={styles.statSub}>stimato</Text>
          </View>
        </View>
      </View>

      {/* Quick actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accesso rapido</Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.primary + '15' }]}
            onPress={() => navigation.navigate('Dieta')}>
            <Ionicons name="restaurant-outline" size={28} color={COLORS.primary} />
            <Text style={styles.actionText}>Dieta di oggi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.accent + '15' }]}
            onPress={() => navigation.navigate('Allenamento')}>
            <Ionicons name="barbell-outline" size={28} color={COLORS.accent} />
            <Text style={styles.actionText}>Allenamento</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.info + '15' }]}
            onPress={() => navigation.navigate('Integratori')}>
            <Ionicons name="flask-outline" size={28} color={COLORS.info} />
            <Text style={styles.actionText}>Integratori</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.error + '15' }]}
            onPress={() => navigation.navigate('Profilo')}>
            <Ionicons name="settings-outline" size={28} color={COLORS.error} />
            <Text style={styles.actionText}>Profilo</Text>
          </TouchableOpacity>
        </View>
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
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  goalText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  profileButton: {
    padding: 4,
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  dayChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },
  dayChipActive: {
    backgroundColor: COLORS.primary,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  dayTextActive: {
    color: COLORS.textLight,
  },
  calorieCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    padding: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    elevation: 3,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    marginBottom: 20,
  },
  calorieCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  calorieNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },
  calorieUnit: {
    fontSize: 11,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },
  calorieInfo: {
    flex: 1,
  },
  calorieLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  tdeeText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  deficitText: {
    fontSize: 14,
    color: COLORS.accent,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 6,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statSub: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  actionCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
});
