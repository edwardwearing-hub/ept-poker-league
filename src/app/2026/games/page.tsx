import type { Metadata } from 'next';
import Archive2026SubNav from '@/components/Archive2026SubNav';
import { ARCHIVE_2026_GAMES } from '@/lib/archive2026';

export const metadata: Metadata = {
    title: '2026 Games Archive (All 11 Games) | E.P.T. Poker League',
    description: 'Game-by-game results, payouts, highs, and lows for all 11 nights of the E.P.T. 2026 Poker League.',
};

export default function Archive2026GamesPage() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500 font-sans">
            <Archive2026SubNav />

            <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-widest text-gold">
                    Season 2026 · Complete Schedule &amp; Results
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    All 11 Games of 2026
                </h1>
                <p className="text-sm text-zinc-400">
                    Every podium, payout, high, and low from January&apos;s opener to December&apos;s £320 Christmas Grand Final.
                </p>
            </div>

            <div className="space-y-5">
                {[...ARCHIVE_2026_GAMES].reverse().map((g) => {
                    const isFinal = g.gameNum === 11;
                    return (
                        <article
                            key={g.gameNum}
                            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                                isFinal
                                    ? 'border-gold/60 bg-gradient-to-br from-gold/15 via-charcoal-card to-black shadow-[0_10px_30px_rgba(212,175,55,0.2)]'
                                    : 'border-white/10 bg-charcoal-card'
                            }`}
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                                <div>
                                    <span className="text-[11px] font-black uppercase tracking-widest text-gold">
                                        {isFinal ? '🏆 Game 11 · Grand Final' : `Game ${g.gameNum}`} · {g.date}
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">{g.title}</h2>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className="px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold font-mono font-black text-xs">
                                        Pot £{g.prizePot}
                                    </span>
                                    {g.sidePot > 0 && (
                                        <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs">
                                            Side £{g.sidePot}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3.5">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-1">
                                        ▲ Night&apos;s High
                                    </div>
                                    <p className="text-zinc-200 leading-relaxed">{g.high}</p>
                                </div>
                                <div className="rounded-xl bg-red-500/10 border border-red-500/25 p-3.5">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-red-400 mb-1">
                                        ▼ Night&apos;s Low
                                    </div>
                                    <p className="text-zinc-200 leading-relaxed">{g.low}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-1">
                                {g.results.map((r) => (
                                    <div
                                        key={`${g.gameNum}-${r.name}`}
                                        className={`px-3 py-1.5 rounded-xl border text-xs flex items-center gap-2 ${
                                            r.place === 1
                                                ? 'bg-gold/20 border-gold/50 text-white font-bold'
                                                : r.place === 2
                                                ? 'bg-white/10 border-white/25 text-zinc-100 font-semibold'
                                                : r.place === 3
                                                ? 'bg-amber-700/15 border-amber-600/35 text-zinc-200'
                                                : 'bg-black/30 border-white/5 text-zinc-400'
                                        }`}
                                    >
                                        <span className="font-mono font-black text-gold">#{r.place}</span>
                                        <span>{r.name}</span>
                                        {r.winnings > 0 && (
                                            <span className="font-mono text-emerald-400 font-bold">£{r.winnings}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
