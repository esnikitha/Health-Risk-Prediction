import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const BMICalculator: React.FC = () => {
  const [heightCm, setHeightCm] = useState<number>(172);
  const [weightKg, setWeightKg] = useState<number>(75);

  const heightM = heightCm / 100;
  const bmi = heightM > 0 ? Number((weightKg / (heightM * heightM)).toFixed(1)) : 0;

  // Ideal weight range for height (BMI 18.5 - 24.9)
  const minIdealWeight = heightM > 0 ? Number((18.5 * heightM * heightM).toFixed(1)) : 0;
  const maxIdealWeight = heightM > 0 ? Number((24.9 * heightM * heightM).toFixed(1)) : 0;

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' };
    if (val < 25) return { label: 'Normal weight', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (val < 30) return { label: 'Overweight', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200' };
    return { label: 'Obesity', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const cat = getBmiCategory(bmi);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-cyan-600" />
            Interactive BMI & Weight Metrics Calculator
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Calculate Body Mass Index (BMI) and determine healthy weight ranges according to WHO medical standards.
          </p>
        </div>
        <div className={`px-4 py-1.5 rounded-full border text-xs font-bold ${cat.bg} ${cat.color} ${cat.border}`}>
          {cat.label.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-xs text-slate-700 font-semibold mb-2">
              <span>Height</span>
              <span className="text-cyan-700 font-mono text-sm">{heightCm} cm</span>
            </div>
            <input
              type="range"
              min="130"
              max="220"
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-700 font-semibold mb-2">
              <span>Weight</span>
              <span className="text-cyan-700 font-mono text-sm">{weightKg} kg</span>
            </div>
            <input
              type="range"
              min="35"
              max="160"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-500">Optimal Healthy Weight Range:</span>
              <span className="font-bold text-emerald-700">{minIdealWeight} kg – {maxIdealWeight} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">BMI Scale Range:</span>
              <span className="font-mono text-slate-800">18.5 – 24.9 kg/m²</span>
            </div>
          </div>
        </div>

        {/* BMI Meter Display */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Your Calculated BMI</div>
          <div className="text-5xl font-extrabold text-slate-900 tracking-tight my-2 font-mono">
            {bmi}
          </div>
          <div className="text-xs text-slate-500 mb-4">kg / m²</div>

          {/* WHO Category Bar */}
          <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden flex relative mb-2">
            <div className="w-[18.5%] bg-amber-400 opacity-80 h-full" title="Underweight (<18.5)" />
            <div className="w-[25%] bg-emerald-500 h-full" title="Normal (18.5-24.9)" />
            <div className="w-[20%] bg-orange-400 opacity-90 h-full" title="Overweight (25-29.9)" />
            <div className="w-[36.5%] bg-red-500 h-full" title="Obese (≥30)" />
          </div>

          <div className="flex justify-between w-full text-[10px] text-slate-500 font-mono px-1">
            <span>15</span>
            <span>18.5</span>
            <span>25.0</span>
            <span>30.0</span>
            <span>40+</span>
          </div>
        </div>
      </div>
    </div>
  );
};
