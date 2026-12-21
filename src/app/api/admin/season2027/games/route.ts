import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/adminAuth';
import {
  get2027SeasonSummary,
  save2027Game,
  save2027GamePhotos,
  calculateDefaultSidePot,
  type Game2027PlayerEntry,
  type Game2027Photo,
} from '@/lib/season2027';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const summary = await get2027SeasonSummary();
    return NextResponse.json(summary);
  } catch (err) {
    console.error('[API/season2027/games GET]', err);
    return NextResponse.json({ error: 'Failed to load 2027 season data' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const date = String(body.date || '').trim();
    if (!date) {
      return NextResponse.json({ error: 'Game date is required' }, { status: 400 });
    }

    const players: Game2027PlayerEntry[] = Array.isArray(body.players)
      ? body.players.map((p: Partial<Game2027PlayerEntry>) => ({
          name: String(p.name || '').trim(),
          played: Boolean(p.played),
          position: p.position !== null && p.position !== undefined && p.position !== ('' as unknown) ? Number(p.position) : null,
          seat: p.seat !== null && p.seat !== undefined && p.seat !== ('' as unknown) ? Number(p.seat) : null,
          winnings: Math.max(0, Number(p.winnings) || 0),
          rebuys: Math.max(0, Number(p.rebuys) || 0),
          addOn: Boolean(p.addOn),
          knockedOutBy: Array.isArray(p.knockedOutBy)
            ? p.knockedOutBy.map((k: string) => String(k).trim()).filter(Boolean)
            : [],
        })).filter((p: Game2027PlayerEntry) => p.name.length > 0)
      : [];

    const activePlayers = players.filter(p => p.played);
    if (activePlayers.length === 0) {
      return NextResponse.json({ error: 'At least one player must be marked as played' }, { status: 400 });
    }

    const potTotal = Math.max(0, Number(body.potTotal) || 0);
    const isGrandFinal = Boolean(body.isGrandFinal);
    const sidePot =
      body.sidePot !== undefined && body.sidePot !== null && body.sidePot !== ''
        ? Math.max(0, Number(body.sidePot) || 0)
        : calculateDefaultSidePot(potTotal, isGrandFinal);

    const existingSummary = await get2027SeasonSummary();
    const gameNumber = Number(body.gameNumber) || existingSummary.games.length + 1;

    const photos: Game2027Photo[] = Array.isArray(body.photos) ? body.photos : [];

    const saved = await save2027Game({
      gameNumber,
      date,
      title: String(body.title || (isGrandFinal ? '2027 Grand Final' : `Game ${gameNumber}`)).trim(),
      isGrandFinal,
      potTotal,
      sidePot,
      finalTwoDeal: Boolean(body.finalTwoDeal),
      notes: String(body.notes || '').trim(),
      players,
      photoCount: photos.filter(p => p.dataUrl && p.dataUrl.startsWith('data:image/')).length,
    });

    if (photos.length > 0) {
      await save2027GamePhotos(saved.id, photos);
    }

    const updatedSummary = await get2027SeasonSummary();
    return NextResponse.json({ success: true, game: saved, summary: updatedSummary });
  } catch (err) {
    console.error('[API/season2027/games POST]', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save 2027 game' },
      { status: 500 }
    );
  }
}
