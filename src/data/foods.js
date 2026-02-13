// Database cibi con valori nutrizionali per 100g
// Categorie: protein, carb, fat, vegetable, fruit, dairy

export const FOODS = {
  proteins: [
    { id: 'p1', name: 'Petto di pollo', cal: 165, protein: 31, carbs: 0, fat: 3.6, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p2', name: 'Salmone', cal: 208, protein: 20, carbs: 0, fat: 13, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p3', name: 'Tonno al naturale', cal: 116, protein: 26, carbs: 0, fat: 1, portion: 120, unit: 'g', category: 'protein' },
    { id: 'p4', name: 'Uova', cal: 155, protein: 13, carbs: 1.1, fat: 11, portion: 120, unit: 'g (2 uova)', category: 'protein' },
    { id: 'p5', name: 'Tacchino', cal: 135, protein: 30, carbs: 0, fat: 1.5, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p6', name: 'Merluzzo', cal: 82, protein: 18, carbs: 0, fat: 0.7, portion: 180, unit: 'g', category: 'protein' },
    { id: 'p7', name: 'Bresaola', cal: 151, protein: 33, carbs: 0, fat: 2.6, portion: 80, unit: 'g', category: 'protein' },
    { id: 'p8', name: 'Gamberi', cal: 99, protein: 24, carbs: 0.2, fat: 0.3, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p9', name: 'Tofu', cal: 76, protein: 8, carbs: 1.9, fat: 4.8, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p10', name: 'Petto di manzo magro', cal: 150, protein: 26, carbs: 0, fat: 5, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p11', name: 'Sgombro', cal: 205, protein: 19, carbs: 0, fat: 14, portion: 150, unit: 'g', category: 'protein' },
    { id: 'p12', name: 'Orata', cal: 100, protein: 20, carbs: 0, fat: 2, portion: 180, unit: 'g', category: 'protein' },
    { id: 'p13', name: 'Albumi d\'uovo', cal: 52, protein: 11, carbs: 0.7, fat: 0.2, portion: 200, unit: 'g', category: 'protein' },
    { id: 'p14', name: 'Lenticchie cotte', cal: 116, protein: 9, carbs: 20, fat: 0.4, portion: 180, unit: 'g', category: 'protein' },
  ],
  carbs: [
    { id: 'c1', name: 'Riso basmati', cal: 350, protein: 7, carbs: 78, fat: 0.6, portion: 80, unit: 'g (crudo)', category: 'carb' },
    { id: 'c2', name: 'Pasta integrale', cal: 348, protein: 13, carbs: 66, fat: 2.5, portion: 80, unit: 'g (cruda)', category: 'carb' },
    { id: 'c3', name: 'Patate dolci', cal: 86, protein: 1.6, carbs: 20, fat: 0.1, portion: 200, unit: 'g', category: 'carb' },
    { id: 'c4', name: 'Avena', cal: 389, protein: 17, carbs: 66, fat: 7, portion: 60, unit: 'g', category: 'carb' },
    { id: 'c5', name: 'Quinoa', cal: 368, protein: 14, carbs: 64, fat: 6, portion: 70, unit: 'g (cruda)', category: 'carb' },
    { id: 'c6', name: 'Pane integrale', cal: 247, protein: 13, carbs: 41, fat: 3.4, portion: 60, unit: 'g (2 fette)', category: 'carb' },
    { id: 'c7', name: 'Farro', cal: 335, protein: 15, carbs: 68, fat: 2.5, portion: 80, unit: 'g (crudo)', category: 'carb' },
    { id: 'c8', name: 'Patate', cal: 77, protein: 2, carbs: 17, fat: 0.1, portion: 250, unit: 'g', category: 'carb' },
    { id: 'c9', name: 'Cous cous', cal: 376, protein: 13, carbs: 77, fat: 0.6, portion: 70, unit: 'g (crudo)', category: 'carb' },
    { id: 'c10', name: 'Riso integrale', cal: 362, protein: 7.5, carbs: 76, fat: 2.7, portion: 80, unit: 'g (crudo)', category: 'carb' },
    { id: 'c11', name: 'Gallette di riso', cal: 387, protein: 7, carbs: 85, fat: 2.8, portion: 30, unit: 'g (3 gallette)', category: 'carb' },
    { id: 'c12', name: 'Pasta', cal: 360, protein: 12, carbs: 72, fat: 1.5, portion: 80, unit: 'g (cruda)', category: 'carb' },
  ],
  fats: [
    { id: 'f1', name: 'Olio extravergine d\'oliva', cal: 884, protein: 0, carbs: 0, fat: 100, portion: 10, unit: 'ml (1 cucchiaio)', category: 'fat' },
    { id: 'f2', name: 'Avocado', cal: 160, protein: 2, carbs: 9, fat: 15, portion: 80, unit: 'g (mezzo)', category: 'fat' },
    { id: 'f3', name: 'Mandorle', cal: 579, protein: 21, carbs: 22, fat: 49, portion: 25, unit: 'g', category: 'fat' },
    { id: 'f4', name: 'Noci', cal: 654, protein: 15, carbs: 14, fat: 65, portion: 25, unit: 'g', category: 'fat' },
    { id: 'f5', name: 'Burro di arachidi', cal: 588, protein: 25, carbs: 20, fat: 50, portion: 20, unit: 'g', category: 'fat' },
    { id: 'f6', name: 'Semi di chia', cal: 486, protein: 17, carbs: 42, fat: 31, portion: 15, unit: 'g', category: 'fat' },
    { id: 'f7', name: 'Semi di lino', cal: 534, protein: 18, carbs: 29, fat: 42, portion: 15, unit: 'g', category: 'fat' },
    { id: 'f8', name: 'Nocciole', cal: 628, protein: 15, carbs: 17, fat: 61, portion: 25, unit: 'g', category: 'fat' },
  ],
  vegetables: [
    { id: 'v1', name: 'Broccoli', cal: 34, protein: 2.8, carbs: 7, fat: 0.4, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v2', name: 'Spinaci', cal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, portion: 100, unit: 'g', category: 'vegetable' },
    { id: 'v3', name: 'Zucchine', cal: 17, protein: 1.2, carbs: 3.1, fat: 0.3, portion: 200, unit: 'g', category: 'vegetable' },
    { id: 'v4', name: 'Pomodori', cal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v5', name: 'Insalata mista', cal: 15, protein: 1.3, carbs: 2.9, fat: 0.2, portion: 100, unit: 'g', category: 'vegetable' },
    { id: 'v6', name: 'Peperoni', cal: 31, protein: 1, carbs: 6, fat: 0.3, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v7', name: 'Cavolfiore', cal: 25, protein: 1.9, carbs: 5, fat: 0.3, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v8', name: 'Fagiolini', cal: 31, protein: 1.8, carbs: 7, fat: 0.1, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v9', name: 'Melanzane', cal: 25, protein: 1, carbs: 6, fat: 0.2, portion: 200, unit: 'g', category: 'vegetable' },
    { id: 'v10', name: 'Carote', cal: 41, protein: 0.9, carbs: 10, fat: 0.2, portion: 100, unit: 'g', category: 'vegetable' },
    { id: 'v11', name: 'Asparagi', cal: 20, protein: 2.2, carbs: 3.9, fat: 0.1, portion: 150, unit: 'g', category: 'vegetable' },
    { id: 'v12', name: 'Finocchi', cal: 31, protein: 1.2, carbs: 7, fat: 0.2, portion: 150, unit: 'g', category: 'vegetable' },
  ],
  fruits: [
    { id: 'fr1', name: 'Banana', cal: 89, protein: 1.1, carbs: 23, fat: 0.3, portion: 120, unit: 'g (1 media)', category: 'fruit' },
    { id: 'fr2', name: 'Mela', cal: 52, protein: 0.3, carbs: 14, fat: 0.2, portion: 180, unit: 'g (1 media)', category: 'fruit' },
    { id: 'fr3', name: 'Mirtilli', cal: 57, protein: 0.7, carbs: 14, fat: 0.3, portion: 100, unit: 'g', category: 'fruit' },
    { id: 'fr4', name: 'Arancia', cal: 47, protein: 0.9, carbs: 12, fat: 0.1, portion: 200, unit: 'g (1 grande)', category: 'fruit' },
    { id: 'fr5', name: 'Fragole', cal: 32, protein: 0.7, carbs: 8, fat: 0.3, portion: 150, unit: 'g', category: 'fruit' },
    { id: 'fr6', name: 'Kiwi', cal: 61, protein: 1.1, carbs: 15, fat: 0.5, portion: 100, unit: 'g (1 medio)', category: 'fruit' },
    { id: 'fr7', name: 'Pera', cal: 57, protein: 0.4, carbs: 15, fat: 0.1, portion: 170, unit: 'g (1 media)', category: 'fruit' },
  ],
  dairy: [
    { id: 'd1', name: 'Yogurt greco 0%', cal: 59, protein: 10, carbs: 3.6, fat: 0.4, portion: 170, unit: 'g (1 vasetto)', category: 'dairy' },
    { id: 'd2', name: 'Ricotta magra', cal: 138, protein: 11, carbs: 3, fat: 8, portion: 100, unit: 'g', category: 'dairy' },
    { id: 'd3', name: 'Mozzarella light', cal: 206, protein: 24, carbs: 2, fat: 11, portion: 80, unit: 'g', category: 'dairy' },
    { id: 'd4', name: 'Parmigiano', cal: 431, protein: 38, carbs: 0, fat: 29, portion: 20, unit: 'g', category: 'dairy' },
    { id: 'd5', name: 'Latte scremato', cal: 34, protein: 3.4, carbs: 5, fat: 0.1, portion: 200, unit: 'ml', category: 'dairy' },
    { id: 'd6', name: 'Fiocchi di latte', cal: 98, protein: 11, carbs: 3.4, fat: 4.3, portion: 150, unit: 'g', category: 'dairy' },
    { id: 'd7', name: 'Skyr', cal: 63, protein: 11, carbs: 4, fat: 0.2, portion: 150, unit: 'g', category: 'dairy' },
  ],
};

// Snack salutari
export const SNACKS = [
  { id: 's1', name: 'Yogurt greco con mirtilli', cal: 130, protein: 12, carbs: 18, fat: 1, description: 'Yogurt greco 0% (170g) + mirtilli (50g)' },
  { id: 's2', name: 'Mandorle e frutta secca', cal: 170, protein: 6, carbs: 8, fat: 15, description: 'Mix mandorle (20g) + noci (10g)' },
  { id: 's3', name: 'Banana con burro di arachidi', cal: 200, protein: 6, carbs: 26, fat: 10, description: 'Banana media + burro arachidi (15g)' },
  { id: 's4', name: 'Gallette con ricotta', cal: 150, protein: 8, carbs: 18, fat: 5, description: 'Gallette riso (2) + ricotta magra (50g)' },
  { id: 's5', name: 'Frullato proteico', cal: 180, protein: 25, carbs: 15, fat: 3, description: 'Proteine whey (30g) + latte scremato (200ml)' },
  { id: 's6', name: 'Mela con mandorle', cal: 160, protein: 5, carbs: 20, fat: 8, description: 'Mela media + mandorle (15g)' },
  { id: 's7', name: 'Fiocchi di latte con cetrioli', cal: 120, protein: 12, carbs: 5, fat: 5, description: 'Fiocchi di latte (100g) + cetrioli' },
  { id: 's8', name: 'Barretta proteica fatta in casa', cal: 190, protein: 15, carbs: 22, fat: 6, description: 'Avena (30g) + proteine (20g) + miele' },
  { id: 's9', name: 'Hummus con carote', cal: 140, protein: 5, carbs: 15, fat: 7, description: 'Hummus (60g) + carote crude (100g)' },
  { id: 's10', name: 'Skyr alla frutta', cal: 130, protein: 15, carbs: 14, fat: 0.5, description: 'Skyr (150g) + fragole (50g)' },
];

export const ACTIVITY_LABELS = {
  sedentary: 'Sedentario (poco/nessun esercizio)',
  light: 'Leggero (1-3 giorni/settimana)',
  moderate: 'Moderato (3-5 giorni/settimana)',
  active: 'Attivo (6-7 giorni/settimana)',
  veryActive: 'Molto attivo (allenamento intenso)',
};

export const GOAL_LABELS = {
  lose: 'Perdere peso',
  gain: 'Aumentare massa muscolare',
  tone: 'Tonificare',
  maintain: 'Mantenere il peso',
};
