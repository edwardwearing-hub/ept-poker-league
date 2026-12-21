import type { Metadata } from 'next';
import Archive2026SubNav from '@/components/Archive2026SubNav';
import { ARCHIVE_2026_STANDINGS } from '@/lib/archive2026';

export const metadata: Metadata = {
    title: '2026 Final Standings | E.P.T. Poker League Archive',
    description: 'Complete final leaderboard and player statistics for the E.P.T. 2026 Poker League season.',
};

export default function Archive2026StandingsPage() {
    const activePlayers = ARCHIVE_2026_STANDINGS.filter(p => p.gamesPlayed > 0);

    return (
        <div className="space-y-6 animate-in fade-in duration-500 font-sans">
            <Archive2026SubNav />

            <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-widest text-gold">
                    Frozen Official Snapshot · 11 Games
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    2026 Final League Standings
                </h1>
                <p className="text-sm text-zinc-400">
                    Permanent final standings from the completed 2026 season (Jan 24 – Dec 19, 2026).
                </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gold/30 bg-charcoal-card shadow-xl">
                <table className="w-full text-left border-collapse text-sm">
                    <thead>
                        <tr className="bg-gold/15 text-gold text-[11px] font-black uppercase tracking-wider border-b border-gold/30">
                            <th className="py-3.5 px-3 text-center">#</th>
                            <th className="py-3.5 px-3">Player</th>
                            <th className="py-3.5 px-2.5 text-center">GP</th>
                            <th className="py-3.5 px-2.5 text-center">Wins</th>
                            <th className="py-3.5 px-2.5 text-center">KOs</th>
                            <th className="py-3.5 px-2.5 text-center">Rebuys</th>
                            <th className="py-3.5 px-3 text-center">Points</th>
                            <th className="py-3.5 px-3 text-right">Paid</th>
                            <th className="py-3.5 px-3 text-right">Won</th>
                            <th className="py-3.5 px-3 text-right">Net Profit</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {activePlayers.map((p) => {
                            const rowBg =
                                p.rank === 1
                                    ? 'bg-gold/10'
                                    : p.rank === 2
                                    ? 'bg-emerald-500/10'
                                    : p.rank === 3
                                    ? 'bg-amber-700/10'
                                    : 'hover:bg-white/5';
                            const profitColor =
                                p.profit > 0
                                    ? 'text-emerald-400'
                                    : p.profit < 0
                                    ? 'text-red-400'
                                    : 'text-zinc-400';

                            return (
                                <tr key={p.name} className={rowBg}>
                                    <td className="py-3 px-3 text-center font-black font-mono text-white">
                                        {p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : p.rank === 3 ? '🥉' : p.rank}
                                    </td>
                                    <td className="py-3 px-3">
                                        <div className="font-bold text-white">{p.name}</div>
                                        <div className="text-[11px] text-zinc-400">&quot;{p.nickname}&quot;</div>
                                    </td>
                                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.gamesPlayed}</td>
                                    <td className="py-3 px-2.5 text-center font-mono font-bold text-white">{p.wins}</td>
                                    <td className="py-3 px-2.5 text-center font-mono text-zinc-300">{p.knockOuts}</td>
                                    <td className="py-3 px-2.5 text-center font-mono text-zinc-400">{p.rebuys}</td>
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
        </div>
    );
}
