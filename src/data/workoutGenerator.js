import { EXERCISES } from './exercises';

// Schemi di allenamento settimanali per obiettivo
const WORKOUT_SPLITS = {
  lose: {
    name: 'Perdita peso - Full Body + Cardio',
    schedule: [
      { day: 'Lunedì', focus: 'Full Body + Cardio', groups: ['legs', 'chest', 'abs', 'cardio'] },
      { day: 'Martedì', focus: 'Cardio + Core', groups: ['cardio', 'abs', 'legs'] },
      { day: 'Mercoledì', focus: 'Upper Body + Cardio', groups: ['chest', 'back', 'shoulders', 'cardio'] },
      { day: 'Giovedì', focus: 'Riposo attivo', groups: ['cardio', 'abs'], isLight: true },
      { day: 'Venerdì', focus: 'Lower Body + Cardio', groups: ['legs', 'abs', 'cardio'] },
      { day: 'Sabato', focus: 'Full Body HIIT', groups: ['cardio', 'legs', 'chest', 'abs'] },
      { day: 'Domenica', focus: 'Riposo', groups: [], isRest: true },
    ],
  },
  gain: {
    name: 'Aumento massa - Push/Pull/Legs',
    schedule: [
      { day: 'Lunedì', focus: 'Petto + Tricipiti', groups: ['chest', 'arms', 'shoulders'] },
      { day: 'Martedì', focus: 'Schiena + Bicipiti', groups: ['back', 'arms'] },
      { day: 'Mercoledì', focus: 'Gambe + Addominali', groups: ['legs', 'abs'] },
      { day: 'Giovedì', focus: 'Spalle + Braccia', groups: ['shoulders', 'arms', 'chest'] },
      { day: 'Venerdì', focus: 'Schiena + Gambe', groups: ['back', 'legs'] },
      { day: 'Sabato', focus: 'Full Body + Core', groups: ['chest', 'legs', 'abs'] },
      { day: 'Domenica', focus: 'Riposo', groups: [], isRest: true },
    ],
  },
  tone: {
    name: 'Tonificazione - Circuito',
    schedule: [
      { day: 'Lunedì', focus: 'Upper Body', groups: ['chest', 'back', 'shoulders', 'abs'] },
      { day: 'Martedì', focus: 'Lower Body', groups: ['legs', 'abs', 'cardio'] },
      { day: 'Mercoledì', focus: 'Cardio + Core', groups: ['cardio', 'abs'] },
      { day: 'Giovedì', focus: 'Full Body', groups: ['chest', 'legs', 'arms', 'abs'] },
      { day: 'Venerdì', focus: 'Upper + Cardio', groups: ['shoulders', 'back', 'arms', 'cardio'] },
      { day: 'Sabato', focus: 'Lower + Core', groups: ['legs', 'abs', 'cardio'] },
      { day: 'Domenica', focus: 'Riposo', groups: [], isRest: true },
    ],
  },
  maintain: {
    name: 'Mantenimento - Bilanciato',
    schedule: [
      { day: 'Lunedì', focus: 'Upper Body', groups: ['chest', 'shoulders', 'arms'] },
      { day: 'Martedì', focus: 'Lower Body', groups: ['legs', 'abs'] },
      { day: 'Mercoledì', focus: 'Riposo attivo', groups: ['cardio', 'abs'], isLight: true },
      { day: 'Giovedì', focus: 'Push', groups: ['chest', 'shoulders', 'arms'] },
      { day: 'Venerdì', focus: 'Pull + Gambe', groups: ['back', 'legs'] },
      { day: 'Sabato', focus: 'Cardio + Core', groups: ['cardio', 'abs'] },
      { day: 'Domenica', focus: 'Riposo', groups: [], isRest: true },
    ],
  },
};

// Seleziona esercizi casuali per un gruppo muscolare
function pickExercises(groupKey, count, usedIds = []) {
  const available = (EXERCISES[groupKey] || []).filter(ex => !usedIds.includes(ex.id));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Genera allenamento per un giorno specifico
export function generateDayWorkout(goal, dayIndex) {
  const split = WORKOUT_SPLITS[goal] || WORKOUT_SPLITS.maintain;
  const dayPlan = split.schedule[dayIndex % 7];

  if (dayPlan.isRest) {
    return {
      day: dayPlan.day,
      focus: dayPlan.focus,
      isRest: true,
      exercises: [],
      totalDuration: 0,
      note: 'Giorno di riposo! Puoi fare una passeggiata leggera o stretching.',
    };
  }

  const usedIds = [];
  let exercises = [];

  dayPlan.groups.forEach(group => {
    const count = dayPlan.isLight ? 1 : (group === 'cardio' ? 2 : 2);
    const picked = pickExercises(group, count, usedIds);
    picked.forEach(ex => {
      usedIds.push(ex.id);
      const adjustedSets = dayPlan.isLight ? Math.max(ex.sets - 1, 2) : ex.sets;
      exercises.push({ ...ex, sets: adjustedSets });
    });
  });

  // Calcola durata stimata (minuti)
  const totalDuration = exercises.reduce((acc, ex) => {
    const repsTime = ex.sets * 1.5; // ~1.5 min per set
    return acc + repsTime;
  }, 5); // 5 min riscaldamento

  return {
    day: dayPlan.day,
    focus: dayPlan.focus,
    isRest: false,
    exercises,
    totalDuration: Math.round(totalDuration),
    splitName: split.name,
  };
}

// Genera piano settimanale
export function generateWeeklyWorkout(goal) {
  return Array.from({ length: 7 }, (_, i) => generateDayWorkout(goal, i));
}
