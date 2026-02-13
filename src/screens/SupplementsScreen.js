import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';
import { useApp } from '../context/AppContext';
import { SUPPLEMENTS } from '../data/supplements';

export default function SupplementsScreen() {
  const { userProfile } = useApp();

  if (!userProfile) return null;

  const supplementPlan = SUPPLEMENTS[userProfile.goal] || SUPPLEMENTS.maintain;

  const priorityColor = {
    Essenziale: COLORS.error,
    Consigliato: COLORS.accent,
    Opzionale: COLORS.info,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Integratori</Text>
        <Text style={styles.subtitle}>{supplementPlan.title}</Text>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimerCard}>
        <Ionicons name="alert-circle-outline" size={20} color={COLORS.warning} />
        <Text style={styles.disclaimerText}>
          Queste sono indicazioni generali. Consulta sempre un medico o un nutrizionista prima di
          assumere integratori, specialmente se hai condizioni mediche o assumi farmaci.
        </Text>
      </View>

      {/* Priority legend */}
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.error }]} />
          <Text style={styles.legendText}>Essenziale</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.accent }]} />
          <Text style={styles.legendText}>Consigliato</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.info }]} />
          <Text style={styles.legendText}>Opzionale</Text>
        </View>
      </View>

      {/* Supplement cards */}
      {supplementPlan.items.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={24} color={COLORS.primary} />
            </View>
            <View style={styles.cardHeaderInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardCategory}>{item.category}</Text>
            </View>
            <View style={[styles.priorityBadge, { backgroundColor: priorityColor[item.priority] + '20' }]}>
              <Text style={[styles.priorityText, { color: priorityColor[item.priority] }]}>
                {item.priority}
              </Text>
            </View>
          </View>

          <Text style={styles.cardDescription}>{item.description}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="medical-outline" size={14} color={COLORS.primary} />
              <Text style={styles.infoLabel}>Dosaggio:</Text>
              <Text style={styles.infoValue}>{item.dosage}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={14} color={COLORS.accent} />
              <Text style={styles.infoLabel}>Quando:</Text>
              <Text style={styles.infoValue}>{item.timing}</Text>
            </View>
          </View>

          <View style={styles.benefitsContainer}>
            <Text style={styles.benefitsTitle}>Benefici:</Text>
            <View style={styles.benefitsRow}>
              {item.benefits.map((benefit, idx) => (
                <View key={idx} style={styles.benefitChip}>
                  <Ionicons name="checkmark-circle" size={12} color={COLORS.success} />
                  <Text style={styles.benefitText}>{benefit}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      ))}

      {/* General tips */}
      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>Consigli generali</Text>
        <View style={styles.tipItem}>
          <Ionicons name="water-outline" size={16} color={COLORS.water} />
          <Text style={styles.tipText}>Bevi sempre molta acqua con gli integratori</Text>
        </View>
        <View style={styles.tipItem}>
          <Ionicons name="restaurant-outline" size={16} color={COLORS.primary} />
          <Text style={styles.tipText}>Preferisci sempre i nutrienti dal cibo reale</Text>
        </View>
        <View style={styles.tipItem}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.accent} />
          <Text style={styles.tipText}>Sii costante: gli integratori funzionano nel tempo</Text>
        </View>
        <View style={styles.tipItem}>
          <Ionicons name="document-text-outline" size={16} color={COLORS.info} />
          <Text style={styles.tipText}>Leggi sempre le etichette e rispetta i dosaggi</Text>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  disclaimerCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 14,
    backgroundColor: COLORS.warning + '15',
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  card: {
    marginHorizontal: 20,
    marginBottom: 14,
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardHeaderInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  cardCategory: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  infoRow: {
    marginBottom: 6,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  infoValue: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  benefitsContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  benefitsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  benefitsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  benefitChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: COLORS.success + '10',
    borderRadius: 8,
  },
  benefitText: {
    fontSize: 11,
    color: COLORS.text,
  },
  tipsCard: {
    marginHorizontal: 20,
    marginTop: 8,
    padding: 16,
    backgroundColor: COLORS.primary + '10',
    borderRadius: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
});
