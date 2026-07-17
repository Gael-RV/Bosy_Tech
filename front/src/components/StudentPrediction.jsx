import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, User } from 'lucide-react';

const StudentPrediction = ({ data }) => {
  if (!data || !data.prediction) return null;

  const chartData = data.prediction.map(p => ({
    semaine: `S${p.semaine}`,
    note: p.moyenne_predite
  }));

  const lastPrediction = data.prediction[data.prediction.length - 1];
  const trend = lastPrediction.moyenne_predite > data.moyenne_actuelle ? 'up' : 'down';
  const diff = Math.abs(lastPrediction.moyenne_predite - data.moyenne_actuelle).toFixed(2);

  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-indigo-200 transition-colors">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
          <User className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900">
            {data.student?.prenom} {data.student?.nom}
          </p>
          <p className="text-sm text-gray-500">{data.student?.email}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500">Moyenne actuelle</p>
          <p className="text-lg font-bold text-gray-900">{data.moyenne_actuelle.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Prédiction finale</p>
          <p className="text-lg font-bold text-gray-900">{lastPrediction.moyenne_predite.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Tendance</p>
          <div className={`flex items-center ${
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1" />
            )}
            <span className="text-sm font-semibold">{diff} pts</span>
          </div>
        </div>
      </div>

      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="semaine" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 20]} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="note" 
              stroke="#6366f1" 
              strokeWidth={2}
              dot={{ fill: '#6366f1', r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-400 text-center mt-2">Évolution sur 6 semaines</p>
    </div>
  );
};

export default StudentPrediction;