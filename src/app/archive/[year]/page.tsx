import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HistoricalArchiveSubNav from '@/components/HistoricalArchiveSubNav';
import {
  HISTORICAL_SEASONS,
  getHistoricalSeasonByYear,
} from '@/lib/archiveHistory';
import { Trophy, Coins, Skull, CalendarDays, Flame, Award, Shield, Sparkles } from 'lucide-react';

interface Props {
  params: Promise<{ year: string }>;
}

export async function generateStaticParams() {
  return HISTORICAL_SEASONS.map(s => ({ year: String(s.year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const season = getHistoricalSeasonByYear(Number(year));
  if (!season) return { title: 'Season Not Found | E.P.T. Archive' };
  return {
    title: `${season.label} Archive | E.P.T. Poker League`,
    description: `Final standings, leaders, and game-by-game results from the ${season.label} poker league season.`,
  };
}

export default async function HistoricalSeasonDetailPage({ params }: Props) {
  const { year } = await params;
  const season = getHistoricalSeasonByYear(Number(year));
  if (!season) notFound();

  const leader = season.standings[0];
  const profitKing = [...season.standings].sort((a, b) => b.profit - a.profit)[0];
  const koKing = [...season.standings].sort((a, b) => b.knockOuts - a.knockOuts)[0];
  const totalWinnings = season.standings.reduce((acc, p) => acc + p.winnings, 0);

  // Compute Classic Season Superlatives
  const rebuyKing = [...season.standings].sort((a, b) => b.rebuys - a.rebuys)[0];
  const ironman = [...season.standings].sort((a, b) => b.gamesPlayed - a.gamesPlayed || b.points - a.points)[0];
  const bestWinRatePlayer = [...season.standings]
    .filter(p => p.gamesPlayed >= 3 && p.wins > 0)
    .sort((a, b) => b.wins / b.gamesPlayed - a.wins / a.gamesPlayed)[0];

  let biggestNight = { name: '', winnings: 0, date: '' };
  const podiumsNoWin = new Map<string, number>();
  const winSet = new Set(season.standings.filter(p => p.wins > 0).map(p => p.name));
  for (const g of season.games) {
    for (const r of g.results) {
      if (r.winnings > biggestNight.winnings) {
        biggestNight = { name: r.name, winnings: r.winnings, date: g.date };
      }
      if (r.place <= 3 && !winSet.has(r.name)) {
        podiumsNoWin.set(r.name, (podiumsNoWin.get(r.name) || 0) + 1);
      }
    }
  }
  const bridesmaidEntry = Array.from(podiumsNoWin.entries()).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans">
      <HistoricalArchiveSubNav />

      {/* Header */}
      <section className="rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-[#171209] via-charcoal-card to-black p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-xs font-black uppercase tracking-widest">
            <CalendarDays size={13} />
            Historical Season · {season.games.length} Games
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            {season.label}
          </h1>
          <p className="text-sm sm:text-base text-zinc-300">{season.subtitle}</p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-gold/35 bg-black/45 p-4 space-y-1">
            <div className="text-[11px] font-black uppercase tracking-widest text-gold flex items-center gap-1.5">
              <Trophy size={13} /> Points Leader
            </div>
            <div className="text-xl font-black text-white">{leader?.name}</div>
            <div className="text-xs font-mono text-zinc-400">
              {leader?.points} pts · {leader?.wins} wins · {leader?.gamesPlayed} games
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/35 bg-black/45 p-4 space-y-1">
            <div className="text-[11px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
              <Coins size={13} /> Top Profit
            </div>
            <div className="text-xl font-black text-white">{profitKing?.name}</div>
            <div className="text-xs font-mono text-emerald-400">
              {profitKing && profitKing.profit >= 0 ? `+£${profitKing.profit}` : `-£${Math.abs(profitKing?.profit || 0)}`} (£{profitKing?.winnings} won)
            </div>
          </div>

          <div className="rounded-2xl border border-red-500/35 bg-black/45 p-4 space-y-1">
            <div className="text-[11px] font-black uppercase tracking-widest text-red-400 flex items-center gap-1.5">
              <Skull size={13} /> {koKing && koKing.knockOuts > 0 ? 'KO Leader' : 'Total Winnings'}
            </div>
            {koKing && koKing.knockOuts > 0 ? (
              <>
                <div className="text-xl font-black text-white">{koKing.name}</div>
                <div className="text-xs font-mono text-zinc-400">{koKing.knockOuts} Knockouts</div>
              </>
            ) : (
              <>
                <div className="text-xl font-black text-white font-mono">£{totalWinnings}</div>
                <div className="text-xs font-mono text-zinc-400">Paid across {season.games.length} nights</div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Classic Season Superlatives */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          {season.year} Season Superlatives &amp; Awards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rebuyKing && rebuyKing.rebuys > 0 && (
            <div className="rounded-2xl border border-amber-500/30 bg-charcoal-card p-4 space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                <Flame size={13} /> ATM Sponsor (Rebuy King)
              </div>
              <div className="text-lg font-black text-white">{rebuyKing.name}</div>
              <div className="text-xs font-mono text-zinc-400">{rebuyKing.rebuys} Rebuys across {rebuyKing.gamesPlayed} games</div>
            </div>
          )}

          {biggestNight.winnings > 0 && (
            <div className="rounded-2xl border border-emerald-500/30 bg-charcoal-card p-4 space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                <Sparkles size={13} /> Biggest Single-Night Cash
              </div>
              <div className="text-lg font-black text-white">{biggestNight.name}</div>
              <div className="text-xs font-mono text-emerald-300">£{biggestNight.winnings} on {biggestNight.date}</div>
            </div>
          )}

          {bestWinRatePlayer && (
            <div className="rounded-2xl border border-gold/30 bg-charcoal-card p-4 space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-gold flex items-center gap-1.5">
                <Award size={13} /> Highest Win Rate (3+ Games)
              </div>
              <div className="text-lg font-black text-white">{bestWinRatePlayer.name}</div>
              <div className="text-xs font-mono text-zinc-300">
                {((bestWinRatePlayer.wins / bestWinRatePlayer.gamesPlayed) * 100).toFixed(1)}% ({bestWinRatePlayer.wins}W in {bestWinRatePlayer.gamesPlayed}g)
              </div>
            </div>
          )}

          {ironman && (
            <div className="rounded-2xl border border-cyan-500/30 bg-charcoal-card p-4 space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
                <Shield size={13} /> Ironman Attendance
              </div>
              <div className="text-lg font-black text-white">{ironman.name}</div>
              <div className="text-xs font-mono text-zinc-400">{ironman.gamesPlayed} Games Played</div>
            </div>
          )}

          {bridesmaidEntry && (
            <div className="rounded-2xl border border-purple-500/30 bg-charcoal-card p-4 space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-purple-300 flex items-center gap-1.5">
                <Trophy size={13} /> Bridesmaid Award
              </div>
              <div className="text-lg font-black text-white">{bridesmaidEntry[0]}</div>
              <div className="text-xs font-mono text-zinc-400">{bridesmaidEntry[1]} podiums without a win</div>
            </div>
          )}
        </div>
      </section>

      {/* Final Standings Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          {season.year} Final Standings
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gold/30 bg-charcoal-card shadow-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-gold/15 text-gold text-[11px] font-black uppercase tracking-wider border-b border-gold/25">
                <th className="py-3 px-3 text-center">#</th>
                <th className="py-3 px-3">Player</th>
                <th className="py-3 px-2.5 text-center">GP</th>
                <th className="py-3 px-2.5 text-center">Wins</th>
                <th className="py-3 px-2.5 text-center">Rebuys</th>
                {season.year !== 2013 && <th className="py-3 px-2.5 text-center">KOs</th>}
                <th className="py-3 px-3 text-center">Points</th>
                <th className="py-3 px-3 text-right">Paid</th>
                <th className="py-3 px-3 text-right">Won</th>
                <th className="py-3 px-3 text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {season.standings.map(p => {
                const profitColor = p.profit > 0 ? 'text-emerald-400' : p.profit < 0 ? 'text-red-400' : 'text-zinc-400';
                return (
                  <tr key={p.name} className={p.rank <= 3 ? 'bg-gold/[0.06]' : 'hover:bg-white/5'}>
                    <td className="py-3 px-3 text-center font-mono font-black text-white">
                      {p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : p.rank === 3 ? '🥉' : p.rank}
                    </td>
                    <td className="py-3 px-3 font-bold text-white">{p.name}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.gamesPlayed}</td>
                    <td className="py-3 px-2.5 text-center font-mono font-bold text-white">{p.wins}</td>
                    <td className="py-3 px-2.5 text-center font-mono text-zinc-400">{p.rebuys}</td>
                    {season.year !== 2013 && (
                      <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.knockOuts}</td>
                    )}
                    <td className="py-3 px-3 text-center font-mono font-black text-gold text-base">{p.points}</td>
                    <td className="py-3 px-3 text-right font-mono text-zinc-400">£{p.cashPaid}</td>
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

      {/* Game-by-Game Results */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
          {season.year} Game-by-Game Results ({season.games.length} Games)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {season.games.map(g => (
            <div key={g.gameNum} className="rounded-2xl border border-white/10 bg-charcoal-card p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-gold">
                    Game {g.gameNum}
                  </span>
                  <div className="text-sm font-bold text-white">{g.date}</div>
                </div>
                {g.pot > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold font-mono font-black text-xs">
                    Pot £{g.pot}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {g.results.map(r => (
                  <span
                    key={`${g.gameNum}-${r.name}`}
                    className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1.5 ${
                      r.place === 1
                        ? 'bg-gold/20 border-gold/50 text-white font-bold'
                        : r.place === 2
                        ? 'bg-white/10 border-white/25 text-zinc-100'
                        : r.place === 3
                        ? 'bg-amber-700/15 border-amber-600/35 text-zinc-200'
                        : 'bg-black/30 border-white/5 text-zinc-400'
                    }`}
                  >
                    <span className="font-mono font-black text-gold">#{r.place}</span>
                    <span>{r.name}</span>
                    {r.winnings > 0 && <span className="font-mono text-emerald-400 font-bold">£{r.winnings}</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
