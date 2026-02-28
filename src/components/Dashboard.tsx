import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, LineChart, Line } from 'recharts';
import { StudentData, PredictionResult } from '../types';

interface DashboardProps {
  data: StudentData;
  result: PredictionResult | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, result }) => {
  // Mock data for charts based on current input
  const studyHoursData = [
    { name: 'Low', hours: 5, grade: 'C' },
    { name: 'Medium', hours: 15, grade: 'B' },
    { name: 'Current', hours: data.hoursStudied, grade: result?.predictedGrade || '?' },
    { name: 'High', hours: 30, grade: 'A' },
    { name: 'Exceptional', hours: 45, grade: 'A+' },
  ];

  const attendanceData = [
    { name: '0-20%', impact: -30 },
    { name: '20-40%', impact: -15 },
    { name: '40-60%', impact: 0 },
    { name: '60-80%', impact: 15 },
    { name: '80-100%', impact: 30 },
  ];

  const probability = result?.probabilityOfPassing || 0;
  const strokeDasharray = `${(probability / 100) * 251.2} 251.2`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Probability Gauge */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col items-center justify-center">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Passing Probability</h3>
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#f4f4f5"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke={probability > 70 ? '#10b981' : probability > 40 ? '#f59e0b' : '#ef4444'}
              strokeWidth="10"
              strokeDasharray={strokeDasharray}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
            <span className="text-4xl font-bold text-zinc-900">{probability}%</span>
            <span className="text-xs text-zinc-500 font-medium">Success Rate</span>
          </div>
        </div>
      </div>

      {/* Study Hours vs Grade */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 h-[300px]">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Study Hours Impact</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={studyHoursData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <Tooltip
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
              {studyHoursData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.name === 'Current' ? '#4f46e5' : '#e2e8f0'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Attendance Impact */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 h-[300px] md:col-span-2">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Attendance Impact Trend</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Line
              type="monotone"
              dataKey="impact"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
