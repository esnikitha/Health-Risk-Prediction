import React, { useState, useEffect } from 'react';
import { PredictionResult } from '../types.js';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { downloadPDFReport } from './PDFReportGenerator.js';
import { History, TrendingUp, Calendar, ChevronRight, FileText, Send, Check, Mail } from 'lucide-react';

interface HistoryAndTrendsProps {
  onSelectPrediction: (pred: PredictionResult) => void;
}

export const HistoryAndTrends: React.FC<HistoryAndTrendsProps> = ({ onSelectPrediction }) => {
  const [history, setHistory] = useState<PredictionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [emailInputs, setEmailInputs] = useState<Record<string, string>>({});
  const [emailSentStatus, setEmailSentStatus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/history');
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error('Failed to fetch prediction history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmailForRecord = async (e: React.FormEvent, predId: string) => {
    e.preventDefault();
    const email = emailInputs[predId];
    if (!email) return;

    try {
      await fetch('/api/email-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, predictionId: predId })
      });
      setEmailSentStatus((prev) => ({ ...prev, [predId]: true }));
    } catch (err) {
      console.error('Failed to email report:', err);
    }
  };

  // Prepare Recharts timeline data sorted chronologically
  const timelineData = [...history]
    .reverse()
    .map((p, idx) => ({
      index: idx + 1,
      date: new Date(p.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      RiskScore: p.riskPercentage,
      SystolicBP: p.inputs.systolicBp,
      Glucose: p.inputs.glucose,
      BMI: p.bmi,
      Condition: p.diseaseType.replace('_', ' ')
    }));

  return (
    <div className="space-y-6">
      {/* Risk Progression Timeline Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-600" />
              Longitudinal Health Risk & Biomarker Progression
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Historical tracking of risk probability (%) and vital biomarkers over time.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={() => {
                  const headers = ['ID', 'Timestamp', 'Disease', 'Model', 'RiskPercentage', 'RiskCategory', 'SystolicBP', 'Glucose', 'BMI'];
                  const rows = history.map(h => [
                    h.id,
                    h.timestamp,
                    h.diseaseType,
                    h.modelUsed,
                    h.riskPercentage,
                    h.riskCategory,
                    h.inputs.systolicBp,
                    h.inputs.glucose,
                    h.bmi
                  ]);
                  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
                  const encodedUri = encodeURI(csvContent);
                  const link = document.createElement('a');
                  link.setAttribute('href', encodedUri);
                  link.setAttribute('download', `health_risk_history_${Date.now()}.csv`);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-3 py-1 text-xs font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-1 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-600" />
                Export CSV
              </button>
            )}
            <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-lg border border-cyan-200">
              {history.length} Saved Evaluations
            </span>
          </div>
        </div>

        {timelineData.length > 0 ? (
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="RiskScore" stroke="#0284c7" strokeWidth={3} fillOpacity={1} fill="url(#riskColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400 text-sm">
            No prediction history recorded yet. Perform a risk assessment to populate longitudinal trends.
          </div>
        )}
      </div>

      {/* History Log Table with Direct PDF & Email Access */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-indigo-600" />
          Saved Health Evaluation Records & Reports
        </h3>

        {history.length > 0 ? (
          <div className="space-y-4">
            {history.map((pred) => {
              const isHigh = pred.riskCategory === 'High Risk';
              const isMed = pred.riskCategory === 'Medium Risk';

              return (
                <div
                  key={pred.id}
                  className="p-5 rounded-xl bg-slate-50/70 border border-slate-200 hover:border-slate-300 transition space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                          isHigh
                            ? 'bg-red-50 text-red-600 border border-red-200'
                            : isMed
                            ? 'bg-amber-50 text-amber-600 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                        }`}
                      >
                        {pred.riskPercentage}%
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm uppercase">
                            {pred.diseaseType.replace('_', ' ')}
                          </span>
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white text-cyan-700 border border-slate-200">
                            {pred.riskCategory}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(pred.timestamp).toLocaleString()}
                          </span>
                          <span>• Systolic/Diastolic BP: {pred.inputs.systolicBp}/{pred.inputs.diastolicBp} mmHg</span>
                          <span>• Fasting Glucose: {pred.inputs.glucose} mg/dL</span>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectPrediction(pred)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-cyan-700 hover:bg-slate-100 transition flex items-center gap-1 self-start sm:self-center cursor-pointer shadow-2xs"
                    >
                      View Report Summary
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Direct PDF or Email End Report Actions */}
                  <div className="pt-3 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">Report Export:</span>
                      <button
                        onClick={() => downloadPDFReport(pred)}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Download PDF
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => handleSendEmailForRecord(e, pred.id)}
                      className="flex items-center gap-2 min-w-[240px] flex-1 sm:flex-none"
                    >
                      <div className="relative flex-1">
                        <Mail className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5" />
                        <input
                          type="email"
                          required
                          placeholder="Email this report..."
                          value={emailInputs[pred.id] || ''}
                          onChange={(e) => setEmailInputs({ ...emailInputs, [pred.id]: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-2 py-1.5 text-xs text-slate-800 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        {emailSentStatus[pred.id] ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            Sent
                          </>
                        ) : (
                          <>
                            <Send className="w-3 h-3" />
                            Email
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 text-xs">
            Log empty. Run a prediction from the Health Risk Assessor tab.
          </div>
        )}
      </div>
    </div>
  );
};
