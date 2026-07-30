import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.js';
import { Sidebar, NavTab } from './components/Sidebar.js';
import { HealthForm } from './components/HealthForm.js';
import { PredictionResultCard } from './components/PredictionResultCard.js';
import { HistoryAndTrends } from './components/HistoryAndTrends.js';
import { BMICalculator } from './components/BMICalculator.js';
import { AuthModal } from './components/AuthModal.js';
import { PredictionResult, HealthProfileInput, DiseaseType, ModelType, User } from './types.js';
import { Activity, HeartPulse, ArrowRight, Stethoscope, FileText, Mail, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Auto-fetch user if token exists
  useEffect(() => {
    const token = localStorage.getItem('health_auth_token');
    if (token) {
      fetch('/api/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.user) setUser(data.user);
        })
        .catch((err) => console.error(err));
    }
  }, []);

  const handlePredict = async (input: HealthProfileInput, diseaseType: DiseaseType, modelUsed: ModelType) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('health_auth_token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/predict', {
        method: 'POST',
        headers,
        body: JSON.stringify({ input, diseaseType, modelUsed })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Prediction failed');

      setPrediction(data);
      setActiveTab('assessor');
    } catch (err) {
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('health_auth_token');
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <Navbar
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row min-h-[calc(100vh-65px)]">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {/* DASHBOARD OVERVIEW TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Hero Callout */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30 mb-3 inline-block">
                    Clinical Health Intelligence
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                    Personalized Chronic Health Risk Prediction System
                  </h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Assess chronic disease risk factors for Heart Disease, Diabetes, Stroke, and Hypertension with instant clinical recommendations, downloadable PDF reports, and email exports.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('assessor')}
                      className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs tracking-wide transition flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <Stethoscope className="w-4 h-4" />
                      Start Risk Assessment
                    </button>
                    <button
                      onClick={() => setActiveTab('history')}
                      className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition flex items-center gap-2 cursor-pointer"
                    >
                      <Activity className="w-4 h-4 text-cyan-400" />
                      View Health History & Trends
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI Feature Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
                    <span>Clinical Risk Conditions</span>
                    <HeartPulse className="w-4 h-4 text-rose-500" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">4 Categories</div>
                  <div className="text-[11px] text-cyan-700 mt-1 font-medium">Heart, Diabetes, Stroke, BP</div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
                    <span>PDF Health Reports</span>
                    <FileText className="w-4 h-4 text-cyan-600" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">Instant Export</div>
                  <div className="text-[11px] text-emerald-600 mt-1 font-medium">Downloadable Diagnostic PDFs</div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
                    <span>Email Distribution</span>
                    <Mail className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">Email Option</div>
                  <div className="text-[11px] text-indigo-600 mt-1 font-medium">Direct Report Delivery</div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
                    <span>WHO Body Metrics</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">BMI Scale</div>
                  <div className="text-[11px] text-emerald-600 mt-1 font-medium">Ideal Weight Calculations</div>
                </div>
              </div>

              {/* Latest Prediction or Quick Start */}
              {prediction ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">Latest Health Risk Assessment Result</h3>
                    <button
                      onClick={() => setActiveTab('assessor')}
                      className="text-xs text-cyan-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Run New Assessment <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <PredictionResultCard prediction={prediction} />
                </div>
              ) : (
                <HealthForm onSubmit={handlePredict} loading={loading} />
              )}
            </div>
          )}

          {/* HEALTH RISK ASSESSOR TAB */}
          {activeTab === 'assessor' && (
            <div className="space-y-6">
              <HealthForm onSubmit={handlePredict} loading={loading} />
              {prediction && (
                <div className="mt-8 pt-8 border-t border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Assessment Summary & End Report</h3>
                  <PredictionResultCard prediction={prediction} />
                </div>
              )}
            </div>
          )}

          {/* HISTORY & TRENDS TAB */}
          {activeTab === 'history' && (
            <HistoryAndTrends
              onSelectPrediction={(pred) => {
                setPrediction(pred);
                setActiveTab('assessor');
              }}
            />
          )}

          {/* BMI CALCULATOR TAB */}
          {activeTab === 'calculator' && <BMICalculator />}
        </main>
      </div>

      <footer className="bg-white border-t border-slate-200 py-6 px-4 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p className="text-xs font-semibold text-slate-800">
              Personalized Health Risk Prediction System
            </p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-3xl leading-relaxed">
              <strong className="text-amber-700 font-bold">Medical Disclaimer:</strong> This application is intended for educational and research purposes only. It should not be used for medical diagnosis or treatment decisions. Always consult a qualified healthcare professional.
            </p>
          </div>
          <div className="text-[11px] text-slate-400 font-mono shrink-0">
            © 2026 Health AI Risk Engine
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(u) => setUser(u)}
      />
    </div>
  );
}
