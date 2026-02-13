import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { ACTIVITY_LABELS, GOAL_LABELS } from '../data/foods';

export default function ProfileScreen() {
  const { userProfile, nutritionPlan, updateProfile, resetApp, nextDay } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(userProfile ? { ...userProfile } : {});

  if (!userProfile || !nutritionPlan) return null;

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSave = () => {
    const parsed = {
      ...form,
      age: parseInt(form.age) || userProfile.age,
      height: parseFloat(form.height) || userProfile.height,
      weight: parseFloat(form.weight) || userProfile.weight,
      targetWeight: form.targetWeight ? parseFloat(form.targetWeight) : null,
    };

    if (parsed.age < 14 || parsed.age > 100) {
      Alert.alert('Errore', 'Età non valida'); return;
    }
    if (parsed.weight < 30 || parsed.weight > 300) {
      Alert.alert('Errore', 'Peso non valido'); return;
    }

    updateProfile(parsed);
    setEditing(false);
    Alert.alert('Salvato', 'Il tuo profilo è stato aggiornato!');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset app',
      'Vuoi eliminare tutti i dati e ricominciare da capo?',
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetApp },
      ]
    );
  };

  const handleNextDay = () => {
    Alert.alert(
      'Avanza giorno',
      'Vuoi passare al giorno successivo? La dieta e l\'allenamento cambieranno.',
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Avanza', onPress: nextDay },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Profilo</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => {
            if (editing) handleSave();
            else { setForm({ ...userProfile }); setEditing(true); }
          }}>
          <Ionicons
            name={editing ? 'checkmark-outline' : 'create-outline'}
            size={20}
            color={editing ? COLORS.success : COLORS.primary}
          />
          <Text style={[styles.editText, editing && { color: COLORS.success }]}>
            {editing ? 'Salva' : 'Modifica'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Profile avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Ionicons
            name={userProfile.gender === 'male' ? 'man' : 'woman'}
            size={48}
            color={COLORS.primary}
          />
        </View>
        <Text style={styles.profileName}>{userProfile.name}</Text>
        <View style={styles.goalBadge}>
          <Text style={styles.goalBadgeText}>{GOAL_LABELS[userProfile.goal]}</Text>
        </View>
      </View>

      {/* Personal data */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dati personali</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="person-outline"
            label="Nome"
            value={editing ? undefined : userProfile.name}
            editing={editing}
            inputValue={String(form.name || '')}
            onChangeText={(v) => updateForm('name', v)}
          />
          <ProfileRow
            icon="calendar-outline"
            label="Età"
            value={editing ? undefined : `${userProfile.age} anni`}
            editing={editing}
            inputValue={String(form.age || '')}
            onChangeText={(v) => updateForm('age', v)}
            keyboardType="numeric"
          />
          <ProfileRow
            icon={userProfile.gender === 'male' ? 'male' : 'female'}
            label="Sesso"
            value={userProfile.gender === 'male' ? 'Uomo' : 'Donna'}
            editing={false}
          />
          <ProfileRow
            icon="resize-outline"
            label="Altezza"
            value={editing ? undefined : `${userProfile.height} cm`}
            editing={editing}
            inputValue={String(form.height || '')}
            onChangeText={(v) => updateForm('height', v)}
            keyboardType="numeric"
          />
          <ProfileRow
            icon="scale-outline"
            label="Peso attuale"
            value={editing ? undefined : `${userProfile.weight} kg`}
            editing={editing}
            inputValue={String(form.weight || '')}
            onChangeText={(v) => updateForm('weight', v)}
            keyboardType="numeric"
          />
          <ProfileRow
            icon="trophy-outline"
            label="Peso obiettivo"
            value={editing ? undefined : (userProfile.targetWeight ? `${userProfile.targetWeight} kg` : 'Non impostato')}
            editing={editing}
            inputValue={String(form.targetWeight || '')}
            onChangeText={(v) => updateForm('targetWeight', v)}
            keyboardType="numeric"
            isLast
          />
        </View>
      </View>

      {/* Activity & Goal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Attività e obiettivo</Text>
        <View style={styles.card}>
          {editing ? (
            <>
              <Text style={styles.subLabel}>Livello di attività</Text>
              {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
                <TouchableOpacity
                  key={key}
                  style={[styles.radioRow, form.activityLevel === key && styles.radioActive]}
                  onPress={() => updateForm('activityLevel', key)}>
                  <Ionicons
                    name={form.activityLevel === key ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={form.activityLevel === key ? COLORS.primary : COLORS.textSecondary}
                  />
                  <Text style={styles.radioText}>{label}</Text>
                </TouchableOpacity>
              ))}
              <Text style={[styles.subLabel, { marginTop: 16 }]}>Obiettivo</Text>
              {Object.entries(GOAL_LABELS).map(([key, label]) => (
                <TouchableOpacity
                  key={key}
                  style={[styles.radioRow, form.goal === key && styles.radioActive]}
                  onPress={() => updateForm('goal', key)}>
                  <Ionicons
                    name={form.goal === key ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={form.goal === key ? COLORS.primary : COLORS.textSecondary}
                  />
                  <Text style={styles.radioText}>{label}</Text>
                </TouchableOpacity>
              ))}
            </>
          ) : (
            <>
              <ProfileRow
                icon="walk-outline"
                label="Attività"
                value={ACTIVITY_LABELS[userProfile.activityLevel]}
              />
              <ProfileRow
                icon="flag-outline"
                label="Obiettivo"
                value={GOAL_LABELS[userProfile.goal]}
                isLast
              />
            </>
          )}
        </View>
      </View>

      {/* Stats summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Riepilogo nutrizionale</Text>
        <View style={styles.card}>
          <ProfileRow icon="flame-outline" label="TDEE" value={`${nutritionPlan.tdee} kcal`} />
          <ProfileRow icon="restaurant-outline" label="Calorie giornaliere" value={`${nutritionPlan.dailyCalories} kcal`} />
          <ProfileRow icon="body-outline" label="BMI" value={nutritionPlan.bmi} />
          <ProfileRow icon="water-outline" label="Acqua consigliata" value={`${(nutritionPlan.water / 1000).toFixed(1)} L/giorno`} />
          <ProfileRow icon="nutrition-outline" label="Proteine" value={`${nutritionPlan.macros.protein}g`} />
          <ProfileRow icon="pizza-outline" label="Carboidrati" value={`${nutritionPlan.macros.carbs}g`} />
          <ProfileRow icon="egg-outline" label="Grassi" value={`${nutritionPlan.macros.fat}g`} isLast />
        </View>
      </View>

      {/* Actions */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.actionButton} onPress={handleNextDay}>
          <Ionicons name="arrow-forward-circle-outline" size={22} color={COLORS.primary} />
          <Text style={styles.actionButtonText}>Avanza al giorno successivo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.resetButton]} onPress={handleReset}>
          <Ionicons name="trash-outline" size={22} color={COLORS.error} />
          <Text style={[styles.actionButtonText, { color: COLORS.error }]}>
            Reset completo dell'app
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>EvoFit v1.0.0</Text>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function ProfileRow({ icon, label, value, editing, inputValue, onChangeText, keyboardType, isLast }) {
  return (
    <View style={[styles.profileRow, !isLast && styles.profileRowBorder]}>
      <View style={styles.rowLeft}>
        <Ionicons name={icon} size={18} color={COLORS.primary} />
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      {editing && onChangeText ? (
        <TextInput
          style={styles.rowInput}
          value={inputValue}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          placeholder="..."
          placeholderTextColor={COLORS.textSecondary}
        />
      ) : (
        <Text style={styles.rowValue}>{value}</Text>
      )}
    </View>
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
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primary + '15',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  goalBadge: {
    marginTop: 6,
    paddingHorizontal: 14,
    paddingVertical: 4,
    backgroundColor: COLORS.primary + '15',
    borderRadius: 12,
  },
  goalBadgeText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 4,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  profileRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  rowInput: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    backgroundColor: COLORS.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    minWidth: 80,
    textAlign: 'right',
  },
  subLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 4,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    marginVertical: 2,
  },
  radioActive: {
    backgroundColor: COLORS.primary + '10',
  },
  radioText: {
    fontSize: 13,
    color: COLORS.text,
    flex: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: 10,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
  },
  resetButton: {
    borderWidth: 1,
    borderColor: COLORS.error + '30',
  },
  version: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 8,
  },
});
