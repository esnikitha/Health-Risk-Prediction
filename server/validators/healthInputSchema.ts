import { HealthProfileInput } from '../../src/types.js';

export function validateHealthProfileInput(input: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!input) {
    return { valid: false, errors: ['Health profile input object is required.'] };
  }

  if (typeof input.age !== 'number' || input.age < 1 || input.age > 120) {
    errors.push('Age must be a valid number between 1 and 120.');
  }

  if (typeof input.height !== 'number' || input.height < 50 || input.height > 250) {
    errors.push('Height must be a valid number between 50 cm and 250 cm.');
  }

  if (typeof input.weight !== 'number' || input.weight < 20 || input.weight > 300) {
    errors.push('Weight must be a valid number between 20 kg and 300 kg.');
  }

  if (typeof input.systolicBp !== 'number' || input.systolicBp < 60 || input.systolicBp > 260) {
    errors.push('Systolic Blood Pressure must be between 60 mmHg and 260 mmHg.');
  }

  if (typeof input.diastolicBp !== 'number' || input.diastolicBp < 40 || input.diastolicBp > 160) {
    errors.push('Diastolic Blood Pressure must be between 40 mmHg and 160 mmHg.');
  }

  if (typeof input.glucose !== 'number' || input.glucose < 40 || input.glucose > 500) {
    errors.push('Fasting Blood Glucose must be between 40 mg/dL and 500 mg/dL.');
  }

  if (typeof input.cholesterol !== 'number' || input.cholesterol < 80 || input.cholesterol > 600) {
    errors.push('Total Cholesterol must be between 80 mg/dL and 600 mg/dL.');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
