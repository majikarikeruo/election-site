// 選挙制度の種類
export type ElectoralSystemType =
  | 'fptp' // 小選挙区制（First Past The Post）
  | 'pr-list' // 比例代表制（拘束名簿式）
  | 'pr-open' // 比例代表制（非拘束名簿式）
  | 'parallel' // 並立制
  | 'mmp' // 併用制（Mixed Member Proportional）
  | 'two-round' // 二回投票制
  | 'stv' // 単記移譲式（Single Transferable Vote）
  | 'av' // 選択投票（Alternative Vote）
  | 'sntv'; // 単記非移譲式

// 議席配分方式
export type AllocationMethod =
  | 'dhondt' // ドント式
  | 'sainte-lague' // サンラグ式
  | 'modified-sainte-lague' // 修正サンラグ式
  | 'hare' // ヘア式
  | 'droop' // ドループ式
  | 'imperiali'; // アンペリアル式

// 選挙制度の定義
export interface ElectoralSystem {
  id: string;
  name: string;
  nameEn: string;
  type: ElectoralSystemType;
  countries: string[]; // 採用国
  description: string;
  features: string[];
  allocationMethod?: AllocationMethod;
  threshold?: number; // 阻止条項（％）
  districtMagnitude?: number; // 選挙区定数
  twoTierAllocation?: boolean; // 二段階配分
}

// 候補者データ
export interface Candidate {
  id: string;
  name: string;
  party: string;
  votes: number;
  district?: string;
  isWinner?: boolean;
  rank?: number;
}

// 政党データ
export interface Party {
  id: string;
  name: string;
  shortName: string;
  color: string;
  totalVotes: number;
  seats?: number;
}

// 選挙区データ
export interface District {
  id: string;
  name: string;
  magnitude: number; // 定数
  candidates: Candidate[];
  totalVotes: number;
}

// 選挙データ
export interface ElectionData {
  id: string;
  name: string;
  year: number;
  type: '衆議院' | '参議院';
  districts: District[];
  parties: Party[];
  totalSeats: number;
  totalVotes: number;
}

// シミュレーション結果
export interface SimulationResult {
  systemId: string;
  systemName: string;
  electionId: string;
  partySeats: {
    partyId: string;
    partyName: string;
    seats: number;
    votes: number;
    seatPercentage: number;
    votePercentage: number;
  }[];
  totalSeats: number;
  disproportionality: number; // ガラハー指数
  effectiveNumberOfParties: number; // 有効政党数
}

// 比較結果
export interface ComparisonResult {
  original: SimulationResult;
  simulations: SimulationResult[];
  electionData: ElectionData;
}
