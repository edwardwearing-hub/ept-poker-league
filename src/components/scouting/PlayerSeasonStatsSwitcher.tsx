'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trophy, Skull, Coins, CalendarDays, Layers, TrendingUp, Archive, Armchair, Handshake } from 'lucide-react';
import { clsx } from 'clsx';

export interface PlayerEraStats {
  label: string;
  subtitle: string;
  gamesPlayed: number;
  wins: number;
  points: number;
  knockOuts: number;
  rebuys: number;
  addOns: number;
  cashPaid: number;
  winnings: number;
  profit: number;
  winPercentage: number;
  avgFinish?: number;
  bonusChips?: number;
  bestSeat?: string | null;
  worstSeat?: string | null;
  dealsMade?: number;
  headsUpPlayedOut?: number;
  perSeason?: {
    year: number;
    rank: number;
    gamesPlayed: number;
    wins: number;
    points: number;
    knockOuts: number;
    profit: number;
  }[];
}

interface Props {
  total2026Plus: PlayerEraStats;
  stats2026: PlayerEraStats;
  stats2027: PlayerEraStats;
  archiveStats: PlayerEraStats | null;
}

type TabKey = 'total' | '2026' | '2027' | 'archive';

export default function PlayerSeasonStatsSwitcher({
  total2026Plus,
  stats2026,
  stats2027,
  archiveStats,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('total');

  const tabs: { key: TabKey; label: string; short: string; badge?: string }[] = [
    { key: 'total', label: 'Total Stats (2026+)', short: 'Total 26+', badge: `${total2026Plus.gamesPlayed}g` },
    { key: '2026', label: '2026 Stats', short: '2026', badge: `${stats2026.gamesPlayed}g` },
    { key: '2027', label: '2027 Stats', short: '2027', badge: `${stats2027.gamesPlayed}g` },
    {
      key: 'archive',
      label: 'Archive Stats (2013–19)',
      short: 'Archive',
      badge: archiveStats ? `${archiveStats.gamesPlayed}g` : '0g',
    },
  ];

  const current: PlayerEraStats | null =
    activeTab === 'total'
      ? total2026Plus
      : activeTab === '2026'
      ? stats2026
      : activeTab === '2027'
      ? stats2027
      : archiveStats;

  return (
    <section className="rounded-3xl border border-gold/35 bg-gradient-to-br from-[#0e1813] via-charcoal-card to-black p-5 sm:p-6 shadow-xl space-y-5">
      {/* Switcher Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gold">
            Multi-Season Player Telemetry
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            Career &amp; Season Breakdown
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
          {tabs.map(t => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={clsx(
                  'px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[40px]',
                  active
                    ? 'bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-black shadow-[0_0_16px_rgba(212,175,55,0.4)]'
                    : 'bg-black/45 border border-white/10 text-zinc-400 hover:text-white hover:border-gold/40'
                )}
              >
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.short}</span>
                {t.badge && (
                  <span
                    className={clsx(
                      'px-1.5 py-0.5 rounded text-[9px] font-mono',
                      active ? 'bg-black/20 text-black' : 'bg-white/10 text-zinc-300'
                    )}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Era Stats */}
      {!current || current.gamesPlayed === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center space-y-1.5">
          <div className="text-sm font-black text-white uppercase">
            {activeTab === '2027'
              ? 'No 2027 Games Logged Yet'
              : activeTab === 'archive'
              ? 'No 2013–2019 Archive Record'
              : 'No Games Recorded in This View'}
          </div>
          <p className="text-xs text-zinc-400">
            {activeTab === '2027'
              ? 'Stats will populate automatically once Game 1 of the 2027 season is entered.'
              : activeTab === 'archive'
              ? 'This player joined after the 2013–2019 classic era.'
              : 'Check another season tab above.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black text-gold">{current.label}</h3>
              <p className="text-xs text-zinc-400">{current.subtitle}</p>
            </div>
            {activeTab === 'archive' && (
              <Link
                href="/archive"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-black uppercase tracking-wider hover:bg-amber-500/25 transition"
              >
                <Archive size={13} />
                <span>Open 2013–2019 Vault</span>
              </Link>
            )}
          </div>

          {/* Core Stat Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                <CalendarDays size={11} className="text-gold" /> Games / Wins
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">
                {current.gamesPlayed} <span className="text-sm text-gold">/ {current.wins}W</span>
              </div>
              <div className="text-[11px] font-mono text-zinc-400">{current.winPercentage}% Win Rate</div>
            </div>

            <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                <Trophy size={11} className="text-gold" /> League Points
              </div>
              <div className="text-xl sm:text-2xl font-black text-gold font-mono mt-1">{current.points}</div>
              <div className="text-[11px] font-mono text-zinc-400">
                {current.gamesPlayed > 0 ? (current.points / current.gamesPlayed).toFixed(1) : '0.0'} pts/game
              </div>
            </div>

            <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                <Skull size={11} className="text-red-400" /> Knockouts
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">{current.knockOuts}</div>
              <div className="text-[11px] font-mono text-zinc-400">
                Rebuys: {current.rebuys} · Add-ons: {current.addOns}
              </div>
            </div>

            <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                <Coins size={11} className="text-emerald-400" /> Net Profit
              </div>
              <div
                className={clsx(
                  'text-xl sm:text-2xl font-black font-mono mt-1 whitespace-nowrap',
                  current.profit > 0 ? 'text-emerald-400' : current.profit < 0 ? 'text-red-400' : 'text-zinc-300'
                )}
              >
                {current.profit > 0
                  ? `+£${current.profit}`
                  : current.profit < 0
                  ? `-£${Math.abs(current.profit)}`
                  : '£0'}
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                Paid £{current.cashPaid} · Won £{current.winnings}
              </div>
            </div>
          </div>

          {/* 2027 Extra Telemetry: Seat & Final-2 Deals */}
          {activeTab === '2027' && (current.bestSeat || (current.dealsMade || 0) + (current.headsUpPlayedOut || 0) > 0) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 flex items-center gap-3">
                <Armchair size={18} className="text-emerald-400 shrink-0" />
                <div className="text-xs">
                  <div className="font-black uppercase tracking-wider text-emerald-300">2027 Seat Positioning</div>
                  <div className="text-zinc-200 font-mono mt-0.5">
                    Best: <strong>{current.bestSeat || 'TBD'}</strong>
                    {current.worstSeat ? ` · Worst: ${current.worstSeat}` : ''}
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 flex items-center gap-3">
                <Handshake size={18} className="text-amber-300 shrink-0" />
                <div className="text-xs">
                  <div className="font-black uppercase tracking-wider text-amber-300">2027 Final-2 Record</div>
                  <div className="text-zinc-200 font-mono mt-0.5">
                    Deals Made: <strong>{current.dealsMade || 0}</strong> · Played Out:{' '}
                    <strong>{current.headsUpPlayedOut || 0}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Archive Year-by-Year Breakdown */}
          {activeTab === 'archive' && current.perSeason && current.perSeason.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="text-[11px] font-black uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                <TrendingUp size={13} /> Season-by-Season Classic Record (2013–2019)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {current.perSeason.map(s => (
                  <Link
                    key={s.year}
                    href={`/archive/${s.year}`}
                    className="rounded-xl border border-white/10 hover:border-gold/45 bg-black/45 p-3 transition space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-gold font-mono">E.P.T. {s.year}</span>
                      <span className="text-[10px] font-mono text-zinc-400">Rank #{s.rank}</span>
                    </div>
                    <div className="text-xs font-mono text-white">
                      <strong>{s.points} pts</strong> · {s.wins}W / {s.gamesPlayed}g
                    </div>
                    <div
                      className={clsx(
                        'text-[11px] font-mono font-bold',
                        s.profit > 0 ? 'text-emerald-400' : s.profit < 0 ? 'text-red-400' : 'text-zinc-400'
                      )}
                    >
                      {s.profit > 0 ? `+£${s.profit}` : s.profit < 0 ? `-£${Math.abs(s.profit)}` : '£0'} net
                      {s.knockOuts > 0 ? ` · ${s.knockOuts} KOs` : ''}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bonus Chips note for Total / 2026 */}
          {(activeTab === 'total' || activeTab === '2026') && (current.bonusChips || 0) > 0 && (
            <div className="text-xs text-zinc-400 font-mono flex items-center gap-1.5">
              <Layers size={13} className="text-gold" />
              <span>Bonus Chips Earned: <strong className="text-white">{(current.bonusChips || 0).toLocaleString()}</strong></span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
