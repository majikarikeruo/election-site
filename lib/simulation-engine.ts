import {
  ElectionData,
  SimulationResult,
  AllocationMethod,
  ElectoralSystem,
  District,
  Candidate
} from './types';

// ドント式議席配分
function allocateSeatsDhondt(
  parties: { id: string; name: string; votes: number }[],
  totalSeats: number,
  threshold: number = 0
): Map<string, number> {
  const seats = new Map<string, number>();
  const totalVotes = parties.reduce((sum, p) => sum + p.votes, 0);

  // 阻止条項を適用
  const eligibleParties = parties.filter(
    (p) => (p.votes / totalVotes) * 100 >= threshold
  );

  // 各政党の議席を0で初期化
  eligibleParties.forEach((p) => seats.set(p.id, 0));

  // ドント式で議席を配分
  for (let i = 0; i < totalSeats; i++) {
    let maxQuotient = 0;
    let winningParty = '';

    eligibleParties.forEach((party) => {
      const currentSeats = seats.get(party.id) || 0;
      const quotient = party.votes / (currentSeats + 1);

      if (quotient > maxQuotient) {
        maxQuotient = quotient;
        winningParty = party.id;
      }
    });

    if (winningParty) {
      seats.set(winningParty, (seats.get(winningParty) || 0) + 1);
    }
  }

  return seats;
}

// サンラグ式議席配分
function allocateSeatsSainteLague(
  parties: { id: string; name: string; votes: number }[],
  totalSeats: number,
  threshold: number = 0,
  modified: boolean = false
): Map<string, number> {
  const seats = new Map<string, number>();
  const totalVotes = parties.reduce((sum, p) => sum + p.votes, 0);

  // 阻止条項を適用
  const eligibleParties = parties.filter(
    (p) => (p.votes / totalVotes) * 100 >= threshold
  );

  eligibleParties.forEach((p) => seats.set(p.id, 0));

  for (let i = 0; i < totalSeats; i++) {
    let maxQuotient = 0;
    let winningParty = '';

    eligibleParties.forEach((party) => {
      const currentSeats = seats.get(party.id) || 0;
      // 修正サンラグ式では最初の除数を1.4にする
      const divisor = modified && currentSeats === 0 ? 1.4 : 2 * currentSeats + 1;
      const quotient = party.votes / divisor;

      if (quotient > maxQuotient) {
        maxQuotient = quotient;
        winningParty = party.id;
      }
    });

    if (winningParty) {
      seats.set(winningParty, (seats.get(winningParty) || 0) + 1);
    }
  }

  return seats;
}

// ヘア式（最大剰余法）
function allocateSeatsHare(
  parties: { id: string; name: string; votes: number }[],
  totalSeats: number,
  threshold: number = 0
): Map<string, number> {
  const seats = new Map<string, number>();
  const totalVotes = parties.reduce((sum, p) => sum + p.votes, 0);

  const eligibleParties = parties.filter(
    (p) => (p.votes / totalVotes) * 100 >= threshold
  );

  const quota = totalVotes / totalSeats;
  const remainders: { id: string; remainder: number }[] = [];
  let allocatedSeats = 0;

  // まず、クォータで自動的に獲得できる議席を配分
  eligibleParties.forEach((party) => {
    const autoSeats = Math.floor(party.votes / quota);
    seats.set(party.id, autoSeats);
    allocatedSeats += autoSeats;
    remainders.push({
      id: party.id,
      remainder: party.votes - autoSeats * quota
    });
  });

  // 残りの議席を剰余の大きい順に配分
  remainders.sort((a, b) => b.remainder - a.remainder);
  for (let i = 0; i < totalSeats - allocatedSeats; i++) {
    const party = remainders[i];
    if (party) {
      seats.set(party.id, (seats.get(party.id) || 0) + 1);
    }
  }

  return seats;
}

// ドループ式（STV用）
function calculateDroopQuota(totalVotes: number, seats: number): number {
  return Math.floor(totalVotes / (seats + 1)) + 1;
}

// 議席配分メソッドの実行
function allocateSeats(
  parties: { id: string; name: string; votes: number }[],
  totalSeats: number,
  method: AllocationMethod,
  threshold: number = 0
): Map<string, number> {
  switch (method) {
    case 'dhondt':
      return allocateSeatsDhondt(parties, totalSeats, threshold);
    case 'sainte-lague':
      return allocateSeatsSainteLague(parties, totalSeats, threshold, false);
    case 'modified-sainte-lague':
      return allocateSeatsSainteLague(parties, totalSeats, threshold, true);
    case 'hare':
      return allocateSeatsHare(parties, totalSeats, threshold);
    default:
      return allocateSeatsDhondt(parties, totalSeats, threshold);
  }
}

// 小選挙区制（FPTP）のシミュレーション
function simulateFPTP(electionData: ElectionData): Map<string, number> {
  const seats = new Map<string, number>();

  electionData.districts.forEach((district) => {
    // 各選挙区で最多得票者を見つける
    if (district.candidates.length === 0) return;

    let winner = district.candidates[0];
    let maxVotes = winner.votes;

    district.candidates.forEach((candidate) => {
      if (candidate.votes > maxVotes) {
        maxVotes = candidate.votes;
        winner = candidate;
      }
    });

    seats.set(winner.party, (seats.get(winner.party) || 0) + 1);
  });

  return seats;
}

// 比例代表制のシミュレーション
function simulateProportional(
  electionData: ElectionData,
  method: AllocationMethod,
  threshold: number = 0
): Map<string, number> {
  const partyVotes = electionData.parties.map((p) => ({
    id: p.id,
    name: p.name,
    votes: p.totalVotes
  }));

  return allocateSeats(partyVotes, electionData.totalSeats, method, threshold);
}

// 並立制のシミュレーション（日本式）
function simulateParallel(
  electionData: ElectionData,
  districtSeats: number,
  prSeats: number,
  method: AllocationMethod
): Map<string, number> {
  // 小選挙区部分
  const districtResults = simulateFPTP({
    ...electionData,
    totalSeats: districtSeats
  });

  // 比例代表部分
  const prResults = simulateProportional(
    { ...electionData, totalSeats: prSeats },
    method,
    0
  );

  // 結果を合算
  const totalSeats = new Map<string, number>();

  districtResults.forEach((seats, party) => {
    totalSeats.set(party, seats);
  });

  prResults.forEach((seats, party) => {
    totalSeats.set(party, (totalSeats.get(party) || 0) + seats);
  });

  return totalSeats;
}

// 併用制のシミュレーション（ドイツ式）
function simulateMMP(
  electionData: ElectionData,
  method: AllocationMethod,
  threshold: number = 5
): Map<string, number> {
  // まず比例代表の結果で総議席を決定
  const totalSeatsAllocation = simulateProportional(
    electionData,
    method,
    threshold
  );

  // 小選挙区の当選者を計算
  const districtWinners = simulateFPTP(electionData);

  // 各政党について、比例代表で獲得すべき議席から小選挙区当選者を引く
  const finalSeats = new Map<string, number>();

  totalSeatsAllocation.forEach((targetSeats, party) => {
    const districtSeats = districtWinners.get(party) || 0;

    // 小選挙区で目標議席を超えた場合は超過議席として認める
    if (districtSeats > targetSeats) {
      finalSeats.set(party, districtSeats);
    } else {
      finalSeats.set(party, targetSeats);
    }
  });

  return finalSeats;
}

// 二回投票制のシミュレーション（簡易版）
function simulateTwoRound(electionData: ElectionData): Map<string, number> {
  const seats = new Map<string, number>();

  electionData.districts.forEach((district) => {
    if (district.candidates.length === 0) return;

    const totalVotes = district.totalVotes;

    // 第一回投票で過半数を獲得した候補がいるか確認
    let winner = district.candidates[0];
    let maxVotes = winner.votes;
    let secondMaxVotes = 0;
    let secondPlace = district.candidates[0];

    district.candidates.forEach((candidate) => {
      if (candidate.votes > maxVotes) {
        secondMaxVotes = maxVotes;
        secondPlace = winner;
        maxVotes = candidate.votes;
        winner = candidate;
      } else if (candidate.votes > secondMaxVotes) {
        secondMaxVotes = candidate.votes;
        secondPlace = candidate;
      }
    });

    // 過半数を獲得していれば第一回で当選
    if (winner.votes > totalVotes / 2) {
      seats.set(winner.party, (seats.get(winner.party) || 0) + 1);
    } else {
      // 簡易的に、決選投票でも第一回の最多得票者が勝つと仮定
      // （実際には政党間の協力などで変わる可能性がある）
      seats.set(winner.party, (seats.get(winner.party) || 0) + 1);
    }
  });

  return seats;
}

// ガラハー指数の計算（比例性の指標）
function calculateGallagherIndex(
  partySeats: { partyId: string; seats: number; votes: number }[],
  totalSeats: number,
  totalVotes: number
): number {
  let sumSquaredDiff = 0;

  partySeats.forEach((party) => {
    const voteShare = (party.votes / totalVotes) * 100;
    const seatShare = (party.seats / totalSeats) * 100;
    const diff = voteShare - seatShare;
    sumSquaredDiff += diff * diff;
  });

  return Math.sqrt(sumSquaredDiff / 2);
}

// 有効政党数の計算
function calculateEffectiveNumberOfParties(
  partySeats: { seats: number }[],
  totalSeats: number
): number {
  let sumSquaredShares = 0;

  partySeats.forEach((party) => {
    const share = party.seats / totalSeats;
    sumSquaredShares += share * share;
  });

  return sumSquaredShares > 0 ? 1 / sumSquaredShares : 0;
}

// メインシミュレーション関数
export function simulateElection(
  electionData: ElectionData,
  system: ElectoralSystem
): SimulationResult {
  let seatAllocation: Map<string, number>;

  // 選挙制度に応じたシミュレーションを実行
  switch (system.type) {
    case 'fptp':
      seatAllocation = simulateFPTP(electionData);
      break;

    case 'pr-list':
    case 'pr-open':
      seatAllocation = simulateProportional(
        electionData,
        system.allocationMethod || 'dhondt',
        system.threshold || 0
      );
      break;

    case 'parallel':
      // 日本の例：289小選挙区 + 176比例代表 = 465
      const districtRatio = 289 / 465;
      const districtSeats = Math.round(electionData.totalSeats * districtRatio);
      const prSeats = electionData.totalSeats - districtSeats;
      seatAllocation = simulateParallel(
        electionData,
        districtSeats,
        prSeats,
        system.allocationMethod || 'dhondt'
      );
      break;

    case 'mmp':
      seatAllocation = simulateMMP(
        electionData,
        system.allocationMethod || 'sainte-lague',
        system.threshold || 5
      );
      break;

    case 'two-round':
      seatAllocation = simulateTwoRound(electionData);
      break;

    case 'stv':
    case 'av':
      // STVとAVは選好順位が必要なため、簡易的にFPTPとして処理
      // 実装を拡張する場合は選好順位データが必要
      seatAllocation = simulateFPTP(electionData);
      break;

    case 'sntv':
      // SNTVも簡易的に処理
      seatAllocation = simulateFPTP(electionData);
      break;

    default:
      seatAllocation = simulateFPTP(electionData);
  }

  // 結果を整形
  const partySeats = electionData.parties.map((party) => {
    const seats = seatAllocation.get(party.id) || 0;
    const votes = party.totalVotes;
    return {
      partyId: party.id,
      partyName: party.name,
      seats,
      votes,
      seatPercentage: (seats / electionData.totalSeats) * 100,
      votePercentage: (votes / electionData.totalVotes) * 100
    };
  });

  const totalSeats = partySeats.reduce((sum, p) => sum + p.seats, 0);

  return {
    systemId: system.id,
    systemName: system.name,
    electionId: electionData.id,
    partySeats,
    totalSeats,
    disproportionality: calculateGallagherIndex(
      partySeats,
      totalSeats,
      electionData.totalVotes
    ),
    effectiveNumberOfParties: calculateEffectiveNumberOfParties(
      partySeats,
      totalSeats
    )
  };
}

// 複数の選挙制度でシミュレーションを実行
export function compareElectoralSystems(
  electionData: ElectionData,
  systems: ElectoralSystem[]
): SimulationResult[] {
  return systems.map((system) => simulateElection(electionData, system));
}
