import { ElectoralSystem } from './types';

export type { ElectoralSystem } from './types';

export const electoralSystems: ElectoralSystem[] = [
  {
    id: 'uk-fptp',
    name: 'イギリス式小選挙区制',
    nameEn: 'First Past The Post (UK)',
    type: 'fptp',
    countries: ['イギリス', 'アメリカ', 'カナダ', 'インド'],
    description: '各選挙区で最多得票者が当選する単純小選挙区制。世界で最も広く使用されている制度の一つ。',
    features: [
      '各選挙区で1名のみ当選',
      '最多得票で当選（過半数不要）',
      '死票が多くなりがち',
      '二大政党制を促進',
      '地域代表性が強い'
    ],
    districtMagnitude: 1
  },
  {
    id: 'netherlands-pr',
    name: 'オランダ式比例代表制',
    nameEn: 'Party-List PR (Netherlands)',
    type: 'pr-list',
    countries: ['オランダ', 'イスラエル', 'スペイン', 'アルゼンチン'],
    description: '全国を一つの選挙区として、政党得票率に応じて議席を配分する制度。',
    features: [
      '全国単一選挙区',
      '政党得票率に比例した議席配分',
      '死票が少ない',
      '多党制になりやすい',
      '阻止条項が低い（0.67%）'
    ],
    allocationMethod: 'dhondt',
    threshold: 0.67
  },
  {
    id: 'finland-open-list',
    name: 'フィンランド式非拘束名簿比例代表制',
    nameEn: 'Open List PR (Finland)',
    type: 'pr-open',
    countries: ['フィンランド', 'ブラジル', 'ポーランド', 'スウェーデン'],
    description: '有権者が候補者個人に投票し、政党内での当選順位が決まる制度。',
    features: [
      '候補者個人への投票',
      '政党内順位は得票数で決定',
      '有権者の選択肢が多い',
      '党内民主主義を促進',
      '候補者の個性が重要'
    ],
    allocationMethod: 'dhondt',
    threshold: 0
  },
  {
    id: 'germany-mmp',
    name: 'ドイツ式小選挙区比例代表併用制',
    nameEn: 'Mixed Member Proportional (Germany)',
    type: 'mmp',
    countries: ['ドイツ', 'ニュージーランド', 'メキシコ', 'レソト'],
    description: '小選挙区と比例代表を組み合わせ、最終的な議席配分を比例代表の得票に基づいて調整する制度。',
    features: [
      '二票制（選挙区票・政党票）',
      '最終議席は比例代表で調整',
      '小選挙区当選者は必ず当選',
      '超過議席が発生しうる',
      '地域代表性と比例性の両立'
    ],
    allocationMethod: 'sainte-lague',
    threshold: 5,
    twoTierAllocation: true
  },
  {
    id: 'japan-parallel',
    name: '日本式小選挙区比例代表並立制',
    nameEn: 'Parallel System (Japan)',
    type: 'parallel',
    countries: ['日本', '韓国', 'ロシア', 'タイ'],
    description: '小選挙区と比例代表を独立して実施し、それぞれの結果を単純に合算する制度。',
    features: [
      '小選挙区と比例代表が独立',
      '二つの制度の結果を単純合算',
      '比例性はやや低い',
      '重複立候補が可能（日本）',
      'ドイツ式よりも小選挙区の影響大'
    ],
    allocationMethod: 'dhondt',
    threshold: 0
  },
  {
    id: 'france-two-round',
    name: 'フランス式二回投票制',
    nameEn: 'Two-Round System (France)',
    type: 'two-round',
    countries: ['フランス', 'ウクライナ', 'リトアニア', 'ハイチ'],
    description: '第一回投票で過半数を獲得した候補がいない場合、上位候補で決選投票を行う制度。',
    features: [
      '二回の投票',
      '第一回で過半数なら即当選',
      '決選投票で多数派形成',
      '戦略的投票が重要',
      '政党間の協力を促進'
    ],
    districtMagnitude: 1
  },
  {
    id: 'ireland-stv',
    name: 'アイルランド式単記移譲式投票',
    nameEn: 'Single Transferable Vote (Ireland)',
    type: 'stv',
    countries: ['アイルランド', 'マルタ', 'オーストラリア上院'],
    description: '有権者が候補者に順位付けし、当選者・落選者の余剰票や票を移譲しながら当選者を決定する制度。',
    features: [
      '候補者への選好順位投票',
      '比例的な結果',
      '中選挙区制',
      '票の移譲システム',
      '少数派も当選可能'
    ],
    allocationMethod: 'droop',
    districtMagnitude: 3 // 平均
  },
  {
    id: 'australia-av',
    name: 'オーストラリア式選択投票',
    nameEn: 'Alternative Vote / Instant Runoff (Australia)',
    type: 'av',
    countries: ['オーストラリア下院', 'パプアニューギニア', 'フィジー'],
    description: '有権者が候補者に順位付けし、最下位候補を順次除外しながら過半数獲得者を決定する制度。',
    features: [
      '選好順位投票',
      '小選挙区制',
      '最終的に過半数が必要',
      '死票の削減',
      '中道派に有利'
    ],
    districtMagnitude: 1
  },
  {
    id: 'taiwan-sntv',
    name: '台湾式単記非移譲式投票',
    nameEn: 'Single Non-Transferable Vote (Taiwan)',
    type: 'sntv',
    countries: ['台湾（改正前）', '日本（中選挙区時代）', 'アフガニスタン'],
    description: '中選挙区で有権者は1票のみ投票し、得票上位者が当選する制度。',
    features: [
      '一人一票',
      '中選挙区制',
      '政党内競争が激しい',
      '戦略的公認が重要',
      '派閥政治を促進'
    ],
    districtMagnitude: 3 // 平均
  },
  {
    id: 'sweden-modified-sainte-lague',
    name: 'スウェーデン式修正サンラグ比例代表制',
    nameEn: 'Modified Sainte-Laguë PR (Sweden)',
    type: 'pr-list',
    countries: ['スウェーデン', 'ノルウェー', 'デンマーク', 'ラトビア'],
    description: '修正サンラグ式を使用し、小政党にやや不利な調整を行う比例代表制。',
    features: [
      '修正サンラグ式（1.4で除算開始）',
      '小政党への議席配分を抑制',
      '阻止条項4%',
      '二段階配分',
      '比例性は高い'
    ],
    allocationMethod: 'modified-sainte-lague',
    threshold: 4,
    twoTierAllocation: true
  },
  {
    id: 'belgium-preferential',
    name: 'ベルギー式優先投票付き比例代表制',
    nameEn: 'Preferential List PR (Belgium)',
    type: 'pr-open',
    countries: ['ベルギー', 'ルクセンブルク', 'インドネシア'],
    description: '拘束名簿式だが有権者が優先候補を指定でき、一定の票数で順位を変更できる制度。',
    features: [
      '政党名簿への投票',
      '優先候補の指定可能',
      '一定票で順位変更',
      '政党と有権者の意思を両立',
      'ドント式による議席配分'
    ],
    allocationMethod: 'dhondt',
    threshold: 5
  },
  {
    id: 'switzerland-panachage',
    name: 'スイス式自由連記制',
    nameEn: 'Panachage System (Switzerland)',
    type: 'pr-open',
    countries: ['スイス', 'ルクセンブルク'],
    description: '有権者が複数政党の候補者を組み合わせて投票できる柔軟な制度。',
    features: [
      '複数政党の候補者に投票可能',
      '累積投票可能',
      '名簿の自由編集',
      '有権者の自由度が最も高い',
      'ヘア式による議席配分'
    ],
    allocationMethod: 'hare',
    threshold: 0
  }
];

// 選挙制度のカテゴリー分類
export const systemCategories = {
  majoritarian: ['uk-fptp', 'france-two-round', 'australia-av'],
  proportional: [
    'netherlands-pr',
    'finland-open-list',
    'sweden-modified-sainte-lague',
    'ireland-stv',
    'belgium-preferential',
    'switzerland-panachage'
  ],
  mixed: ['germany-mmp', 'japan-parallel'],
  other: ['taiwan-sntv']
};

// 選挙制度の比較軸
export interface ComparisonAxis {
  name: string;
  description: string;
  getValue: (system: ElectoralSystem) => number;
}

export const comparisonAxes: ComparisonAxis[] = [
  {
    name: '比例性',
    description: '得票率と議席率の一致度',
    getValue: (system) => {
      if (system.type === 'fptp') return 1;
      if (system.type === 'two-round') return 2;
      if (system.type === 'av') return 3;
      if (system.type === 'parallel') return 4;
      if (system.type === 'mmp') return 8;
      if (system.type === 'pr-list' || system.type === 'pr-open') return 9;
      if (system.type === 'stv') return 8;
      return 5;
    }
  },
  {
    name: '地域代表性',
    description: '地域の声を反映する度合い',
    getValue: (system) => {
      if (system.type === 'fptp') return 10;
      if (system.type === 'two-round') return 9;
      if (system.type === 'av') return 9;
      if (system.type === 'mmp') return 7;
      if (system.type === 'parallel') return 7;
      if (system.type === 'stv') return 5;
      if (system.type === 'pr-open') return 3;
      if (system.type === 'pr-list') return 2;
      return 5;
    }
  },
  {
    name: '有権者の選択肢',
    description: '投票の自由度',
    getValue: (system) => {
      if (system.id === 'switzerland-panachage') return 10;
      if (system.type === 'stv' || system.type === 'av') return 9;
      if (system.type === 'pr-open') return 8;
      if (system.type === 'mmp' || system.type === 'parallel') return 6;
      if (system.type === 'pr-list') return 4;
      if (system.type === 'fptp') return 3;
      return 5;
    }
  },
  {
    name: 'わかりやすさ',
    description: '制度の理解しやすさ',
    getValue: (system) => {
      if (system.type === 'fptp') return 10;
      if (system.type === 'pr-list') return 7;
      if (system.type === 'two-round') return 6;
      if (system.type === 'parallel') return 5;
      if (system.type === 'pr-open') return 5;
      if (system.type === 'mmp') return 4;
      if (system.type === 'av') return 3;
      if (system.type === 'stv') return 2;
      if (system.id === 'switzerland-panachage') return 1;
      return 5;
    }
  }
];
