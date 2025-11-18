'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { electoralSystems } from '@/lib/electoral-systems';
import { SystemComparisonRadar } from '@/components/SystemComparisonRadar';

export default function ComparisonPage() {
  const [selectedSystems, setSelectedSystems] = useState<string[]>(['uk-fptp', 'netherlands-pr', 'germany-mmp', 'japan-parallel']);

  const toggleSystem = (systemId: string) => {
    if (selectedSystems.includes(systemId)) {
      if (selectedSystems.length > 2) {
        setSelectedSystems(selectedSystems.filter(id => id !== systemId));
      }
    } else {
      if (selectedSystems.length < 5) {
        setSelectedSystems([...selectedSystems, systemId]);
      }
    }
  };

  const selectedSystemsData = electoralSystems.filter(s => selectedSystems.includes(s.id));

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
              <Link href="/simulator" className="text-gray-700 hover:text-blue-600 transition-colors">
                シミュレーター
              </Link>
              <Link href="/comparison" className="text-blue-600 font-semibold">
                制度比較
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">選挙制度の特性比較</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            複数の選挙制度を選択して、その特性を視覚的に比較できます。
          </p>
        </div>

        {/* 選挙制度選択 */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            比較する選挙制度を選択（2〜5つ）
          </h2>
          <p className="text-gray-600 mb-4">
            現在 {selectedSystems.length}/5 個選択中
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {electoralSystems.map(system => (
              <button
                key={system.id}
                onClick={() => toggleSystem(system.id)}
                disabled={!selectedSystems.includes(system.id) && selectedSystems.length >= 5}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedSystems.includes(system.id)
                    ? 'border-blue-600 bg-blue-50'
                    : selectedSystems.length >= 5
                    ? 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="font-semibold text-gray-900">{system.name}</div>
                <div className="text-sm text-gray-600">{system.nameEn}</div>
              </button>
            ))}
          </div>
        </div>

        {/* レーダーチャート */}
        <div className="mb-8">
          <SystemComparisonRadar systems={selectedSystemsData} />
        </div>

        {/* 詳細比較表 */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">詳細比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">項目</th>
                  {selectedSystemsData.map(system => (
                    <th key={system.id} className="text-left py-3 px-4 font-semibold text-gray-900">
                      {system.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-700">制度タイプ</td>
                  {selectedSystemsData.map(system => (
                    <td key={system.id} className="py-3 px-4 text-gray-600">
                      {system.type === 'fptp' && '小選挙区制'}
                      {system.type === 'pr-list' && '比例代表（拘束）'}
                      {system.type === 'pr-open' && '比例代表（非拘束）'}
                      {system.type === 'parallel' && '並立制'}
                      {system.type === 'mmp' && '併用制'}
                      {system.type === 'two-round' && '二回投票制'}
                      {system.type === 'stv' && '単記移譲式'}
                      {system.type === 'av' && '選択投票'}
                      {system.type === 'sntv' && '単記非移譲式'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-700">議席配分方式</td>
                  {selectedSystemsData.map(system => (
                    <td key={system.id} className="py-3 px-4 text-gray-600">
                      {system.allocationMethod === 'dhondt' && 'ドント式'}
                      {system.allocationMethod === 'sainte-lague' && 'サンラグ式'}
                      {system.allocationMethod === 'modified-sainte-lague' && '修正サンラグ式'}
                      {system.allocationMethod === 'hare' && 'ヘア式'}
                      {system.allocationMethod === 'droop' && 'ドループ式'}
                      {!system.allocationMethod && '—'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-700">阻止条項</td>
                  {selectedSystemsData.map(system => (
                    <td key={system.id} className="py-3 px-4 text-gray-600">
                      {system.threshold && system.threshold > 0 ? `${system.threshold}%` : 'なし'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-700">選挙区定数</td>
                  {selectedSystemsData.map(system => (
                    <td key={system.id} className="py-3 px-4 text-gray-600">
                      {system.districtMagnitude ? `${system.districtMagnitude}名` : '変動'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-700">主な採用国</td>
                  {selectedSystemsData.map(system => (
                    <td key={system.id} className="py-3 px-4 text-gray-600">
                      {system.countries.slice(0, 2).join('、')}
                      {system.countries.length > 2 && ' など'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTAセクション */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            これらの制度で日本の選挙をシミュレーション
          </h3>
          <p className="text-xl mb-8 opacity-90">
            実際の選挙データでどのような違いが出るか試してみましょう
          </p>
          <Link
            href="/simulator"
            className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            シミュレーターを開く
          </Link>
        </div>
      </main>

      {/* フッター */}
      <footer className="border-t bg-gray-50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            世界の選挙制度比較 - 選挙制度について学び、理解を深めるためのサイト
          </p>
        </div>
      </footer>
    </div>
  );
}
