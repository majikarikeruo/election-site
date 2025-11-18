import Link from 'next/link';
import { Globe, BarChart3, Book } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ヘッダー */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-900">世界の選挙制度比較</h1>
            <div className="flex gap-6">
              <Link href="/systems" className="text-gray-700 hover:text-blue-600 transition-colors">
                選挙制度一覧
              </Link>
              <Link href="/comparison" className="text-gray-700 hover:text-blue-600 transition-colors">
                制度比較
              </Link>
              <Link href="/simulator" className="text-gray-700 hover:text-blue-600 transition-colors">
                シミュレーター
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="container mx-auto px-4 py-16">
        {/* ヒーローセクション */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            もし日本が<br />
            <span className="text-blue-600">あの国の選挙制度</span>だったら？
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            世界各国の選挙制度を学び、日本の過去の選挙データでシミュレーション。<br />
            制度が変われば、結果はどう変わるのか？<br />
            選挙制度の違いが政治に与える影響を体感してみましょう。
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/simulator"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              シミュレーターを試す
            </Link>
            <Link
              href="/systems"
              className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
            >
              選挙制度を学ぶ
            </Link>
          </div>
        </div>

        {/* 特徴セクション */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Globe className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">12種類の選挙制度</h3>
            <p className="text-gray-600">
              イギリス、ドイツ、フランス、オランダなど、世界各国で採用されている主要な選挙制度を網羅。
              それぞれの特徴、メリット・デメリットを詳しく解説します。
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <BarChart3 className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">実データでシミュレーション</h3>
            <p className="text-gray-600">
              2021年の衆議院選挙・参議院選挙のデータを使用し、
              各国の選挙制度を適用した場合の結果を自動計算。
              議席配分の変化をグラフで可視化します。
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Book className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">わかりやすい解説</h3>
            <p className="text-gray-600">
              専門用語をできるだけ避け、図やグラフを多用した視覚的な説明で、
              選挙制度の仕組みを直感的に理解できます。
            </p>
          </div>
        </div>

        {/* 選挙制度のカテゴリー */}
        <div className="bg-white rounded-xl p-12 shadow-md">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            扱っている選挙制度
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                多数代表制
              </h4>
              <ul className="space-y-2 text-gray-700 ml-5">
                <li>• 小選挙区制（イギリス、アメリカ）</li>
                <li>• 二回投票制（フランス）</li>
                <li>• 選択投票（オーストラリア）</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                比例代表制
              </h4>
              <ul className="space-y-2 text-gray-700 ml-5">
                <li>• 拘束名簿式（オランダ、イスラエル）</li>
                <li>• 非拘束名簿式（フィンランド、ブラジル）</li>
                <li>• 単記移譲式（アイルランド）</li>
                <li>• 修正サンラグ式（スウェーデン）</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                混合制
              </h4>
              <ul className="space-y-2 text-gray-700 ml-5">
                <li>• 並立制（日本、韓国）</li>
                <li>• 併用制（ドイツ、ニュージーランド）</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                その他
              </h4>
              <ul className="space-y-2 text-gray-700 ml-5">
                <li>• 単記非移譲式（台湾旧制度）</li>
                <li>• 優先投票付き比例代表制（ベルギー）</li>
                <li>• 自由連記制（スイス）</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            さあ、シミュレーションを始めましょう
          </h3>
          <p className="text-xl mb-8 opacity-90">
            2021年の選挙結果が、世界の選挙制度でどう変わるか見てみませんか？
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
          <p className="text-center text-sm text-gray-500 mt-2">
            データ出典: 総務省「第49回衆議院議員総選挙・第26回参議院議員通常選挙」
          </p>
        </div>
      </footer>
    </div>
  );
}
