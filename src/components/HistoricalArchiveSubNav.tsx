'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Archive, Trophy, ArrowLeft } from 'lucide-react';
import { clsx } from 'clsx';

const TABS = [
  { label: 'All-Time Vault (2013–19)', shortLabel: 'Vault', href: '/archive' },
  { label: '2013 League', shortLabel: '2013', href: '/archive/2013' },
  { label: '2014 League', shortLabel: '2014', href: '/archive/2014' },
  { label: '2015 League', shortLabel: '2015', href: '/archive/2015' },
  { label: '2019 League', shortLabel: '2019', href: '/archive/2019' },
];

export default function HistoricalArchiveSubNav() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-zinc-950/85 backdrop-blur-md border border-amber-500/25 rounded-2xl p-2 mb-6 shadow-xl">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2">
        <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar pb-1 lg:pb-0 touch-momentum">
          {TABS.map(tab => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={clsx(
                  'flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap shrink-0 min-h-[42px]',
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-black shadow-[0_0_18px_rgba(212,175,55,0.35)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                )}
              >
                {tab.href === '/archive' ? (
                  <Archive size={14} className={isActive ? 'text-black' : 'text-amber-400'} />
                ) : (
                  <Trophy size={13} className={isActive ? 'text-black' : 'text-gold/70'} />
                )}
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="/2026"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold text-xs font-black uppercase tracking-wider transition min-h-[40px]"
          >
            <span>2026 Archive</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-zinc-400 hover:text-white text-xs font-bold uppercase tracking-wider transition min-h-[40px]"
          >
            <ArrowLeft size={14} />
            <span>2027 Hub</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
