import { ElectionData, Party, District } from '../types';

// 2021年参議院選挙の政党データ（実際には2022年が最新ですが、2021年のデータとして作成）
// 注: 実際の2021年は参議院選挙がなかったため、2022年のデータを基にサンプルを作成
export const parties2021Upper: Party[] = [
  {
    id: 'ldp',
    name: '自由民主党',
    shortName: '自民',
    color: '#e60012',
    totalVotes: 18105097 // 比例代表での得票数
  },
  {
    id: 'cdp',
    name: '立憲民主党',
    shortName: '立憲',
    color: '#004ea2',
    totalVotes: 6776670
  },
  {
    id: 'komeito',
    name: '公明党',
    shortName: '公明',
    color: '#f39800',
    totalVotes: 6181431
  },
  {
    id: 'ishin',
    name: '日本維新の会',
    shortName: '維新',
    color: '#00a0e9',
    totalVotes: 7843649
  },
  {
    id: 'jcp',
    name: '日本共産党',
    shortName: '共産',
    color: '#c8161d',
    totalVotes: 3618342
  },
  {
    id: 'dpfp',
    name: '国民民主党',
    shortName: '国民',
    color: '#00a497',
    totalVotes: 3654683
  },
  {
    id: 'reiwa',
    name: 'れいわ新選組',
    shortName: 'れいわ',
    color: '#e95295',
    totalVotes: 2315767
  },
  {
    id: 'sdp',
    name: '社会民主党',
    shortName: '社民',
    color: '#00a650',
    totalVotes: 1037239
  },
  {
    id: 'nhk',
    name: 'NHK党',
    shortName: 'NHK',
    color: '#666666',
    totalVotes: 1003293
  },
  {
    id: 'other',
    name: 'その他',
    shortName: 'その他',
    color: '#999999',
    totalVotes: 800000
  }
];

// 参議院選挙区データ（各都道府県が選挙区、定数は1-6名）
export const upperHouseDistricts: District[] = [
  {
    id: 'tokyo',
    name: '東京都選挙区',
    magnitude: 6,
    totalVotes: 5876543,
    candidates: [
      { id: 'u1', name: '東京候補A', party: 'ldp', votes: 1234567 },
      { id: 'u2', name: '東京候補B', party: 'cdp', votes: 987654 },
      { id: 'u3', name: '東京候補C', party: 'ishin', votes: 876543 },
      { id: 'u4', name: '東京候補D', party: 'komeito', votes: 765432 },
      { id: 'u5', name: '東京候補E', party: 'jcp', votes: 543210 },
      { id: 'u6', name: '東京候補F', party: 'dpfp', votes: 432109 },
      { id: 'u7', name: '東京候補G', party: 'reiwa', votes: 321098 },
      { id: 'u8', name: '東京候補H', party: 'other', votes: 715930 }
    ]
  },
  {
    id: 'osaka',
    name: '大阪府選挙区',
    magnitude: 4,
    totalVotes: 3456789,
    candidates: [
      { id: 'u9', name: '大阪候補A', party: 'ishin', votes: 1123456 },
      { id: 'u10', name: '大阪候補B', party: 'ldp', votes: 765432 },
      { id: 'u11', name: '大阪候補C', party: 'komeito', votes: 654321 },
      { id: 'u12', name: '大阪候補D', party: 'cdp', votes: 543210 },
      { id: 'u13', name: '大阪候補E', party: 'jcp', votes: 234567 },
      { id: 'u14', name: '大阪候補F', party: 'other', votes: 135803 }
    ]
  },
  {
    id: 'kanagawa',
    name: '神奈川県選挙区',
    magnitude: 4,
    totalVotes: 3234567,
    candidates: [
      { id: 'u15', name: '神奈川候補A', party: 'ldp', votes: 987654 },
      { id: 'u16', name: '神奈川候補B', party: 'cdp', votes: 876543 },
      { id: 'u17', name: '神奈川候補C', party: 'komeito', votes: 654321 },
      { id: 'u18', name: '神奈川候補D', party: 'ishin', votes: 432109 },
      { id: 'u19', name: '神奈川候補E', party: 'jcp', votes: 283940 }
    ]
  },
  {
    id: 'aichi',
    name: '愛知県選挙区',
    magnitude: 4,
    totalVotes: 2987654,
    candidates: [
      { id: 'u20', name: '愛知候補A', party: 'ldp', votes: 876543 },
      { id: 'u21', name: '愛知候補B', party: 'cdp', votes: 765432 },
      { id: 'u22', name: '愛知候補C', party: 'komeito', votes: 543210 },
      { id: 'u23', name: '愛知候補D', party: 'ishin', votes: 432109 },
      { id: 'u24', name: '愛知候補E', party: 'jcp', votes: 370360 }
    ]
  },
  {
    id: 'saitama',
    name: '埼玉県選挙区',
    magnitude: 3,
    totalVotes: 2765432,
    candidates: [
      { id: 'u25', name: '埼玉候補A', party: 'ldp', votes: 987654 },
      { id: 'u26', name: '埼玉候補B', party: 'cdp', votes: 765432 },
      { id: 'u27', name: '埼玉候補C', party: 'komeito', votes: 543210 },
      { id: 'u28', name: '埼玉候補D', party: 'ishin', votes: 321098 },
      { id: 'u29', name: '埼玉候補E', party: 'other', votes: 148038 }
    ]
  },
  {
    id: 'chiba',
    name: '千葉県選挙区',
    magnitude: 3,
    totalVotes: 2543210,
    candidates: [
      { id: 'u30', name: '千葉候補A', party: 'ldp', votes: 876543 },
      { id: 'u31', name: '千葉候補B', party: 'cdp', votes: 654321 },
      { id: 'u32', name: '千葉候補C', party: 'komeito', votes: 543210 },
      { id: 'u33', name: '千葉候補D', party: 'ishin', votes: 321098 },
      { id: 'u34', name: '千葉候補E', party: 'other', votes: 148038 }
    ]
  },
  {
    id: 'hyogo',
    name: '兵庫県選挙区',
    magnitude: 3,
    totalVotes: 2234567,
    candidates: [
      { id: 'u35', name: '兵庫候補A', party: 'ldp', votes: 765432 },
      { id: 'u36', name: '兵庫候補B', party: 'ishin', votes: 654321 },
      { id: 'u37', name: '兵庫候補C', party: 'komeito', votes: 432109 },
      { id: 'u38', name: '兵庫候補D', party: 'cdp', votes: 321098 },
      { id: 'u39', name: '兵庫候補E', party: 'other', votes: 61607 }
    ]
  },
  {
    id: 'hokkaido',
    name: '北海道選挙区',
    magnitude: 3,
    totalVotes: 2123456,
    candidates: [
      { id: 'u40', name: '北海道候補A', party: 'ldp', votes: 765432 },
      { id: 'u41', name: '北海道候補B', party: 'cdp', votes: 654321 },
      { id: 'u42', name: '北海道候補C', party: 'komeito', votes: 432109 },
      { id: 'u43', name: '北海道候補D', party: 'ishin', votes: 271594 }
    ]
  },
  {
    id: 'fukuoka',
    name: '福岡県選挙区',
    magnitude: 3,
    totalVotes: 2012345,
    candidates: [
      { id: 'u44', name: '福岡候補A', party: 'ldp', votes: 765432 },
      { id: 'u45', name: '福岡候補B', party: 'komeito', votes: 543210 },
      { id: 'u46', name: '福岡候補C', party: 'cdp', votes: 432109 },
      { id: 'u47', name: '福岡候補D', party: 'ishin', votes: 271594 }
    ]
  },
  {
    id: 'shizuoka',
    name: '静岡県選挙区',
    magnitude: 2,
    totalVotes: 1543210,
    candidates: [
      { id: 'u48', name: '静岡候補A', party: 'ldp', votes: 654321 },
      { id: 'u49', name: '静岡候補B', party: 'cdp', votes: 543210 },
      { id: 'u50', name: '静岡候補C', party: 'ishin', votes: 345679 }
    ]
  }
];

// その他の都道府県選挙区を簡易生成
function generateRemainingDistricts(): District[] {
  const districts = [...upperHouseDistricts];
  const remainingPrefs = [
    { name: '茨城県', magnitude: 2 },
    { name: '広島県', magnitude: 2 },
    { name: '京都府', magnitude: 2 },
    { name: '新潟県', magnitude: 2 },
    { name: '長野県', magnitude: 2 },
    { name: '宮城県', magnitude: 2 },
    { name: '岐阜県', magnitude: 2 },
    { name: '群馬県', magnitude: 2 },
    { name: '栃木県', magnitude: 2 },
    { name: '岡山県', magnitude: 2 },
    { name: '三重県', magnitude: 1 },
    { name: '熊本県', magnitude: 1 },
    { name: '鹿児島県', magnitude: 1 },
    { name: '沖縄県', magnitude: 1 },
    { name: '滋賀県', magnitude: 1 },
    { name: '奈良県', magnitude: 1 },
    { name: '長崎県', magnitude: 1 },
    { name: '愛媛県', magnitude: 1 },
    { name: '大分県', magnitude: 1 },
    { name: '山口県', magnitude: 1 },
    { name: '石川県', magnitude: 1 },
    { name: '青森県', magnitude: 1 },
    { name: '岩手県', magnitude: 1 },
    { name: '山形県', magnitude: 1 },
    { name: '秋田県', magnitude: 1 },
    { name: '福島県', magnitude: 1 },
    { name: '富山県', magnitude: 1 },
    { name: '山梨県', magnitude: 1 },
    { name: '和歌山県', magnitude: 1 },
    { name: '香川県', magnitude: 1 },
    { name: '佐賀県', magnitude: 1 },
    { name: '宮崎県', magnitude: 1 },
    { name: '福井県', magnitude: 1 },
    { name: '徳島県', magnitude: 1 },
    { name: '島根県', magnitude: 1 },
    { name: '高知県', magnitude: 1 },
    { name: '鳥取県', magnitude: 1 }
  ];

  const partyIds = parties2021Upper.map(p => p.id);

  remainingPrefs.forEach((pref, index) => {
    const totalVotes = pref.magnitude === 2 ? 1200000 + Math.random() * 400000 : 600000 + Math.random() * 400000;
    const candidateCount = pref.magnitude * 2 + Math.floor(Math.random() * 2); // 定数の2-3倍の候補者

    const candidates = [];
    let remainingVotes = totalVotes;

    for (let i = 0; i < candidateCount; i++) {
      const partyId = partyIds[Math.floor(Math.random() * partyIds.length)];
      const isLast = i === candidateCount - 1;
      const votes = isLast
        ? remainingVotes
        : Math.floor(remainingVotes * (0.1 + Math.random() * 0.25));

      remainingVotes -= votes;

      candidates.push({
        id: `u${100 + index * 10 + i}`,
        name: `${pref.name}候補${String.fromCharCode(65 + i)}`,
        party: partyId,
        votes
      });
    }

    candidates.sort((a, b) => b.votes - a.votes);

    districts.push({
      id: pref.name.toLowerCase().replace('県', '').replace('府', '').replace('都', ''),
      name: `${pref.name}選挙区`,
      magnitude: pref.magnitude,
      totalVotes,
      candidates
    });
  });

  return districts;
}

// 2021年参議院選挙データ
export const election2021UpperHouse: ElectionData = {
  id: 'japan-2021-upper-house',
  name: '2021年参議院選挙',
  year: 2021,
  type: '参議院',
  districts: generateRemainingDistricts(),
  parties: parties2021Upper,
  totalSeats: 124, // 参議院は3年ごとに半数改選（全体で248議席）
  totalVotes: parties2021Upper.reduce((sum, p) => sum + p.totalVotes, 0)
};

// 実際の2022年参議院選挙結果（参考）
export const actual2022UpperResults = {
  ldp: 63,
  cdp: 17,
  komeito: 13,
  ishin: 12,
  jcp: 4,
  dpfp: 5,
  reiwa: 3,
  sdp: 1,
  nhk: 1,
  other: 5
};
