import type { Metadata } from 'next';
import Link from 'next/link';
import Archive2026SubNav from '@/components/Archive2026SubNav';
import {
    ARCHIVE_2026_SUMMARY,
    ARCHIVE_2026_AWARDS,
    ARCHIVE_2026_STANDINGS,
} from '@/lib/archive2026';
import { Crown, Trophy, Download, FileText, ArrowRight, Table, CalendarDays, Newspaper } from 'lucide-react';

export const metadata: Metadata = {
    title: '2026 Season Archive | E.P.T. Poker League',
    description: 'Official Hall of Fame archive for the completed E.P.T. 2026 Poker League — champions, final standings, all 11 games, Gazette reports, and mobile PDF.',
};

export default function Archive2026OverviewPage() {
    const s = ARCHIVE_2026_SUMMARY;
    const topThree = ARCHIVE_2026_STANDINGS.slice(0, 3);

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            <Archive2026SubNav />

            {/* Hero Banner */}
            <section className="relative overflow-hidden rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-[#0e1f17] via-charcoal-card to-black p-6 sm:p-8 shadow-[0_15px_45px_rgba(212,175,55,0.2)]">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
                    style={{ backgroundImage: `url('/images/final/championship_trophy.jpg')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/45 pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold border border-gold/40 text-xs font-black uppercase tracking-widest">
                                <Trophy size={13} />
                                Season 2026 · Hall of Fame Archive
                            </span>
                            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                                Jan 24 – Dec 19, 2026
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                            E.P.T. 2026 Season Archive
                        </h1>

                        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                            Eleven unforgettable nights of river miracles, blind shoves, quad Kings, and £1,970 in prize pots — permanently archived as we shuffle up for the <strong className="text-gold">2027 Season</strong>.
                        </p>

                        <div className="flex flex-wrap gap-3 pt-1">
                            <a
                                href={s.pdfUrl}
                                download="EPT_2026_Season_Report_Mobile.pdf"
                                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-black font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.45)] hover:brightness-110 transition"
                            >
                                <Download size={16} />
                                <span>Download 2026 PDF Report</span>
                            </a>
                            <a
                                href={s.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition"
                            >
                                <FileText size={16} />
                                <span>View PDF</span>
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="relative rounded-2xl overflow-hidden border-2 border-gold/50 shadow-2xl aspect-[4/5] max-h-[300px] mx-auto">
                            <img
                                src="/images/2026/liamTrophy.jpg"
                                alt="Liam Duxbury — 2026 Grand Final Champion"
                                className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3">
                                <div className="text-[10px] font-black uppercase tracking-widest text-gold">
                                    Dec 19 · £320 Grand Final
                                </div>
                                <div className="text-sm font-bold text-white">Liam &quot;The Shark&quot; Duxbury</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dual Champions */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-gold/45 bg-gradient-to-br from-gold/15 via-charcoal-card to-black p-6 space-y-2">
                    <div className="flex items-center gap-2 text-gold text-xs font-black uppercase tracking-widest">
                        <Trophy size={15} />
                        <span>2026 Grand Final Champion</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                        {s.grandFinalChampion.name} <span className="text-gold/80 font-medium text-lg">&quot;{s.grandFinalChampion.nickname}&quot;</span>
                    </h2>
                    <p className="text-sm text-zinc-300">
                        Conquered the £320 Christmas Special (£180 payout) and led the league in <strong className="text-emerald-400">+£{s.grandFinalChampion.profit} net profit</strong>, <strong className="text-white">{s.grandFinalChampion.wins} wins</strong>, and <strong className="text-white">{s.grandFinalChampion.knockOuts} knockouts</strong>.
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-emerald-500/15 via-charcoal-card to-black p-6 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-widest">
                        <Crown size={15} />
                        <span>2026 League Points Champion</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                        {s.pointsChampion.name} <span className="text-emerald-300/80 font-medium text-lg">&quot;{s.pointsChampion.nickname}&quot;</span>
                    </h2>
                    <p className="text-sm text-zinc-300">
                        Topped the 11-game points race with <strong className="text-gold">{s.pointsChampion.points} points</strong>, playing all <strong className="text-white">11/11 games</strong> with back-to-back October titles and <strong className="text-emerald-400">+£{s.pointsChampion.profit} profit</strong>.
                    </p>
                </div>
            </section>

            {/* Season Stats Strip */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Games Played', value: String(s.totalGames) },
                    { label: 'Total Prize Pots', value: `£${s.totalPots.toLocaleString()}` },
                    { label: 'Total Knockouts', value: String(s.totalKnockouts) },
                    { label: 'Active Players', value: String(s.activePlayers) },
                ].map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                        <div className="text-2xl sm:text-3xl font-black text-gold font-mono">{stat.value}</div>
                        <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mt-1">{stat.label}</div>
                    </div>
                ))}
            </section>

            {/* Explore Archive Sub-Pages */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    {
                        href: '/2026/standings',
                        icon: Table,
                        title: 'Final 2026 Standings',
                        desc: `Full 10-player final table — top 3: ${topThree.map(p => p.name.split(' ')[0]).join(', ')}.`,
                    },
                    {
                        href: '/2026/games',
                        icon: CalendarDays,
                        title: 'All 11 Games Archive',
                        desc: 'Every single game from Jan 24 to the £320 Dec 19 Grand Final with podiums, highs & lows.',
                    },
                    {
                        href: '/2026/gazette',
                        icon: Newspaper,
                        title: '2026 Gazette & Photos',
                        desc: 'Complete The Flop Gazette write-ups, real table photos, and Grand Final player posters.',
                    },
                ].map((card) => {
                    const Icon = card.icon;
                    return (
                        <Link
                            key={card.href}
                            href={card.href}
                            className="group rounded-2xl border border-white/10 hover:border-gold/50 bg-charcoal-card p-5 flex flex-col justify-between gap-4 transition-all"
                        >
                            <div className="space-y-2">
                                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                                    <Icon size={20} />
                                </div>
                                <h3 className="text-lg font-black text-white group-hover:text-gold transition">{card.title}</h3>
                                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-gold">
                                <span>Explore</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                    );
                })}
            </section>

            {/* 2026 Season Awards */}
            <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
                    2026 Season Awards
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ARCHIVE_2026_AWARDS.map((award) => (
                        <div key={award.category} className="rounded-2xl overflow-hidden border border-gold/30 bg-charcoal-card flex flex-col">
                            <div className="h-36 overflow-hidden border-b border-white/10">
                                <img src={award.image} alt={award.category} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-4 space-y-1">
                                <div className="text-[11px] font-black uppercase tracking-widest text-gold">{award.category}</div>
                                <div className="text-lg font-black text-white">{award.winner}</div>
                                <div className="text-xs font-mono font-bold text-emerald-400">{award.stat}</div>
                                <p className="text-xs text-zinc-400 pt-1 leading-relaxed">{award.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
