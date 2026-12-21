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
  position: number | null;
  seat: number | null;
  winnings: number;
  rebuys: number;
  addOn: boolean;
  knockedOutBy: string[];
}

export interface Game2027Photo {
  id?: string;
  dataUrl: string;
  caption?: string;
  uploadedAt?: number;
}

export interface Game2027Record {
  id: string;
  gameNumber: number;
  date: string;
  title: string;
  isGrandFinal: boolean;
  potTotal: number;
  sidePot: number;
  finalTwoDeal: boolean;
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
  isQualified: boolean;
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
  pendingGuests: Season2027PlayerStats[];
  allPlayerStats: Season2027PlayerStats[];
  seatAnalytics: SeatAnalyticsRow[];
  luckySeat: SeatAnalyticsRow | null;
  cursedSeat: SeatAnalyticsRow | null;
  dealAnalytics: DealAnalyticsSummary;
  totalMainPot: number;
  totalSidePot: number;
  totalKnockouts: number;
}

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
