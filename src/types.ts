export type DiseaseType = 'heart_disease' | 'diabetes' | 'stroke' | 'hypertension' | 'kidney_disease';

export interface HealthProfileInput {
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  systolicBp: number; // mm Hg
  diastolicBp: number; // mm Hg
  glucose: number; // mg/dL
  cholesterol: number; // mg/dL
  smoking: 'never' | 'former' | 'current';
  alcohol: 'none' | 'moderate' | 'heavy';
  exerciseHours: number; // hours per week
  familyHistoryHeart: boolean;
  familyHistoryDiabetes: boolean;
  familyHistoryStroke: boolean;
  familyHistoryHypertension: boolean;
  familyHistoryKidney?: boolean;
  medicalConditions: string[];
}

export type ModelType = 
  | 'logistic_regression' 
  | 'random_forest' 
  | 'decision_tree' 
  | 'gradient_boosting' 
  | 'xgboost';

export interface SHAPFeatureContribution {
  feature: string;
  label: string;
  value: number | string;
  shapValue: number; // Effect on log-odds / risk %
  impact: 'increases_risk' | 'decreases_risk' | 'neutral';
  explanation: string;
}

export interface RecommendationItem {
  id: string;
  category: 'Diet' | 'Exercise' | 'Sleep & Stress' | 'Lifestyle' | 'Medical Checkups';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  completed?: boolean;
}

export interface PredictionResult {
  id: string;
  userId?: string;
  timestamp: string;
  diseaseType: DiseaseType;
  modelUsed: ModelType;
  riskPercentage: number;
  riskCategory: 'Low Risk' | 'Medium Risk' | 'High Risk';
  bmi: number;
  bmiCategory: string;
  shapValues: SHAPFeatureContribution[];
  explanationSummary: string;
  aiNarrative?: string;
  recommendations: RecommendationItem[];
  inputs: HealthProfileInput;
  modelConfidence: number;
}

export interface ModelPerformanceMetric {
  modelType: ModelType;
  modelName: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  confusionMatrix: [[number, number], [number, number]]; // [[TN, FP], [FN, TP]]
  trainingTimeMs: number;
  description: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  token?: string;
  createdAt: string;
}

export interface HealthTrendPoint {
  date: string;
  heartRisk: number;
  diabetesRisk: number;
  strokeRisk: number;
  hypertensionRisk: number;
  bmi: number;
  systolicBp: number;
  glucose: number;
}
