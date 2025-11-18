import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Globe, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { electoralSystems, comparisonAxes } from '@/lib/electoral-systems';

export async function generateStaticParams() {
  return electoralSystems.map((system) => ({
    id: system.id,
  }));
}

export default function SystemDetailPage({ params }: { params: { id: string } }) {
  const system = electoralSystems.find(s => s.id === params.id);

  if (!system) {
    notFound();
  }

  // 比較軸のスコアを取得
  const scores = comparisonAxes.map(axis => ({
    name: axis.name,
    description: axis.description,
    value: axis.getValue(system)
  }));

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
              <Link href="/systems" className="text-blue-600 font-semibold">
                選挙制度一覧
              </Link>
              <Link href="/simulator" className="text-gray-700 hover:text-blue-600 transition-colors">
                シミュレーター
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* パンくずリスト */}
        <div className="mb-8 flex gap-2 text-sm">
          <Link href="/" className="text-blue-600 hover:text-blue-800">ホーム</Link>
          <span className="text-gray-400">/</span>
          <Link href="/systems" className="text-blue-600 hover:text-blue-800">選挙制度一覧</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">{system.name}</span>
        </div>

        {/* タイトルセクション */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">{system.name}</h1>
              <p className="text-xl text-gray-600 font-semibold">{system.nameEn}</p>
            </div>
            <Link
              href={`/simulator?system=${system.id}`}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              この制度でシミュレート
            </Link>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed">{system.description}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* メインコンテンツ */}
          <div className="lg:col-span-2 space-y-8">
            {/* 特徴 */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
                主な特徴
              </h2>
              <ul className="space-y-3">
                {system.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 技術的詳細 */}
            {(system.allocationMethod || system.threshold !== undefined || system.districtMagnitude) && (
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="w-6 h-6 mr-2 text-purple-600" />
                  技術的詳細
                </h2>
                <dl className="space-y-4">
                  {system.allocationMethod && (
                    <div className="border-l-4 border-purple-500 pl-4">
                      <dt className="font-semibold text-gray-800 mb-1">議席配分方式</dt>
                      <dd className="text-gray-700">
                        {system.allocationMethod === 'dhondt' && 'ドント式（D\'Hondt method）'}
                        {system.allocationMethod === 'sainte-lague' && 'サンラグ式（Sainte-Laguë method）'}
                        {system.allocationMethod === 'modified-sainte-lague' && '修正サンラグ式（Modified Sainte-Laguë）'}
                        {system.allocationMethod === 'hare' && 'ヘア式（Hare quota / Largest remainder）'}
                        {system.allocationMethod === 'droop' && 'ドループ式（Droop quota）'}
                        {system.allocationMethod === 'imperiali' && 'アンペリアル式（Imperiali quota）'}
                      </dd>
                      <dd className="text-sm text-gray-600 mt-2">
                        {system.allocationMethod === 'dhondt' && '各政党の得票を1, 2, 3...で割った値で議席を配分。大政党にやや有利。'}
                        {system.allocationMethod === 'sainte-lague' && '各政党の得票を1, 3, 5...で割った値で議席を配分。中小政党にも公平。'}
                        {system.allocationMethod === 'modified-sainte-lague' && '最初の除数を1.4にする修正版。小政党への配分をやや抑制。'}
                        {system.allocationMethod === 'hare' && 'クォータ（総得票÷議席数）で自動議席を決定後、剰余で残り議席を配分。'}
                        {system.allocationMethod === 'droop' && 'STV方式で使用。当選に必要な最小得票数を計算。'}
                      </dd>
                    </div>
                  )}
                  {system.threshold !== undefined && system.threshold > 0 && (
                    <div className="border-l-4 border-orange-500 pl-4">
                      <dt className="font-semibold text-gray-800 mb-1">阻止条項（足切り）</dt>
                      <dd className="text-gray-700">{system.threshold}%</dd>
                      <dd className="text-sm text-gray-600 mt-2">
                        この得票率を超えない政党は議席配分の対象外となります。
                        小政党の乱立を防ぐための仕組みです。
                      </dd>
                    </div>
                  )}
                  {system.districtMagnitude && (
                    <div className="border-l-4 border-green-500 pl-4">
                      <dt className="font-semibold text-gray-800 mb-1">選挙区定数</dt>
                      <dd className="text-gray-700">{system.districtMagnitude}名</dd>
                      <dd className="text-sm text-gray-600 mt-2">
                        1選挙区あたりの当選者数。定数が多いほど比例的な結果になります。
                      </dd>
                    </div>
                  )}
                  {system.twoTierAllocation && (
                    <div className="border-l-4 border-blue-500 pl-4">
                      <dt className="font-semibold text-gray-800 mb-1">二段階配分</dt>
                      <dd className="text-gray-700">あり</dd>
                      <dd className="text-sm text-gray-600 mt-2">
                        まず全国レベルで議席を配分し、次に各選挙区で調整を行います。
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {/* 制度の評価 */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">制度の評価</h2>
              <div className="space-y-6">
                {scores.map((score) => (
                  <div key={score.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-semibold text-gray-800">{score.name}</span>
                        <span className="text-sm text-gray-500 ml-2">({score.description})</span>
                      </div>
                      <span className="text-lg font-bold text-blue-600">{score.value}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all"
                        style={{ width: `${score.value * 10}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* サイドバー */}
          <div className="space-y-6">
            {/* 採用国 */}
            <div className="bg-white rounded-xl p-6 shadow-md sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Globe className="w-5 h-5 mr-2 text-green-600" />
                採用国・地域
              </h2>
              <div className="space-y-2">
                {system.countries.map((country, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
                  >
                    <span className="text-gray-800 font-medium">{country}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2" />
                  <span>{system.countries.length}カ国・地域で採用</span>
                </div>
              </div>
            </div>

            {/* アクション */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
              <h3 className="text-xl font-bold mb-3">この制度を試してみる</h3>
              <p className="text-sm opacity-90 mb-4">
                日本の選挙データでシミュレーションし、実際の結果と比較してみましょう。
              </p>
              <Link
                href={`/simulator?system=${system.id}`}
                className="block w-full text-center px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                シミュレーターへ
              </Link>
            </div>

            {/* 戻るリンク */}
            <Link
              href="/systems"
              className="flex items-center justify-center px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              一覧に戻る
            </Link>
          </div>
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
