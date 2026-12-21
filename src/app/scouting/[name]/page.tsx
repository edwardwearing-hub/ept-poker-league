import type { Metadata } from 'next';
import { getLeaderboardData } from "@/lib/data";
import { generateScoutingReport } from "@/lib/report-generator";
import { ArrowLeft, Target, Trophy, Skull, TrendingUp, Coins, Layers } from 'lucide-react';
import CashFlowChart from "@/components/CashFlowChart";
import Link from 'next/link';
import { notFound } from 'next/navigation';
import HijackWrapper from "@/components/HijackWrapper";
import AttackButton from "@/components/AttackButton";
import PlayerAcademyCoachingProfile from "@/components/scouting/PlayerAcademyCoachingProfile";
import PlayerSeasonStatsSwitcher, { type PlayerEraStats } from "@/components/scouting/PlayerSeasonStatsSwitcher";
import WantedVideo from "@/components/WantedVideo";
import { getAvatarFilename } from "@/lib/avatars";
import { ARCHIVE_2026_STANDINGS } from "@/lib/archive2026";
import { get2027SeasonSummary } from "@/lib/season2027";
import { getPlayerHistoricalCareer } from "@/lib/archiveHistory";

export const revalidate = 0;
export const dynamic = 'force-dynamic';

interface Props {
    params: Promise<{ name: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { name } = await params;
    const decodedName = decodeURIComponent(name);
    return {
        title: `${decodedName} - Scouting Report`,
        description: `Career statistics, nemesis matchups, finish positions, re-buy averages, bubble finishes, and telemetry for ${decodedName} in the E.P.T. 2027 Poker League.`,
        openGraph: {
            title: `${decodedName} | E.P.T. 2027 Scouting Dossier`,
            description: `Career statistics, nemesis matchups, and telemetry for ${decodedName}.`,
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: `${decodedName} Scouting Report` }],
        },
    };
}

export default async function PlayerProfile({ params }: Props) {
    const { name } = await params;
    const decodedName = decodeURIComponent(name);
    const [players, season2027] = await Promise.all([
        getLeaderboardData(),
        get2027SeasonSummary(),
    ]);
    const player = players.find(p => p.name === decodedName);

    if (!player) {
        notFound();
    }

    // Build 4-mode season stats for this player: Total (2026+), 2026, 2027, Archive (2013–2019)
    const p2026 = ARCHIVE_2026_STANDINGS.find(p => p.name.toLowerCase() === player.name.toLowerCase());
    const p2027 = season2027.allPlayerStats.find(p => p.name.toLowerCase() === player.name.toLowerCase());
    const pArchive = getPlayerHistoricalCareer(player.name);

    const stats2026: PlayerEraStats = {
        label: '2026 Season Stats',
        subtitle: 'Completed 11-game 2026 season (Jan 24 – Dec 19, 2026)',
        gamesPlayed: p2026?.gamesPlayed || 0,
        wins: p2026?.wins || 0,
        points: p2026?.points || 0,
        knockOuts: p2026?.knockOuts || 0,
        rebuys: p2026?.rebuys || 0,
        addOns: p2026?.addOns || 0,
        cashPaid: p2026?.cashPaid || 0,
        winnings: p2026?.winnings || 0,
        profit: p2026?.profit || 0,
        winPercentage: p2026?.winPercentage || 0,
        avgFinish: p2026?.avgFinish || 0,
        bonusChips: p2026?.bonusChips || 0,
    };

    const stats2027: PlayerEraStats = {
        label: '2027 Season Stats',
        subtitle: 'Live 2027 season tracked in Firebase Firestore',
        gamesPlayed: p2027?.gamesPlayed || 0,
        wins: p2027?.wins || 0,
        points: p2027?.points || 0,
        knockOuts: p2027?.knockOuts || 0,
        rebuys: p2027?.rebuys || 0,
        addOns: p2027?.addOns || 0,
        cashPaid: p2027?.cashPaid || 0,
        winnings: p2027?.winnings || 0,
        profit: p2027?.profit || 0,
        winPercentage: p2027?.winPercentage || 0,
        avgFinish: p2027?.avgFinish || 0,
        bonusChips: p2027?.bonusChips || 0,
        bestSeat: p2027?.bestSeat?.label || null,
        worstSeat: p2027?.worstSeat?.label || null,
        dealsMade: p2027?.dealsMade || 0,
        headsUpPlayedOut: p2027?.headsUpPlayedOut || 0,
    };

    const totalGames26Plus = stats2026.gamesPlayed + stats2027.gamesPlayed;
    const totalWins26Plus = stats2026.wins + stats2027.wins;
    const total2026Plus: PlayerEraStats = {
        label: 'Total Modern Era Stats (2026 Onwards)',
        subtitle: 'Combined 2026 final record + live 2027 season',
        gamesPlayed: totalGames26Plus,
        wins: totalWins26Plus,
        points: stats2026.points + stats2027.points,
        knockOuts: stats2026.knockOuts + stats2027.knockOuts,
        rebuys: stats2026.rebuys + stats2027.rebuys,
        addOns: stats2026.addOns + stats2027.addOns,
        cashPaid: stats2026.cashPaid + stats2027.cashPaid,
        winnings: stats2026.winnings + stats2027.winnings,
        profit: stats2026.profit + stats2027.profit,
        winPercentage: totalGames26Plus > 0 ? Number(((totalWins26Plus / totalGames26Plus) * 100).toFixed(1)) : 0,
        bonusChips: (stats2026.bonusChips || 0) + (stats2027.bonusChips || 0),
    };

    const archiveStats: PlayerEraStats | null = pArchive
        ? {
              label: 'Classic Archive Stats (2013–2019)',
              subtitle: `Combined record across ${pArchive.seasonsPlayed} classic ${pArchive.seasonsPlayed === 1 ? 'season' : 'seasons'}`,
              gamesPlayed: pArchive.gamesPlayed,
              wins: pArchive.wins,
              points: pArchive.points,
              knockOuts: pArchive.knockOuts,
              rebuys: pArchive.rebuys,
              addOns: pArchive.addOns,
              cashPaid: pArchive.cashPaid,
              winnings: pArchive.winnings,
              profit: pArchive.profit,
              winPercentage: pArchive.winPercentage,
              perSeason: pArchive.perSeason,
          }
        : null;

    const report = generateScoutingReport(player);

    const avgRebuysPerGame =
        player.gamesPlayed > 0
            ? ((player.rebuys || 0) / player.gamesPlayed).toFixed(2)
            : '0.00';
    const winPct =
        player.winPercentage !== undefined
            ? (player.winPercentage > 1 ? player.winPercentage : player.winPercentage * 100).toFixed(1)
            : player.gamesPlayed > 0
            ? (((player.wins || 0) / player.gamesPlayed) * 100).toFixed(1)
            : '0.0';
    const avgPts =
        player.avgPoints !== undefined
            ? player.avgPoints.toFixed(2)
            : player.gamesPlayed > 0
            ? (player.points / player.gamesPlayed).toFixed(2)
            : '0.00';
    const avgWinnings =
        player.avgWinnings !== undefined
            ? player.avgWinnings.toFixed(2)
            : player.gamesPlayed > 0
            ? ((player.winnings || 0) / player.gamesPlayed).toFixed(2)
            : '0.00';
    const avgKOs =
        player.avgKnockouts !== undefined
            ? player.avgKnockouts.toFixed(2)
            : player.gamesPlayed > 0
            ? ((player.knockOuts || 0) / player.gamesPlayed).toFixed(2)
            : '0.00';
    const timesEliminated = player.totalTimesKnockedOut !== undefined ? player.totalTimesKnockedOut : 0;
    const survivalRate =
        player.gamesPlayed > 0
            ? Math.max(
                  0,
                  Math.min(
                      100,
                      Math.round(
                          ((player.gamesPlayed - Math.min(player.gamesPlayed, timesEliminated)) /
                              player.gamesPlayed) *
                              100
                      )
                  )
              )
            : 0;

    return (
        <HijackWrapper
            playerName={player.name}
            enemyQueue={player.enemyQueue || []}
            hijackerQueue={player.hijackerQueue || []}
            isServerHijacked={player.isHijacked || false}
        >
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
                <Link href="/scouting" className="inline-flex items-center text-zinc-500 hover:text-gold transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Scouting
                </Link>

                {/* Header Profile */}
                <div className="glass-panel p-4 sm:p-8 rounded-2xl border-t-4 border-gold relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-7xl sm:text-9xl text-white select-none pointer-events-none">
                        {player.rank}
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 sm:gap-8 items-center md:items-start relative z-10">
                        {/* Dual Media Showcase: Doubled AI Video + Corner 8-Bit Character */}
                        <div className="relative flex items-center justify-center shrink-0">
                            <div className="relative h-56 w-56 sm:h-80 sm:w-80 rounded-2xl bg-charcoal-dark border-4 border-gold/60 overflow-hidden shadow-[0_0_45px_rgba(212,175,55,0.45)]">
                                <WantedVideo
                                    playerName={player.name}
                                    className="absolute inset-0 w-full h-full object-cover object-top z-10"
                                />
                                <img
                                    src={getAvatarFilename(player.name)}
                                    alt={player.name}
                                    className="w-full h-full object-cover object-top"
                                />
                                <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-0.5 rounded bg-black/80 border border-gold/40 text-[10px] font-mono font-black uppercase tracking-wider text-gold">
                                    🎬 AI Video
                                </span>
                            </div>

                            <div className="absolute -bottom-3 -right-3 z-30 h-20 w-16 sm:h-28 sm:w-24 rounded-2xl bg-zinc-950 border-2 border-amber-400/70 overflow-hidden shadow-2xl">
                                <img
                                    src={getAvatarFilename(player.name)}
                                    alt={`${player.name} 8-Bit Character`}
                                    className="w-full h-full object-cover object-top"
                                    style={{ imageRendering: 'pixelated' }}
                                />
                                <span className="absolute bottom-1 inset-x-1 z-20 px-1 py-0.5 rounded bg-black/85 border border-amber-400/40 text-[7px] font-mono font-black uppercase tracking-wider text-amber-300 text-center">
                                    👾 8-Bit
                                </span>
                            </div>
                        </div>

                        <div className="text-center md:text-left w-full">
                            <div className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider rounded-full mb-2">
                                Rank #{player.rank} • {player.gamesPlayed} Games Played
                            </div>
                            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 break-words">{player.name}</h1>

                            {/* Dynamic Season Telemetry Badges */}
                            {player.badges && player.badges.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                                    {player.badges.map(badge => (
                                        <span
                                            key={badge.id}
                                            title={badge.description}
                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border uppercase tracking-wider ${badge.color}`}
                                        >
                                            <span>{badge.icon}</span>
                                            <span>{badge.label}</span>
                                        </span>
                                    ))}
                                    {player.vpip !== undefined && (
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-zinc-300">
                                            <span className="text-zinc-500">VPIP:</span> {player.vpip}%
                                        </span>
                                    )}
                                    {player.aggressionFactor !== undefined && (
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-zinc-300">
                                            <span className="text-zinc-500">AF:</span> {player.aggressionFactor}
                                        </span>
                                    )}
                                </div>
                            )}

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 mt-4 sm:mt-6 bg-black/30 md:bg-transparent p-3 md:p-0 rounded-xl border border-white/5 md:border-none">
                                <div>
                                    <div className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">Points</div>
                                    <div className="text-lg sm:text-3xl font-bold text-white font-mono">{player.points}</div>
                                    <div className="text-[10px] text-zinc-400 font-mono">{avgPts} / game</div>
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">Gross Winnings</div>
                                    <div className="text-lg sm:text-3xl font-bold text-green-400 font-mono">£{player.winnings}</div>
                                    <div className="text-[10px] text-zinc-400 font-mono">£{avgWinnings} / game</div>
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">Net Profit</div>
                                    <div className={`text-lg sm:text-3xl font-bold font-mono ${player.profit >= 0 ? 'text-green-500' : 'text-ept-red'}`}>
                                        {player.profit >= 0 ? `+£${player.profit}` : `-£${Math.abs(player.profit)}`}
                                    </div>
                                    <div className="text-[10px] text-zinc-400 font-mono">£{player.cashPaid || 0} Paid (@ £10)</div>
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">Bonus Chips</div>
                                    <div className="text-lg sm:text-3xl font-bold text-gold font-mono">
                                        +{(player.bonusChips || 0).toLocaleString()}
                                    </div>
                                    <div className="text-[10px] text-zinc-400 font-mono">500 / league pt</div>
                                </div>
                            </div>

                            {/* Module 2: Attack Button */}
                            <div className="mt-6 sm:mt-8 flex justify-center md:justify-start">
                                <AttackButton targetName={player.name} isTargetHijacked={player.isHijacked || false} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4-Mode Season Stats Switcher: Total (2026+), 2026, 2027, Archive (2013–2019) */}
                <PlayerSeasonStatsSwitcher
                    total2026Plus={total2026Plus}
                    stats2026={stats2026}
                    stats2027={stats2027}
                    archiveStats={archiveStats}
                />

                {/* Official Google Sheet Telemetry Breakdown (3 Panels) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Panel 1: Re-Buys, Add-Ons & £10 Financials */}
                    <div className="glass-panel p-6 rounded-xl border border-white/10">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Coins className="text-gold" /> £10 Ledger &amp; Re-Buy Telemetry
                        </h3>
                        <div className="space-y-3 text-sm font-mono">
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Buy-Ins (@ £10)</span>
                                <span className="font-bold text-white">{player.gamesPlayed} (£{player.gamesPlayed * 10})</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Total Re-Buys (@ £10)</span>
                                <span className="font-bold text-blue-300">{player.rebuys || 0} (£{(player.rebuys || 0) * 10})</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Most Re-Buys (Single Game)</span>
                                <span className="font-bold text-orange-300">{player.mostRebuysSingle || 0} (£{(player.mostRebuysSingle || 0) * 10})</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Average Re-Buys / Game</span>
                                <span className="font-bold text-sky-300">{avgRebuysPerGame} / game</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Add-Ons (@ £10)</span>
                                <span className="font-bold text-emerald-300">{player.addOns || 0} (£{(player.addOns || 0) * 10})</span>
                            </div>
                        </div>
                    </div>

                    {/* Panel 2: Placements & Dynamic Bubble Finishes */}
                    <div className="glass-panel p-6 rounded-xl border border-white/10">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Layers className="text-purple-400" /> Placements &amp; Bubble Finishes
                        </h3>
                        <div className="space-y-3 text-sm font-mono">
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">1st-Place Wins (Win %)</span>
                                <span className="font-bold text-gold">{player.wins || 0} ({winPct}%)</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Average Finish Position</span>
                                <span className="font-bold text-cyan-300">
                                    {player.avgFinishPosition && player.avgFinishPosition > 0
                                        ? `${player.avgFinishPosition.toFixed(1)}`
                                        : 'N/A'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-purple-950/30 border border-purple-500/30 rounded-lg">
                                <div>
                                    <span className="text-purple-200 font-sans font-bold block">Bubble Finishes 🫧</span>
                                    <span className="text-[10px] text-zinc-400 font-sans">1 Spot Outside Money Cutoff</span>
                                </div>
                                <span className="text-xl font-black text-purple-300">{player.bubbleFinishes || 0}</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Games Played</span>
                                <span className="font-bold text-white">{player.gamesPlayed} / 9</span>
                            </div>
                        </div>
                    </div>

                    {/* Panel 3: Combat & Knockout Telemetry */}
                    <div className="glass-panel p-6 rounded-xl border border-white/10">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Target className="text-ept-red" /> Knockout &amp; Elimination Log
                        </h3>
                        <div className="space-y-3 text-sm font-mono">
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Total Knockouts (Row 37 / Col M)</span>
                                <span className="text-lg font-bold text-ept-red">{player.knockOuts} ☠️</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Average KOs / Game</span>
                                <span className="font-bold text-white">{avgKOs} KOs/gm</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Times Knocked Out (Rows 17–21)</span>
                                <span className="font-bold text-zinc-200">{timesEliminated} ⚰️</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg">
                                <span className="text-zinc-400 font-sans">Table Survival Rate</span>
                                <span className="font-bold text-emerald-400">{survivalRate}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Arch-Nemesis & Rivalries Card */}
                <div className="glass-panel p-6 rounded-xl border-l-4 border-ept-red">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                            <Skull className="text-ept-red" /> Arch-Nemesis &amp; Sheet Rivalry Log
                        </span>
                        <span className="text-[10px] uppercase font-mono font-bold text-zinc-500 tracking-wider">
                            Rows 17–37 Head-to-Head
                        </span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Arch-Nemesis Highlight Card */}
                        {player.archNemesis && player.archNemesis.name !== 'None' ? (
                            <div className="p-4 bg-gradient-to-r from-red-950/40 via-charcoal-card to-red-950/20 border border-ept-red/40 rounded-xl relative overflow-hidden">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-ept-red flex items-center gap-1">
                                        <span>⚔️</span> Arch-Nemesis (Most Knocked Out By)
                                    </span>
                                    <span className="text-xs font-mono font-black text-ept-red px-2 py-0.5 rounded bg-ept-red/20 border border-ept-red/40">
                                        {player.archNemesis.knockouts} Eliminating KOs
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 mb-1">
                                    <img
                                        src={getAvatarFilename(player.archNemesis.name)}
                                        alt={player.archNemesis.name}
                                        className="w-10 h-10 rounded-lg border border-ept-red/50 object-cover bg-zinc-900"
                                    />
                                    <div className="text-xl font-black text-white">
                                        {player.archNemesis.name}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-white/10">
                                    <span className="text-zinc-400">Head-to-Head Record:</span>
                                    <span className={`font-mono font-bold ${player.archNemesis.chipDifferential >= 0 ? 'text-green-400' : 'text-ept-red'}`}>
                                        {player.archNemesis.headToHeadNotes}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 bg-ept-red/10 border border-ept-red/20 rounded-lg">
                                <div className="text-xs font-bold uppercase tracking-widest text-ept-red mb-2">My Nemesis (Most Knocked Out By)</div>
                                <div className="flex items-center gap-3">
                                    {player.rivalPlayer && player.rivalPlayer !== 'None' && (
                                        <img
                                            src={getAvatarFilename(player.rivalPlayer)}
                                            alt={player.rivalPlayer}
                                            className="w-10 h-10 rounded-lg border border-ept-red/40 object-cover bg-zinc-900"
                                        />
                                    )}
                                    <span className="text-lg font-bold text-white">{player.rivalPlayer || "None"}</span>
                                </div>
                            </div>
                        )}

                        {/* Bullied Player */}
                        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex flex-col justify-between">
                            <div className="text-xs font-bold uppercase tracking-widest text-green-500 mb-1">My Pigeon (Most Knocked Out Target — Col M)</div>
                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-3">
                                    {player.bulliedPlayer && player.bulliedPlayer !== 'None' && (
                                        <img
                                            src={getAvatarFilename(player.bulliedPlayer)}
                                            alt={player.bulliedPlayer}
                                            className="w-10 h-10 rounded-lg border border-green-500/40 object-cover bg-zinc-900"
                                        />
                                    )}
                                    <span className="text-xl font-black text-white">{player.bulliedPlayer || "None"}</span>
                                </div>
                                <span className="text-xs font-mono text-green-400 font-bold">Favorite Target</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI Poker Academy & Personalized Game Improvement Plan */}
                <PlayerAcademyCoachingProfile playerName={player.name} />

                {/* Analyst Report */}
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5">
                        <Trophy size={120} />
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="text-gold">★</span> The Analyst&apos;s Take
                        </h3>
                        <div className="prose prose-invert max-w-none">
                            <h4 className="text-2xl font-black text-white italic tracking-tight mb-4">&quot;{report.headline}&quot;</h4>
                            <p className="text-lg text-zinc-300 leading-relaxed">
                                {report.body}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Cash Flow Chart */}
                <div className="glass-panel p-8 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="text-gold" /> Season Cash Flow
                    </h3>
                    <div className="bg-zinc-900/50 rounded-xl p-4 border border-white/5">
                        <CashFlowChart data={player.cashFlowHistory || []} />
                    </div>
                </div>
            </div>
        </HijackWrapper>
    );
}
