import React from 'react';
import { Armchair, Handshake, Swords, Sparkles, Skull, Trophy } from 'lucide-react';
import type { Season2027Summary } from '@/lib/season2027-shared';

interface Props {
  summary: Season2027Summary;
}

export default function SeatAndDealAnalytics({ summary }: Props) {
  const { seatAnalytics, luckySeat, cursedSeat, dealAnalytics, qualifiedStandings, games } = summary;
  const standardSeats = seatAnalytics.filter(s => s.seat <= 8);
  const overflowSeats = seatAnalytics.filter(s => s.seat > 8 && s.games > 0);
  const visibleSeats = [...standardSeats, ...overflowSeats];
  const playersWithSeats = qualifiedStandings.filter(p => p.bestSeat !== null);

  return (
    <section className="space-y-6 rounded-3xl border border-gold/35 bg-gradient-to-br from-[#0c1812] via-charcoal-card to-black p-5 sm:p-7 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gold/20 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[10px] font-black uppercase tracking-widest">
            <Armchair size={12} />
            New for 2027 · Firestore Telemetry
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Seat Positioning &amp; Final-2 Deals
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Tracking rectangle table seats (Cards Ace–8 + Overflow 9–12) and whether heads-up finishes end in a chop/deal or get played out.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-zinc-300">
            2027 Games Logged: <strong className="text-gold">{games.length}</strong>
          </span>
        </div>
      </div>

      {/* Top Row: Lucky Seat, Cursed Seat, Final 2 Deal Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Lucky Seat */}
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-black uppercase tracking-widest">
            <Sparkles size={14} />
            <span>Lucky Seat of 2027</span>
          </div>
          {luckySeat ? (
            <>
              <div className="text-2xl font-black text-white">{luckySeat.label}</div>
              <div className="text-xs text-zinc-300 font-mono">
                {luckySeat.wins} Wins ({luckySeat.winRate}%) · Avg #{luckySeat.avgFinish} ·{' '}
                <span className={luckySeat.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                  {luckySeat.totalProfit >= 0 ? `+£${luckySeat.totalProfit}` : `-£${Math.abs(luckySeat.totalProfit)}`}
                </span>
              </div>
            </>
          ) : (
            <div className="text-xs text-zinc-400 pt-1">Waiting for Game 1 seat draws...</div>
          )}
        </div>

        {/* Cursed Seat */}
        <div className="rounded-2xl border border-red-500/35 bg-red-950/20 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-black uppercase tracking-widest">
            <Skull size={14} />
            <span>Cursed Seat of 2027</span>
          </div>
          {cursedSeat ? (
            <>
              <div className="text-2xl font-black text-white">{cursedSeat.label}</div>
              <div className="text-xs text-zinc-300 font-mono">
                Avg Finish #{cursedSeat.avgFinish} · {cursedSeat.wins} Wins ·{' '}
                <span className={cursedSeat.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                  {cursedSeat.totalProfit >= 0 ? `+£${cursedSeat.totalProfit}` : `-£${Math.abs(cursedSeat.totalProfit)}`}
                </span>
              </div>
            </>
          ) : (
            <div className="text-xs text-zinc-400 pt-1">Waiting for Game 1 seat draws...</div>
          )}
        </div>

        {/* Final 2 Deal Tracker */}
        <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-black uppercase tracking-widest">
            <Handshake size={14} />
            <span>Final 2 Deal Tracker</span>
          </div>
          {dealAnalytics.totalGames > 0 ? (
            <>
              <div className="text-2xl font-black text-white font-mono">
                {dealAnalytics.dealPercentage}% <span className="text-sm font-sans font-bold text-amber-300">Chop Rate</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-zinc-300 font-mono">
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <Handshake size={12} /> {dealAnalytics.dealGames} Deals
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <Swords size={12} /> {dealAnalytics.playedOutGames} Played Out
                </span>
              </div>
            </>
          ) : (
            <div className="text-xs text-zinc-400 pt-1">Tracks chops vs. heads-up battles starting Game 1.</div>
          )}
        </div>
      </div>

      {/* Full Seat Breakdown Grid (Cards Ace-8 + Overflow) */}
      <div className="space-y-3">
        <h3 className="text-xs font-black uppercase tracking-widest text-gold">
          Table Seat Performance (Rectangle Layout · Ace–8 + Overflow)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {visibleSeats.map(s => (
            <div
              key={s.seat}
              className={`rounded-xl border p-3 space-y-1 ${
                luckySeat && s.seat === luckySeat.seat
                  ? 'border-emerald-400/50 bg-emerald-500/10'
                  : cursedSeat && s.seat === cursedSeat.seat
                  ? 'border-red-400/40 bg-red-500/10'
                  : 'border-white/10 bg-black/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white">{s.label}</span>
                <span className="text-[10px] font-mono text-zinc-400">{s.games}g</span>
              </div>
              {s.games > 0 ? (
                <div className="text-[11px] font-mono text-zinc-300 space-y-0.5">
                  <div className="flex justify-between">
                    <span>Wins: <strong className="text-gold">{s.wins}</strong></span>
                    <span>Avg: <strong>#{s.avgFinish}</strong></span>
                  </div>
                  <div className={s.totalProfit >= 0 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                    {s.totalProfit >= 0 ? `+£${s.totalProfit}` : `-£${Math.abs(s.totalProfit)}`} net
                  </div>
                </div>
              ) : (
                <div className="text-[10px] text-zinc-500 italic">No draws yet</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Per-Player Best & Worst Seat */}
      {playersWithSeats.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-white/10">
          <h3 className="text-xs font-black uppercase tracking-widest text-gold flex items-center gap-1.5">
            <Trophy size={13} />
            <span>Player Seat Specialties &amp; Heads-Up Record</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {playersWithSeats.map(p => (
              <div key={p.name} className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-1">
                <div className="text-xs font-black text-white">{p.name}</div>
                {p.bestSeat && (
                  <div className="text-[11px] text-emerald-300 font-mono">
                    Best: <strong>{p.bestSeat.label}</strong> (Avg #{p.bestSeat.avgFinish})
                  </div>
                )}
                {p.worstSeat && p.worstSeat.seat !== p.bestSeat?.seat && (
                  <div className="text-[11px] text-red-300 font-mono">
                    Worst: <strong>{p.worstSeat.label}</strong> (Avg #{p.worstSeat.avgFinish})
                  </div>
                )}
                <div className="text-[10px] text-zinc-400 font-mono pt-0.5">
                  Deals: {p.dealsMade} · Played Out: {p.headsUpPlayedOut}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
