import React, { useState } from 'react';
import { HealthProfileInput, DiseaseType, ModelType } from '../types.js';
import { Activity, UserCheck, ShieldAlert, Heart, Flame, RefreshCw, Sparkles } from 'lucide-react';

interface HealthFormProps {
  onSubmit: (input: HealthProfileInput, disease: DiseaseType, model: ModelType) => void;
  loading: boolean;
}

const PRESET_PROFILES: Record<string, { label: string; disease: DiseaseType; model: ModelType; input: HealthProfileInput }> = {
  healthy: {
    label: 'Healthy Active Adult',
    disease: 'heart_disease',
    model: 'xgboost',
    input: {
      age: 32,
      gender: 'female',
      height: 168,
      weight: 60,
      systolicBp: 116,
      diastolicBp: 76,
      glucose: 88,
      cholesterol: 175,
      smoking: 'never',
      alcohol: 'none',
      exerciseHours: 4.5,
      familyHistoryHeart: false,
      familyHistoryDiabetes: false,
      familyHistoryStroke: false,
      familyHistoryHypertension: false,
      medicalConditions: []
    }
  },
  hypertensive: {
    label: 'Hypertensive / Pre-Diabetic',
    disease: 'hypertension',
    model: 'random_forest',
    input: {
      age: 54,
      gender: 'male',
      height: 176,
      weight: 88,
      systolicBp: 144,
      diastolicBp: 92,
      glucose: 124,
      cholesterol: 232,
      smoking: 'former',
      alcohol: 'moderate',
      exerciseHours: 1.0,
      familyHistoryHeart: true,
      familyHistoryDiabetes: true,
      familyHistoryStroke: false,
      familyHistoryHypertension: true,
      medicalConditions: ['Hypertension stage 1']
    }
  },
  high_risk: {
    label: 'High-Risk Cardiovascular Patient',
    disease: 'heart_disease',
    model: 'xgboost',
    input: {
      age: 63,
      gender: 'male',
      height: 172,
      weight: 96,
      systolicBp: 158,
      diastolicBp: 98,
      glucose: 155,
      cholesterol: 275,
      smoking: 'current',
      alcohol: 'heavy',
      exerciseHours: 0.5,
      familyHistoryHeart: true,
      familyHistoryDiabetes: true,
      familyHistoryStroke: true,
      familyHistoryHypertension: true,
      medicalConditions: ['Type 2 Diabetes', 'Hyperlipidemia', 'Hypertension stage 2']
    }
  }
};

export const HealthForm: React.FC<HealthFormProps> = ({ onSubmit, loading }) => {
  const [diseaseType, setDiseaseType] = useState<DiseaseType>('heart_disease');
  const [modelUsed] = useState<ModelType>('xgboost');

  const [form, setForm] = useState<HealthProfileInput>({
    age: 48,
    gender: 'male',
    height: 175,
    weight: 82,
    systolicBp: 132,
    diastolicBp: 86,
    glucose: 112,
    cholesterol: 220,
    smoking: 'never',
    alcohol: 'moderate',
    exerciseHours: 2.0,
    familyHistoryHeart: true,
    familyHistoryDiabetes: false,
    familyHistoryStroke: false,
    familyHistoryHypertension: true,
    medicalConditions: []
  });

  const handleApplyPreset = (key: string) => {
    const preset = PRESET_PROFILES[key];
    if (preset) {
      setDiseaseType(preset.disease);
      setForm(preset.input);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form, diseaseType, modelUsed);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-600" />
            Health Risk Assessment & Diagnostics Collector
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Input clinical vital parameters to calculate health risk assessments and generate clinical health reports.
          </p>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-slate-500 mr-1">Sample Patients:</span>
          <button
            type="button"
            onClick={() => handleApplyPreset('healthy')}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition flex items-center gap-1 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            Healthy
          </button>
          <button
            type="button"
            onClick={() => handleApplyPreset('hypertensive')}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition flex items-center gap-1 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Moderate Risk
          </button>
          <button
            type="button"
            onClick={() => handleApplyPreset('high_risk')}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition flex items-center gap-1 cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5" />
            High Risk
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        {/* Target Condition Selector */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Target Chronic Condition Assessment
          </label>
          <select
            value={diseaseType}
            onChange={(e) => setDiseaseType(e.target.value as DiseaseType)}
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none"
          >
            <option value="heart_disease">Heart Disease Risk Assessment</option>
            <option value="diabetes">Type 2 Diabetes Risk Assessment</option>
            <option value="stroke">Cerebrovascular Stroke Risk Assessment</option>
            <option value="hypertension">Hypertension Risk Assessment</option>
            <option value="kidney_disease">Chronic Kidney Disease Risk Assessment</option>
          </select>
        </div>

        {/* Demographics & Body Indices */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-cyan-700 uppercase tracking-wider">1. Demographics & Body Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-slate-600 mb-1">Age (Years)</label>
              <input
                type="number"
                min="18"
                max="100"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as any })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Height (cm)</label>
              <input
                type="number"
                min="120"
                max="220"
                value={form.height}
                onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Weight (kg)</label>
              <input
                type="number"
                min="30"
                max="200"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Clinical Vitals */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-cyan-700 uppercase tracking-wider">2. Clinical Vitals & Lab Biomarkers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-slate-600 mb-1">Systolic BP (mmHg)</label>
              <input
                type="number"
                min="80"
                max="220"
                value={form.systolicBp}
                onChange={(e) => setForm({ ...form, systolicBp: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Diastolic BP (mmHg)</label>
              <input
                type="number"
                min="50"
                max="140"
                value={form.diastolicBp}
                onChange={(e) => setForm({ ...form, diastolicBp: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Fasting Glucose (mg/dL)</label>
              <input
                type="number"
                min="60"
                max="300"
                value={form.glucose}
                onChange={(e) => setForm({ ...form, glucose: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Total Cholesterol (mg/dL)</label>
              <input
                type="number"
                min="100"
                max="400"
                value={form.cholesterol}
                onChange={(e) => setForm({ ...form, cholesterol: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Lifestyle Behaviors */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-cyan-700 uppercase tracking-wider">3. Lifestyle & Behavioral Factors</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-600 mb-1">Smoking History</label>
              <select
                value={form.smoking}
                onChange={(e) => setForm({ ...form, smoking: e.target.value as any })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              >
                <option value="never">Never Smoked</option>
                <option value="former">Former Smoker</option>
                <option value="current">Current Smoker</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Alcohol Consumption</label>
              <select
                value={form.alcohol}
                onChange={(e) => setForm({ ...form, alcohol: e.target.value as any })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              >
                <option value="none">None / Rare</option>
                <option value="moderate">Moderate (&lt; 2 drinks/day)</option>
                <option value="heavy">Heavy (&ge; 2 drinks/day)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-600 mb-1">Physical Exercise (Hours/Week)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="20"
                value={form.exerciseHours}
                onChange={(e) => setForm({ ...form, exerciseHours: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Family Predisposition */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-cyan-700 uppercase tracking-wider">4. Genetic / Family History</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <label className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer text-xs text-slate-800">
              <input
                type="checkbox"
                checked={form.familyHistoryHeart}
                onChange={(e) => setForm({ ...form, familyHistoryHeart: e.target.checked })}
                className="rounded text-cyan-600 focus:ring-0"
              />
              Heart Disease
            </label>

            <label className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer text-xs text-slate-800">
              <input
                type="checkbox"
                checked={form.familyHistoryDiabetes}
                onChange={(e) => setForm({ ...form, familyHistoryDiabetes: e.target.checked })}
                className="rounded text-cyan-600 focus:ring-0"
              />
              Diabetes
            </label>

            <label className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer text-xs text-slate-800">
              <input
                type="checkbox"
                checked={form.familyHistoryStroke}
                onChange={(e) => setForm({ ...form, familyHistoryStroke: e.target.checked })}
                className="rounded text-cyan-600 focus:ring-0"
              />
              Stroke
            </label>

            <label className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer text-xs text-slate-800">
              <input
                type="checkbox"
                checked={form.familyHistoryHypertension}
                onChange={(e) => setForm({ ...form, familyHistoryHypertension: e.target.checked })}
                className="rounded text-cyan-600 focus:ring-0"
              />
              Hypertension
            </label>

            <label className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer text-xs text-slate-800">
              <input
                type="checkbox"
                checked={form.familyHistoryKidney || false}
                onChange={(e) => setForm({ ...form, familyHistoryKidney: e.target.checked })}
                className="rounded text-cyan-600 focus:ring-0"
              />
              Kidney Disease
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-sm tracking-wide shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Calculating Health Risk Assessment...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Calculate Health Risk & Generate Clinical Report
            </>
          )}
        </button>
      </form>
    </div>
  );
};
