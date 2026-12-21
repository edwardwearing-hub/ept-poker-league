import { NextRequest, NextResponse } from 'next/server';
import { getFirestoreDb } from '@/lib/firebase-admin';
import { PREDICTION_2027_CATEGORIES } from '@/lib/predictions2027';
import { CORE_2027_ROSTER } from '@/lib/season2027-shared';

export const dynamic = 'force-dynamic';

interface VoteDoc {
  voterId: string;
  voterName: string;
  categoryId: string;
  pick: string;
  createdAt: number;
}

function getVotesCollection() {
  const db = getFirestoreDb();
  if (!db) return null;
  return db.collection('seasons').doc('2027').collection('prediction_votes');
}

export async function GET(req: NextRequest) {
  try {
    const voterId = req.nextUrl.searchParams.get('voterId')?.trim() || '';
    const col = getVotesCollection();

    const tallies: Record<string, Record<string, number>> = {};
    const totals: Record<string, number> = {};
    const myVotes: Record<string, string> = {};

    for (const cat of PREDICTION_2027_CATEGORIES) {
      tallies[cat.id] = {};
      totals[cat.id] = 0;
    }

    if (col) {
      const snap = await col.get();
      snap.docs.forEach(doc => {
        const d = doc.data() as VoteDoc;
        if (!d.categoryId || !d.pick) return;
        if (!tallies[d.categoryId]) {
          tallies[d.categoryId] = {};
          totals[d.categoryId] = 0;
        }
        tallies[d.categoryId][d.pick] = (tallies[d.categoryId][d.pick] || 0) + 1;
        totals[d.categoryId] += 1;
        if (voterId && d.voterId === voterId) {
          myVotes[d.categoryId] = d.pick;
        }
      });
    }

    return NextResponse.json({
      categories: PREDICTION_2027_CATEGORIES,
      candidates: CORE_2027_ROSTER,
      tallies,
      totals,
      myVotes,
    });
  } catch (err) {
    console.error('[API/season2027/predictions GET]', err);
    return NextResponse.json({ error: 'Failed to load 2027 predictions' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const voterId = String(body.voterId || '').trim();
    const voterName = String(body.voterName || 'League Voter').trim();
    const categoryId = String(body.categoryId || '').trim();
    const pick = String(body.pick || '').trim();

    if (!voterId || !categoryId || !pick) {
      return NextResponse.json({ error: 'voterId, categoryId, and pick are required' }, { status: 400 });
    }

    const validCategory = PREDICTION_2027_CATEGORIES.some(c => c.id === categoryId);
    if (!validCategory) {
      return NextResponse.json({ error: 'Invalid prediction category' }, { status: 400 });
    }

    const col = getVotesCollection();
    if (!col) {
      return NextResponse.json({ error: 'Firestore is not configured' }, { status: 503 });
    }

    // Deterministic doc ID enforces 1 locked vote per voter per category
    const safeVoter = voterId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
    const docId = `${safeVoter}__${categoryId}`;
    const ref = col.doc(docId);

    const existing = await ref.get();
    if (existing.exists) {
      const prev = existing.data() as VoteDoc;
      return NextResponse.json(
        { error: 'Vote already locked in for this category', lockedPick: prev.pick },
        { status: 409 }
      );
    }

    await ref.set({
      voterId,
      voterName,
      categoryId,
      pick,
      createdAt: Date.now(),
    });

    // Return refreshed tallies
    const snap = await col.get();
    const tallies: Record<string, Record<string, number>> = {};
    const totals: Record<string, number> = {};
    const myVotes: Record<string, string> = {};

    for (const cat of PREDICTION_2027_CATEGORIES) {
      tallies[cat.id] = {};
      totals[cat.id] = 0;
    }

    snap.docs.forEach(doc => {
      const d = doc.data() as VoteDoc;
      if (!tallies[d.categoryId]) {
        tallies[d.categoryId] = {};
        totals[d.categoryId] = 0;
      }
      tallies[d.categoryId][d.pick] = (tallies[d.categoryId][d.pick] || 0) + 1;
      totals[d.categoryId] += 1;
      if (d.voterId === voterId) {
        myVotes[d.categoryId] = d.pick;
      }
    });

    return NextResponse.json({ success: true, tallies, totals, myVotes });
  } catch (err) {
    console.error('[API/season2027/predictions POST]', err);
    return NextResponse.json({ error: 'Failed to lock in vote' }, { status: 500 });
  }
}
