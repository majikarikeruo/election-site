import { ElectionData, Party, District } from '../types';

// 2021年衆議院選挙の政党データ（実際の結果を基にしたサンプル）
export const parties2021: Party[] = [
  {
    id: 'ldp',
    name: '自由民主党',
    shortName: '自民',
    color: '#e60012',
    totalVotes: 19914021 // 比例代表での得票数（実データ）
  },
  {
    id: 'cdp',
    name: '立憲民主党',
    shortName: '立憲',
    color: '#004ea2',
    totalVotes: 11492719
  },
  {
    id: 'komeito',
    name: '公明党',
    shortName: '公明',
    color: '#f39800',
    totalVotes: 7114282
  },
  {
    id: 'ishin',
    name: '日本維新の会',
    shortName: '維新',
    color: '#00a0e9',
    totalVotes: 8050830
  },
  {
    id: 'jcp',
    name: '日本共産党',
    shortName: '共産',
    color: '#c8161d',
    totalVotes: 4161569
  },
  {
    id: 'dpfp',
    name: '国民民主党',
    shortName: '国民',
    color: '#00a497',
    totalVotes: 2593677
  },
  {
    id: 'reiwa',
    name: 'れいわ新選組',
    shortName: 'れいわ',
    color: '#e95295',
    totalVotes: 2215643
  },
  {
    id: 'sdp',
    name: '社会民主党',
    shortName: '社民',
    color: '#00a650',
    totalVotes: 1050517
  },
  {
    id: 'nhk',
    name: 'NHK党',
    shortName: 'NHK',
    color: '#666666',
    totalVotes: 524538
  },
  {
    id: 'other',
    name: 'その他',
    shortName: 'その他',
    color: '#999999',
    totalVotes: 1500000
  }
];

// サンプル選挙区データ（実際には289選挙区ありますが、代表的な選挙区のみ）
export const sampleDistricts: District[] = [
  {
    id: 'tokyo-1',
    name: '東京1区',
    magnitude: 1,
    totalVotes: 285432,
    candidates: [
      { id: 'c1', name: '山田太郎', party: 'ldp', votes: 98543 },
      { id: 'c2', name: '佐藤花子', party: 'cdp', votes: 87234 },
      { id: 'c3', name: '鈴木次郎', party: 'jcp', votes: 45678 },
      { id: 'c4', name: '田中三郎', party: 'other', votes: 53977 }
    ]
  },
  {
    id: 'tokyo-2',
    name: '東京2区',
    magnitude: 1,
    totalVotes: 312456,
    candidates: [
      { id: 'c5', name: '伊藤良子', party: 'cdp', votes: 125678 },
      { id: 'c6', name: '渡辺健一', party: 'ldp', votes: 98234 },
      { id: 'c7', name: '高橋美咲', party: 'ishin', votes: 45123 },
      { id: 'c8', name: '中村正人', party: 'jcp', votes: 43421 }
    ]
  },
  {
    id: 'osaka-1',
    name: '大阪1区',
    magnitude: 1,
    totalVotes: 298765,
    candidates: [
      { id: 'c9', name: '木村達也', party: 'ishin', votes: 145234 },
      { id: 'c10', name: '林由美', party: 'ldp', votes: 78543 },
      { id: 'c11', name: '小林誠', party: 'cdp', votes: 56432 },
      { id: 'c12', name: '加藤麻衣', party: 'jcp', votes: 18556 }
    ]
  },
  {
    id: 'osaka-2',
    name: '大阪2区',
    magnitude: 1,
    totalVotes: 276543,
    candidates: [
      { id: 'c13', name: '吉田光男', party: 'ishin', votes: 132456 },
      { id: 'c14', name: '山本美代子', party: 'ldp', votes: 67890 },
      { id: 'c15', name: '松本健二', party: 'cdp', votes: 54321 },
      { id: 'c16', name: '井上結衣', party: 'komeito', votes: 21876 }
    ]
  },
  {
    id: 'hokkaido-1',
    name: '北海道1区',
    magnitude: 1,
    totalVotes: 234567,
    candidates: [
      { id: 'c17', name: '佐々木信夫', party: 'ldp', votes: 98765 },
      { id: 'c18', name: '清水陽子', party: 'cdp', votes: 87654 },
      { id: 'c19', name: '斉藤大輔', party: 'ishin', votes: 32145 },
      { id: 'c20', name: '藤田幸子', party: 'jcp', votes: 16003 }
    ]
  },
  {
    id: 'fukuoka-1',
    name: '福岡1区',
    magnitude: 1,
    totalVotes: 267890,
    candidates: [
      { id: 'c21', name: '岡田浩二', party: 'ldp', votes: 112345 },
      { id: 'c22', name: '前田真理', party: 'cdp', votes: 78901 },
      { id: 'c23', name: '後藤隆', party: 'komeito', votes: 45678 },
      { id: 'c24', name: '長谷川優', party: 'jcp', votes: 30966 }
    ]
  },
  {
    id: 'aichi-1',
    name: '愛知1区',
    magnitude: 1,
    totalVotes: 289012,
    candidates: [
      { id: 'c25', name: '近藤直樹', party: 'ldp', votes: 123456 },
      { id: 'c26', name: '村上恵子', party: 'cdp', votes: 98765 },
      { id: 'c27', name: '石川翔太', party: 'ishin', votes: 43210 },
      { id: 'c28', name: '金子さくら', party: 'jcp', votes: 23581 }
    ]
  },
  {
    id: 'kanagawa-1',
    name: '神奈川1区',
    magnitude: 1,
    totalVotes: 302145,
    candidates: [
      { id: 'c29', name: '中島誠一', party: 'cdp', votes: 134567 },
      { id: 'c30', name: '西村美穂', party: 'ldp', votes: 109876 },
      { id: 'c31', name: '平野健', party: 'ishin', votes: 38901 },
      { id: 'c32', name: '森本奈々', party: 'jcp', votes: 18801 }
    ]
  },
  {
    id: 'hyogo-1',
    name: '兵庫1区',
    magnitude: 1,
    totalVotes: 245678,
    candidates: [
      { id: 'c33', name: '橋本一郎', party: 'ldp', votes: 101234 },
      { id: 'c34', name: '原田咲', party: 'cdp', votes: 78901 },
      { id: 'c35', name: '上田剛', party: 'ishin', votes: 43210 },
      { id: 'c36', name: '池田百合', party: 'komeito', votes: 22333 }
    ]
  },
  {
    id: 'saitama-1',
    name: '埼玉1区',
    magnitude: 1,
    totalVotes: 278901,
    candidates: [
      { id: 'c37', name: '青木正彦', party: 'ldp', votes: 118765 },
      { id: 'c38', name: '内田香織', party: 'cdp', votes: 89012 },
      { id: 'c39', name: '遠藤大樹', party: 'ishin', votes: 45678 },
      { id: 'c40', name: '谷口真美', party: 'jcp', votes: 25446 }
    ]
  }
];

// 全選挙区データを生成（実際には289選挙区）
// ここでは簡略化のため、サンプル選挙区を基に拡張
function generateAllDistricts(): District[] {
  const districts: District[] = [...sampleDistricts];

  // 残りの選挙区を生成（簡易版）
  const prefectures = [
    '北海道', '青森', '岩手', '宮城', '秋田', '山形', '福島',
    '茨城', '栃木', '群馬', '埼玉', '千葉', '東京', '神奈川',
    '新潟', '富山', '石川', '福井', '山梨', '長野', '岐阜',
    '静岡', '愛知', '三重', '滋賀', '京都', '大阪', '兵庫',
    '奈良', '和歌山', '鳥取', '島根', '岡山', '広島', '山口',
    '徳島', '香川', '愛媛', '高知', '福岡', '佐賀', '長崎',
    '熊本', '大分', '宮崎', '鹿児島', '沖縄'
  ];

  const partyIds = parties2021.map(p => p.id);
  let districtId = sampleDistricts.length + 1;

  // 合計289選挙区になるまで生成
  while (districts.length < 289) {
    const pref = prefectures[Math.floor(Math.random() * prefectures.length)];
    const districtNum = districts.filter(d => d.name.startsWith(pref)).length + 1;

    // ランダムに得票数を生成（現実的な範囲で）
    const totalVotes = 200000 + Math.floor(Math.random() * 150000);
    const candidateCount = 3 + Math.floor(Math.random() * 3); // 3-5人の候補者

    const candidates = [];
    let remainingVotes = totalVotes;

    for (let i = 0; i < candidateCount; i++) {
      const partyId = partyIds[Math.floor(Math.random() * partyIds.length)];
      const isLast = i === candidateCount - 1;
      const votes = isLast
        ? remainingVotes
        : Math.floor(remainingVotes * (0.15 + Math.random() * 0.35));

      remainingVotes -= votes;

      candidates.push({
        id: `c${districtId * 10 + i}`,
        name: `候補者${districtId}-${i + 1}`,
        party: partyId,
        votes
      });
    }

    // 得票順にソート
    candidates.sort((a, b) => b.votes - a.votes);

    districts.push({
      id: `${pref.toLowerCase()}-${districtNum}`,
      name: `${pref}${districtNum}区`,
      magnitude: 1,
      totalVotes,
      candidates
    });

    districtId++;
  }

  return districts;
}

// 2021年衆議院選挙データ
export const election2021LowerHouse: ElectionData = {
  id: 'japan-2021-lower-house',
  name: '2021年衆議院選挙',
  year: 2021,
  type: '衆議院',
  districts: generateAllDistricts(),
  parties: parties2021,
  totalSeats: 465,
  totalVotes: parties2021.reduce((sum, p) => sum + p.totalVotes, 0)
};

// 実際の2021年衆議院選挙結果（比較用）
export const actual2021Results = {
  ldp: 261,
  cdp: 96,
  komeito: 32,
  ishin: 41,
  jcp: 10,
  dpfp: 11,
  reiwa: 3,
  sdp: 1,
  nhk: 0,
  other: 10
};
