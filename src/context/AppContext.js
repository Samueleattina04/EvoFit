import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  calculateTDEE,
  calculateDailyCalories,
  calculateMacros,
  calculateBMI,
  calculateWaterIntake,
} from '../utils/calculations';

const AppContext = createContext();

const STORAGE_KEY = '@evofit_user_data';

export function AppProvider({ children }) {
  const [userProfile, setUserProfile] = useState(null);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [nutritionPlan, setNutritionPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dietPreferences, setDietPreferences] = useState([]);
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        setUserProfile(parsed.userProfile);
        setIsOnboarded(parsed.isOnboarded || false);
        setDietPreferences(parsed.dietPreferences || []);
        setCurrentDayIndex(parsed.currentDayIndex || 0);
        if (parsed.userProfile) {
          recalculateNutrition(parsed.userProfile);
        }
      }
    } catch (e) {
      console.log('Errore caricamento dati:', e);
    } finally {
      setLoading(false);
    }
  };

  const saveUserData = async (profile, onboarded, prefs, dayIdx) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userProfile: profile,
          isOnboarded: onboarded,
          dietPreferences: prefs,
          currentDayIndex: dayIdx,
        })
      );
    } catch (e) {
      console.log('Errore salvataggio dati:', e);
    }
  };

  const recalculateNutrition = (profile) => {
    const tdee = calculateTDEE(
      profile.weight,
      profile.height,
      profile.age,
      profile.gender,
      profile.activityLevel
    );
    const dailyCalories = calculateDailyCalories(tdee, profile.goal);
    const macros = calculateMacros(dailyCalories, profile.weight, profile.goal);
    const bmi = calculateBMI(profile.weight, profile.height);
    const water = calculateWaterIntake(profile.weight, profile.activityLevel);

    setNutritionPlan({
      tdee,
      dailyCalories,
      macros,
      bmi,
      water,
    });
  };

  const completeOnboarding = async (profile) => {
    setUserProfile(profile);
    setIsOnboarded(true);
    recalculateNutrition(profile);
    await saveUserData(profile, true, dietPreferences, currentDayIndex);
  };

  const updateProfile = async (profile) => {
    setUserProfile(profile);
    recalculateNutrition(profile);
    await saveUserData(profile, isOnboarded, dietPreferences, currentDayIndex);
  };

  const updateDietPreferences = async (prefs) => {
    setDietPreferences(prefs);
    await saveUserData(userProfile, isOnboarded, prefs, currentDayIndex);
  };

  const nextDay = async () => {
    const newIdx = (currentDayIndex + 1) % 7;
    setCurrentDayIndex(newIdx);
    await saveUserData(userProfile, isOnboarded, dietPreferences, newIdx);
  };

  const resetApp = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUserProfile(null);
    setIsOnboarded(false);
    setNutritionPlan(null);
    setDietPreferences([]);
    setCurrentDayIndex(0);
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        isOnboarded,
        nutritionPlan,
        loading,
        dietPreferences,
        currentDayIndex,
        completeOnboarding,
        updateProfile,
        updateDietPreferences,
        nextDay,
        resetApp,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve essere usato dentro AppProvider');
  }
  return context;
}
