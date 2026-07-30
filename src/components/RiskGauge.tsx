import React from 'react';
import { motion } from 'motion/react';

interface RiskGaugeProps {
  score: number; // 0 to 100
  category: 'Low Risk' | 'Medium Risk' | 'High Risk';
  title?: string;
  size?: number;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ score, category, title = 'Disease Risk Score', size = 260 }) => {
  // Semi-circle gauge calculations
  const radius = 85;
  const cx = 130;
  const cy = 130;

  // Score to angle: 0% -> -180 deg (or 180 in standard polar), 100% -> 0 deg
  const angleDeg = -180 + (score / 100) * 180;
  const angleRad = (angleDeg * Math.PI) / 180;

  // Needle tip position
  const needleLen = 65;
  const nx = cx + needleLen * Math.cos(angleRad);
  const ny = cy + needleLen * Math.sin(angleRad);

  const getCategoryColor = () => {
    if (category === 'High Risk') return { text: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    if (category === 'Medium Risk') return { text: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
    return { text: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
  };

  const style = getCategoryColor();

  return (
    <div className="flex flex-col items-center justify-center p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">{title}</h3>

      <div className="relative flex items-center justify-center">
        <svg width={size} height={size * 0.65} viewBox="0 0 260 160" className="overflow-visible">
          {/* Background Arc - Low Risk (Green: 0-30%) */}
          <path
            d="M 25 130 A 105 105 0 0 1 83 48"
            fill="none"
            stroke="#10b981"
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Background Arc - Medium Risk (Yellow: 30-60%) */}
          <path
            d="M 88 43 A 105 105 0 0 1 172 43"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="18"
            opacity="0.9"
          />
          {/* Background Arc - High Risk (Red: 60-100%) */}
          <path
            d="M 177 48 A 105 105 0 0 1 235 130"
            fill="none"
            stroke="#ef4444"
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Tick Marks */}
          <text x="20" y="152" fill="#64748b" fontSize="10" fontWeight="bold">0%</text>
          <text x="75" y="28" fill="#64748b" fontSize="10" fontWeight="bold">30%</text>
          <text x="170" y="28" fill="#64748b" fontSize="10" fontWeight="bold">60%</text>
          <text x="228" y="152" fill="#64748b" fontSize="10" fontWeight="bold">100%</text>

          {/* Animated Needle */}
          <motion.g
            initial={{ rotate: -180 }}
            animate={{ rotate: angleDeg }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            style={{ transformOrigin: '130px 130px' }}
          >
            <line
              x1="130"
              y1="130"
              x2="130"
              y2="55"
              stroke="#0f172a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="130" cy="130" r="8" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
          </motion.g>
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute bottom-2 flex flex-col items-center">
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            {score}%
          </motion.span>
        </div>
      </div>

      {/* Category Pill */}
      <div className={`mt-3 px-4 py-1.5 rounded-full border text-xs font-bold ${style.bg} ${style.text} ${style.border}`}>
        {category.toUpperCase()}
      </div>
    </div>
  );
};
