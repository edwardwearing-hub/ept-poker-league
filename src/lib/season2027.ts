import { getFirestoreDb } from './firebase-admin';
import type { Game2027Photo } from './season2027-shared';
export type { Game2027Photo } from './season2027-shared';

export const SEASON_2027_YEAR = 2027;
export const BUY_IN_GBP = 10;
export const REBUY_GBP = 10;
export const ADD_ON_GBP = 10;
export const BONUS_CHIPS_PER_POINT = 500;
export const GUEST_QUALIFICATION_GAMES = 3;

export const PLACEMENT_POINTS_2027: Record<number, number> = {
  1: 10,
  2: 6,
  3: 4,
  4: 3,
  5: 2,
};

export const CORE_2027_ROSTER: string[] = [
  'Edward Wearing',
  'Georgina Wearing',
  'Luke Daly',
  'Chris Daly',
  'Liam Duxbury',
  'Nathen Benson',
  'Dave Taylor',
  'Dave Blackburn',
];

export const SEAT_OPTIONS: { seat: number; card: string; label: string; zone: string }[] = [
  { seat: 1, card: 'A', label: 'Seat 1 (Ace · End 1)', zone: 'End 1' },
  { seat: 2, card: '2', label: 'Seat 2 (2 · Side A)', zone: 'Side A' },
  { seat: 3, card: '3', label: 'Seat 3 (3 · Side A)', zone: 'Side A' },
  { seat: 4, card: '4', label: 'Seat 4 (4 · Side A)', zone: 'Side A' },
  { seat: 5, card: '5', label: 'Seat 5 (5 · End 2)', zone: 'End 2' },
  { seat: 6, card: '6', label: 'Seat 6 (6 · Side B)', zone: 'Side B' },
  { seat: 7, card: '7', label: 'Seat 7 (7 · Side B)', zone: 'Side B' },
  { seat: 8, card: '8', label: 'Seat 8 (8 · Side B)', zone: 'Side B' },
  { seat: 9, card: '9', label: 'Seat 9 (9 · Extra End)', zone: 'Overflow' },
  { seat: 10, card: '10', label: 'Seat 10 (10 · Extra End)', zone: 'Overflow' },
  { seat: 11, card: 'J', label: 'Seat 11 (J · Extra)', zone: 'Overflow' },
  { seat: 12, card: 'Q', label: 'Seat 12 (Q · Extra)', zone: 'Overflow' },
];

export interface Game2027PlayerEntry {
  name: string;
  played: boolean;
  position: number | null; // 1..N
  seat: number | null; // 1..12
  winnings: number;
  rebuys: number; // unlimited in 1st hour
  addOn: boolean; // £10 add-on
  knockedOutBy: string[]; // supports multiple KOs (even by same killer in 1st hour!)
}

export interface Game2027Record {
  id: string;
  gameNumber: number;
  date: string; // YYYY-MM-DD
  title: string;
  isGrandFinal: boolean;
  potTotal: number;
  sidePot: number;
  finalTwoDeal: boolean; // true = Final 2 chopped/dealt, false = played to winner
  notes: string;
  players: Game2027PlayerEntry[];
  photoCount?: number;
  createdAt: number;
  updatedAt: number;
}

export interface Season2027PlayerStats {
  rank: number;
  name: string;
  isCore: boolean;
  isQualified: boolean; // true for core roster OR guests with >= 3 games
  gamesPlayed: number;
  wins: number;
  podiums: number;
  points: number;
  placementPoints: number;
  attendancePoints: number;
  knockOuts: number;
  timesKnockedOut: number;
  rebuys: number;
  addOns: number;
  cashPaid: number;
  winnings: number;
  profit: number;
  bonusChips: number;
  winPercentage: number;
  avgFinish: number;
  bubbleFinishes: number;
  mostRebuysSingle: number;
  dealsMade: number;
  headsUpPlayedOut: number;
  rivalPlayer: string;
  rivalKoCount: number;
  bulliedPlayer: string;
  bulliedKoCount: number;
  playerKnockoutMap: Record<string, number>;
  knockedOutByMap: Record<string, number>;
  seatHistory: { seat: number; position: number | null; profit: number; won: boolean }[];
  bestSeat: { seat: number; label: string; avgFinish: number; wins: number; games: number } | null;
  worstSeat: { seat: number; label: string; avgFinish: number; games: number } | null;
}

export interface SeatAnalyticsRow {
  seat: number;
  card: string;
  label: string;
  games: number;
  wins: number;
  podiums: number;
  winRate: number;
  avgFinish: number;
  totalProfit: number;
}

export interface DealAnalyticsSummary {
  totalGames: number;
  dealGames: number;
  playedOutGames: number;
  dealPercentage: number;
}

export interface Season2027Summary {
  games: Game2027Record[];
  qualifiedStandings: Season2027PlayerStats[];
  pendingGuests: Season2027PlayerStats[]; // < 3 games, hidden from public table
  allPlayerStats: Season2027PlayerStats[];
  seatAnalytics: SeatAnalyticsRow[];
  luckySeat: SeatAnalyticsRow | null;
  cursedSeat: SeatAnalyticsRow | null;
  dealAnalytics: DealAnalyticsSummary;
  totalMainPot: number;
  totalSidePot: number;
  totalKnockouts: number;
}

/**
 * Automatic 2027 Side Pot Rule:
 * Main pot >= £150 => £20
 * Main pot < £150 => £10
 * Grand Final => £0 (unless manually overridden)
 */
export function calculateDefaultSidePot(mainPot: number, isGrandFinal = false): number {
  if (isGrandFinal) return 0;
  if (mainPot <= 0) return 0;
  return mainPot >= 150 ? 20 : 10;
}

export function calculatePlacementPoints(position: number | null): number {
  if (!position || position < 1) return 0;
  return PLACEMENT_POINTS_2027[position] || 0;
}

export function getSeatLabel(seat: number): string {
  const found = SEAT_OPTIONS.find(s => s.seat === seat);
  return found ? `Seat ${found.seat} (${found.card})` : `Seat ${seat}`;
}

export function isCorePlayer(name: string): boolean {
  const norm = name.trim().toLowerCase();
  return CORE_2027_ROSTER.some(c => c.toLowerCase() === norm);
}

/**
 * Pure computation engine: derives all 2027 standings, KOs, rivalries,
 * 3-game guest qualification, seat analytics, and Final-2 deal stats from saved games.
 */
export function compute2027SeasonStats(games: Game2027Record[]): Season2027Summary {
  const sortedGames = [...games].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.gameNumber - b.gameNumber;
  });

  type MutablePlayer = {
    name: string;
    isCore: boolean;
    gamesPlayed: number;
    wins: number;
    podiums: number;
    placementPoints: number;
    attendancePoints: number;
    knockOuts: number;
    timesKnockedOut: number;
    rebuys: number;
    addOns: number;
    cashPaid: number;
    winnings: number;
    positions: number[];
    bubbleFinishes: number;
    mostRebuysSingle: number;
    dealsMade: number;
    headsUpPlayedOut: number;
    playerKnockoutMap: Record<string, number>;
    knockedOutByMap: Record<string, number>;
    seatHistory: { seat: number; position: number | null; profit: number; won: boolean }[];
  };

  const playerMap = new Map<string, MutablePlayer>();

  const getOrCreate = (rawName: string): MutablePlayer => {
    const clean = rawName.trim();
    const existingKey = Array.from(playerMap.keys()).find(k => k.toLowerCase() === clean.toLowerCase());
    if (existingKey) return playerMap.get(existingKey)!;
    const rec: MutablePlayer = {
      name: clean,
      isCore: isCorePlayer(clean),
      gamesPlayed: 0,
      wins: 0,
      podiums: 0,
      placementPoints: 0,
      attendancePoints: 0,
      knockOuts: 0,
      timesKnockedOut: 0,
      rebuys: 0,
      addOns: 0,
      cashPaid: 0,
      winnings: 0,
      positions: [],
      bubbleFinishes: 0,
      mostRebuysSingle: 0,
      dealsMade: 0,
      headsUpPlayedOut: 0,
      playerKnockoutMap: {},
      knockedOutByMap: {},
      seatHistory: [],
    };
    playerMap.set(clean, rec);
    return rec;
  };

  // Seed Core 8 roster so they always appear on the 2027 leaderboard even before Game 1
  CORE_2027_ROSTER.forEach(name => getOrCreate(name));

  // Seat aggregation map
  const seatAgg = new Map<number, { games: number; wins: number; podiums: number; positions: number[]; totalProfit: number }>();

  let totalMainPot = 0;
  let totalSidePot = 0;
  let totalKnockouts = 0;
  let dealGames = 0;
  let playedOutGames = 0;

  for (const game of sortedGames) {
    totalMainPot += Number(game.potTotal) || 0;
    totalSidePot += Number(game.sidePot) || 0;
    if (game.finalTwoDeal) dealGames++;
    else playedOutGames++;

    const activeEntries = (game.players || []).filter(p => p.played);

    // Determine bubble position (1 place after last paid place)
    const paidPositions = activeEntries
      .filter(p => (Number(p.winnings) || 0) > 0 && p.position && p.position > 0)
      .map(p => p.position as number);
    const bubblePos = paidPositions.length > 0 ? Math.max(...paidPositions) + 1 : -1;

    for (const entry of activeEntries) {
      const p = getOrCreate(entry.name);
      const pos = entry.position && entry.position > 0 ? entry.position : null;
      const rebuys = Math.max(0, Number(entry.rebuys) || 0);
      const addOn = Boolean(entry.addOn);
      const winMoney = Math.max(0, Number(entry.winnings) || 0);
      const paid = BUY_IN_GBP + rebuys * REBUY_GBP + (addOn ? ADD_ON_GBP : 0);
      const gameProfit = winMoney - paid;

      p.gamesPlayed += 1;
      p.attendancePoints += 1;
      p.rebuys += rebuys;
      if (rebuys > p.mostRebuysSingle) p.mostRebuysSingle = rebuys;
      if (addOn) p.addOns += 1;
      p.cashPaid += paid;
      p.winnings += winMoney;

      if (pos !== null) {
        p.positions.push(pos);
        p.placementPoints += calculatePlacementPoints(pos);
        if (pos === 1) p.wins += 1;
        if (pos <= 3) p.podiums += 1;
        if (pos === bubblePos && winMoney === 0) p.bubbleFinishes += 1;

        // Track Final 2 deal vs played out for top 2 finishers
        if (pos === 1 || pos === 2) {
          if (game.finalTwoDeal) p.dealsMade += 1;
          else p.headsUpPlayedOut += 1;
        }
      }

      // Track multi-KOs (each entry in knockedOutBy is 1 knockout!)
      const killers = (entry.knockedOutBy || []).map(k => k.trim()).filter(Boolean);
      for (const killerName of killers) {
        const killer = getOrCreate(killerName);
        killer.knockOuts += 1;
        totalKnockouts += 1;
        killer.playerKnockoutMap[p.name] = (killer.playerKnockoutMap[p.name] || 0) + 1;

        p.timesKnockedOut += 1;
        p.knockedOutByMap[killer.name] = (p.knockedOutByMap[killer.name] || 0) + 1;
      }

      // Track Seat Positioning
      if (entry.seat && entry.seat >= 1 && entry.seat <= 12) {
        p.seatHistory.push({
          seat: entry.seat,
          position: pos,
          profit: gameProfit,
          won: pos === 1,
        });

        const sRow = seatAgg.get(entry.seat) || { games: 0, wins: 0, podiums: 0, positions: [], totalProfit: 0 };
        sRow.games += 1;
        if (pos === 1) sRow.wins += 1;
        if (pos !== null && pos <= 3) sRow.podiums += 1;
        if (pos !== null) sRow.positions.push(pos);
        sRow.totalProfit += gameProfit;
        seatAgg.set(entry.seat, sRow);
      }
    }
  }

  // Finalize per-player stats
  const allStats: Season2027PlayerStats[] = Array.from(playerMap.values()).map(p => {
    const totalPoints = p.attendancePoints + p.placementPoints + p.knockOuts;
    const profit = p.winnings - p.cashPaid;
    const winPercentage = p.gamesPlayed > 0 ? Number(((p.wins / p.gamesPlayed) * 100).toFixed(1)) : 0;
    const avgFinish =
      p.positions.length > 0
        ? Number((p.positions.reduce((a, b) => a + b, 0) / p.positions.length).toFixed(2))
        : 0;

    // Top rival (most knocked out by)
    let rivalPlayer = 'None';
    let rivalKoCount = 0;
    for (const [k, cnt] of Object.entries(p.knockedOutByMap)) {
      if (cnt > rivalKoCount) {
        rivalKoCount = cnt;
        rivalPlayer = `${k} (${cnt}x)`;
      }
    }

    // Top bullied target (most knocked out)
    let bulliedPlayer = 'None';
    let bulliedKoCount = 0;
    for (const [v, cnt] of Object.entries(p.playerKnockoutMap)) {
      if (cnt > bulliedKoCount) {
        bulliedKoCount = cnt;
        bulliedPlayer = `${v} (${cnt}x)`;
      }
    }

    // Per-player best/worst seat
    const bySeat = new Map<number, { positions: number[]; wins: number; games: number }>();
    for (const sh of p.seatHistory) {
      const curr = bySeat.get(sh.seat) || { positions: [], wins: 0, games: 0 };
      curr.games += 1;
      if (sh.won) curr.wins += 1;
      if (sh.position !== null) curr.positions.push(sh.position);
      bySeat.set(sh.seat, curr);
    }

    let bestSeat: Season2027PlayerStats['bestSeat'] = null;
    let worstSeat: Season2027PlayerStats['worstSeat'] = null;
    for (const [seatNum, info] of bySeat.entries()) {
      if (info.positions.length === 0) continue;
      const sAvg = Number((info.positions.reduce((a, b) => a + b, 0) / info.positions.length).toFixed(2));
      if (!bestSeat || sAvg < bestSeat.avgFinish || (sAvg === bestSeat.avgFinish && info.wins > bestSeat.wins)) {
        bestSeat = { seat: seatNum, label: getSeatLabel(seatNum), avgFinish: sAvg, wins: info.wins, games: info.games };
      }
      if (!worstSeat || sAvg > worstSeat.avgFinish) {
        worstSeat = { seat: seatNum, label: getSeatLabel(seatNum), avgFinish: sAvg, games: info.games };
      }
    }

    const isQualified = p.isCore || p.gamesPlayed >= GUEST_QUALIFICATION_GAMES;

    return {
      rank: 0,
      name: p.name,
      isCore: p.isCore,
      isQualified,
      gamesPlayed: p.gamesPlayed,
      wins: p.wins,
      podiums: p.podiums,
      points: totalPoints,
      placementPoints: p.placementPoints,
      attendancePoints: p.attendancePoints,
      knockOuts: p.knockOuts,
      timesKnockedOut: p.timesKnockedOut,
      rebuys: p.rebuys,
      addOns: p.addOns,
      cashPaid: p.cashPaid,
      winnings: p.winnings,
      profit,
      bonusChips: totalPoints * BONUS_CHIPS_PER_POINT,
      winPercentage,
      avgFinish,
      bubbleFinishes: p.bubbleFinishes,
      mostRebuysSingle: p.mostRebuysSingle,
      dealsMade: p.dealsMade,
      headsUpPlayedOut: p.headsUpPlayedOut,
      rivalPlayer,
      rivalKoCount,
      bulliedPlayer,
      bulliedKoCount,
      playerKnockoutMap: p.playerKnockoutMap,
      knockedOutByMap: p.knockedOutByMap,
      seatHistory: p.seatHistory,
      bestSeat,
      worstSeat,
    };
  });

  const sortStandings = (list: Season2027PlayerStats[]) =>
    list.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (b.profit !== a.profit) return b.profit - a.profit;
      return a.name.localeCompare(b.name);
    });

  const qualifiedStandings = sortStandings(allStats.filter(p => p.isQualified)).map((p, idx) => ({
    ...p,
    rank: idx + 1,
  }));

  const pendingGuests = sortStandings(allStats.filter(p => !p.isQualified && p.gamesPlayed > 0));

  // Seat Analytics
  const seatAnalytics: SeatAnalyticsRow[] = SEAT_OPTIONS.map(opt => {
    const agg = seatAgg.get(opt.seat);
    if (!agg || agg.games === 0) {
      return {
        seat: opt.seat,
        card: opt.card,
        label: `Seat ${opt.seat} (${opt.card})`,
        games: 0,
        wins: 0,
        podiums: 0,
        winRate: 0,
        avgFinish: 0,
        totalProfit: 0,
      };
    }
    const avgFinish =
      agg.positions.length > 0
        ? Number((agg.positions.reduce((a, b) => a + b, 0) / agg.positions.length).toFixed(2))
        : 0;
    return {
      seat: opt.seat,
      card: opt.card,
      label: `Seat ${opt.seat} (${opt.card})`,
      games: agg.games,
      wins: agg.wins,
      podiums: agg.podiums,
      winRate: Number(((agg.wins / agg.games) * 100).toFixed(1)),
      avgFinish,
      totalProfit: agg.totalProfit,
    };
  });

  const playedSeats = seatAnalytics.filter(s => s.games > 0);
  const luckySeat =
    playedSeats.length > 0
      ? [...playedSeats].sort((a, b) => b.wins - a.wins || a.avgFinish - b.avgFinish || b.totalProfit - a.totalProfit)[0]
      : null;
  const cursedSeat =
    playedSeats.length > 0
      ? [...playedSeats].sort((a, b) => b.avgFinish - a.avgFinish || a.totalProfit - b.totalProfit)[0]
      : null;

  const totalGames = sortedGames.length;
  const dealAnalytics: DealAnalyticsSummary = {
    totalGames,
    dealGames,
    playedOutGames,
    dealPercentage: totalGames > 0 ? Number(((dealGames / totalGames) * 100).toFixed(1)) : 0,
  };

  return {
    games: sortedGames,
    qualifiedStandings,
    pendingGuests,
    allPlayerStats: [...qualifiedStandings, ...pendingGuests],
    seatAnalytics,
    luckySeat,
    cursedSeat,
    dealAnalytics,
    totalMainPot,
    totalSidePot,
    totalKnockouts,
  };
}

// ============================================================
// FIRESTORE PERSISTENCE (seasons/2027/games)
// ============================================================

function getGamesCollection() {
  const db = getFirestoreDb();
  if (!db) throw new Error('Firebase Firestore is not configured.');
  return db.collection('seasons').doc('2027').collection('games');
}

export async function get2027Games(): Promise<Game2027Record[]> {
  try {
    const db = getFirestoreDb();
    if (!db) return [];
    const snap = await db.collection('seasons').doc('2027').collection('games').orderBy('date', 'asc').get();
    return snap.docs.map(doc => ({ id: doc.id, ...(doc.data() as Omit<Game2027Record, 'id'>) }));
  } catch (err) {
    console.error('[Season2027] Failed to load games from Firestore:', err);
    return [];
  }
}

export async function get2027SeasonSummary(): Promise<Season2027Summary> {
  const games = await get2027Games();
  return compute2027SeasonStats(games);
}

export async function save2027Game(
  payload: Omit<Game2027Record, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<Game2027Record> {
  const col = getGamesCollection();
  const now = Date.now();

  if (existingId) {
    const ref = col.doc(existingId);
    const snap = await ref.get();
    const createdAt = snap.exists ? (snap.data()?.createdAt || now) : now;
    const record: Omit<Game2027Record, 'id'> = {
      ...payload,
      createdAt,
      updatedAt: now,
    };
    await ref.set(record);
    return { id: existingId, ...record };
  }

  const ref = col.doc();
  const record: Omit<Game2027Record, 'id'> = {
    ...payload,
    createdAt: now,
    updatedAt: now,
  };
  await ref.set(record);
  return { id: ref.id, ...record };
}

export async function delete2027Game(id: string): Promise<void> {
  const col = getGamesCollection();
  const gameRef = col.doc(id);
  // Clean up any photos stored in the game's subcollection
  const photosSnap = await gameRef.collection('photos').get();
  if (!photosSnap.empty) {
    const batch = gameRef.firestore.batch();
    photosSnap.docs.forEach(d => batch.delete(d.ref));
    await batch.commit();
  }
  await gameRef.delete();
}

export async function get2027GamePhotos(gameId: string): Promise<Game2027Photo[]> {
  try {
    const col = getGamesCollection();
    const snap = await col.doc(gameId).collection('photos').orderBy('uploadedAt', 'asc').get();
    return snap.docs.map(d => ({
      id: d.id,
      ...(d.data() as Omit<Game2027Photo, 'id'>),
    }));
  } catch (err) {
    console.error('[Season2027] Failed to load game photos:', err);
    return [];
  }
}

export async function save2027GamePhotos(gameId: string, photos: Game2027Photo[]): Promise<number> {
  const col = getGamesCollection();
  const photosCol = col.doc(gameId).collection('photos');
  const existing = await photosCol.get();

  const batch = col.firestore.batch();
  existing.docs.forEach(d => batch.delete(d.ref));

  const now = Date.now();
  const validPhotos = photos.filter(p => p.dataUrl && p.dataUrl.startsWith('data:image/'));
  validPhotos.forEach((p, idx) => {
    const ref = photosCol.doc();
    batch.set(ref, {
      dataUrl: p.dataUrl,
      caption: (p.caption || '').trim(),
      uploadedAt: p.uploadedAt || now + idx,
    });
  });

  await batch.commit();
  return validPhotos.length;
}

export async function get2027GamesWithPhotos(): Promise<{ gameId: string; title: string; date: string; photos: Game2027Photo[] }[]> {
  try {
    const games = await get2027Games();
    const withPhotos = await Promise.all(
      games.map(async g => {
        const photos = await get2027GamePhotos(g.id);
        return { gameId: g.id, title: g.title, date: g.date, photos };
      })
    );
    return withPhotos.filter(item => item.photos.length > 0).reverse();
  } catch (err) {
    console.error('[Season2027] Failed to load games with photos:', err);
    return [];
  }
}
