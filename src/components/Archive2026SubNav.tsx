'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Trophy, Table, CalendarDays, Newspaper, ArrowLeft, Download } from 'lucide-react';
import { clsx } from 'clsx';

const ARCHIVE_TABS = [
    { label: '2026 Overview', shortLabel: 'Overview', href: '/2026', icon: Trophy },
    { label: 'Final Standings', shortLabel: 'Standings', href: '/2026/standings', icon: Table },
    { label: 'All 11 Games', shortLabel: '11 Games', href: '/2026/games', icon: CalendarDays },
    { label: 'Gazette & Photos', shortLabel: 'Gazette', href: '/2026/gazette', icon: Newspaper },
];

export default function Archive2026SubNav() {
    const pathname = usePathname();

    return (
        <div className="w-full bg-zinc-950/85 backdrop-blur-md border border-gold/25 rounded-2xl p-2 mb-6 shadow-xl">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2">
                <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar pb-1 lg:pb-0 touch-momentum">
                    {ARCHIVE_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = pathname === tab.href;

                        return (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                className={clsx(
                                    'flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]',
                                    isActive
                                        ? 'bg-gradient-to-r from-gold via-yellow-400 to-amber-500 text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                                        : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                                )}
                            >
                                <Icon size={15} className={isActive ? 'text-black' : 'text-gold/70'} />
                                <span className="hidden sm:inline">{tab.label}</span>
                                <span className="sm:hidden">{tab.shortLabel}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-2">
                    <a
                        href="/EPT_2026_Season_Report_Mobile.pdf"
                        download="EPT_2026_Season_Report_Mobile.pdf"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold/15 hover:bg-gold/25 text-gold border border-gold/35 text-xs font-black uppercase tracking-wider transition min-h-[40px]"
                    >
                        <Download size={14} />
                        <span>2026 PDF</span>
                    </a>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-zinc-400 hover:text-white transition text-xs font-bold uppercase tracking-wider shrink-0 min-h-[40px]"
                    >
                        <ArrowLeft size={14} />
                        <span>2027 Hub</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
