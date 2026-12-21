import type { Metadata } from 'next';
import Link from 'next/link';
import HistoricalArchiveSubNav from '@/components/HistoricalArchiveSubNav';
import CareerTrajectoryChart, { type TrajectorySeries } from '@/components/CareerTrajectoryChart';
import {
  HISTORICAL_SEASONS,
  getHistoricalCombinedStandings,
} from '@/lib/archiveHistory';
import { ARCHIVE_2026_STANDINGS } from '@/lib/archive2026';
import { Archive, Trophy, ArrowRight, Coins, Skull, CalendarDays, Download } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Historical Vault (2013–2019) | E.P.T. Poker League',
  description: 'Explore the classic E.P.T. Poker League seasons from 2013, 2014, 2015, and 2019 — standings, champions, and game-by-game results.',
};

export default function HistoricalArchivePage() {
  const combined = getHistoricalCombinedStandings();
  const totalGames = HISTORICAL_SEASONS.reduce((acc, s) => acc + s.games.length, 0);
  const totalKOs = combined.reduce((acc, p) => acc + p.knockOuts, 0);
  const totalWinnings = combined.reduce((acc, p) => acc + p.winnings, 0);

  // Build Multi-Season Career Trajectory (2013 -> 2014 -> 2015 -> 2019 -> 2026) for top 6 legends
  const trajYears = [...HISTORICAL_SEASONS.map(s => s.year), 2026];
  const palette = ['#f3d98b', '#34d399', '#38bdf8', '#f87171', '#c084fc', '#fb923c'];
  const coreLegends = ['Edward Wearing', 'Luke Daly', 'Georgina Wearing', 'Chris Daly', 'Dave Taylor', 'Daniel Horne'];
  const trajSeries: TrajectorySeries[] = coreLegends.map((name, idx) => {
    let cumPts = 0;
    let cumProfit = 0;
    const pointsByYear: number[] = [];
    const profitByYear: number[] = [];
    for (const yr of trajYears) {
      if (yr === 2026) {
        const p26 = ARCHIVE_2026_STANDINGS.find(p => p.name === name);
        cumPts += p26?.points || 0;
        cumProfit += p26?.profit || 0;
      } else {
        const s = HISTORICAL_SEASONS.find(x => x.year === yr);
        const p = s?.standings.find(x => x.name === name);
        cumPts += p?.points || 0;
        cumProfit += p?.profit || 0;
      }
      pointsByYear.push(cumPts);
      profitByYear.push(cumProfit);
    }
    return { name, color: palette[idx % palette.length], pointsByYear, profitByYear };
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans">
      <HistoricalArchiveSubNav />

      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-amber-500/40 bg-gradient-to-br from-[#1b1409] via-charcoal-card to-black p-6 sm:p-8 shadow-[0_12px_40px_rgba(245,158,11,0.16)]">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest">
            <Archive size={13} />
            <span>Classic Era · 2013 – 2019</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            E.P.T. Historical Vault
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Four legendary seasons of E.P.T. Poker League history (<strong className="text-gold">2013, 2014, 2015, and 2019</strong>) — preserved with full final standings, career totals, and game-by-game results.
          </p>
          <div className="pt-2">
            <a
              href="/EPT_Classic_Archive_2013_2019_Mobile.pdf"
              download="EPT_Classic_Archive_2013_2019_Mobile.pdf"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-black font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_18px_rgba(212,175,55,0.35)] hover:brightness-110 transition"
            >
              <Download size={14} />
              <span>Download 2013–2019 Almanac PDF</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mt-6">
          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 text-center">
            <div className="text-xl sm:text-2xl font-black text-gold font-mono">{HISTORICAL_SEASONS.length}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">Classic Seasons</div>
          </div>
          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 text-center">
            <div className="text-xl sm:text-2xl font-black text-white font-mono">{totalGames}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">Archived Games</div>
          </div>
          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 text-center">
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono whitespace-nowrap">£{totalWinnings.toLocaleString()}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">Winnings Paid</div>
          </div>
          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 text-center">
            <div className="text-xl sm:text-2xl font-black text-red-400 font-mono">{totalKOs}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">Recorded KOs</div>
          </div>
        </div>
      </section>

      {/* Season Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          Browse by Season
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HISTORICAL_SEASONS.map(season => {
            const champ = season.standings[0];
            const profitKing = [...season.standings].sort((a, b) => b.profit - a.profit)[0];
            return (
              <Link
                key={season.year}
                href={`/archive/${season.year}`}
                className="group rounded-2xl border border-gold/30 hover:border-gold bg-charcoal-card p-5 flex flex-col justify-between gap-4 transition-all shadow-lg"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/35 text-gold font-mono font-black text-xs">
                      {season.year}
                    </span>
                    <span className="text-xs font-mono text-zinc-400 inline-flex items-center gap-1">
                      <CalendarDays size={12} /> {season.games.length} Games · {season.standings.length} Players
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white group-hover:text-gold transition">
                    {season.label}
                  </h3>
                  <p className="text-xs text-zinc-400">{season.subtitle}</p>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="rounded-xl bg-black/40 border border-white/10 p-2.5">
                      <div className="text-[10px] uppercase tracking-wider text-gold font-bold flex items-center gap-1">
                        <Trophy size={11} /> Top Scorer
                      </div>
                      <div className="font-black text-white mt-0.5">{champ?.name}</div>
                      <div className="text-[11px] font-mono text-zinc-400">{champ?.points} pts · {champ?.wins}W</div>
                    </div>
                    <div className="rounded-xl bg-black/40 border border-white/10 p-2.5">
                      <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                        <Coins size={11} /> Profit Leader
                      </div>
                      <div className="font-black text-white mt-0.5">{profitKing?.name}</div>
                      <div className="text-[11px] font-mono text-emerald-400">
                        {profitKing && profitKing.profit >= 0 ? `+£${profitKing.profit}` : `-£${Math.abs(profitKing?.profit || 0)}`}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-black uppercase tracking-wider text-gold">
                  <span>View {season.year} Standings &amp; Games</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Career Trajectory Chart (2013 -> 2026) */}
      <CareerTrajectoryChart years={trajYears} series={trajSeries} />

      {/* Combined 2013-2019 All-Time Leaderboard */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
            All-Time Classic Era Standings (2013–2019)
          </h2>
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-zinc-400">
            <Skull size={13} className="text-red-400" /> Combined 4 Seasons
          </span>
        </div>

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
              {combined.map((p, idx) => {
                const profitColor = p.profit > 0 ? 'text-emerald-400' : p.profit < 0 ? 'text-red-400' : 'text-zinc-400';
                return (
                  <tr key={p.name} className={idx < 3 ? 'bg-gold/[0.06]' : 'hover:bg-white/5'}>
                    <td className="py-3 px-3 text-center font-mono font-black text-white">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                    </td>
                    <td className="py-3 px-3 font-bold text-white">{p.name}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-400">{p.seasonsPlayed}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.gamesPlayed}</td>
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
