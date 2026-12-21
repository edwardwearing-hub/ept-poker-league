import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import { verifyAdminAuth } from '@/lib/adminAuth';
import { get2027SeasonSummary } from '@/lib/season2027';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const summary = await get2027SeasonSummary();
    const wb = XLSX.utils.book_new();

    // Tab 1: Qualified 2027 Standings
    const standingsRows = summary.qualifiedStandings.map(p => ({
      Rank: p.rank,
      Player: p.name,
      Games: p.gamesPlayed,
      Wins: p.wins,
      Points: p.points,
      KOs: p.knockOuts,
      Rebuys: p.rebuys,
      AddOns: p.addOns,
      CashPaid: p.cashPaid,
      Winnings: p.winnings,
      NetProfit: p.profit,
      BonusChips: p.bonusChips,
      AvgFinish: p.avgFinish,
      DealsMade: p.dealsMade,
      BestSeat: p.bestSeat?.label || '-',
      Rival: p.rivalPlayer,
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(standingsRows), '2027 Standings');

    // Tab 2: Pending Guests (<3 games)
    const guestRows = summary.pendingGuests.map(p => ({
      Player: p.name,
      GamesPlayed: `${p.gamesPlayed}/3`,
      Wins: p.wins,
      Points: p.points,
      KOs: p.knockOuts,
      CashPaid: p.cashPaid,
      Winnings: p.winnings,
      NetProfit: p.profit,
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(guestRows.length ? guestRows : [{ Status: 'No pending guests' }]), 'Pending Guests');

    // Tab 3: Games Log
    const gameRows = summary.games.map(g => {
      const p1 = g.players.find(p => p.played && p.position === 1);
      const p2 = g.players.find(p => p.played && p.position === 2);
      const p3 = g.players.find(p => p.played && p.position === 3);
      return {
        Game: g.gameNumber,
        Date: g.date,
        Title: g.title,
        PotTotal: g.potTotal,
        SidePot: g.sidePot,
        FinalTwoFinish: g.finalTwoDeal ? 'Chop / Deal' : 'Played Out',
        First: p1?.name || '',
        Second: p2?.name || '',
        Third: p3?.name || '',
        Notes: g.notes,
      };
    });
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(gameRows.length ? gameRows : [{ Status: 'No 2027 games yet' }]), 'Games Log');

    // Tab 4: Seat Analytics
    const seatRows = summary.seatAnalytics.map(s => ({
      Seat: s.label,
      Games: s.games,
      Wins: s.wins,
      Podiums: s.podiums,
      WinRatePct: s.winRate,
      AvgFinish: s.avgFinish,
      TotalProfit: s.totalProfit,
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(seatRows), 'Seat Analytics');

    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="EPT_2027_Poker_League.xlsx"',
      },
    });
  } catch (err) {
    console.error('[API/season2027/export GET]', err);
    return NextResponse.json({ error: 'Failed to export Excel workbook' }, { status: 500 });
  }
}
