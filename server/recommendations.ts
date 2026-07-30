import { HealthProfileInput, DiseaseType, RecommendationItem } from '../src/types.js';

export function generateRecommendations(
  input: HealthProfileInput,
  disease: DiseaseType,
  riskPercentage: number,
  bmi: number
): RecommendationItem[] {
  const items: RecommendationItem[] = [];

  // Diet Recommendations
  if (disease === 'kidney_disease' || input.systolicBp > 135 || input.glucose > 120) {
    items.push({
      id: 'rec_kidney_hydration',
      category: 'Diet',
      title: 'Renal Protection, Hydration & Protein Moderation',
      description: 'Ensure adequate fluid intake (2-2.5L water daily). Moderate dietary sodium (<2,000 mg/day) and avoid excessive non-steroidal anti-inflammatory drugs (NSAIDs) to protect renal filtration (eGFR).',
      priority: 'high'
    });
  }

  if (input.glucose > 110 || disease === 'diabetes') {
    items.push({
      id: 'rec_diet_glycemic',
      category: 'Diet',
      title: 'Low Glycemic Index & High Fiber Diet',
      description: 'Prioritize complex carbohydrates (oats, legumes, quinoa) and leafy greens. Limit refined sugars and processed carbohydrates to regulate fasting blood glucose.',
      priority: 'high'
    });
  }

  if (input.systolicBp > 130 || input.cholesterol > 210 || disease === 'heart_disease' || disease === 'hypertension') {
    items.push({
      id: 'rec_diet_dash',
      category: 'Diet',
      title: 'DASH & Mediterranean Cardiovascular Nutrition Plan',
      description: 'Restrict sodium intake to < 2,000 mg/day. Increase potassium-rich foods (bananas, spinach, avocados) and omega-3 fatty acids (salmon, walnuts, flaxseed).',
      priority: 'high'
    });
  } else {
    items.push({
      id: 'rec_diet_balanced',
      category: 'Diet',
      title: 'Whole-Food Nutrient-Dense Diet',
      description: 'Maintain balanced plate composition: 50% vegetables/fruit, 25% lean protein, 25% whole grains with healthy fats.',
      priority: 'medium'
    });
  }

  // Exercise Recommendations
  if (input.exerciseHours < 2.5) {
    items.push({
      id: 'rec_ex_aerobic',
      category: 'Exercise',
      title: '150+ Minutes Moderate Aerobic Exercise / Week',
      description: `Increase active exercise from ${input.exerciseHours} hrs/wk to at least 30 minutes 5 days a week (brisk walking, cycling, swimming) to improve endothelial compliance and cardiorespiratory fitness.`,
      priority: 'high'
    });
  } else {
    items.push({
      id: 'rec_ex_maintain',
      category: 'Exercise',
      title: 'Progressive Overload & Resistance Training',
      description: 'Great job maintaining activity! Add 2 days of whole-body progressive resistance training to enhance insulin sensitivity and lean muscle mass.',
      priority: 'medium'
    });
  }

  // Sleep & Stress
  items.push({
    id: 'rec_sleep_hygiene',
    category: 'Sleep & Stress',
    title: '7-8 Hours Restorative Circadian Sleep',
    description: 'Ensure consistent bedtimes, minimize blue-light exposure 1 hour before sleep, and maintain a dark, cool room to reduce nighttime cortisol levels.',
    priority: 'medium'
  });

  if (input.systolicBp > 130 || riskPercentage > 40) {
    items.push({
      id: 'rec_stress_vagal',
      category: 'Sleep & Stress',
      title: 'Vagal Nerve Activation & Daily Stress Reduction',
      description: 'Practice 10-15 minutes of diaphragmatic box breathing or mindfulness meditation daily to reduce sympathetic autonomic drive.',
      priority: 'high'
    });
  }

  // Lifestyle Modifications
  if (input.smoking === 'current') {
    items.push({
      id: 'rec_smoke_cessation',
      category: 'Lifestyle',
      title: 'Smoking Cessation & Varenicline / Nicotine Replacement Plan',
      description: 'Smoking is a critical modifiable cardiovascular risk factor. Quitting smoking drops elevated arterial heart attack risk by 50% within 12 months.',
      priority: 'high'
    });
  }

  if (input.alcohol === 'heavy') {
    items.push({
      id: 'rec_alcohol_reduction',
      category: 'Lifestyle',
      title: 'Moderate Alcohol Intake (< 1-2 Drinks/Day)',
      description: 'Heavy alcohol intake elevates blood pressure and arterial stiffness. Taper to moderate or non-intake levels.',
      priority: 'high'
    });
  }

  if (bmi >= 25) {
    items.push({
      id: 'rec_weight_management',
      category: 'Lifestyle',
      title: 'Targeted Caloric Deficit (5-10% Body Weight Reduction)',
      description: `Current BMI is ${bmi}. A gradual 5-10% weight loss improves blood pressure by 5-10 mmHg and significantly lowers insulin resistance.`,
      priority: bmi >= 30 ? 'high' : 'medium'
    });
  }

  // Medical Checkups
  if (riskPercentage >= 60 || input.systolicBp >= 140 || input.glucose >= 126) {
    items.push({
      id: 'rec_med_urgent',
      category: 'Medical Checkups',
      title: 'Comprehensive Physician Evaluation & Diagnostic Panel',
      description: 'Schedule a consultation with your primary physician. Recommended tests: Lipid Panel, HbA1c, Comprehensive Metabolic Panel (CMP), and High-Sensitivity CRP (hs-CRP).',
      priority: 'high'
    });
  } else {
    items.push({
      id: 'rec_med_routine',
      category: 'Medical Checkups',
      title: 'Annual Prevention Wellness Screening',
      description: 'Maintain routine annual health checkups including blood pressure tracking, fasting blood glucose, lipid profile, and renal function check.',
      priority: 'medium'
    });
  }

  return items;
}
