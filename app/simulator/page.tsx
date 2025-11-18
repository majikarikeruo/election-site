'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { electoralSystems } from '@/lib/electoral-systems';
import { election2021LowerHouse, actual2021Results } from '@/lib/data/election-2021-lower-house';
import { election2021UpperHouse } from '@/lib/data/election-2021-upper-house';
import { compareElectoralSystems } from '@/lib/simulation-engine';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { PieChartComparison } from '@/components/PieChartComparison';

export default function SimulatorPage() {
  const [selectedElection, setSelectedElection] = useState<'lower' | 'upper'>('lower');
  const [selectedSystems, setSelectedSystems] = useState<string[]>(['uk-fptp', 'netherlands-pr', 'germany-mmp']);

  const electionData = selectedElection === 'lower' ? election2021LowerHouse : election2021UpperHouse;

  // シミュレーション結果を計算
  const simulationResults = useMemo(() => {
    const systems = electoralSystems.filter(s => selectedSystems.includes(s.id));
    return compareElectoralSystems(electionData, systems);
  }, [selectedElection, selectedSystems]);

  // グラフ用のデータを作成
  const chartData = useMemo(() => {
    const parties = electionData.parties;
    return parties.map(party => {
      const data: any = {
        name: party.shortName,
        color: party.color,
        得票率: ((party.totalVotes / electionData.totalVotes) * 100).toFixed(1)
      };

      simulationResults.forEach(result => {
        const partyResult = result.partySeats.find(p => p.partyId === party.id);
        data[result.systemName] = partyResult ? partyResult.seats : 0;
      });

      // 実際の結果も追加（衆議院の場合）
      if (selectedElection === 'lower') {
        data['実際の結果'] = (actual2021Results as any)[party.id] || 0;
      }

      return data;
    });
  }, [simulationResults, selectedElection]);

  // 政党カラーマップ
  const partyColors = useMemo(() => {
    const colorMap = new Map<string, string>();
    electionData.parties.forEach(party => {
      colorMap.set(party.id, party.color);
    });
    return colorMap;
  }, [electionData]);

  const toggleSystem = (systemId: string) => {
    if (selectedSystems.includes(systemId)) {
      if (selectedSystems.length > 1) {
        setSelectedSystems(selectedSystems.filter(id => id !== systemId));
      }
    } else {
      setSelectedSystems([...selectedSystems, systemId]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ヘッダー */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-900 hover:text-blue-700 transition-colors">
              世界の選挙制度比較
            </Link>
            <div className="flex gap-6">
              <Link href="/systems" className="text-gray-700 hover:text-blue-600 transition-colors">
                選挙制度一覧
              </Link>
              <Link href="/simulator" className="text-blue-600 font-semibold">
                シミュレーター
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* パンくずリスト */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            ホームに戻る
          </Link>
        </div>

        {/* タイトル */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">選挙制度シミュレーター</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            日本の選挙データに世界各国の選挙制度を適用し、結果がどう変わるかシミュレーションします。
          </p>
        </div>

        {/* 選挙選択 */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">対象選挙を選択</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setSelectedElection('lower')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                selectedElection === 'lower'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              2021年衆議院選挙（465議席）
            </button>
            <button
              onClick={() => setSelectedElection('upper')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                selectedElection === 'upper'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              2021年参議院選挙（124議席）
            </button>
          </div>
        </div>

        {/* 選挙制度選択 */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            比較する選挙制度を選択（最小1つ、複数選択可）
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {electoralSystems.map(system => (
              <button
                key={system.id}
                onClick={() => toggleSystem(system.id)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedSystems.includes(system.id)
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="font-semibold text-gray-900">{system.name}</div>
                <div className="text-sm text-gray-600">{system.nameEn}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {system.countries.slice(0, 2).join('、')}
                  {system.countries.length > 2 && ' など'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 結果表示 */}
        <div className="bg-white rounded-xl p-8 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">シミュレーション結果</h2>

          {/* グラフ */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">議席数の比較</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                {selectedElection === 'lower' && (
                  <Bar dataKey="実際の結果" fill="#6366f1" />
                )}
                {simulationResults.map((result, index) => (
                  <Bar
                    key={result.systemId}
                    dataKey={result.systemName}
                    fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][index % 5]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 政党別グラフ */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">政党別の議席数</h3>
            <div className="space-y-4">
              {chartData.map((party) => (
                <div key={party.name} className="border-b pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: party.color }}
                      ></div>
                      <span className="font-semibold text-gray-900">{party.name}</span>
                      <span className="text-sm text-gray-600">（得票率: {party.得票率}%）</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    {selectedElection === 'lower' && (
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="text-gray-600">実際の結果</div>
                        <div className="font-bold text-lg">{party['実際の結果']}議席</div>
                      </div>
                    )}
                    {simulationResults.map(result => (
                      <div key={result.systemId} className="bg-gray-50 p-2 rounded">
                        <div className="text-gray-600 truncate" title={result.systemName}>
                          {result.systemName}
                        </div>
                        <div className="font-bold text-lg">{party[result.systemName]}議席</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 円グラフ比較 */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">議席配分の円グラフ</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {simulationResults.map(result => (
                <PieChartComparison
                  key={result.systemId}
                  result={result}
                  partyColors={partyColors}
                />
              ))}
            </div>
          </div>

          {/* 分析指標 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">比例性・多党制の指標</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {simulationResults.map(result => (
                <div key={result.systemId} className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">{result.systemName}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">ガラハー指数（比例性）:</span>
                      <span className="font-semibold">{result.disproportionality.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">有効政党数:</span>
                      <span className="font-semibold">{result.effectiveNumberOfParties.toFixed(2)}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      ガラハー指数が低いほど比例的。有効政党数が多いほど多党制。
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 解説 */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">結果の見方</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">ガラハー指数とは？</h3>
              <p>
                得票率と議席率のズレを測る指標です。0に近いほど比例的で、値が大きいほど得票と議席の乖離が大きいことを示します。
                一般的に、5以下なら比例的、10以上なら非比例的とされます。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">有効政党数とは？</h3>
              <p>
                議席の分散度を示す指標です。2に近いと二大政党制、3以上だと多党制の傾向があります。
                小選挙区制は2に、比例代表制は3以上になりやすい特徴があります。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">注意事項</h3>
              <p className="text-sm">
                このシミュレーションは簡易的なものです。実際の選挙では、制度によって政党の戦略や有権者の投票行動が変化するため、
                単純に制度を当てはめただけの結果とは異なる可能性があります。
                また、一部の制度（STV、選択投票など）は選好順位データが必要なため、小選挙区制として簡易計算しています。
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* フッター */}
      <footer className="border-t bg-gray-50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            世界の選挙制度比較 - 選挙制度について学び、理解を深めるためのサイト
          </p>
          <p className="text-center text-sm text-gray-500 mt-2">
            データ出典: 総務省「第49回衆議院議員総選挙・第26回参議院議員通常選挙」
          </p>
        </div>
      </footer>
    </div>
  );
}
