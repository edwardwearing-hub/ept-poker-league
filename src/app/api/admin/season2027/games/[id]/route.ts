import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/adminAuth';
import {
  save2027Game,
  save2027GamePhotos,
  get2027GamePhotos,
  delete2027Game,
  get2027SeasonSummary,
  calculateDefaultSidePot,
  type Game2027PlayerEntry,
  type Game2027Photo,
} from '@/lib/season2027';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const photos = await get2027GamePhotos(id);
    return NextResponse.json({ id, photos });
  } catch (err) {
    console.error('[API/season2027/games/[id] GET]', err);
    return NextResponse.json({ error: 'Failed to load game photos' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();

    const players: Game2027PlayerEntry[] = Array.isArray(body.players)
      ? body.players.map((p: Partial<Game2027PlayerEntry>) => ({
          name: String(p.name || '').trim(),
          played: Boolean(p.played),
          position: p.position !== null && p.position !== undefined ? Number(p.position) : null,
          seat: p.seat !== null && p.seat !== undefined ? Number(p.seat) : null,
          winnings: Math.max(0, Number(p.winnings) || 0),
          rebuys: Math.max(0, Number(p.rebuys) || 0),
          addOn: Boolean(p.addOn),
          knockedOutBy: Array.isArray(p.knockedOutBy)
            ? p.knockedOutBy.map((k: string) => String(k).trim()).filter(Boolean)
            : [],
        })).filter((p: Game2027PlayerEntry) => p.name.length > 0)
      : [];

    const potTotal = Math.max(0, Number(body.potTotal) || 0);
    const isGrandFinal = Boolean(body.isGrandFinal);
    const sidePot =
      body.sidePot !== undefined && body.sidePot !== null && body.sidePot !== ''
        ? Math.max(0, Number(body.sidePot) || 0)
        : calculateDefaultSidePot(potTotal, isGrandFinal);

    const photos: Game2027Photo[] | undefined = Array.isArray(body.photos) ? body.photos : undefined;

    const saved = await save2027Game(
      {
        gameNumber: Number(body.gameNumber) || 1,
        date: String(body.date || '').trim(),
        title: String(body.title || 'Game').trim(),
        isGrandFinal,
        potTotal,
        sidePot,
        finalTwoDeal: Boolean(body.finalTwoDeal),
        notes: String(body.notes || '').trim(),
        players,
        photoCount: photos
          ? photos.filter(p => p.dataUrl && p.dataUrl.startsWith('data:image/')).length
          : undefined,
      },
      id
    );

    if (photos !== undefined) {
      await save2027GamePhotos(id, photos);
    }

    const summary = await get2027SeasonSummary();
    return NextResponse.json({ success: true, game: saved, summary });
  } catch (err) {
    console.error('[API/season2027/games PUT]', err);
    return NextResponse.json({ error: 'Failed to update 2027 game' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await delete2027Game(id);
    const summary = await get2027SeasonSummary();
    return NextResponse.json({ success: true, summary });
  } catch (err) {
    console.error('[API/season2027/games DELETE]', err);
    return NextResponse.json({ error: 'Failed to delete 2027 game' }, { status: 500 });
  }
}
