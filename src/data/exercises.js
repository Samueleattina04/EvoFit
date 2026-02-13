// Database esercizi con video tutorial YouTube
// I video sono tutorial reali da canali fitness popolari

export const EXERCISES = {
  // PETTO
  chest: [
    {
      id: 'ch1', name: 'Push-up', muscle: 'Petto', equipment: 'Nessuno',
      sets: 3, reps: '12-15', rest: '60s',
      description: 'Piegamenti sulle braccia a corpo libero. Mantieni il corpo in linea retta.',
      videoId: 'IODxDxX7oi4', // Push-up tutorial
      difficulty: 'beginner',
    },
    {
      id: 'ch2', name: 'Panca piana con manubri', muscle: 'Petto', equipment: 'Manubri + Panca',
      sets: 4, reps: '10-12', rest: '90s',
      description: 'Disteso sulla panca, spingi i manubri verso l\'alto con movimento controllato.',
      videoId: 'VmB1G1K7v94',
      difficulty: 'intermediate',
    },
    {
      id: 'ch3', name: 'Croci con manubri', muscle: 'Petto', equipment: 'Manubri + Panca',
      sets: 3, reps: '12', rest: '60s',
      description: 'Braccia aperte con manubri, chiudi lentamente sopra il petto.',
      videoId: 'eozdVDA78K0',
      difficulty: 'intermediate',
    },
    {
      id: 'ch4', name: 'Push-up diamante', muscle: 'Petto/Tricipiti', equipment: 'Nessuno',
      sets: 3, reps: '10-12', rest: '60s',
      description: 'Push-up con mani vicine a forma di diamante sotto il petto.',
      videoId: 'J0DnG1_S92I',
      difficulty: 'intermediate',
    },
    {
      id: 'ch5', name: 'Dip tra due sedie', muscle: 'Petto/Tricipiti', equipment: 'Due sedie',
      sets: 3, reps: '8-12', rest: '90s',
      description: 'Utilizzando due sedie come appoggio, scendi e risali con il corpo.',
      videoId: 'yN6Q1UI_xkE',
      difficulty: 'intermediate',
    },
  ],

  // SCHIENA
  back: [
    {
      id: 'bk1', name: 'Superman', muscle: 'Schiena bassa', equipment: 'Nessuno',
      sets: 3, reps: '15', rest: '45s',
      description: 'Disteso a pancia in giù, solleva braccia e gambe contemporaneamente.',
      videoId: 'z6PJMT2y8GQ',
      difficulty: 'beginner',
    },
    {
      id: 'bk2', name: 'Rematore con manubrio', muscle: 'Dorsali', equipment: 'Manubrio + Panca',
      sets: 4, reps: '10-12', rest: '90s',
      description: 'Con un ginocchio sulla panca, tira il manubrio verso il fianco.',
      videoId: 'pYcpY20QaE8',
      difficulty: 'intermediate',
    },
    {
      id: 'bk3', name: 'Trazioni (o Australian pull-up)', muscle: 'Dorsali', equipment: 'Sbarra',
      sets: 3, reps: '8-10', rest: '90s',
      description: 'Trazioni alla sbarra o versione facilitata con corpo inclinato.',
      videoId: 'eGo4IYlbE5g',
      difficulty: 'intermediate',
    },
    {
      id: 'bk4', name: 'Stacco rumeno con manubri', muscle: 'Schiena/Femorali', equipment: 'Manubri',
      sets: 3, reps: '12', rest: '90s',
      description: 'In piedi, fletti il busto in avanti mantenendo schiena dritta.',
      videoId: 'JCXUYuzwNrM',
      difficulty: 'intermediate',
    },
    {
      id: 'bk5', name: 'Rematore con elastico', muscle: 'Dorsali', equipment: 'Elastico',
      sets: 3, reps: '15', rest: '60s',
      description: 'Seduto a terra con elastico ai piedi, tira verso l\'addome.',
      videoId: 'xQNrFHEMhI4',
      difficulty: 'beginner',
    },
  ],

  // SPALLE
  shoulders: [
    {
      id: 'sh1', name: 'Military press con manubri', muscle: 'Spalle', equipment: 'Manubri',
      sets: 4, reps: '10-12', rest: '90s',
      description: 'Seduto o in piedi, spingi i manubri sopra la testa.',
      videoId: 'qEwKCR5JCog',
      difficulty: 'intermediate',
    },
    {
      id: 'sh2', name: 'Alzate laterali', muscle: 'Deltoide laterale', equipment: 'Manubri',
      sets: 3, reps: '12-15', rest: '60s',
      description: 'Braccia lungo i fianchi, solleva i manubri lateralmente fino all\'altezza delle spalle.',
      videoId: 'v_ZkxWzYnMc',
      difficulty: 'beginner',
    },
    {
      id: 'sh3', name: 'Alzate frontali', muscle: 'Deltoide anteriore', equipment: 'Manubri',
      sets: 3, reps: '12', rest: '60s',
      description: 'Solleva i manubri davanti a te fino all\'altezza degli occhi.',
      videoId: '-t7fuZ0KhDA',
      difficulty: 'beginner',
    },
    {
      id: 'sh4', name: 'Pike push-up', muscle: 'Spalle', equipment: 'Nessuno',
      sets: 3, reps: '10', rest: '60s',
      description: 'Push-up con sedere in alto, focus sulle spalle.',
      videoId: 'sposDXWEB0A',
      difficulty: 'intermediate',
    },
    {
      id: 'sh5', name: 'Face pull con elastico', muscle: 'Deltoide posteriore', equipment: 'Elastico',
      sets: 3, reps: '15', rest: '45s',
      description: 'Tira l\'elastico verso il viso, aprendo le braccia.',
      videoId: 'rep-qVOkqgk',
      difficulty: 'beginner',
    },
  ],

  // BRACCIA
  arms: [
    {
      id: 'ar1', name: 'Curl con manubri', muscle: 'Bicipiti', equipment: 'Manubri',
      sets: 3, reps: '12', rest: '60s',
      description: 'Fletti l\'avambraccio portando il manubrio verso la spalla.',
      videoId: 'ykJmrZ5v0Oo',
      difficulty: 'beginner',
    },
    {
      id: 'ar2', name: 'Curl a martello', muscle: 'Bicipiti/Avambracci', equipment: 'Manubri',
      sets: 3, reps: '12', rest: '60s',
      description: 'Come il curl ma con presa neutra (pollici verso l\'alto).',
      videoId: 'zC3nLlEvin4',
      difficulty: 'beginner',
    },
    {
      id: 'ar3', name: 'French press con manubrio', muscle: 'Tricipiti', equipment: 'Manubrio',
      sets: 3, reps: '12', rest: '60s',
      description: 'Con manubrio sopra la testa, fletti solo l\'avambraccio.',
      videoId: '_gsUck-7M74',
      difficulty: 'intermediate',
    },
    {
      id: 'ar4', name: 'Tricipiti su panca (dip)', muscle: 'Tricipiti', equipment: 'Panca/Sedia',
      sets: 3, reps: '12-15', rest: '60s',
      description: 'Mani sulla panca dietro di te, scendi piegando i gomiti.',
      videoId: '0326dy_-CzM',
      difficulty: 'beginner',
    },
    {
      id: 'ar5', name: 'Curl con elastico', muscle: 'Bicipiti', equipment: 'Elastico',
      sets: 3, reps: '15', rest: '45s',
      description: 'In piedi sull\'elastico, fletti le braccia.',
      videoId: '5Eguv0e_FGY',
      difficulty: 'beginner',
    },
  ],

  // GAMBE
  legs: [
    {
      id: 'lg1', name: 'Squat a corpo libero', muscle: 'Quadricipiti/Glutei', equipment: 'Nessuno',
      sets: 4, reps: '15', rest: '60s',
      description: 'In piedi, piedi larghezza spalle, scendi come se ti sedessi.',
      videoId: 'aclHkVaku9U',
      difficulty: 'beginner',
    },
    {
      id: 'lg2', name: 'Affondi camminando', muscle: 'Quadricipiti/Glutei', equipment: 'Nessuno',
      sets: 3, reps: '12 per gamba', rest: '60s',
      description: 'Fai un passo avanti e scendi fino a 90 gradi.',
      videoId: 'QOVaHwm-Q6U',
      difficulty: 'beginner',
    },
    {
      id: 'lg3', name: 'Stacco rumeno', muscle: 'Femorali/Glutei', equipment: 'Manubri',
      sets: 4, reps: '10-12', rest: '90s',
      description: 'Manubri davanti alle gambe, fletti in avanti con schiena dritta.',
      videoId: 'JCXUYuzwNrM',
      difficulty: 'intermediate',
    },
    {
      id: 'lg4', name: 'Goblet squat', muscle: 'Quadricipiti', equipment: 'Manubrio/Kettlebell',
      sets: 3, reps: '12', rest: '60s',
      description: 'Squat tenendo un peso davanti al petto.',
      videoId: 'MeIiIdhvXT4',
      difficulty: 'intermediate',
    },
    {
      id: 'lg5', name: 'Hip thrust', muscle: 'Glutei', equipment: 'Panca',
      sets: 4, reps: '12-15', rest: '60s',
      description: 'Schiena appoggiata alla panca, spingi il bacino verso l\'alto.',
      videoId: 'SEdqd1n0cvg',
      difficulty: 'intermediate',
    },
    {
      id: 'lg6', name: 'Calf raise', muscle: 'Polpacci', equipment: 'Nessuno',
      sets: 3, reps: '20', rest: '45s',
      description: 'In piedi su un gradino, solleva i talloni il più possibile.',
      videoId: 'gwLzBJYoWlI',
      difficulty: 'beginner',
    },
    {
      id: 'lg7', name: 'Bulgarian split squat', muscle: 'Quadricipiti/Glutei', equipment: 'Panca',
      sets: 3, reps: '10 per gamba', rest: '60s',
      description: 'Piede posteriore su panca, scendi in affondo.',
      videoId: '2C-uNgKwPLE',
      difficulty: 'intermediate',
    },
    {
      id: 'lg8', name: 'Wall sit', muscle: 'Quadricipiti', equipment: 'Muro',
      sets: 3, reps: '30-60 secondi', rest: '60s',
      description: 'Seduto contro il muro con gambe a 90 gradi. Mantieni la posizione.',
      videoId: 'y-wV4Lz6pII',
      difficulty: 'beginner',
    },
  ],

  // ADDOMINALI
  abs: [
    {
      id: 'ab1', name: 'Crunch', muscle: 'Addominali', equipment: 'Nessuno',
      sets: 3, reps: '20', rest: '45s',
      description: 'Disteso supino, solleva le spalle da terra contraendo gli addominali.',
      videoId: 'Xyd_fa5zoEU',
      difficulty: 'beginner',
    },
    {
      id: 'ab2', name: 'Plank', muscle: 'Core', equipment: 'Nessuno',
      sets: 3, reps: '30-60 secondi', rest: '45s',
      description: 'In posizione di push-up sugli avambracci, mantieni il corpo rigido.',
      videoId: 'ASdvN_XEl_c',
      difficulty: 'beginner',
    },
    {
      id: 'ab3', name: 'Mountain climber', muscle: 'Core/Cardio', equipment: 'Nessuno',
      sets: 3, reps: '20 per lato', rest: '45s',
      description: 'In posizione di plank, porta alternativamente le ginocchia al petto.',
      videoId: 'nmwgirgXLYM',
      difficulty: 'beginner',
    },
    {
      id: 'ab4', name: 'Russian twist', muscle: 'Obliqui', equipment: 'Nessuno',
      sets: 3, reps: '20', rest: '45s',
      description: 'Seduto con busto inclinato, ruota il busto a destra e sinistra.',
      videoId: 'wkD8rjkodUI',
      difficulty: 'beginner',
    },
    {
      id: 'ab5', name: 'Leg raise', muscle: 'Addominali bassi', equipment: 'Nessuno',
      sets: 3, reps: '12-15', rest: '45s',
      description: 'Disteso supino, solleva le gambe tese fino a 90 gradi.',
      videoId: 'JB2oyawG9KI',
      difficulty: 'intermediate',
    },
    {
      id: 'ab6', name: 'Bicycle crunch', muscle: 'Addominali/Obliqui', equipment: 'Nessuno',
      sets: 3, reps: '15 per lato', rest: '45s',
      description: 'Crunch incrociato portando gomito verso ginocchio opposto.',
      videoId: '9FGilxCbdz8',
      difficulty: 'beginner',
    },
    {
      id: 'ab7', name: 'Dead bug', muscle: 'Core', equipment: 'Nessuno',
      sets: 3, reps: '10 per lato', rest: '45s',
      description: 'Supino, braccia in alto, alterna estensione di braccio e gamba opposti.',
      videoId: 'I5xbsA71v1A',
      difficulty: 'beginner',
    },
  ],

  // CARDIO
  cardio: [
    {
      id: 'ca1', name: 'Jumping jacks', muscle: 'Cardio', equipment: 'Nessuno',
      sets: 3, reps: '30', rest: '30s',
      description: 'Salta aprendo braccia e gambe contemporaneamente.',
      videoId: 'c4DAnQ6DtF8',
      difficulty: 'beginner',
    },
    {
      id: 'ca2', name: 'Burpees', muscle: 'Tutto il corpo', equipment: 'Nessuno',
      sets: 3, reps: '10', rest: '60s',
      description: 'Da in piedi, scendi in plank, push-up, salto esplosivo.',
      videoId: 'dZgVxmf6jkA',
      difficulty: 'intermediate',
    },
    {
      id: 'ca3', name: 'High knees', muscle: 'Cardio/Gambe', equipment: 'Nessuno',
      sets: 3, reps: '30 secondi', rest: '30s',
      description: 'Corsa sul posto portando le ginocchia più in alto possibile.',
      videoId: 'D0GmxECqs-4',
      difficulty: 'beginner',
    },
    {
      id: 'ca4', name: 'Skater jumps', muscle: 'Cardio/Gambe', equipment: 'Nessuno',
      sets: 3, reps: '20', rest: '45s',
      description: 'Salta lateralmente da un piede all\'altro come un pattinatore.',
      videoId: 'yBmaOiWfHD8',
      difficulty: 'intermediate',
    },
    {
      id: 'ca5', name: 'Jump squat', muscle: 'Gambe/Cardio', equipment: 'Nessuno',
      sets: 3, reps: '12', rest: '60s',
      description: 'Squat seguito da un salto esplosivo.',
      videoId: 'A-cFYGvaKfc',
      difficulty: 'intermediate',
    },
  ],
};

export const MUSCLE_GROUP_ICONS = {
  chest: 'body-outline',
  back: 'fitness-outline',
  shoulders: 'man-outline',
  arms: 'barbell-outline',
  legs: 'walk-outline',
  abs: 'body-outline',
  cardio: 'heart-outline',
};

export const MUSCLE_GROUP_LABELS = {
  chest: 'Petto',
  back: 'Schiena',
  shoulders: 'Spalle',
  arms: 'Braccia',
  legs: 'Gambe',
  abs: 'Addominali',
  cardio: 'Cardio',
};
