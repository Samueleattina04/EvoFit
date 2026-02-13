import { FOODS, SNACKS } from './foods';

// Genera un pasto con porzioni adattate ai macro target
function buildMeal(mealType, targetCals, targetMacros, excludeIds, preferences) {
  const { proteins, carbs, fats, vegetables, fruits, dairy } = FOODS;

  const filterByPrefs = (items) => {
    if (!preferences || preferences.length === 0) return items;
    return items.filter(item => !preferences.includes(item.id));
  };

  const pickRandom = (arr, exclude) => {
    const available = arr.filter(item => !exclude.includes(item.id));
    if (available.length === 0) return arr[0];
    return available[Math.floor(Math.random() * available.length)];
  };

  const usedIds = [...excludeIds];
  let meal = { items: [], totalCal: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 };

  switch (mealType) {
    case 'colazione': {
      // Colazione: carboidrati + dairy/proteine + frutta
      const carbSource = pickRandom(filterByPrefs([
        carbs.find(c => c.id === 'c4'), // Avena
        carbs.find(c => c.id === 'c6'), // Pane integrale
        carbs.find(c => c.id === 'c11'), // Gallette
      ].filter(Boolean)), usedIds);

      const protSource = pickRandom(filterByPrefs([
        dairy.find(d => d.id === 'd1'), // Yogurt greco
        dairy.find(d => d.id === 'd7'), // Skyr
        proteins.find(p => p.id === 'p4'), // Uova
        dairy.find(d => d.id === 'd5'), // Latte
      ].filter(Boolean)), usedIds);

      const fruitSource = pickRandom(filterByPrefs(fruits), usedIds);

      const calFactor = targetCals / (
        (carbSource.cal * carbSource.portion / 100) +
        (protSource.cal * protSource.portion / 100) +
        (fruitSource.cal * fruitSource.portion / 100)
      );
      const factor = Math.min(Math.max(calFactor, 0.5), 1.8);

      const items = [carbSource, protSource, fruitSource].map(item => {
        const adjustedPortion = Math.round(item.portion * factor);
        return {
          ...item,
          adjustedPortion,
          adjustedCal: Math.round(item.cal * adjustedPortion / 100),
          adjustedProtein: Math.round(item.protein * adjustedPortion / 100 * 10) / 10,
          adjustedCarbs: Math.round(item.carbs * adjustedPortion / 100 * 10) / 10,
          adjustedFat: Math.round(item.fat * adjustedPortion / 100 * 10) / 10,
        };
      });

      meal.items = items;
      usedIds.push(...items.map(i => i.id));
      break;
    }

    case 'pranzo': {
      const protSource = pickRandom(filterByPrefs(proteins), usedIds);
      usedIds.push(protSource.id);
      const carbSource = pickRandom(filterByPrefs(carbs), usedIds);
      usedIds.push(carbSource.id);
      const vegSource = pickRandom(filterByPrefs(vegetables), usedIds);
      usedIds.push(vegSource.id);
      const fatSource = fats.find(f => f.id === 'f1'); // Olio EVO

      const items = [protSource, carbSource, vegSource, fatSource].map(item => {
        const baseCals = item.cal * item.portion / 100;
        const mealShare = item.category === 'fat' ? 0.1 : 0.3;
        const factor = (targetCals * mealShare) / baseCals;
        const adj = Math.min(Math.max(factor, 0.5), 2.0);
        const adjustedPortion = Math.round(item.portion * adj);
        return {
          ...item,
          adjustedPortion,
          adjustedCal: Math.round(item.cal * adjustedPortion / 100),
          adjustedProtein: Math.round(item.protein * adjustedPortion / 100 * 10) / 10,
          adjustedCarbs: Math.round(item.carbs * adjustedPortion / 100 * 10) / 10,
          adjustedFat: Math.round(item.fat * adjustedPortion / 100 * 10) / 10,
        };
      });

      meal.items = items;
      break;
    }

    case 'cena': {
      const protSource = pickRandom(filterByPrefs(proteins), usedIds);
      usedIds.push(protSource.id);
      const carbSource = pickRandom(filterByPrefs(carbs), usedIds);
      usedIds.push(carbSource.id);
      const vegSource = pickRandom(filterByPrefs(vegetables), usedIds);
      usedIds.push(vegSource.id);
      const fatSource = pickRandom(filterByPrefs(fats.filter(f => f.id !== 'f1')), usedIds);

      const items = [protSource, carbSource, vegSource, fatSource].map(item => {
        const baseCals = item.cal * item.portion / 100;
        const mealShare = item.category === 'fat' ? 0.1 : 0.3;
        const factor = (targetCals * mealShare) / baseCals;
        const adj = Math.min(Math.max(factor, 0.5), 1.8);
        const adjustedPortion = Math.round(item.portion * adj);
        return {
          ...item,
          adjustedPortion,
          adjustedCal: Math.round(item.cal * adjustedPortion / 100),
          adjustedProtein: Math.round(item.protein * adjustedPortion / 100 * 10) / 10,
          adjustedCarbs: Math.round(item.carbs * adjustedPortion / 100 * 10) / 10,
          adjustedFat: Math.round(item.fat * adjustedPortion / 100 * 10) / 10,
        };
      });

      meal.items = items;
      break;
    }

    case 'spuntino': {
      const snack = pickRandom(SNACKS, usedIds);
      const factor = targetCals / snack.cal;
      const adj = Math.min(Math.max(factor, 0.7), 1.5);
      meal.items = [{
        ...snack,
        adjustedPortion: null,
        adjustedCal: Math.round(snack.cal * adj),
        adjustedProtein: Math.round(snack.protein * adj * 10) / 10,
        adjustedCarbs: Math.round(snack.carbs * adj * 10) / 10,
        adjustedFat: Math.round(snack.fat * adj * 10) / 10,
      }];
      usedIds.push(snack.id);
      break;
    }
  }

  // Calcolo totali
  meal.items.forEach(item => {
    meal.totalCal += item.adjustedCal;
    meal.totalProtein += item.adjustedProtein;
    meal.totalCarbs += item.adjustedCarbs;
    meal.totalFat += item.adjustedFat;
  });

  meal.totalProtein = Math.round(meal.totalProtein);
  meal.totalCarbs = Math.round(meal.totalCarbs);
  meal.totalFat = Math.round(meal.totalFat);

  return { meal, usedIds };
}

// Genera il piano dieta per un giorno
export function generateDailyDiet(dailyCalories, macros, preferences = []) {
  // Distribuzione calorie: Colazione 25%, Spuntino 10%, Pranzo 35%, Spuntino 10%, Cena 20%
  const distribution = {
    colazione: 0.25,
    spuntino1: 0.10,
    pranzo: 0.35,
    spuntino2: 0.10,
    cena: 0.20,
  };

  let usedIds = [];
  const meals = [];

  // Colazione
  const breakfast = buildMeal('colazione', Math.round(dailyCalories * distribution.colazione), macros, usedIds, preferences);
  meals.push({ type: 'Colazione', icon: 'sunny-outline', time: '07:30', ...breakfast.meal });
  usedIds = breakfast.usedIds;

  // Spuntino mattina
  const snack1 = buildMeal('spuntino', Math.round(dailyCalories * distribution.spuntino1), macros, usedIds, preferences);
  meals.push({ type: 'Spuntino mattina', icon: 'cafe-outline', time: '10:30', ...snack1.meal });
  usedIds = snack1.usedIds;

  // Pranzo
  const lunch = buildMeal('pranzo', Math.round(dailyCalories * distribution.pranzo), macros, usedIds, preferences);
  meals.push({ type: 'Pranzo', icon: 'restaurant-outline', time: '13:00', ...lunch.meal });
  usedIds = lunch.usedIds;

  // Spuntino pomeriggio
  const snack2 = buildMeal('spuntino', Math.round(dailyCalories * distribution.spuntino2), macros, usedIds, preferences);
  meals.push({ type: 'Spuntino pomeriggio', icon: 'nutrition-outline', time: '16:30', ...snack2.meal });
  usedIds = snack2.usedIds;

  // Cena
  const dinner = buildMeal('cena', Math.round(dailyCalories * distribution.cena), macros, usedIds, preferences);
  meals.push({ type: 'Cena', icon: 'moon-outline', time: '20:00', ...dinner.meal });

  // Totali giornalieri
  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.totalCal,
      protein: acc.protein + meal.totalProtein,
      carbs: acc.carbs + meal.totalCarbs,
      fat: acc.fat + meal.totalFat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return { meals, totals };
}

// Genera piano settimanale completo (7 giorni diversi)
export function generateWeeklyDiet(dailyCalories, macros, preferences = []) {
  const days = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
  return days.map(day => ({
    day,
    ...generateDailyDiet(dailyCalories, macros, preferences),
  }));
}
