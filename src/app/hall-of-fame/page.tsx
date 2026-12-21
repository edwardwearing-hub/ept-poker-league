import type { Metadata } from 'next';
import Link from 'next/link';
import { HISTORICAL_SEASONS } from '@/lib/archiveHistory';
import { ARCHIVE_2026_STANDINGS, ARCHIVE_2026_SUMMARY, ARCHIVE_2026_GAMES } from '@/lib/archive2026';
import { get2027SeasonSummary } from '@/lib/season2027';
import HeadToHeadComparator, { type H2HGameSnapshot } from '@/components/HeadToHeadComparator';
import { Crown, Trophy, Skull, Coins, Flame, CalendarDays, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'All-Time Hall of Fame (2013–2027) | E.P.T. Poker League',
  description: 'The complete Champions Wall, All-Time Records, and combined career standings across every E.P.T. Poker League season from 2013 to 2027.',
};

interface AllTimePlayer {
  name: string;
  seasons: number;
  games: number;
  wins: number;
  points: number;
  knockOuts: number;
  winnings: number;
  profit: number;
}

export default async function HallOfFamePage() {
  const season2027 = await get2027SeasonSummary();

  // Build All-Time Combined Leaderboard across 2013, 2014, 2015, 2019, 2026, and 2027 (qualified)
  const careerMap = new Map<string, AllTimePlayer>();
  const addSeasonRow = (row: {
    name: string;
    games: number;
    wins: number;
    points: number;
    knockOuts: number;
    winnings: number;
    profit: number;
  }) => {
    if (row.games <= 0) return;
    const key = row.name.trim();
    const curr = careerMap.get(key) || {
      name: key,
      seasons: 0,
      games: 0,
      wins: 0,
      points: 0,
      knockOuts: 0,
      winnings: 0,
      profit: 0,
    };
    curr.seasons += 1;
    curr.games += row.games;
    curr.wins += row.wins;
    curr.points += row.points;
    curr.knockOuts += row.knockOuts;
    curr.winnings += row.winnings;
    curr.profit += row.profit;
    careerMap.set(key, curr);
  };

  let bestSingleSeasonProfit = { name: '', year: 0, profit: -Infinity };

  for (const s of HISTORICAL_SEASONS) {
    for (const p of s.standings) {
      addSeasonRow({
        name: p.name,
        games: p.gamesPlayed,
        wins: p.wins,
        points: p.points,
        knockOuts: p.knockOuts,
        winnings: p.winnings,
        profit: p.profit,
      });
      if (p.profit > bestSingleSeasonProfit.profit) {
        bestSingleSeasonProfit = { name: p.name, year: s.year, profit: p.profit };
      }
    }
  }

  for (const p of ARCHIVE_2026_STANDINGS) {
    addSeasonRow({
      name: p.name,
      games: p.gamesPlayed,
      wins: p.wins,
      points: p.points,
      knockOuts: p.knockOuts,
      winnings: p.winnings,
      profit: p.profit,
    });
    if (p.profit > bestSingleSeasonProfit.profit) {
      bestSingleSeasonProfit = { name: p.name, year: 2026, profit: p.profit };
    }
  }

  if (season2027.games.length > 0) {
    for (const p of season2027.qualifiedStandings) {
      addSeasonRow({
        name: p.name,
        games: p.gamesPlayed,
        wins: p.wins,
        points: p.points,
        knockOuts: p.knockOuts,
        winnings: p.winnings,
        profit: p.profit,
      });
      if (p.profit > bestSingleSeasonProfit.profit) {
        bestSingleSeasonProfit = { name: p.name, year: 2027, profit: p.profit };
      }
    }
  }

  const allTime = Array.from(careerMap.values()).sort(
    (a, b) => b.points - a.points || b.wins - a.wins || b.profit - a.profit
  );

  // Build game snapshots across 2013-2019, 2026, and 2027 for Head-to-Head Comparator
  const h2hGames: H2HGameSnapshot[] = [
    ...HISTORICAL_SEASONS.flatMap(s =>
      s.games.map(g => ({
        year: s.year,
        date: g.date,
        results: g.results.map(r => ({ name: r.name, place: r.place })),
      }))
    ),
    ...ARCHIVE_2026_GAMES.map(g => ({
      year: 2026,
      date: g.date,
      results: g.results.map(r => ({ name: r.name, place: r.place })),
    })),
    ...season2027.games.map(g => ({
      year: 2027,
      date: g.date,
      results: g.players
        .filter(p => p.played && p.position)
        .map(p => ({ name: p.name, place: p.position as number })),
    })),
  ];

  const pointsKing = allTime[0];
  const winsKing = [...allTime].sort((a, b) => b.wins - a.wins || b.points - a.points)[0];
  const profitKing = [...allTime].sort((a, b) => b.profit - a.profit)[0];
  const koKing = [...allTime].sort((a, b) => b.knockOuts - a.knockOuts)[0];
  const ironman = [...allTime].sort((a, b) => b.games - a.games)[0];

  const championsWall = [
    ...HISTORICAL_SEASONS.map(s => ({
      year: String(s.year),
      badge: `${s.year} Season Leader`,
      champion: s.standings[0]?.name || 'TBD',
      detail: `${s.standings[0]?.points || 0} pts · ${s.standings[0]?.wins || 0} wins`,
      href: `/archive/${s.year}`,
    })),
    {
      year: '2026',
      badge: '2026 League Points Champion',
      champion: ARCHIVE_2026_SUMMARY.pointsChampion.name,
      detail: `${ARCHIVE_2026_SUMMARY.pointsChampion.points} pts · 11/11 games`,
      href: '/2026',
    },
    {
      year: '2026 GF',
      badge: '2026 Grand Final Champion',
      champion: ARCHIVE_2026_SUMMARY.grandFinalChampion.name,
      detail: `£180 Final Win · +£${ARCHIVE_2026_SUMMARY.grandFinalChampion.profit} profit · 21 KOs`,
      href: '/2026',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-[#171207] via-charcoal-card to-black p-6 sm:p-8 shadow-[0_15px_45px_rgba(212,175,55,0.2)]">
        <div className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-black uppercase tracking-widest">
            <Crown size={14} />
            E.P.T. Legends · 2013 – 2027
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            All-Time Hall of Fame
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Every champion, all-time record, and combined career total across the <strong className="text-gold">2013–2019 Classic Vault</strong>, the <strong className="text-gold">2026 Season</strong>, and live <strong className="text-emerald-400">2027 play</strong>.
          </p>
        </div>
      </section>

      {/* Champions Wall */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          Champions Wall
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {championsWall.map(c => (
            <Link
              key={`${c.year}-${c.badge}`}
              href={c.href}
              className="group rounded-2xl border border-gold/35 hover:border-gold bg-gradient-to-br from-gold/10 via-charcoal-card to-black p-5 flex flex-col justify-between gap-3 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gold">{c.badge}</span>
                  <Trophy size={15} className="text-gold" />
                </div>
                <div className="text-2xl font-black text-white group-hover:text-gold transition">{c.champion}</div>
                <div className="text-xs font-mono text-zinc-400">{c.detail}</div>
              </div>
              <div className="text-[11px] font-black uppercase tracking-wider text-gold inline-flex items-center gap-1">
                <span>View Season</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All-Time Records */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          All-Time League Records
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Trophy, color: 'text-gold', label: 'All-Time Points King', winner: pointsKing?.name, stat: `${pointsKing?.points || 0} Career Points` },
            { icon: Crown, color: 'text-amber-300', label: 'Most Career Wins', winner: winsKing?.name, stat: `${winsKing?.wins || 0} Titles Won` },
            { icon: Coins, color: 'text-emerald-400', label: 'All-Time Profit King', winner: profitKing?.name, stat: `+£${profitKing?.profit || 0} Net Profit` },
            { icon: Skull, color: 'text-red-400', label: 'All-Time KO Leader', winner: koKing?.name, stat: `${koKing?.knockOuts || 0} Knockouts` },
            { icon: Flame, color: 'text-orange-400', label: 'Best Single-Season Profit', winner: bestSingleSeasonProfit.name, stat: `+£${bestSingleSeasonProfit.profit} (${bestSingleSeasonProfit.year})` },
            { icon: CalendarDays, color: 'text-cyan-400', label: 'All-Time Ironman', winner: ironman?.name, stat: `${ironman?.games || 0} Games Played` },
          ].map(rec => {
            const Icon = rec.icon;
            return (
              <div key={rec.label} className="rounded-2xl border border-white/10 bg-charcoal-card p-4 space-y-1.5">
                <div className={`text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 ${rec.color}`}>
                  <Icon size={14} />
                  <span>{rec.label}</span>
                </div>
                <div className="text-xl font-black text-white">{rec.winner}</div>
                <div className="text-xs font-mono text-zinc-300">{rec.stat}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Head-to-Head Career Comparator */}
      <HeadToHeadComparator players={allTime} games={h2hGames} />

      {/* Combined All-Time Leaderboard */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          All-Time Career Standings (2013–2027)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gold/30 bg-charcoal-card shadow-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-gold/15 text-gold text-[11px] font-black uppercase tracking-wider border-b border-gold/25">
                <th className="py-3 px-3 text-center">#</th>
                <th className="py-3 px-3">Player</th>
                <th className="py-3 px-2.5 text-center">Seasons</th>
                <th className="py-3 px-2.5 text-center">GP</th>
                <th className="py-3 px-2.5 text-center">Wins</th>
                <th className="py-3 px-2.5 text-center">KOs</th>
                <th className="py-3 px-3 text-center">Points</th>
                <th className="py-3 px-3 text-right">Won</th>
                <th className="py-3 px-3 text-right">Net Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {allTime.map((p, idx) => {
                const profitColor = p.profit > 0 ? 'text-emerald-400' : p.profit < 0 ? 'text-red-400' : 'text-zinc-400';
                return (
                  <tr key={p.name} className={idx < 3 ? 'bg-gold/[0.06]' : 'hover:bg-white/5'}>
                    <td className="py-3 px-3 text-center font-mono font-black text-white">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                    </td>
                    <td className="py-3 px-3 font-bold text-white">{p.name}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-400">{p.seasons}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.games}</td>
                    <td className="py-3 px-2.5 text-center font-mono font-bold text-white">{p.wins}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.knockOuts}</td>
                    <td className="py-3 px-3 text-center font-mono font-black text-gold text-base">{p.points}</td>
                    <td className="py-3 px-3 text-right font-mono text-zinc-200">£{p.winnings}</td>
                    <td className={`py-3 px-3 text-right font-mono font-black ${profitColor}`}>
                      {p.profit > 0 ? `+£${p.profit}` : p.profit < 0 ? `-£${Math.abs(p.profit)}` : '£0'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
