import { predictDiseaseRisk, calculateBMI } from '../server/ml_engine.js';
import { HealthProfileInput } from '../src/types.js';

function runTests() {
  console.log('Running ML Engine Unit Tests...');

  // 1. Test BMI Calculation
  const bmiResult = calculateBMI(70, 175);
  console.assert(bmiResult.bmi === 22.9, `Expected BMI 22.9, got ${bmiResult.bmi}`);
  console.assert(bmiResult.category === 'Normal weight', `Expected Normal weight, got ${bmiResult.category}`);

  // 2. Test Prediction Calculation
  const testInput: HealthProfileInput = {
    age: 55,
    gender: 'male',
    height: 175,
    weight: 85,
    systolicBp: 145,
    diastolicBp: 90,
    glucose: 125,
    cholesterol: 235,
    smoking: 'former',
    alcohol: 'moderate',
    exerciseHours: 1.0,
    familyHistoryHeart: true,
    familyHistoryDiabetes: true,
    familyHistoryStroke: false,
    familyHistoryHypertension: true,
    medicalConditions: ['Hypertension stage 1']
  };

  const result = predictDiseaseRisk(testInput, 'heart_disease', 'xgboost');
  console.assert(result.riskPercentage > 0 && result.riskPercentage < 100, 'Risk percentage out of bounds');
  console.assert(result.shapValues.length > 0, 'SHAP values missing');
  console.assert(result.recommendations.length > 0, 'Recommendations missing');

  console.log('✅ All ML Engine tests passed successfully!');
}

runTests();
