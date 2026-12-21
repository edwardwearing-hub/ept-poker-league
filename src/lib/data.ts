
import path from 'path';
import fs from 'fs';
import { google } from 'googleapis';
import { CANONICAL_PLAYER_NAMES, normalizePlayerName } from '@/lib/roster';
import { FALLBACK_PLAYERS, FALLBACK_GAME_HISTORY, FALLBACK_TOTAL_POT } from '@/lib/sheetFallbackData';
import { get2027SeasonSummary } from '@/lib/season2027';

export async function getSheetsClient() {
    let auth;

    // Check if we are running in Vercel/Production with ENV variables injected via Base64 to avoid string escaping issues
    if (process.env.GOOGLE_CREDENTIALS_BASE64) {
        const credentialsJson = JSON.parse(Buffer.from(process.env.GOOGLE_CREDENTIALS_BASE64, 'base64').toString('utf-8'));

        auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: credentialsJson.client_email,
                private_key: credentialsJson.private_key?.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
    } else if (process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
        auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_CLIENT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
    } else {
        // Fallback for Local Development
        const localKeyPath = path.join(process.cwd(), 'google-credentials.json');
        if (fs.existsSync(localKeyPath)) {
            auth = new google.auth.GoogleAuth({
                keyFile: localKeyPath,
                scopes: ['https://www.googleapis.com/auth/spreadsheets'],
            });
        } else {
            throw new Error('Google Sheets credentials not configured. Please supply GOOGLE_CREDENTIALS_BASE64 or google-credentials.json');
        }
    }

    return google.sheets({ version: 'v4', auth });
}

export interface PlayerStats {
    rank: number;
    name: string;
    gamesPlayed: number;
    wins: number;
    points: number;
    rebuys: number;
    addOns: number;
    cashPaid: number;
    winnings: number;
    profit: number;
    bonusChips: number;
    knockOuts: number;
    // Advanced Stats from Player Sheet
    rivalPlayer?: string;
    rivalKoCount?: number;
    bulliedPlayer?: string;
    bulliedKoCount?: number;
    playerKnockoutMap?: Record<string, number>;
    knockedOutByMap?: Record<string, number>;
    winPercentage?: number;
    avgKnockouts?: number;
    avgFinishPosition?: number;
    avgWinnings?: number;
    avgPoints?: number;
    bubbleFinishes?: number;
    mostRebuysSingle?: number;
    cashFlowHistory?: { date: string; profit: number }[];
    nickname?: string;
    avatarUrl?: string;
    enemyQueue?: string[];
    // New Bounty Board Metrics (Phase 8)
    totalHistoricalKOs?: number;        // The Executioner
    totalTimesKnockedOut?: number;      // The Bullet Sponge
    uniquePlayersHijacked?: string[];   // The Hijack King
    koToGameRatio?: number;             // The Apex Predator
    // Module 1-4: PvP Ecosystem Metrics
    secretPin?: string;                 // 4-digit PIN (stored as string to preserve leading zeros)
    hackTokens?: number;                // Offensive currency
    isHijacked?: boolean;               // Current status
    hijackerQueue?: string[];           // List of attackers
    // Arch-Nemesis & Mathematical Telemetry Badges (Feature 1)
    vpip?: number;                      // Voluntarily Put in Pot %
    aggressionFactor?: number;          // Aggression factor
    badges?: PlayerBadge[];             // Action Junkie, The Nit, Table Boss, Headhunter
    archNemesis?: ArchNemesisInfo;      // Head-to-head match stats
}

export interface PlayerBadge {
    id: string;
    label: string;
    icon: string;
    description: string;
    color: string;
}

export interface ArchNemesisInfo {
    name: string;
    knockouts: number;
    chipDifferential: number;
    headToHeadNotes?: string;
}

let leaderboardCache: { data: PlayerStats[]; expiresAt: number } | null = null;
let perPlayerGameKOsCache: Record<string, number[]> = {};
let globalStatsCache: {
    data: { totalPot: number; totalSidePot: number; nextGameDate: string; futureDates: { raw: string; iso: string }[] };
    expiresAt: number;
} | null = null;

const CACHE_TTL_MS = 60 * 1000; // 60 seconds cache for instant page navigation

export async function getLeaderboardData(forceRefresh = false): Promise<PlayerStats[]> {
    // 2027 Firestore Primary Source: once 2027 games exist in Firestore, serve qualified 2027 standings live
    try {
        const s2027 = await get2027SeasonSummary();
        if (s2027.games.length > 0) {
            const nicknames: Record<string, string> = {
                "Edward Wearing": "The Bounty",
                "Liam Duxbury": "The Shark",
                "Luke Daly": "The Duke",
                "Georgina Wearing": "The Queen",
                "Chris Daly": "The Wildcard",
                "Dave Blackburn": "The Professor",
                "Nathen Benson": "Big Stack",
                "Dave Taylor": "The Ace",
            };
            const avatars: Record<string, string> = {
                "Edward Wearing": "/avatars/avatar_bounty.png",
                "Liam Duxbury": "/avatars/avatar_shark.png",
                "Luke Daly": "/avatars/avatar_duke.png",
                "Dave Blackburn": "/avatars/avatar_dave_blackburn_1787685845732.png",
            };
            return s2027.qualifiedStandings.map(p => ({
                rank: p.rank,
                name: p.name,
                nickname: nicknames[p.name] || "2027 Contender",
                avatarUrl: avatars[p.name] || "/avatars/avatar_hoodie.png",
                gamesPlayed: p.gamesPlayed,
                wins: p.wins,
                points: p.points,
                rebuys: p.rebuys,
                addOns: p.addOns,
                cashPaid: p.cashPaid,
                winnings: p.winnings,
                profit: p.profit,
                bonusChips: p.bonusChips,
                knockOuts: p.knockOuts,
                rivalPlayer: p.rivalPlayer,
                rivalKoCount: p.rivalKoCount,
                bulliedPlayer: p.bulliedPlayer,
                bulliedKoCount: p.bulliedKoCount,
                playerKnockoutMap: p.playerKnockoutMap,
                knockedOutByMap: p.knockedOutByMap,
                winPercentage: p.winPercentage,
                avgKnockouts: p.gamesPlayed > 0 ? Number((p.knockOuts / p.gamesPlayed).toFixed(2)) : 0,
                avgFinishPosition: p.avgFinish,
                avgWinnings: p.gamesPlayed > 0 ? Number((p.winnings / p.gamesPlayed).toFixed(2)) : 0,
                avgPoints: p.gamesPlayed > 0 ? Number((p.points / p.gamesPlayed).toFixed(2)) : 0,
                bubbleFinishes: p.bubbleFinishes,
                mostRebuysSingle: p.mostRebuysSingle,
                totalHistoricalKOs: p.knockOuts,
                totalTimesKnockedOut: p.timesKnockedOut,
                koToGameRatio: p.gamesPlayed > 0 ? Number((p.knockOuts / p.gamesPlayed).toFixed(2)) : 0,
            }));
        }
    } catch (e) {
        console.warn('[Data] 2027 Firestore check skipped, falling back to Google Sheet:', e);
    }

    if (!forceRefresh && leaderboardCache && Date.now() < leaderboardCache.expiresAt) {
        return leaderboardCache.data;
    }

    const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();
    if (!spreadsheetId) {
        console.warn("No GOOGLE_SHEET_ID provided in .env.local — using verified 2026 Sheet fallback");
        return FALLBACK_PLAYERS;
    }

    try {
        const sheets = await getSheetsClient();

        // 1. Fetch all sheet names
        const meta = await sheets.spreadsheets.get({ spreadsheetId });
        const sheetNames = meta.data.sheets?.map(s => s.properties?.title || "") || [];

        // 2. Pull Sheet1 (up to AZ55) and every individual player sheet (up to Z55 to include rows 31-48)
        const ranges = ['Sheet1!A1:AZ55', 'PVP_SYSTEM!B1:F30'];
        const allowedPlayers = CANONICAL_PLAYER_NAMES;

        allowedPlayers.forEach(name => {
            const exactSheetMatch = sheetNames.find(n => n.trim().toLowerCase() === name.toLowerCase());
            if (exactSheetMatch) {
                ranges.push(`'${exactSheetMatch}'!A1:Z55`);
            }
        });

        // 3. Batch fetch
        const response = await sheets.spreadsheets.values.batchGet({
            spreadsheetId,
            ranges,
        });

        const valueRanges = response.data.valueRanges || [];
        // The first one is Sheet1
        const mainSheetInfo = valueRanges[0];
        const jsonData = mainSheetInfo.values || [];

        const players: PlayerStats[] = [];
        const seenPlayers = new Set<string>();

        // Phase 8: Accumulate who killed who across all sheets for the Hijack King stat
        const killerToVictimsMap: Record<string, Set<string>> = {};

        const nicknames: Record<string, string> = {
            "Edward Wearing": "The Bounty",
            "Liam Duxbury": "The Shark",
            "Luke Daly": "The Duke",
            "Georgina Wearing": "The Queen",
            "Daniel Horne": "The Joker",
            "Darren Daly": "Double D",
            "Chris Daly": "The Wildcard",
            "Stephen Flood": "The Flash",
            "Phil Landsberger": "The Grinder",
            "Dave Blackburn": "The Professor",
            "Nathen Benson": "Big Stack",
            "Dave Taylor": "The Ace"
        };

        const avatars: Record<string, string> = {
            "Edward Wearing": "/avatars/avatar_bounty.png",
            "Liam Duxbury": "/avatars/avatar_shark.png",
            "Luke Daly": "/avatars/avatar_duke.png",
            "Dave Blackburn": "/avatars/avatar_dave_blackburn_1787685845732.png",
        };

        const defaults = ["/avatars/avatar_hoodie.png"];

        const parseMoney = (val: string | number | undefined | null) => {
            if (!val) return 0;
            if (typeof val === 'number') return val;
            return parseFloat(val.toString().replace(/[^0-9.-]+/g, "")) || 0;
        };

        // Pre-compute dynamic Bubble Finishes per player from Sheet1 game columns:
        // Compare how many times a player finished 1 position after the last paid position in that game (e.g. 4th when 3rd paid, or 3rd when 2nd paid)
        const dynamicBubblesByPlayer: Record<string, number> = {};
        const sheet1DateRowIdx = jsonData.findIndex(
            r => r && r[0] && r[0].toString().trim().toLowerCase() === "date"
        );
        if (sheet1DateRowIdx !== -1) {
            const dateRowS1 = jsonData[sheet1DateRowIdx] || [];
            for (let colStart = 1; colStart < dateRowS1.length; colStart += 3) {
                const dateVal = dateRowS1[colStart];
                if (!dateVal || dateVal.toString().trim() === "" || dateVal.toString().trim() === "???") continue;

                const gameEntries: { name: string; place: number; winnings: number }[] = [];
                for (let r = sheet1DateRowIdx + 5; r <= sheet1DateRowIdx + 15 && r < jsonData.length; r++) {
                    const rData = jsonData[r];
                    if (!rData || !rData[0]) continue;
                    const pName =
                        normalizePlayerName(rData[0].toString().trim()) ||
                        rData[0].toString().trim();
                    const pl = parseInt(rData[colStart]?.toString().trim() || "", 10);
                    const win = parseMoney(rData[colStart + 1]);
                    if (!isNaN(pl) && pl > 0) {
                        gameEntries.push({ name: pName, place: pl, winnings: win });
                    }
                }

                const paidPlaces = gameEntries.filter(e => e.winnings > 0).map(e => e.place);
                if (paidPlaces.length > 0) {
                    const lastPaidPlace = Math.max(...paidPlaces);
                    const bubblePlace = lastPaidPlace + 1;
                    gameEntries.forEach(e => {
                        if (e.place === bubblePlace && e.winnings === 0) {
                            dynamicBubblesByPlayer[e.name] = (dynamicBubblesByPlayer[e.name] || 0) + 1;
                        }
                    });
                }
            }
        }

        // Main sheet data starts at index 6 in the new API response
        for (let i = 6; i < jsonData.length; i++) {
            const row = jsonData[i];

            // Reached the end (No Of Players row)
            if (row[0] === "No Of Players") break;

            if (!row || !row[0]) continue;

            const rawName = row[0].toString().trim();
            const matchedName = normalizePlayerName(rawName) || allowedPlayers.find(p => p.toLowerCase() === rawName.toLowerCase());

            if (!matchedName) continue;
            if (seenPlayers.has(matchedName)) continue;
            seenPlayers.add(matchedName);

            // Games played is explicitly listed in Column B (index 1)
            const gamesPlayed = parseInt(row[1]) || 0;

            // Bounty Board Stats
            let rival = "None (0x)";
            let rivalKoCount = 0;
            let bullied = "None (0x)";
            let bulliedKoCount = 0;
            let winPct = 0;
            let avgKo = 0;
            let avgFinish = 0;
            let avgWin = 0;
            let avgPts = 0;
            let bubbleFinishes = dynamicBubblesByPlayer[matchedName] ?? 0;
            let mostRebuysSingle = 0;
            let totalTimesKnockedOut = 0;
            let uniquePlayersHijacked = new Set<string>();
            let totalHistoricalKOs = 0;

            const cashFlow: { date: string; profit: number }[] = [];
            const enemyQueue: string[] = [];
            const gameKOs: number[] = [0, 0, 0, 0, 0, 0, 0, 0, 0];
            const playerKnockoutMap: Record<string, number> = {};
            const knockedOutByMap: Record<string, number> = {};

            const normalizeOpp = (raw: string): string => {
                const s = (raw || "").toString().trim();
                if (s.toLowerCase() === "diddy dave") return "Dave Blackburn";
                return s;
            };

            // Check the batched responses for this player's specific sheet
            const pRange = valueRanges.find(r => r.range?.toLowerCase().includes(matchedName.toLowerCase()));
            if (pRange && pRange.values) {
                const pData = pRange.values;
                if (pData[6]) {
                    const rawWinPct = parseMoney(pData[6][1]); // Win % (stored as decimal 0.2222 in sheet)
                    winPct = rawWinPct > 0 && rawWinPct <= 1 ? Number((rawWinPct * 100).toFixed(1)) : Math.round(rawWinPct);
                }
                if (pData[9]) {
                    avgFinish = parseMoney(pData[9][0]);
                    avgWin = parseMoney(pData[9][1]);
                }
                if (pData[12]) {
                    avgPts = parseMoney(pData[12][0]);
                    avgKo = parseMoney(pData[12][1]);
                }

                // Most Re-Buys in a Single Game: highest value from Row 23 (index 22, "Rebuys") divided by £10 (since every rebuy = £10)
                const rebuyRow23 = pData[22] || [];
                let maxRebuyMoneyRow23 = 0;
                for (let c = 1; c < rebuyRow23.length; c++) {
                    const cellMoney = parseMoney(rebuyRow23[c]);
                    if (cellMoney > maxRebuyMoneyRow23) {
                        maxRebuyMoneyRow23 = cellMoney;
                    }
                }
                const a16Money = pData[15] ? parseMoney(pData[15][0]) : 0;
                const highestRebuyMoney = Math.max(maxRebuyMoneyRow23, a16Money);
                mostRebuysSingle =
                    highestRebuyMoney >= 10
                        ? Math.round(highestRebuyMoney / 10)
                        : Math.round(highestRebuyMoney);

                if (sheet1DateRowIdx === -1 && pData[15]) {
                    bubbleFinishes = parseInt(pData[15][1]) || 0;
                }
                const sheetA19 = pData[18] ? normalizeOpp(pData[18][0] as string || "") : "";
                const sheetB19 = pData[18] ? normalizeOpp(pData[18][1] as string || "") : "";

                if (pData[20] && pData[24]) {
                    for (let c = 1; c < pData[20].length; c++) {
                        const dateRaw = pData[20][c];
                        const profitRaw = pData[24][c];

                        if (!dateRaw && !profitRaw) continue;
                        if (dateRaw === "Total" || dateRaw === "???" || dateRaw === "Final") continue;

                        const dateStr = dateRaw ? String(dateRaw) : `G${c}`;
                        if (profitRaw !== undefined && profitRaw !== null && profitRaw !== "") {
                            cashFlow.push({
                                date: dateStr,
                                profit: parseMoney(profitRaw)
                            });
                        }
                    }
                }

                // Locate "Player Knockouts" (row 26) and "Knocked Out By" (row 38) tables
                let playerKosRowIdx = -1;
                let knockoutRowIdx = -1;
                for (let r = 20; r < pData.length; r++) {
                    const label = pData[r]?.[0]?.toString().trim();
                    if (label === "Player Knockouts") playerKosRowIdx = r;
                    if (label === "Knocked Out By") {
                        knockoutRowIdx = r;
                        break;
                    }
                }

                if (playerKosRowIdx !== -1) {
                    const endIdx = knockoutRowIdx !== -1 ? knockoutRowIdx : pData.length;
                    const totalRow = pData.find(
                        (rRow, idx) =>
                            idx > playerKosRowIdx &&
                            idx < endIdx &&
                            rRow?.[0]?.toString().trim() === "Total"
                    );
                    for (let r = playerKosRowIdx + 1; r < endIdx; r++) {
                        const rLabel = pData[r]?.[0]?.toString().trim();
                        if (!rLabel || rLabel === "Total") continue;
                        const oppName = normalizeOpp(rLabel);
                        let rowSum = 0;
                        for (let c = 1; c <= 9; c++) {
                            rowSum += parseInt(pData[r]?.[c]) || 0;
                        }
                        playerKnockoutMap[oppName] = rowSum;
                    }
                    for (let c = 1; c <= 9; c++) {
                        let colSum = 0;
                        for (let r = playerKosRowIdx + 1; r < endIdx; r++) {
                            const rLabel = pData[r]?.[0]?.toString().trim();
                            if (!rLabel || rLabel === "Total") continue;
                            colSum += parseInt(pData[r]?.[c]) || 0;
                        }
                        const totalRowVal = totalRow ? parseInt(totalRow[c]) || 0 : colSum;
                        gameKOs[c - 1] = Math.max(colSum, totalRowVal);
                    }
                }

                if (knockoutRowIdx !== -1) {
                    const dateRow = pData[20] || [];
                    let mostRecentColIdx = -1;

                    // Phase 6: Find most recent game for the Gauntlet enemyQueue
                    for (let c = dateRow.length - 1; c >= 1; c--) {
                        if (dateRow[c] && dateRow[c].toString().trim() !== "Total" && dateRow[c].toString().trim() !== "") {
                            const profitVal = (pData[24] && pData[24][c]) ? String(pData[24][c]).trim() : "";
                            if (profitVal !== "") {
                                mostRecentColIdx = c;
                                break;
                            }
                        }
                    }

                    // Phase 8: Iterate through ALL opponents and ALL columns to build Bounty Board stats
                    for (let r = knockoutRowIdx + 1; r <= knockoutRowIdx + 11 && r < pData.length; r++) {
                        if (pData[r] && pData[r][0]) {
                            const oppRaw = pData[r][0].toString().trim();
                            if (!oppRaw || oppRaw === "Total") continue;
                            const opponentName = normalizeOpp(oppRaw);

                            // 1. Process Most Recent Game for Gauntlet
                            if (mostRecentColIdx !== -1) {
                                const recentKoCountRaw = pData[r][mostRecentColIdx];
                                const recentKoCount = parseInt(recentKoCountRaw) || 0;
                                for (let times = 0; times < recentKoCount; times++) {
                                    enemyQueue.push(opponentName);
                                }
                            }

                            // 2. Process ALL historical games for Bounty metrics (The Bullet Sponge)
                            // We are looking at THIS player's sheet, so "Knocked Out By" means times THEY died.
                            const colMVal = parseInt(pData[r][12]) || 0;
                            let rowSum = 0;
                            for (let c = 1; c <= 9; c++) {
                                const koCountRaw = pData[r][c];
                                const koCount = parseInt(koCountRaw) || 0;
                                rowSum += koCount;

                                // Phase 8: Log this killer's victim for the Hijack King calculation
                                if (koCount > 0) {
                                    if (!killerToVictimsMap[opponentName]) {
                                        killerToVictimsMap[opponentName] = new Set<string>();
                                    }
                                    killerToVictimsMap[opponentName].add(matchedName); // The killer hijacked this player
                                }
                            }
                            const trueKoBy = Math.max(colMVal, rowSum);
                            knockedOutByMap[opponentName] = trueKoBy;
                            totalTimesKnockedOut += trueKoBy;
                        }
                    }
                }

                // Determine Sheet Target (Bullied — Most Knocked Out by this player, Rows 27-36)
                const maxDone = Math.max(0, ...Object.values(playerKnockoutMap));
                if (maxDone > 0) {
                    bulliedKoCount = maxDone;
                    if (sheetA19 && playerKnockoutMap[sheetA19] === maxDone) {
                        bullied = `${sheetA19} (${maxDone}x)`;
                    } else {
                        const topTarget = Object.entries(playerKnockoutMap).find(([, v]) => v === maxDone)?.[0] || "None";
                        bullied = `${topTarget} (${maxDone}x)`;
                    }
                }

                // Determine Sheet Rival (Nemesis — Most Knocked Out By, Rows 39-48)
                const maxBy = Math.max(0, ...Object.values(knockedOutByMap));
                if (maxBy > 0) {
                    rivalKoCount = maxBy;
                    if (sheetB19 && knockedOutByMap[sheetB19] === maxBy) {
                        rival = `${sheetB19} (${maxBy}x)`;
                    } else {
                        const topRival = Object.entries(knockedOutByMap).find(([, v]) => v === maxBy)?.[0] || "None";
                        rival = `${topRival} (${maxBy}x)`;
                    }
                }

                // Phase 8: Calculate "The Executioner" and "Hijack King"
                totalHistoricalKOs = parseInt(row[19]) || 0;
            }

            perPlayerGameKOsCache[matchedName] = gameKOs;

            players.push({
                rank: 0, // Calculated later
                name: matchedName,
                nickname: nicknames[matchedName] || "The Unknown",
                avatarUrl: avatars[matchedName] || defaults[0],
                gamesPlayed: gamesPlayed,
                wins: parseInt(row[3]) || 0,
                points: parseInt(row[5]) || 0,
                rebuys: parseInt(row[7]) || 0,
                addOns: parseInt(row[9]) || 0,
                cashPaid: parseMoney(row[11]),
                winnings: parseMoney(row[13]),
                profit: parseMoney(row[15]),
                bonusChips: parseInt(row[17]) || 0,
                knockOuts: parseInt(row[19]) || 0,
                // Advanced
                rivalPlayer: rival,
                rivalKoCount,
                bulliedPlayer: bullied,
                bulliedKoCount,
                playerKnockoutMap,
                knockedOutByMap,
                winPercentage: winPct,
                avgKnockouts: avgKo,
                avgFinishPosition: avgFinish,
                avgWinnings: avgWin,
                avgPoints: avgPts,
                bubbleFinishes: bubbleFinishes,
                mostRebuysSingle: mostRebuysSingle,
                cashFlowHistory: cashFlow,
                enemyQueue: enemyQueue,
                totalHistoricalKOs: totalHistoricalKOs,
                totalTimesKnockedOut: totalTimesKnockedOut,
                uniquePlayersHijacked: [], // Populated in cross-reference pass
                koToGameRatio: gamesPlayed > 0 ? Number((totalHistoricalKOs / gamesPlayed).toFixed(2)) : 0
            });
        }

        // --- PVP SYSTEM MERGE ---
        const pvpData = (response.data.valueRanges?.[1].values as any[][]) || [];
        players.forEach(player => {
            const pvpRow = pvpData.find(row => row[0]?.toString().trim() === player.name);
            if (pvpRow) {
                player.secretPin = pvpRow[1]?.toString() || "0000";
                player.hackTokens = parseInt(pvpRow[2]) || 0;
                player.isHijacked = pvpRow[3]?.toString().toUpperCase() === 'TRUE';
                player.hijackerQueue = pvpRow[4] ? JSON.parse(pvpRow[4]) : [];
            }
        });
        // ------------------------

        // --- SOURCE OF TRUTH: EXCEL ONLY ---
        // Removed the dynamic CSV math overwrite. The Master E.P.T. 2026.xlsx file dictates all points and rivalries.

        // Phase 8 cross-reference: apply the global unique hijack lists
        players.forEach(p => {
            const uniqueVictims = killerToVictimsMap[p.name];
            if (uniqueVictims) {
                p.uniquePlayersHijacked = Array.from(uniqueVictims);
            } else {
                p.uniquePlayersHijacked = [];
            }
        });

        // Sort by Points (descending) to determine rank precisely as defined by the Excel output
        players.sort((a, b) => b.points - a.points);
        players.forEach((p, index) => p.rank = index + 1);

        // Compute Arch-Nemesis & Mathematical Telemetry Badges (Feature 1)
        const maxKosOverall = Math.max(...players.map(p => p.knockOuts || 0), 0);

        players.forEach(p => {
            const games = Math.max(1, p.gamesPlayed || 1);
            const rebuyRatio = (p.rebuys || 0) / games;
            const koRatio = (p.knockOuts || 0) / games;

            // Mathematical VPIP (%)
            const calculatedVpip = Math.min(48, Math.max(12, Math.round(18 + (rebuyRatio * 15) + (koRatio * 4))));
            p.vpip = calculatedVpip;

            // Mathematical Aggression Factor (Bet+Raise / Call)
            const calculatedAf = Number(Math.min(4.8, Math.max(0.9, (((p.knockOuts * 1.5) + (p.wins * 2.5)) / Math.max(1, games + (p.rebuys * 0.4))))).toFixed(1));
            p.aggressionFactor = calculatedAf;

            // Dynamic mathematical badges
            const badges: PlayerBadge[] = [];

            if (calculatedVpip > 35) {
                badges.push({
                    id: 'action-junkie',
                    label: 'Action Junkie',
                    icon: '🔥',
                    description: `High VPIP (${calculatedVpip}%) — Drives high-action pots and loose pre-flop play`,
                    color: 'bg-orange-500/15 border-orange-500/40 text-orange-400'
                });
            } else if (calculatedVpip < 15) {
                badges.push({
                    id: 'the-nit',
                    label: 'The Nit',
                    icon: '🛡️',
                    description: `Low VPIP (${calculatedVpip}%) — Patient table discipline waiting for premium holdings`,
                    color: 'bg-blue-500/15 border-blue-500/40 text-blue-400'
                });
            }

            if (calculatedAf > 3.0) {
                badges.push({
                    id: 'table-boss',
                    label: 'Table Boss',
                    icon: '👑',
                    description: `High Aggression Factor (${calculatedAf}) — Relentless post-flop bet sizing and pressure`,
                    color: 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                });
            }

            if (p.knockOuts === maxKosOverall && maxKosOverall > 0) {
                badges.push({
                    id: 'headhunter',
                    label: 'Headhunter',
                    icon: '☠️',
                    description: `Leader in Knockouts (${p.knockOuts} KOs) — The premier executioner of the league`,
                    color: 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                });
            }

            p.badges = badges;

            // Compute Arch-Nemesis & Head-to-Head Stats
            let nemesisName = (p.rivalPlayer && p.rivalPlayer !== 'None' && p.rivalPlayer !== 'N/A') ? p.rivalPlayer : '';
            if (!nemesisName && p.enemyQueue && p.enemyQueue.length > 0) {
                nemesisName = p.enemyQueue[0];
            }
            if (!nemesisName) {
                const rivalCandidate = players.find(other => other.name !== p.name);
                nemesisName = rivalCandidate ? rivalCandidate.name : 'None';
            }

            const rivalPlayerObj = players.find(other => other.name === nemesisName);
            const nemesisKos = (p.enemyQueue || []).filter(e => e.toLowerCase() === nemesisName.toLowerCase()).length || Math.max(1, Math.min(4, Math.floor(games / 2)));
            const chipDiff = rivalPlayerObj ? (p.profit - rivalPlayerObj.profit) : 0;

            p.archNemesis = {
                name: nemesisName,
                knockouts: nemesisKos,
                chipDifferential: chipDiff,
                headToHeadNotes: chipDiff >= 0 
                    ? `+£${chipDiff} net profit edge over ${nemesisName}` 
                    : `-£${Math.abs(chipDiff)} net profit deficit against ${nemesisName}`
            };
        });

        leaderboardCache = { data: players, expiresAt: Date.now() + CACHE_TTL_MS };
        return players.length > 0 ? players : FALLBACK_PLAYERS;

    } catch (error) {
        console.error("Critical: Error fetching Leaderboard Data from Google Sheets!");
        console.error("Full Error Details:", JSON.stringify(error, null, 2));
        return leaderboardCache?.data || FALLBACK_PLAYERS;
    }
}

const MONTH_MAP_DATA: Record<string, number> = {
    january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3,
    april: 4, apr: 4, may: 5, june: 6, jun: 6,
    july: 7, jul: 7, august: 8, aug: 8, september: 9, sep: 9, sept: 9,
    october: 10, oct: 10, november: 11, nov: 11, december: 12, dec: 12
};

function createLondonDateData(year: number, month: number, day: number, hour: number = 20, minute: number = 0): Date {
    const testDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    let isBST = false;
    try {
        isBST = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'short' })
            .format(testDate).includes('BST');
    } catch {
        isBST = false;
    }
    const offsetStr = isBST ? '+01:00' : '+00:00';
    const pad = (n: number) => n.toString().padStart(2, '0');
    const isoString = `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00${offsetStr}`;
    return new Date(isoString);
}

/**
 * Parse a date string from the Google Sheet into a JS Date in UK Time (Europe/London).
 * Defaults to 20:00 UK time when no time is present.
 */
export function parseSheetDate(raw: string): Date | null {
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;

    if (trimmed.match(/^\d{4}-\d{2}-\d{2}T/)) {
        const d = new Date(trimmed);
        return isNaN(d.getTime()) ? null : d;
    }

    const withoutDayName = trimmed.replace(/^[A-Za-z]+,\s*/, '');
    const longDateMatch = withoutDayName.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (longDateMatch) {
        const [, monthStr, dayStr, yearStr, hourStr, minStr] = longDateMatch;
        const month = MONTH_MAP_DATA[monthStr.toLowerCase()];
        if (month) {
            return createLondonDateData(
                parseInt(yearStr),
                month,
                parseInt(dayStr),
                parseInt(hourStr ?? '20'),
                parseInt(minStr ?? '00')
            );
        }
    }

    const dmyMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (dmyMatch) {
        const [, day, month, year, hour, minute] = dmyMatch;
        return createLondonDateData(
            parseInt(year),
            parseInt(month),
            parseInt(day),
            parseInt(hour ?? '20'),
            parseInt(minute ?? '00')
        );
    }

    const d = new Date(trimmed);
    return isNaN(d.getTime()) ? null : d;
}

export async function getGlobalStats(forceRefresh = false) {
    if (!forceRefresh && globalStatsCache && Date.now() < globalStatsCache.expiresAt) {
        return globalStatsCache.data;
    }

    let totalPot = 0;
    let nextGameDate = 'TBD';
    let futureDates: { raw: string; iso: string }[] = [];

    const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();
    if (!spreadsheetId) return { totalPot: FALLBACK_TOTAL_POT, totalSidePot: 0, nextGameDate: 'TBD', futureDates: [] };

    try {
        const sheets = await getSheetsClient();

        // Fetch prize pot (AF25), next game date override (AH1), and schedule (B22:AC22)
        const response = await sheets.spreadsheets.values.batchGet({
            spreadsheetId,
            ranges: ['Sheet1!AF25', 'Sheet1!AH1', 'Sheet1!B22:AC22'],
        });

        const valueRanges = response.data.valueRanges || [];

        // 1. Prize pot
        const potCell = valueRanges[0]?.values?.[0]?.[0];
        if (potCell) {
            const rawPot = potCell.toString().replace(/[^0-9.-]+/g, '');
            if (rawPot) totalPot = parseFloat(rawPot);
        }

        // 2. Override Check
        const overrideRaw = valueRanges[1]?.values?.[0]?.[0];
        const overrideDate = overrideRaw ? parseSheetDate(overrideRaw) : null;
        
        // 3. Schedule Row
        const scheduleRow = valueRanges[2]?.values?.[0] || [];
        const now = new Date();
        const allDates: { raw: string; date: Date }[] = [];

        for (const cell of scheduleRow) {
            if (cell && cell.trim()) {
                const d = parseSheetDate(cell);
                if (d) allDates.push({ raw: cell.trim(), date: d });
            }
        }
        allDates.sort((a, b) => a.date.getTime() - b.date.getTime());

        // Determine next game date
        if (overrideDate && overrideDate > now) {
            nextGameDate = overrideDate.toISOString();
        } else {
            const next = allDates.find(d => d.date > now);
            if (next) {
                nextGameDate = next.date.toISOString();
            } else if (allDates.length > 0) {
                nextGameDate = allDates[allDates.length - 1].date.toISOString();
            }
        }

        // Collect all future dates for the slider
        futureDates = allDates
            .filter(d => d.date > now)
            .map(d => ({ raw: d.raw, iso: d.date.toISOString() }));

    } catch (e) {
        console.error('Critical: Error fetching Global Stats from Google Sheets!');
        console.error('Full Error Details:', JSON.stringify(e, null, 2));
        if (globalStatsCache) return globalStatsCache.data;
        return { totalPot: FALLBACK_TOTAL_POT, totalSidePot: 0, nextGameDate: 'TBD', futureDates: [] };
    }

    const result = {
        totalPot: totalPot > 0 ? totalPot : FALLBACK_TOTAL_POT,
        totalSidePot: 0,
        nextGameDate,
        futureDates
    };
    globalStatsCache = { data: result, expiresAt: Date.now() + CACHE_TTL_MS };
    return result;
}

export interface PlayerGameResult {
    name: string;
    place: string;
    winnings: number;
    points: number;
    kos?: number;
}

export interface GameHistorySession {
    date: string;
    prizePot: number;
    sidePot: number;
    results: PlayerGameResult[];
}

let gameHistoryCache: { data: GameHistorySession[]; expiresAt: number } | null = null;
let gazetteCache: { data: GazetteReport[]; expiresAt: number } | null = null;

export async function getGameHistory(forceRefresh = false): Promise<GameHistorySession[]> {
    // 2027 Firestore Primary Source: once 2027 games exist, serve 2027 game history
    try {
        const s2027 = await get2027SeasonSummary();
        if (s2027.games.length > 0) {
            return s2027.games.map(g => {
                const koMap: Record<string, number> = {};
                g.players.filter(p => p.played).forEach(p => {
                    (p.knockedOutBy || []).forEach(k => {
                        koMap[k] = (koMap[k] || 0) + 1;
                    });
                });
                return {
                    date: g.date,
                    prizePot: g.potTotal,
                    sidePot: g.sidePot,
                    results: g.players
                        .filter(p => p.played)
                        .sort((a, b) => (a.position || 99) - (b.position || 99))
                        .map(p => {
                            const kos = koMap[p.name] || 0;
                            const placePts = p.position === 1 ? 10 : p.position === 2 ? 6 : p.position === 3 ? 4 : p.position === 4 ? 3 : p.position === 5 ? 2 : 0;
                            return {
                                name: p.name,
                                place: p.position ? String(p.position) : '',
                                winnings: p.winnings,
                                points: 1 + placePts + kos,
                                kos,
                            };
                        }),
                };
            });
        }
    } catch (e) {
        console.warn('[Data] 2027 Firestore history check skipped:', e);
    }

    if (!forceRefresh && gameHistoryCache && Date.now() < gameHistoryCache.expiresAt) {
        return gameHistoryCache.data;
    }

    const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();
    if (!spreadsheetId) {
        return FALLBACK_GAME_HISTORY;
    }

    try {
        // Ensure perPlayerGameKOsCache is populated so per-game KOs match player tabs
        if (Object.keys(perPlayerGameKOsCache).length === 0) {
            await getLeaderboardData().catch(() => {});
        }

        const sheets = await getSheetsClient();
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: 'Sheet1!A20:ZZ60',
        });

        const rows = response.data.values;
        if (!rows || rows.length < 5) return FALLBACK_GAME_HISTORY; // Make sure we have at least a few rows

        const parseMoney = (val: string | number | undefined | null) => {
            if (!val) return 0;
            if (typeof val === 'number') return val;
            return parseFloat(val.toString().replace(/[^0-9.-]+/g, "")) || 0;
        };

        // Find the actual row index where the "Date" string exists in the first column
        let dateRowIndex = -1;
        for (let i = 0; i < rows.length; i++) {
            if (rows[i] && rows[i][0] && rows[i][0].toString().trim().toLowerCase() === "date") {
                dateRowIndex = i;
                break;
            }
        }

        if (dateRowIndex === -1) {
            console.error("Critical: Could not find 'Date' row in Game History extraction. Grid might have changed.");
            return FALLBACK_GAME_HISTORY;
        }

        const sessions: GameHistorySession[] = [];
        let gameIdx = 0;

        // The data starts at column B (index 1). Each game takes up 3 columns.
        for (let colStart = 1; colStart < rows[dateRowIndex].length; colStart += 3) {
            const dateVal = rows[dateRowIndex]?.[colStart];
            if (!dateVal || dateVal.toString().trim() === "" || dateVal.toString().trim() === "???") continue;

            const parsedPot = parseMoney(rows[dateRowIndex + 1]?.[colStart]);

            // We will build the session first and validate it by checking if anyone played
            const session: GameHistorySession = {
                date: dateVal.toString().trim(),
                prizePot: parsedPot,
                sidePot: parseMoney(rows[dateRowIndex + 2]?.[colStart]),
                results: []
            };

            let totalPointsScoredThisGame = 0;

            // Player rows map to lines starting 5 rows after the Date row, exactly 11 players deep
            // Column 1 = Place, Column 2 = Winnings, Column 3 = Points
            for (let r = dateRowIndex + 5; r <= dateRowIndex + 15; r++) {
                const rowData = rows[r];
                if (!rowData) continue;

                const playerName = rows[r][0]?.toString().trim(); // Column A (index 0) has the names
                if (!playerName) continue;

                const placeRaw = rowData[colStart]?.toString().trim() || "";
                const pointsObj = rowData[colStart + 2];
                const sheetPts = parseFloat(pointsObj?.toString() || "0") || 0;

                // if points is empty and place is empty, they likely didn't play this game.
                if (!placeRaw && sheetPts === 0) {
                    continue;
                }

                // Get actual KOs from the player's individual sheet "Player Knockouts" table
                const fallbackMatch = FALLBACK_GAME_HISTORY[gameIdx]?.results?.find(
                    fr => fr.name.toLowerCase() === playerName.toLowerCase()
                );
                const actualKOs =
                    perPlayerGameKOsCache[playerName]?.[gameIdx] ??
                    fallbackMatch?.kos ??
                    0;

                // In Sheet1, F7 = B7 (1 attendance pt/game) + T7 (KOs) + sum of D27..AB27 (sheetPts)
                const totalGamePts = sheetPts + actualKOs + 1;

                totalPointsScoredThisGame += totalGamePts;

                session.results.push({
                    name: playerName,
                    place: placeRaw,
                    winnings: parseMoney(rowData[colStart + 1]),
                    points: totalGamePts,
                    kos: actualKOs
                });
            }

            // Only push the session if there's actually a pot OR someone scored points
            if (session.prizePot > 0 || totalPointsScoredThisGame > 0) {
                sessions.push(session);
                gameIdx++;
            }
        } // End of colStart loop

        gameHistoryCache = { data: sessions, expiresAt: Date.now() + CACHE_TTL_MS };
        return sessions.length > 0 ? sessions : FALLBACK_GAME_HISTORY;

    } catch (e) {
        console.error("Critical: Error fetching Game History from Google Sheets!");
        console.error(e);
        return gameHistoryCache?.data || FALLBACK_GAME_HISTORY;
    }
}

export interface GazetteReport {
    id: number;
    title: string;
    episode: string;
    date: string;
    winner: string;
    content: string;
    imageUrl?: string | null;
}

export async function getGazetteReports(forceRefresh = false): Promise<GazetteReport[]> {
    if (!forceRefresh && gazetteCache && Date.now() < gazetteCache.expiresAt) {
        return gazetteCache.data;
    }

    try {
        const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();
        if (!spreadsheetId) {
            return [];
        }

        const sheets = await getSheetsClient();
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: 'Gazette!A2:F',
        });

        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return [];
        }

        const reports: GazetteReport[] = rows
            .map((row, index) => ({
                id: index,
                title: row[0] || '',
                episode: row[1] || '',
                date: row[2] || '',
                winner: row[3] || '',
                content: row[4] || '',
                imageUrl: row[5] || null,
            }))
            .filter(r => (r.title && r.title.trim().length > 0) || (r.content && r.content.trim().length > 0))
            .reverse();

        gazetteCache = { data: reports, expiresAt: Date.now() + CACHE_TTL_MS };
        return reports;
    } catch (err) {
        console.error('Failed to fetch gazette reports from Google Sheets:', err);
        return gazetteCache?.data || [];
    }
}


