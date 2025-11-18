'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SimulationResult } from '@/lib/types';

interface PieChartComparisonProps {
  result: SimulationResult;
  partyColors: Map<string, string>;
}

export function PieChartComparison({ result, partyColors }: PieChartComparisonProps) {
  const data = result.partySeats
    .filter(p => p.seats > 0)
    .map(p => ({
      name: p.partyName,
      value: p.seats,
      color: partyColors.get(p.partyId) || '#999999'
    }));

  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
        {result.systemName}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(1)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">総議席数</p>
            <p className="text-2xl font-bold text-gray-900">{result.totalSeats}</p>
          </div>
          <div>
            <p className="text-gray-600">ガラハー指数</p>
            <p className="text-2xl font-bold text-blue-600">{result.disproportionality.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
