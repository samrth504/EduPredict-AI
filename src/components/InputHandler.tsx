import React from 'react';
import { StudentData } from '../types';
import { BookOpen, Calendar, CheckSquare, Moon, GraduationCap } from 'lucide-react';

interface InputHandlerProps {
  data: StudentData;
  onChange: (data: StudentData) => void;
  onPredict: () => void;
  loading: boolean;
}

export const InputHandler: React.FC<InputHandlerProps> = ({ data, onChange, onPredict, loading }) => {
  const handleChange = (field: keyof StudentData, value: number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 space-y-6">
      <h2 className="text-xl font-semibold text-zinc-900 flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-indigo-600" />
        Student Data Input
      </h2>
      
      <div className="space-y-4">
        {/* Hours Studied */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Hours Studied per Week
            </label>
            <span className="text-sm font-mono text-indigo-600 font-bold">{data.hoursStudied}h</span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            step="1"
            value={data.hoursStudied}
            onChange={(e) => handleChange('hoursStudied', parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Attendance Rate */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Attendance Rate (%)
            </label>
            <span className="text-sm font-mono text-indigo-600 font-bold">{data.attendanceRate}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={data.attendanceRate}
            onChange={(e) => handleChange('attendanceRate', parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Assignments Completed */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
              <CheckSquare className="w-4 h-4" />
              Assignments Completed (%)
            </label>
            <span className="text-sm font-mono text-indigo-600 font-bold">{data.assignmentsCompleted}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={data.assignmentsCompleted}
            onChange={(e) => handleChange('assignmentsCompleted', parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Sleep Hours */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
              <Moon className="w-4 h-4" />
              Avg. Sleep Hours per Night
            </label>
            <span className="text-sm font-mono text-indigo-600 font-bold">{data.sleepHours}h</span>
          </div>
          <input
            type="range"
            min="0"
            max="12"
            step="0.5"
            value={data.sleepHours}
            onChange={(e) => handleChange('sleepHours', parseFloat(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Previous GPA */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Previous GPA (0–10 scale)
            </label>
            <span className="text-sm font-mono text-indigo-600 font-bold">{data.previousGpa.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.01"
            value={data.previousGpa}
            onChange={(e) => handleChange('previousGpa', parseFloat(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      <button
        onClick={onPredict}
        disabled={loading}
        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing...
          </>
        ) : (
          'Predict Performance'
        )}
      </button>
    </div>
  );
};
