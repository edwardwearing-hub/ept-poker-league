'use client';

import React, { useState, useMemo } from 'react';
import { Swords, Trophy, Coins, Skull, CalendarDays } from 'lucide-react';

export interface H2HPlayerSummary {
  name: string;
  seasons: number;
  games: number;
  wins: number;
  points: number;
  knockOuts: number;
  winnings: number;
  profit: number;
}

export interface H2HGameSnapshot {
  year: number;
  date: string;
  results: { name: string; place: number }[];
}

interface Props {
  players: H2HPlayerSummary[];
  games: H2HGameSnapshot[];
}

export default function HeadToHeadComparator({ players, games }: Props) {
  const [playerA, setPlayerA] = useState<string>(players[0]?.name || 'Edward Wearing');
  const [playerB, setPlayerB] = useState<string>(players[1]?.name || 'Luke Daly');

  const statA = useMemo(() => players.find(p => p.name === playerA) || players[0], [players, playerA]);
  const statB = useMemo(() => players.find(p => p.name === playerB) || players[1] || players[0], [players, playerB]);

  const headToHead = useMemo(() => {
    if (!statA || !statB || statA.name === statB.name) {
      return { sharedGames: 0, aBetter: 0, bBetter: 0 };
    }
    let sharedGames = 0;
    let aBetter = 0;
    let bBetter = 0;

    for (const g of games) {
      const rA = g.results.find(r => r.name.toLowerCase() === statA.name.toLowerCase());
      const rB = g.results.find(r => r.name.toLowerCase() === statB.name.toLowerCase());
      if (rA && rB) {
        sharedGames++;
        if (rA.place < rB.place) aBetter++;
        else if (rB.place < rA.place) bBetter++;
      }
    }
    return { sharedGames, aBetter, bBetter };
  }, [games, statA, statB]);

  if (!statA || !statB) return null;

  const metrics = [
    { label: 'Career Points', icon: Trophy, a: statA.points, b: statB.points, fmt: (v: number) => `${v}` },
    { label: 'Career Wins', icon: Trophy, a: statA.wins, b: statB.wins, fmt: (v: number) => `${v}` },
    { label: 'Games Played', icon: CalendarDays, a: statA.games, b: statB.games, fmt: (v: number) => `${v}` },
    { label: 'Knockouts', icon: Skull, a: statA.knockOuts, b: statB.knockOuts, fmt: (v: number) => `${v}` },
    {
      label: 'Net Profit',
      icon: Coins,
      a: statA.profit,
      b: statB.profit,
      fmt: (v: number) => (v > 0 ? `+£${v}` : v < 0 ? `-£${Math.abs(v)}` : '£0'),
    },
  ];

  const aPct = headToHead.sharedGames > 0 ? Math.round((headToHead.aBetter / headToHead.sharedGames) * 100) : 50;

  return (
    <section className="rounded-3xl border border-gold/35 bg-gradient-to-br from-[#121815] via-charcoal-card to-black p-5 sm:p-7 shadow-xl space-y-5">
      <div className="space-y-1 border-b border-white/10 pb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-400/35 text-red-300 text-[10px] font-black uppercase tracking-widest">
          <Swords size={12} /> All-Time Rivalry Tool (2013–2027)
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
          Head-to-Head Comparator
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400">
          Pick any two players to compare career records and see who finished higher when they shared the felt.
        </p>
      </div>

      {/* Player Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
        <div className="sm:col-span-5">
          <label className="block text-[10px] font-black uppercase tracking-widest text-gold mb-1">Player A</label>
          <select
            value={playerA}
            onChange={e => setPlayerA(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-gold/40 text-white font-bold text-sm"
          >
            {players.map(p => (
              <option key={p.name} value={p.name}>
                {p.name} ({p.points} pts)
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1 text-center font-black text-gold text-lg py-1">VS</div>

        <div className="sm:col-span-5">
          <label className="block text-[10px] font-black uppercase tracking-widest text-cyan-400 mb-1">Player B</label>
          <select
            value={playerB}
            onChange={e => setPlayerB(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-cyan-400/40 text-white font-bold text-sm"
          >
            {players.map(p => (
              <option key={p.name} value={p.name}>
                {p.name} ({p.points} pts)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Direct Shared-Game Finish Record */}
      <div className="rounded-2xl bg-black/50 border border-white/10 p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-black text-gold">
            {statA.name}: {headToHead.aBetter} Higher Finishes
          </span>
          <span className="font-mono text-zinc-400">
            {headToHead.sharedGames} Shared Games
          </span>
          <span className="font-black text-cyan-300">
            {statB.name}: {headToHead.bBetter} Higher Finishes
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-cyan-500/40 overflow-hidden flex">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-gold transition-all duration-300"
            style={{ width: `${aPct}%` }}
          />
        </div>
      </div>

      {/* Side-by-side Metrics */}
      <div className="space-y-2">
        {metrics.map(m => {
          const aWins = m.a > m.b;
          const bWins = m.b > m.a;
          return (
            <div
              key={m.label}
              className="grid grid-cols-3 items-center px-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-sm"
            >
              <div className={`font-mono font-black ${aWins ? 'text-gold' : 'text-zinc-300'}`}>
                {m.fmt(m.a)} {aWins ? '★' : ''}
              </div>
              <div className="text-center text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                {m.label}
              </div>
              <div className={`text-right font-mono font-black ${bWins ? 'text-cyan-300' : 'text-zinc-300'}`}>
                {bWins ? '★ ' : ''}
                {m.fmt(m.b)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
