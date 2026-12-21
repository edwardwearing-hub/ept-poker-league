'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { History, RefreshCw, ArrowRight } from 'lucide-react';

const FLASHBACKS = [
  {
    year: '2013',
    tag: 'Inaugural Season',
    headline: 'Luke Daly Tops the Very First E.P.T. Campaign',
    detail: 'Across 9 classic nights from Aug–Dec 2013, Luke "The Duke" Daly finished #1 with 40 points while Daniel Horne banked +£40 with 2 wins in 6 games.',
    href: '/archive/2013',
  },
  {
    year: '2014',
    tag: 'Marathon Season',
    headline: 'Dave Taylor’s +£200 Tear & Darren’s 16 Rebuys',
    detail: 'In the 20-game 2014 marathon, Edward Wearing topped the table (91 pts), Dave Taylor won 4 titles & +£200 in just 11 games, and Darren Daly set the rebuy record with 16!',
    href: '/archive/2014',
  },
  {
    year: '2015',
    tag: 'Photo Finish',
    headline: '3-Point Thriller: Daniel Horne (97) vs. Eddy (94)',
    detail: 'One of the tightest title races in E.P.T. history — Daniel Horne edged Edward Wearing by just 3 points across 19 games, with 35 knockouts along the way.',
    href: '/archive/2015',
  },
  {
    year: '2019',
    tag: 'All-Time Single-Season Profit',
    headline: 'Edward Wearing’s +£240 Dominance in 2019',
    detail: 'Eddy racked up 75 points, £420 in winnings, and a league-record +£240 net profit across 9 games — with zero rebuys all season.',
    href: '/archive/2019',
  },
  {
    year: '2026',
    tag: 'Modern Era Classic',
    headline: 'Liam’s £320 Grand Final & Luke’s 78-Point Crown',
    detail: '2026 delivered two Straight Flushes, Nathen’s Four Jacks, Dave Blackburn’s Quad Kings, and the 5-10 vs 5-10 Vegas Mirror-Match on Grand Final night!',
    href: '/2026',
  },
];

export default function EptFlashbackCard() {
  const [idx, setIdx] = useState<number>(() => new Date().getDate() % FLASHBACKS.length);
  const item = FLASHBACKS[idx];

  return (
    <section className="rounded-2xl border border-amber-500/35 bg-gradient-to-r from-[#1a1408] via-charcoal-card to-black p-5 sm:p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-widest">
              <History size={12} /> E.P.T. Vault Flashback · {item.year}
            </span>
            <span className="text-[11px] font-mono text-zinc-400">{item.tag}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">{item.headline}</h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIdx((idx + 1) % FLASHBACKS.length)}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <RefreshCw size={13} />
            <span>Next Flashback</span>
          </button>
          <Link
            href={item.href}
            className="px-3.5 py-2 rounded-xl bg-gold/15 hover:bg-gold/25 border border-gold/40 text-gold text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition"
          >
            <span>Explore {item.year}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
