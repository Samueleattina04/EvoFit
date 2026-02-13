import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/colors';

export default function ExerciseCard({ exercise, index }) {
  const openVideo = () => {
    const url = `https://www.youtube.com/watch?v=${exercise.videoId}`;
    Linking.openURL(url);
  };

  const difficultyColor = {
    beginner: COLORS.success,
    intermediate: COLORS.warning,
    advanced: COLORS.error,
  };

  const difficultyLabel = {
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzato',
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.indexCircle}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{exercise.name}</Text>
          <Text style={styles.muscle}>{exercise.muscle}</Text>
        </View>
        <View style={[styles.diffBadge, { backgroundColor: difficultyColor[exercise.difficulty] + '20' }]}>
          <Text style={[styles.diffText, { color: difficultyColor[exercise.difficulty] }]}>
            {difficultyLabel[exercise.difficulty]}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>{exercise.description}</Text>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Ionicons name="repeat-outline" size={16} color={COLORS.primary} />
          <Text style={styles.infoText}>{exercise.sets} serie</Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="fitness-outline" size={16} color={COLORS.accent} />
          <Text style={styles.infoText}>{exercise.reps} reps</Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="time-outline" size={16} color={COLORS.info} />
          <Text style={styles.infoText}>Pausa: {exercise.rest}</Text>
        </View>
      </View>

      {exercise.equipment !== 'Nessuno' && (
        <View style={styles.equipmentRow}>
          <Ionicons name="construct-outline" size={14} color={COLORS.textSecondary} />
          <Text style={styles.equipmentText}>Attrezzatura: {exercise.equipment}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.videoButton} onPress={openVideo} activeOpacity={0.7}>
        <Ionicons name="play-circle" size={20} color={COLORS.textLight} />
        <Text style={styles.videoText}>Guarda Video Tutorial</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  indexCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  indexText: {
    color: COLORS.textLight,
    fontWeight: '700',
    fontSize: 14,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  muscle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  diffBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  diffText: {
    fontSize: 11,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },
  equipmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: COLORS.background,
    borderRadius: 8,
  },
  equipmentText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  videoButton: {
    backgroundColor: COLORS.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
    gap: 8,
    marginTop: 4,
  },
  videoText: {
    color: COLORS.textLight,
    fontWeight: '600',
    fontSize: 14,
  },
});
