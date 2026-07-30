import React, { useState } from 'react';
import { PredictionResult } from '../types.js';
import { RiskGauge } from './RiskGauge.js';
import { downloadPDFReport } from './PDFReportGenerator.js';
import { FileText, Send, CheckSquare, Square, Bot, HeartPulse, Check, Mail } from 'lucide-react';

interface PredictionResultCardProps {
  prediction: PredictionResult;
}

export const PredictionResultCard: React.FC<PredictionResultCardProps> = ({ prediction }) => {
  const [recommendations, setRecommendations] = useState(prediction.recommendations);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  const toggleCheck = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, completed: !rec.completed } : rec))
    );
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSendingEmail(true);
    try {
      await fetch('/api/email-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, predictionId: prediction.id })
      });
      setEmailSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Risk Gauge Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RiskGauge
          score={prediction.riskPercentage}
          category={prediction.riskCategory}
          title={`${prediction.diseaseType.toUpperCase().replace('_', ' ')} RISK`}
        />

        {/* Prediction Summary & Actions */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
              <span className="text-xs font-mono text-cyan-700 bg-cyan-50 px-3 py-1 rounded-lg border border-cyan-200">
                Algorithm: {prediction.modelUsed.toUpperCase()}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Confidence: {(prediction.modelConfidence * 100).toFixed(0)}% | BMI: {prediction.bmi} ({prediction.bmiCategory})
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2">Diagnostic Summary</h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              {prediction.explanationSummary}
            </p>

            {/* AI Clinical Narrative */}
            {prediction.aiNarrative && (
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-cyan-50 via-sky-50 to-indigo-50 border border-cyan-200">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-800 uppercase tracking-wider mb-1.5">
                  <Bot className="w-4 h-4 text-cyan-600" />
                  Clinical AI Assistant Synthesis
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{prediction.aiNarrative}"
                </p>
              </div>
            )}
          </div>

          {/* End Reports Export Options Section */}
          <div className="pt-6 border-t border-slate-100 mt-6 space-y-3">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-600" />
              Health Report Export & Sharing Options
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => downloadPDFReport(prediction)}
                className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Download PDF Report
              </button>

              {/* Email Dispatch Form */}
              <form onSubmit={handleSendEmail} className="flex items-center gap-2 flex-1 min-w-[260px]">
                <div className="relative flex-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    placeholder="Send health report to email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-800 focus:border-cyan-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sendingEmail || emailSent}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {emailSent ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Email Report
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Explainable AI (SHAP Feature Attribution Breakdown) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Bot className="w-5 h-5 text-cyan-600" />
              Explainable AI: SHAP Feature Attribution Breakdown
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Quantitative contribution of each vital factor to the final prediction score.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-lg border border-cyan-200">
            SHAP Engine v2.1
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prediction.shapValues.map((shap) => {
            const isIncrease = shap.impact === 'increases_risk';
            const isDecrease = shap.impact === 'decreases_risk';

            return (
              <div
                key={shap.feature}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">{shap.label}</span>
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                      isIncrease
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : isDecrease
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {isIncrease ? `+${shap.shapValue}% Risk` : `${shap.shapValue}% Risk`}
                  </span>
                </div>

                <div className="text-xs text-slate-600 font-medium">
                  Recorded Level: <strong className="text-slate-900">{shap.value}</strong>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed italic bg-white p-2.5 rounded-lg border border-slate-100">
                  "{shap.explanation}"
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations Checklist */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-emerald-600" />
            Personalized Clinical Action Plan & Recommendations
          </h3>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
            {recommendations.filter((r) => r.completed).length} of {recommendations.length} completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              onClick={() => toggleCheck(rec.id)}
              className={`p-4 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                rec.completed
                  ? 'bg-emerald-50/50 border-emerald-200 text-slate-500'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-800'
              }`}
            >
              <button className="mt-0.5 text-cyan-600 focus:outline-none">
                {rec.completed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400" />
                )}
              </button>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200">
                    {rec.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                      rec.priority === 'high'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {rec.priority} priority
                  </span>
                </div>
                <h4 className={`text-sm font-bold ${rec.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                  {rec.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{rec.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
