import React from 'react';
import { PredictionResult } from '../types';
import Markdown from 'react-markdown';
import { AlertCircle, CheckCircle2, Info, Lightbulb } from 'lucide-react';

interface PredictionSummaryProps {
  result: PredictionResult;
}

export const PredictionSummary: React.FC<PredictionSummaryProps> = ({ result }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'High': return 'text-rose-600 bg-rose-50 border-rose-100';
      default: return 'text-zinc-600 bg-zinc-50 border-zinc-100';
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-100 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Academic Performance Prediction</h2>
          <p className="text-sm text-zinc-500 mt-1">AI-generated analysis based on current habits</p>
        </div>
        <div className={`px-4 py-2 rounded-full border text-sm font-bold flex items-center gap-2 ${getRiskColor(result.riskLevel)}`}>
          <AlertCircle className="w-4 h-4" />
          {result.riskLevel} Risk
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 flex flex-col items-center text-center">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Predicted Grade</span>
          <span className="text-4xl font-black text-indigo-600">{result.predictedGrade}</span>
        </div>
        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 flex flex-col items-center text-center">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Success Probability</span>
          <span className="text-4xl font-black text-emerald-600">{result.probabilityOfPassing}%</span>
        </div>
        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 flex flex-col items-center text-center">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Risk Assessment</span>
          <span className={`text-4xl font-black ${result.riskLevel === 'Low' ? 'text-emerald-600' : result.riskLevel === 'Medium' ? 'text-amber-600' : 'text-rose-600'}`}>
            {result.riskLevel}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
          <Info className="w-5 h-5 text-indigo-600" />
          Key Influencing Factors
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.keyFactors.map((factor, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-indigo-50/50 rounded-lg border border-indigo-100/50">
              <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
              <span className="text-sm text-zinc-700 font-medium">{factor}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          AI Reasoning & Suggestions
        </h3>
        <div className="prose prose-zinc prose-sm max-w-none bg-zinc-50 p-5 rounded-xl border border-zinc-100">
          <Markdown>{result.explanation}</Markdown>
        </div>
      </div>
    </div>
  );
};
