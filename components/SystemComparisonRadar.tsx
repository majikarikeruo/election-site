'use client';

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';
import { ElectoralSystem, comparisonAxes } from '@/lib/electoral-systems';

interface SystemComparisonRadarProps {
  systems: ElectoralSystem[];
}

export function SystemComparisonRadar({ systems }: SystemComparisonRadarProps) {
  // レーダーチャート用のデータを作成
  const radarData = comparisonAxes.map(axis => {
    const dataPoint: any = {
      dimension: axis.name,
      fullMark: 10
    };

    systems.forEach(system => {
      dataPoint[system.name] = axis.getValue(system);
    });

    return dataPoint;
  });

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
        選挙制度の特性比較
      </h3>
      <p className="text-center text-gray-600 mb-6">
        各制度の特性を5つの軸で比較（10点満点）
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={radarData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="dimension" />
          <PolarRadiusAxis angle={90} domain={[0, 10]} />
          {systems.map((system, index) => (
            <Radar
              key={system.id}
              name={system.name}
              dataKey={system.name}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.2}
            />
          ))}
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
        {comparisonAxes.map((axis, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-3">
            <p className="font-semibold text-gray-800">{axis.name}</p>
            <p className="text-gray-600 text-xs">{axis.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
