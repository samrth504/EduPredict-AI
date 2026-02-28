import React, { useState } from 'react';
import { StudentData, PredictionResult } from './types';
import { predictPerformance } from './services/predictionEngine';
import { InputHandler } from './components/InputHandler';
import { Dashboard } from './components/Dashboard';
import { PredictionSummary } from './components/PredictionSummary';
import { BrainCircuit, GraduationCap, LayoutDashboard, Settings2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [studentData, setStudentData] = useState<StudentData>({
    hoursStudied: 15,
    attendanceRate: 85,
    assignmentsCompleted: 90,
    sleepHours: 7,
    previousGpa: 7.5,
  });

  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await predictPerformance(studentData);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-zinc-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <BrainCircuit className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">EduPredict AI</h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Performance Predictor</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">Documentation</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">About</a>
            <div className="h-4 w-px bg-zinc-200" />
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-900">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Powered by Gemini
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Settings2 className="w-5 h-5 text-zinc-400" />
              <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Configuration</h2>
            </div>
            <InputHandler 
              data={studentData} 
              onChange={setStudentData} 
              onPredict={handlePredict}
              loading={loading}
            />
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-medium"
              >
                {error}
              </motion.div>
            )}
          </div>

          {/* Right Column: Dashboard & Results */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-2 mb-2">
              <LayoutDashboard className="w-5 h-5 text-zinc-400" />
              <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Analytics Dashboard</h2>
            </div>

            <Dashboard data={studentData} result={prediction} />

            <AnimatePresence mode="wait">
              {prediction ? (
                <motion.div
                  key="prediction-results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <PredictionSummary result={prediction} />
                </motion.div>
              ) : (
                <motion.div 
                  key="empty-state"
                  className="bg-white border-2 border-dashed border-zinc-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-zinc-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900">No Prediction Generated</h3>
                    <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                      Adjust the sliders on the left and click "Predict Performance" to see AI-powered academic insights.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-zinc-200 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} EduPredict AI. For educational purposes only.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-medium text-zinc-400 hover:text-zinc-600">Privacy Policy</a>
            <a href="#" className="text-xs font-medium text-zinc-400 hover:text-zinc-600">Terms of Service</a>
            <a href="#" className="text-xs font-medium text-zinc-400 hover:text-zinc-600">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
