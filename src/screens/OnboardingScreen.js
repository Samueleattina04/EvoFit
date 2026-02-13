import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { ACTIVITY_LABELS, GOAL_LABELS } from '../data/foods';

const STEPS = ['Benvenuto', 'Dati personali', 'Fisico', 'Obiettivo', 'Attività'];

export default function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    targetWeight: '',
    goal: 'lose',
    activityLevel: 'moderate',
  });

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const validateStep = () => {
    switch (step) {
      case 1:
        if (!form.name.trim()) { Alert.alert('Errore', 'Inserisci il tuo nome'); return false; }
        if (!form.age || isNaN(form.age) || +form.age < 14 || +form.age > 100) {
          Alert.alert('Errore', 'Inserisci un\'età valida (14-100)'); return false;
        }
        return true;
      case 2:
        if (!form.height || +form.height < 100 || +form.height > 250) {
          Alert.alert('Errore', 'Inserisci un\'altezza valida (100-250 cm)'); return false;
        }
        if (!form.weight || +form.weight < 30 || +form.weight > 300) {
          Alert.alert('Errore', 'Inserisci un peso valido (30-300 kg)'); return false;
        }
        if (form.targetWeight && (+form.targetWeight < 30 || +form.targetWeight > 300)) {
          Alert.alert('Errore', 'Inserisci un peso obiettivo valido'); return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      completeOnboarding({
        ...form,
        age: parseInt(form.age),
        height: parseFloat(form.height),
        weight: parseFloat(form.weight),
        targetWeight: form.targetWeight ? parseFloat(form.targetWeight) : null,
      });
    }
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.centerContent}>
            <View style={styles.logoContainer}>
              <Ionicons name="fitness" size={80} color={COLORS.primary} />
            </View>
            <Text style={styles.title}>Benvenuto su EvoFit</Text>
            <Text style={styles.subtitle}>
              La tua app personale per nutrizione, allenamento e benessere.
              {'\n\n'}Rispondi a poche domande e creeremo un piano personalizzato per te.
            </Text>
          </View>
        );

      case 1:
        return (
          <View>
            <Text style={styles.stepTitle}>Come ti chiami?</Text>
            <TextInput
              style={styles.input}
              placeholder="Il tuo nome"
              value={form.name}
              onChangeText={(v) => updateForm('name', v)}
              placeholderTextColor={COLORS.textSecondary}
            />

            <Text style={styles.stepTitle}>Quanti anni hai?</Text>
            <TextInput
              style={styles.input}
              placeholder="Età"
              keyboardType="numeric"
              value={form.age}
              onChangeText={(v) => updateForm('age', v)}
              placeholderTextColor={COLORS.textSecondary}
            />

            <Text style={styles.stepTitle}>Sesso</Text>
            <View style={styles.genderRow}>
              <TouchableOpacity
                style={[styles.genderButton, form.gender === 'male' && styles.genderActive]}
                onPress={() => updateForm('gender', 'male')}>
                <Ionicons name="male" size={24} color={form.gender === 'male' ? COLORS.textLight : COLORS.text} />
                <Text style={[styles.genderText, form.gender === 'male' && styles.genderTextActive]}>Uomo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.genderButton, form.gender === 'female' && styles.genderActive]}
                onPress={() => updateForm('gender', 'female')}>
                <Ionicons name="female" size={24} color={form.gender === 'female' ? COLORS.textLight : COLORS.text} />
                <Text style={[styles.genderText, form.gender === 'female' && styles.genderTextActive]}>Donna</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case 2:
        return (
          <View>
            <Text style={styles.stepTitle}>Altezza (cm)</Text>
            <TextInput
              style={styles.input}
              placeholder="Es: 175"
              keyboardType="numeric"
              value={form.height}
              onChangeText={(v) => updateForm('height', v)}
              placeholderTextColor={COLORS.textSecondary}
            />

            <Text style={styles.stepTitle}>Peso attuale (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="Es: 80"
              keyboardType="numeric"
              value={form.weight}
              onChangeText={(v) => updateForm('weight', v)}
              placeholderTextColor={COLORS.textSecondary}
            />

            <Text style={styles.stepTitle}>Peso obiettivo (kg) - opzionale</Text>
            <TextInput
              style={styles.input}
              placeholder="Es: 70"
              keyboardType="numeric"
              value={form.targetWeight}
              onChangeText={(v) => updateForm('targetWeight', v)}
              placeholderTextColor={COLORS.textSecondary}
            />
          </View>
        );

      case 3:
        return (
          <View>
            <Text style={styles.stepTitle}>Qual è il tuo obiettivo?</Text>
            {Object.entries(GOAL_LABELS).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                style={[styles.optionButton, form.goal === key && styles.optionActive]}
                onPress={() => updateForm('goal', key)}>
                <Ionicons
                  name={
                    key === 'lose' ? 'trending-down' :
                    key === 'gain' ? 'trending-up' :
                    key === 'tone' ? 'body-outline' : 'swap-horizontal'
                  }
                  size={22}
                  color={form.goal === key ? COLORS.textLight : COLORS.primary}
                />
                <Text style={[styles.optionText, form.goal === key && styles.optionTextActive]}>
                  {label}
                </Text>
                {form.goal === key && (
                  <Ionicons name="checkmark-circle" size={22} color={COLORS.textLight} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );

      case 4:
        return (
          <View>
            <Text style={styles.stepTitle}>Livello di attività attuale?</Text>
            {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                style={[styles.optionButton, form.activityLevel === key && styles.optionActive]}
                onPress={() => updateForm('activityLevel', key)}>
                <Text style={[styles.optionText, form.activityLevel === key && styles.optionTextActive]}>
                  {label}
                </Text>
                {form.activityLevel === key && (
                  <Ionicons name="checkmark-circle" size={22} color={COLORS.textLight} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Progress */}
        <View style={styles.progressRow}>
          {STEPS.map((_, idx) => (
            <View
              key={idx}
              style={[styles.progressDot, idx <= step && styles.progressDotActive]}
            />
          ))}
        </View>
        <Text style={styles.stepLabel}>
          {step + 1} / {STEPS.length} - {STEPS[step]}
        </Text>

        {renderStep()}
      </ScrollView>

      <View style={styles.buttonRow}>
        {step > 0 && (
          <TouchableOpacity style={styles.backButton} onPress={prevStep}>
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
            <Text style={styles.backText}>Indietro</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
          <Text style={styles.nextText}>
            {step === STEPS.length - 1 ? 'Inizia!' : 'Avanti'}
          </Text>
          <Ionicons
            name={step === STEPS.length - 1 ? 'checkmark' : 'arrow-forward'}
            size={20}
            color={COLORS.textLight}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 100,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  progressDot: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
  },
  progressDotActive: {
    backgroundColor: COLORS.primary,
  },
  stepLabel: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 24,
  },
  centerContent: {
    alignItems: 'center',
    paddingTop: 40,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLight + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
    marginTop: 16,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 8,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  genderActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  genderText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  genderTextActive: {
    color: COLORS.textLight,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  optionActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  optionTextActive: {
    color: COLORS.textLight,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 36,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backText: {
    fontSize: 16,
    color: COLORS.text,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  nextText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textLight,
  },
});
