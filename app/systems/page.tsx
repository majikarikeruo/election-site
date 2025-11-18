import Link from 'next/link';
import { electoralSystems, systemCategories } from '@/lib/electoral-systems';
import { ArrowLeft, Globe } from 'lucide-react';

export default function SystemsPage() {
  const categorizedSystems = {
    majoritarian: electoralSystems.filter(s => systemCategories.majoritarian.includes(s.id)),
    proportional: electoralSystems.filter(s => systemCategories.proportional.includes(s.id)),
    mixed: electoralSystems.filter(s => systemCategories.mixed.includes(s.id)),
    other: electoralSystems.filter(s => systemCategories.other.includes(s.id))
  };

  const categoryNames = {
    majoritarian: '多数代表制',
    proportional: '比例代表制',
    mixed: '混合制',
    other: 'その他'
  };

  const categoryColors = {
    majoritarian: 'border-red-200 bg-red-50',
    proportional: 'border-blue-200 bg-blue-50',
    mixed: 'border-green-200 bg-green-50',
    other: 'border-purple-200 bg-purple-50'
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
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            ホームに戻る
          </Link>
        </div>

        {/* タイトル */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">世界の選挙制度一覧</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            世界各国で採用されている主要な選挙制度を紹介します。<br />
            それぞれの特徴を理解して、シミュレーターで比較してみましょう。
          </p>
        </div>

        {/* カテゴリー別選挙制度 */}
        {Object.entries(categorizedSystems).map(([category, systems]) => (
          <div key={category} className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <span className={`w-4 h-4 rounded-full mr-3 ${
                category === 'majoritarian' ? 'bg-red-500' :
                category === 'proportional' ? 'bg-blue-500' :
                category === 'mixed' ? 'bg-green-500' :
                'bg-purple-500'
              }`}></span>
              {categoryNames[category as keyof typeof categoryNames]}
            </h2>

            <div className="grid gap-6">
              {systems.map((system) => (
                <div
                  key={system.id}
                  className={`border-2 rounded-xl p-6 ${categoryColors[category as keyof typeof categoryColors]} hover:shadow-lg transition-shadow`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{system.name}</h3>
                      <p className="text-lg text-gray-600 font-semibold">{system.nameEn}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Globe className="w-4 h-4" />
                      <span>{system.countries.length}カ国</span>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{system.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">採用国：</h4>
                    <div className="flex flex-wrap gap-2">
                      {system.countries.map((country, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">特徴：</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {system.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {system.allocationMethod && (
                    <div className="mt-4 pt-4 border-t border-gray-300">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">議席配分方式：</span>
                        {system.allocationMethod === 'dhondt' && 'ドント式'}
                        {system.allocationMethod === 'sainte-lague' && 'サンラグ式'}
                        {system.allocationMethod === 'modified-sainte-lague' && '修正サンラグ式'}
                        {system.allocationMethod === 'hare' && 'ヘア式（最大剰余法）'}
                        {system.allocationMethod === 'droop' && 'ドループ式'}
                        {system.threshold && system.threshold > 0 && ` / 阻止条項: ${system.threshold}%`}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 flex gap-3">
                    <Link
                      href={`/systems/${system.id}`}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-center font-semibold hover:bg-blue-700 transition-colors"
                    >
                      詳しく見る
                    </Link>
                    <Link
                      href={`/simulator?system=${system.id}`}
                      className="flex-1 px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-lg text-center font-semibold hover:bg-blue-50 transition-colors"
                    >
                      シミュレート
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            これらの制度でシミュレーションしてみましょう
          </h3>
          <p className="text-xl mb-8 opacity-90">
            日本の選挙データに各国の制度を適用すると、どのような結果になるでしょうか？
          </p>
          <Link
            href="/simulator"
            className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            シミュレーターで試す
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
