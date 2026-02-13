// Calcolo BMR (Basal Metabolic Rate) con formula Mifflin-St Jeor
export function calculateBMR(weight, height, age, gender) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

// Fattore di attività
const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,      // Poco o nessun esercizio
  light: 1.375,        // Esercizio leggero 1-3 giorni/settimana
  moderate: 1.55,      // Esercizio moderato 3-5 giorni/settimana
  active: 1.725,       // Esercizio intenso 6-7 giorni/settimana
  veryActive: 1.9,     // Esercizio molto intenso, lavoro fisico
};

// Calcolo TDEE (Total Daily Energy Expenditure)
export function calculateTDEE(weight, height, age, gender, activityLevel) {
  const bmr = calculateBMR(weight, height, age, gender);
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
}

// Calcolo calorie giornaliere in base all'obiettivo
export function calculateDailyCalories(tdee, goal) {
  switch (goal) {
    case 'lose':
      return Math.round(tdee - 500); // Deficit di 500 kcal per perdere ~0.5kg/settimana
    case 'gain':
      return Math.round(tdee + 300); // Surplus di 300 kcal per aumento massa pulita
    case 'tone':
      return Math.round(tdee - 200); // Leggero deficit per tonificare
    case 'maintain':
    default:
      return tdee;
  }
}

// Calcolo macronutrienti in base all'obiettivo
export function calculateMacros(dailyCalories, weight, goal) {
  let proteinPerKg, fatPercentage, carbsRemaining;

  switch (goal) {
    case 'lose':
      proteinPerKg = 2.2;   // Alta proteina per preservare massa
      fatPercentage = 0.25;  // 25% calorie da grassi
      break;
    case 'gain':
      proteinPerKg = 2.0;
      fatPercentage = 0.25;
      break;
    case 'tone':
      proteinPerKg = 2.0;
      fatPercentage = 0.25;
      break;
    case 'maintain':
    default:
      proteinPerKg = 1.6;
      fatPercentage = 0.30;
      break;
  }

  const proteinGrams = Math.round(weight * proteinPerKg);
  const proteinCalories = proteinGrams * 4;

  const fatCalories = Math.round(dailyCalories * fatPercentage);
  const fatGrams = Math.round(fatCalories / 9);

  const carbCalories = dailyCalories - proteinCalories - fatCalories;
  const carbGrams = Math.round(carbCalories / 4);

  return {
    protein: Math.max(proteinGrams, 50),
    carbs: Math.max(carbGrams, 50),
    fat: Math.max(fatGrams, 30),
  };
}

// Calcolo BMI
export function calculateBMI(weight, heightCm) {
  const heightM = heightCm / 100;
  return (weight / (heightM * heightM)).toFixed(1);
}

// Calcolo peso ideale (formula di Devine)
export function calculateIdealWeight(heightCm, gender) {
  const heightInches = heightCm / 2.54;
  const inchesOver60 = Math.max(heightInches - 60, 0);

  if (gender === 'male') {
    return Math.round(50 + 2.3 * inchesOver60);
  }
  return Math.round(45.5 + 2.3 * inchesOver60);
}

// Calcolo acqua giornaliera consigliata (ml)
export function calculateWaterIntake(weight, activityLevel) {
  let base = weight * 33; // 33ml per kg
  if (activityLevel === 'active' || activityLevel === 'veryActive') {
    base += 500;
  }
  return Math.round(base);
}
