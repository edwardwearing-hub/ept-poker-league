'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  ClipboardList,
  Plus,
  Minus,
  Save,
  Trash2,
  Edit3,
  Download,
  Sparkles,
  UserPlus,
  Handshake,
  Swords,
  Check,
  X,
  RotateCcw,
  Images,
  Upload,
  Copy,
} from 'lucide-react';
import {
  CORE_2027_ROSTER,
  SEAT_OPTIONS,
  BUY_IN_GBP,
  REBUY_GBP,
  ADD_ON_GBP,
  calculateDefaultSidePot,
  calculatePlacementPoints,
  type Game2027PlayerEntry,
  type Game2027Record,
  type Game2027Photo,
  type Season2027Summary,
} from '@/lib/season2027-shared';

function compressImageFile(file: File, maxDim = 1000, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface Props {
  adminPassword?: string;
  onDraftGazetteFromGame?: (payload: {
    date: string;
    episode: string;
    winner: string;
    notes: string;
  }) => void;
}

function makeDefaultRows(extraNames: string[] = []): Game2027PlayerEntry[] {
  const allNames = [...CORE_2027_ROSTER];
  for (const n of extraNames) {
    if (!allNames.some(a => a.toLowerCase() === n.toLowerCase())) {
      allNames.push(n);
    }
  }
  return allNames.map(name => ({
    name,
    played: true,
    position: null,
    seat: null,
    winnings: 0,
    rebuys: 0,
    addOn: true,
    knockedOutBy: [],
  }));
}

export default function Game2027ClipboardForm({ adminPassword, onDraftGazetteFromGame }: Props) {
  const [summary, setSummary] = useState<Season2027Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [gameNumber, setGameNumber] = useState<number>(1);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [title, setTitle] = useState<string>('Game 1');
  const [isGrandFinal, setIsGrandFinal] = useState<boolean>(false);
  const [finalTwoDeal, setFinalTwoDeal] = useState<boolean>(false);
  const [potOverride, setPotOverride] = useState<string>('');
  const [sidePotOverride, setSidePotOverride] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [photos, setPhotos] = useState<Game2027Photo[]>([]);
  const [compressingPhotos, setCompressingPhotos] = useState<boolean>(false);
  const [copiedRecapId, setCopiedRecapId] = useState<string | null>(null);
  const [rows, setRows] = useState<Game2027PlayerEntry[]>(() => makeDefaultRows());
  const [newPlayerName, setNewPlayerName] = useState<string>('');

  const authHeaders = useMemo(() => {
    const h: Record<string, string> = { 'Content-Type': 'application/json' };
    if (adminPassword) h['x-admin-password'] = adminPassword;
    return h;
  }, [adminPassword]);

  const loadSummary = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/season2027/games');
      if (res.ok) {
        const data: Season2027Summary = await res.json();
        setSummary(data);
        if (!editingId) {
          const nextNum = data.games.length + 1;
          setGameNumber(nextNum);
          setTitle(`Game ${nextNum}`);
          const knownGuests = data.allPlayerStats.filter(p => !p.isCore).map(p => p.name);
          setRows(makeDefaultRows(knownGuests));
        }
      }
    } catch (err) {
      console.error('Failed to load 2027 season:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-calculated totals
  const activeRows = useMemo(() => rows.filter(r => r.played), [rows]);
  const computedMainPot = useMemo(() => {
    return activeRows.reduce(
      (sum, r) => sum + BUY_IN_GBP + (Number(r.rebuys) || 0) * REBUY_GBP + (r.addOn ? ADD_ON_GBP : 0),
      0
    );
  }, [activeRows]);

  const effectivePot = potOverride !== '' ? Number(potOverride) || 0 : computedMainPot;
  const computedSidePot = calculateDefaultSidePot(effectivePot, isGrandFinal);
  const effectiveSidePot = sidePotOverride !== '' ? Number(sidePotOverride) || 0 : computedSidePot;

  // Live KO counts per player from all knockedOutBy arrays
  const liveKoCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of activeRows) {
      for (const killer of r.knockedOutBy) {
        map[killer] = (map[killer] || 0) + 1;
      }
    }
    return map;
  }, [activeRows]);

  const updateRow = (idx: number, patch: Partial<Game2027PlayerEntry>) => {
    setRows(prev => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const addKoBy = (idx: number, killerName: string) => {
    if (!killerName) return;
    setRows(prev =>
      prev.map((r, i) => (i === idx ? { ...r, knockedOutBy: [...r.knockedOutBy, killerName] } : r))
    );
  };

  const removeKoBy = (idx: number, koIndex: number) => {
    setRows(prev =>
      prev.map((r, i) =>
        i === idx
          ? { ...r, knockedOutBy: r.knockedOutBy.filter((_, kIdx) => kIdx !== koIndex) }
          : r
      )
    );
  };

  const handleAddGuestPlayer = () => {
    const clean = newPlayerName.trim();
    if (!clean) return;
    if (rows.some(r => r.name.toLowerCase() === clean.toLowerCase())) {
      setStatusMsg({ type: 'err', text: `${clean} is already on the sheet.` });
      return;
    }
    setRows(prev => [
      ...prev,
      {
        name: clean,
        played: true,
        position: null,
        seat: null,
        winnings: 0,
        rebuys: 0,
        addOn: true,
        knockedOutBy: [],
      },
    ]);
    setNewPlayerName('');
    setStatusMsg(null);
  };

  const handlePhotosSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setCompressingPhotos(true);
    setStatusMsg(null);
    try {
      const files = Array.from(fileList).filter(f => f.type.startsWith('image/'));
      const compressed: Game2027Photo[] = [];
      for (const f of files) {
        const dataUrl = await compressImageFile(f);
        compressed.push({ dataUrl, caption: '' });
      }
      setPhotos(prev => [...prev, ...compressed]);
    } catch {
      setStatusMsg({ type: 'err', text: 'One or more images could not be processed.' });
    } finally {
      setCompressingPhotos(false);
    }
  };

  const resetForm = (nextGameNum?: number, knownGuests: string[] = []) => {
    const num = nextGameNum ?? (summary ? summary.games.length + 1 : 1);
    setEditingId(null);
    setGameNumber(num);
    setDate(new Date().toISOString().split('T')[0]);
    setTitle(`Game ${num}`);
    setIsGrandFinal(false);
    setFinalTwoDeal(false);
    setPotOverride('');
    setSidePotOverride('');
    setNotes('');
    setPhotos([]);
    setRows(makeDefaultRows(knownGuests));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const payload = {
        gameNumber,
        date,
        title: title.trim() || `Game ${gameNumber}`,
        isGrandFinal,
        potTotal: effectivePot,
        sidePot: effectiveSidePot,
        finalTwoDeal,
        notes: notes.trim(),
        players: rows,
        photos,
      };

      const url = editingId
        ? `/api/admin/season2027/games/${editingId}`
        : '/api/admin/season2027/games';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: authHeaders,
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({ type: 'err', text: data.error || 'Failed to save game.' });
      } else {
        setSummary(data.summary);
        const knownGuests = data.summary.allPlayerStats.filter((p: { isCore: boolean }) => !p.isCore).map((p: { name: string }) => p.name);
        setStatusMsg({
          type: 'ok',
          text: editingId
            ? `Updated ${payload.title} (${payload.date}) in Firestore!`
            : `Saved ${payload.title} (${payload.date}) to 2027 Firestore!`,
        });
        resetForm(data.summary.games.length + 1, knownGuests);
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Network error while saving game.' });
    } finally {
      setSaving(false);
    }
  };

  const handleEditGame = (game: Game2027Record) => {
    setEditingId(game.id);
    setGameNumber(game.gameNumber);
    setDate(game.date);
    setTitle(game.title);
    setIsGrandFinal(game.isGrandFinal);
    setFinalTwoDeal(game.finalTwoDeal);
    setPotOverride(String(game.potTotal));
    setSidePotOverride(String(game.sidePot));
    setNotes(game.notes || '');

    // Merge saved players with core roster so absent core players still appear
    const merged: Game2027PlayerEntry[] = [];
    const seen = new Set<string>();
    for (const p of game.players) {
      merged.push({ ...p, knockedOutBy: [...(p.knockedOutBy || [])] });
      seen.add(p.name.toLowerCase());
    }
    for (const core of CORE_2027_ROSTER) {
      if (!seen.has(core.toLowerCase())) {
        merged.push({
          name: core,
          played: false,
          position: null,
          seat: null,
          winnings: 0,
          rebuys: 0,
          addOn: false,
          knockedOutBy: [],
        });
      }
    }
    setRows(merged);
    setPhotos([]);
    // Fetch any existing photos saved for this game
    fetch(`/api/admin/season2027/games/${game.id}`)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data.photos)) setPhotos(data.photos);
      })
      .catch(() => {});
    setStatusMsg({ type: 'ok', text: `Editing ${game.title} (${game.date}) — click Update Game when ready.` });
  };

  const handleDeleteGame = async (game: Game2027Record) => {
    if (!confirm(`Delete ${game.title} (${game.date}) from 2027 Firestore? This recalculates all 2027 standings.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/season2027/games/${game.id}`, {
        method: 'DELETE',
        headers: authHeaders,
      });
      const data = await res.json();
      if (res.ok) {
        setSummary(data.summary);
        setStatusMsg({ type: 'ok', text: `Deleted ${game.title}.` });
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Failed to delete game.' });
    }
  };

  const handleCopyMessengerRecap = async (
    gameData: {
      id: string;
      title: string;
      date: string;
      potTotal: number;
      sidePot: number;
      finalTwoDeal: boolean;
      notes: string;
      players: Game2027PlayerEntry[];
    }
  ) => {
    const active = gameData.players.filter(p => p.played);
    const p1 = active.find(p => p.position === 1);
    const p2 = active.find(p => p.position === 2);
    const p3 = active.find(p => p.position === 3);

    const koCounts: Record<string, number> = {};
    active.forEach(p => (p.knockedOutBy || []).forEach(k => (koCounts[k] = (koCounts[k] || 0) + 1)));
    const topKoEntry = Object.entries(koCounts).sort((a, b) => b[1] - a[1])[0];

    const lines = [
      `♠️ E.P.T. 2027 — ${gameData.title} (${gameData.date})`,
      `💰 Pot: £${gameData.potTotal}${gameData.sidePot > 0 ? ` | Side Pot: £${gameData.sidePot}` : ''} | ${active.length} Players`,
      gameData.finalTwoDeal ? `🤝 Heads-Up: Final 2 Chop / Deal` : `⚔️ Heads-Up: Played Out to Winner`,
      '',
      p1 ? `🥇 1st: ${p1.name}${p1.winnings > 0 ? ` (£${p1.winnings})` : ''}` : null,
      p2 ? `🥈 2nd: ${p2.name}${p2.winnings > 0 ? ` (£${p2.winnings})` : ''}` : null,
      p3 ? `🥉 3rd: ${p3.name}${p3.winnings > 0 ? ` (£${p3.winnings})` : ''}` : null,
      topKoEntry ? `☠️ Top Assassin: ${topKoEntry[0]} (${topKoEntry[1]} KOs)` : null,
      gameData.notes ? `\n📝 Notes: ${gameData.notes}` : null,
      `\n🏆 Live 2027 Standings: https://ept-poker-league.vercel.app/table`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedRecapId(gameData.id);
      setTimeout(() => setCopiedRecapId(null), 2200);
    } catch {
      setStatusMsg({ type: 'err', text: 'Could not copy to clipboard.' });
    }
  };

  const handleDraftGazette = () => {
    if (!onDraftGazetteFromGame) return;
    const winnerRow = activeRows.find(r => r.position === 1);
    const runnerUp = activeRows.find(r => r.position === 2);
    const third = activeRows.find(r => r.position === 3);
    const podiumSummary = [
      winnerRow ? `1st: ${winnerRow.name} (£${winnerRow.winnings})` : '',
      runnerUp ? `2nd: ${runnerUp.name} (£${runnerUp.winnings})` : '',
      third ? `3rd: ${third.name} (£${third.winnings})` : '',
    ]
      .filter(Boolean)
      .join(' | ');
    const dealText = finalTwoDeal ? 'Final 2 agreed to a CHOP/DEAL.' : 'Played out heads-up to a winner.';
    const combinedNotes = `${notes.trim()}\n\n[Game Stats] Pot: £${effectivePot} (Side: £${effectiveSidePot}) · ${dealText}${podiumSummary ? ` · ${podiumSummary}` : ''}`.trim();

    onDraftGazetteFromGame({
      date,
      episode: isGrandFinal ? 'Grand Final' : `Episode ${gameNumber}`,
      winner: winnerRow?.name || '',
      notes: combinedNotes,
    });
    setStatusMsg({ type: 'ok', text: 'Copied game notes & winner into The Gazette AI generator below!' });
  };

  const activePlayerNames = useMemo(() => activeRows.map(r => r.name), [activeRows]);

  return (
    <div className="rounded-3xl border-2 border-gold/45 bg-gradient-to-br from-[#0e1c15] via-charcoal-card to-black p-5 sm:p-7 shadow-[0_12px_40px_rgba(212,175,55,0.18)] space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gold/25 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-black uppercase tracking-widest">
            <ClipboardList size={14} />
            <span>2027 Digital Clipboard · Firestore</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            {editingId ? `Editing ${title}` : 'Log 2027 Game Night'}
          </h2>
          <p className="text-xs text-zinc-400">
            £10 buy-in · £10 unlimited 1st-hr rebuys · £10 add-on · Auto side pot (£150+ = £20, &lt;£150 = £10) · Multi-KO support.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/api/admin/season2027/export"
            className="px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition"
          >
            <Download size={14} />
            <span>Export 2027 Excel</span>
          </a>
          {editingId && (
            <button
              type="button"
              onClick={() => resetForm()}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>
      </div>

      {statusMsg && (
        <div
          className={`px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-red-500/15 border-red-500/40 text-red-300'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5">
        {/* Clipboard Top Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-black/40 border border-white/10 rounded-2xl p-4">
          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-white/15 text-white text-xs font-mono"
            />
          </div>

          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-white/15 text-white text-xs font-bold"
            />
          </div>

          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-gold mb-1">
              Pot Total (£) <span className="text-zinc-500">Auto: £{computedMainPot}</span>
            </label>
            <input
              type="number"
              min={0}
              placeholder={String(computedMainPot)}
              value={potOverride}
              onChange={e => setPotOverride(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-gold/35 text-gold text-xs font-mono font-black"
            />
          </div>

          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-1">
              Side Pot (£) <span className="text-zinc-500">Auto: £{computedSidePot}</span>
            </label>
            <input
              type="number"
              min={0}
              placeholder={String(computedSidePot)}
              value={sidePotOverride}
              onChange={e => setSidePotOverride(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-emerald-500/35 text-emerald-300 text-xs font-mono font-black"
            />
          </div>

          {/* Final 2 Deal Toggle */}
          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
              Final 2 Finish
            </label>
            <button
              type="button"
              onClick={() => setFinalTwoDeal(!finalTwoDeal)}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer ${
                finalTwoDeal
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-zinc-950 border-white/15 text-zinc-300 hover:border-white/30'
              }`}
            >
              {finalTwoDeal ? <Handshake size={14} /> : <Swords size={14} />}
              <span>{finalTwoDeal ? 'Chop / Deal' : 'Played Out'}</span>
            </button>
          </div>

          {/* Grand Final Toggle */}
          <div className="col-span-1">
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
              Event Type
            </label>
            <button
              type="button"
              onClick={() => {
                const next = !isGrandFinal;
                setIsGrandFinal(next);
                if (next) setTitle('2027 Grand Final');
                else setTitle(`Game ${gameNumber}`);
              }}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                isGrandFinal
                  ? 'bg-gold/25 border-gold text-gold'
                  : 'bg-zinc-950 border-white/15 text-zinc-400 hover:text-white'
              }`}
            >
              {isGrandFinal ? '🏆 Grand Final' : 'Regular Night'}
            </button>
          </div>
        </div>

        {/* Digital Clipboard Player Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/50">
          <table className="w-full text-left border-collapse text-xs min-w-[820px]">
            <thead>
              <tr className="bg-gold/15 text-gold text-[10px] font-black uppercase tracking-wider border-b border-gold/25">
                <th className="py-2.5 px-2.5 text-center">In?</th>
                <th className="py-2.5 px-2.5">Player</th>
                <th className="py-2.5 px-2">Seat (Card)</th>
                <th className="py-2.5 px-2">Pos</th>
                <th className="py-2.5 px-2">Winnings (£)</th>
                <th className="py-2.5 px-2 text-center">Rebuys</th>
                <th className="py-2.5 px-2 text-center">Add-on</th>
                <th className="py-2.5 px-2.5">Knocked Out By (1st-Hr Multi-KO)</th>
                <th className="py-2.5 px-2 text-center">KOs / Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((row, idx) => {
                const isCore = CORE_2027_ROSTER.some(c => c.toLowerCase() === row.name.toLowerCase());
                const kosScored = liveKoCounts[row.name] || 0;
                const ptsPreview = row.played
                  ? 1 + calculatePlacementPoints(row.position) + kosScored
                  : 0;

                return (
                  <tr
                    key={row.name}
                    className={row.played ? 'bg-transparent hover:bg-white/[0.02]' : 'bg-black/60 opacity-45'}
                  >
                    <td className="py-2 px-2.5 text-center">
                      <button
                        type="button"
                        onClick={() => updateRow(idx, { played: !row.played })}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto border transition cursor-pointer ${
                          row.played
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                            : 'bg-zinc-900 border-white/15 text-zinc-500'
                        }`}
                        title={row.played ? 'Played (click to mark X)' : 'Absent X (click to include)'}
                      >
                        {row.played ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>

                    <td className="py-2 px-2.5 font-bold text-white whitespace-nowrap">
                      <span>{row.name}</span>
                      {!isCore && (
                        <span className="ml-1.5 px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 text-[9px] font-mono uppercase">
                          Guest
                        </span>
                      )}
                    </td>

                    <td className="py-2 px-2">
                      <select
                        disabled={!row.played}
                        value={row.seat ?? ''}
                        onChange={e => updateRow(idx, { seat: e.target.value ? Number(e.target.value) : null })}
                        className="w-36 px-2 py-1.5 rounded-lg bg-zinc-950 border border-white/15 text-white text-[11px]"
                      >
                        <option value="">— Seat —</option>
                        {SEAT_OPTIONS.map(s => (
                          <option key={s.seat} value={s.seat}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-2 px-2">
                      <select
                        disabled={!row.played}
                        value={row.position ?? ''}
                        onChange={e => updateRow(idx, { position: e.target.value ? Number(e.target.value) : null })}
                        className="w-16 px-2 py-1.5 rounded-lg bg-zinc-950 border border-white/15 text-gold font-mono font-bold text-[11px]"
                      >
                        <option value="">—</option>
                        {Array.from({ length: Math.max(12, activeRows.length) }, (_, n) => n + 1).map(pos => (
                          <option key={pos} value={pos}>
                            #{pos}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-2 px-2">
                      <input
                        type="number"
                        min={0}
                        step={5}
                        disabled={!row.played}
                        value={row.winnings || ''}
                        placeholder="0"
                        onChange={e => updateRow(idx, { winnings: Math.max(0, Number(e.target.value) || 0) })}
                        className="w-20 px-2 py-1.5 rounded-lg bg-zinc-950 border border-white/15 text-emerald-300 font-mono font-bold text-[11px]"
                      />
                    </td>

                    <td className="py-2 px-2">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          disabled={!row.played || row.rebuys <= 0}
                          onClick={() => updateRow(idx, { rebuys: Math.max(0, row.rebuys - 1) })}
                          className="w-6 h-6 rounded bg-zinc-900 border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white disabled:opacity-30 cursor-pointer"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-5 text-center font-mono font-bold text-white">{row.rebuys}</span>
                        <button
                          type="button"
                          disabled={!row.played}
                          onClick={() => updateRow(idx, { rebuys: row.rebuys + 1 })}
                          className="w-6 h-6 rounded bg-zinc-900 border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white disabled:opacity-30 cursor-pointer"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </td>

                    <td className="py-2 px-2 text-center">
                      <input
                        type="checkbox"
                        disabled={!row.played}
                        checked={row.addOn}
                        onChange={e => updateRow(idx, { addOn: e.target.checked })}
                        className="w-4 h-4 accent-amber-400 cursor-pointer"
                      />
                    </td>

                    <td className="py-2 px-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {row.knockedOutBy.map((killer, kIdx) => (
                          <span
                            key={`${killer}-${kIdx}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 border border-red-400/40 text-red-200 text-[10px] font-bold"
                          >
                            <span>{killer.split(' ')[0]}</span>
                            <button
                              type="button"
                              onClick={() => removeKoBy(idx, kIdx)}
                              className="hover:text-white cursor-pointer"
                              aria-label={`Remove KO by ${killer}`}
                            >
                              <X size={10} />
                            </button>
                          </span>
                        ))}
                        {row.played && (
                          <select
                            value=""
                            onChange={e => {
                              if (e.target.value) addKoBy(idx, e.target.value);
                            }}
                            className="px-2 py-1 rounded-lg bg-zinc-950 border border-white/15 text-zinc-300 text-[10px]"
                          >
                            <option value="">+ KO By...</option>
                            {activePlayerNames
                              .filter(n => n !== row.name)
                              .map(n => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                          </select>
                        )}
                      </div>
                    </td>

                    <td className="py-2 px-2 text-center whitespace-nowrap font-mono">
                      {row.played ? (
                        <span className="text-[11px]">
                          <strong className="text-red-400">{kosScored}</strong>
                          <span className="text-zinc-500"> / </span>
                          <strong className="text-gold">{ptsPreview}pt</strong>
                        </span>
                      ) : (
                        <span className="text-zinc-600">X</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Add Guest / Additional Player */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-black/30 border border-white/10 rounded-xl p-3">
          <div className="flex items-center gap-2 text-xs text-cyan-300 font-bold shrink-0">
            <UserPlus size={15} />
            <span>Add Guest / New Player:</span>
          </div>
          <input
            type="text"
            value={newPlayerName}
            onChange={e => setNewPlayerName(e.target.value)}
            placeholder="Full name (stored now, joins public table after 3 games)..."
            className="flex-1 px-3 py-1.5 rounded-lg bg-zinc-950 border border-white/15 text-white text-xs"
          />
          <button
            type="button"
            onClick={handleAddGuestPlayer}
            className="px-4 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-black uppercase tracking-wider cursor-pointer"
          >
            + Add to Sheet
          </button>
        </div>

        {/* Clipboard Notes Box */}
        <div>
          <label className="block text-[11px] font-black uppercase tracking-widest text-gold mb-1.5">
            Clipboard Notes (Highs, Lows, Bad Beats &amp; Banter)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="e.g. Jacks and Kings everywhere, Luke glued to his phone, Nathen shoved blind with 5/10..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-white/15 text-white text-xs sm:text-sm leading-relaxed"
          />
        </div>

        {/* Multiple Photo Uploader */}
        <div className="rounded-2xl border border-gold/25 bg-black/35 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Images size={16} className="text-gold" />
              <span className="text-xs font-black uppercase tracking-widest text-gold">
                Game Night Photos ({photos.length})
              </span>
              <span className="text-[11px] text-zinc-400">Auto-compressed for fast loading</span>
            </div>

            <label className="px-4 py-2 rounded-xl bg-gold/15 hover:bg-gold/25 border border-gold/40 text-gold text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer transition w-fit">
              <Upload size={14} />
              <span>{compressingPhotos ? 'Processing...' : 'Select Multiple Photos'}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={compressingPhotos}
                onChange={e => {
                  handlePhotosSelected(e.target.files);
                  e.target.value = '';
                }}
                className="hidden"
              />
            </label>
          </div>

          {photos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-1">
              {photos.map((photo, pIdx) => (
                <div
                  key={photo.id || `photo-${pIdx}`}
                  className="rounded-xl overflow-hidden border border-white/15 bg-zinc-950 flex flex-col relative group"
                >
                  <button
                    type="button"
                    onClick={() => setPhotos(prev => prev.filter((_, i) => i !== pIdx))}
                    className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-black/80 hover:bg-red-600 text-white flex items-center justify-center border border-white/20 cursor-pointer transition"
                    title="Remove photo"
                    aria-label="Remove photo"
                  >
                    <X size={12} />
                  </button>
                  <div className="aspect-[4/3] bg-black overflow-hidden">
                    <img
                      src={photo.dataUrl}
                      alt={photo.caption || `Game photo ${pIdx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <input
                    type="text"
                    value={photo.caption || ''}
                    onChange={e =>
                      setPhotos(prev =>
                        prev.map((item, i) => (i === pIdx ? { ...item, caption: e.target.value } : item))
                      )
                    }
                    placeholder="Optional caption..."
                    className="w-full px-2 py-1.5 bg-zinc-950 border-t border-white/10 text-[11px] text-zinc-200 placeholder:text-zinc-500 outline-none focus:border-gold/50"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-black font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:brightness-110 transition disabled:opacity-50 cursor-pointer"
          >
            <Save size={16} />
            <span>{saving ? 'Saving...' : editingId ? 'Update 2027 Game' : 'Save Game to 2027 League'}</span>
          </button>

          {onDraftGazetteFromGame && (
            <button
              type="button"
              onClick={handleDraftGazette}
              className="px-5 py-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/45 text-purple-200 font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Sparkles size={16} />
              <span>1-Click Draft Gazette from Notes</span>
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              handleCopyMessengerRecap({
                id: 'current-form',
                title: title.trim() || `Game ${gameNumber}`,
                date,
                potTotal: effectivePot,
                sidePot: effectiveSidePot,
                finalTwoDeal,
                notes: notes.trim(),
                players: rows,
              })
            }
            className="px-4 py-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/45 text-blue-200 font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer"
          >
            {copiedRecapId === 'current-form' ? <Check size={16} /> : <Copy size={16} />}
            <span>{copiedRecapId === 'current-form' ? 'Copied for Messenger!' : 'Copy Messenger Recap'}</span>
          </button>
        </div>
      </form>

      {/* Pending Guests Tracker (< 3 Games) */}
      {summary && summary.pendingGuests.length > 0 && (
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-2">
          <div className="text-xs font-black uppercase tracking-widest text-cyan-300">
            Pending Guests (Hidden from Public Table Until 3 Games)
          </div>
          <div className="flex flex-wrap gap-2">
            {summary.pendingGuests.map(g => (
              <div
                key={g.name}
                className="px-3 py-1.5 rounded-xl bg-black/50 border border-cyan-500/30 text-xs text-zinc-200 flex items-center gap-2"
              >
                <span className="font-bold text-white">{g.name}</span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-black text-[10px]">
                  {g.gamesPlayed}/3 Games
                </span>
                <span className="text-zinc-400 font-mono">{g.points} pts · {g.knockOuts} KOs</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Logged 2027 Games List */}
      <div className="space-y-3 pt-2 border-t border-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest text-gold">
            Saved 2027 Games ({summary?.games.length || 0})
          </h3>
          {loading && <span className="text-xs text-zinc-500">Loading Firestore...</span>}
        </div>

        {summary && summary.games.length === 0 ? (
          <p className="text-xs text-zinc-400 italic">
            No 2027 games logged yet. Fill out the digital clipboard above after Game 1!
          </p>
        ) : (
          <div className="space-y-2">
            {(summary?.games || [])
              .slice()
              .reverse()
              .map(g => {
                const winner = g.players.find(p => p.played && p.position === 1);
                return (
                  <div
                    key={g.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10"
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs font-black text-white flex flex-wrap items-center gap-2">
                        <span>{g.title}</span>
                        <span className="text-zinc-400 font-mono font-normal">{g.date}</span>
                        <span className="text-gold font-mono">Pot £{g.potTotal}</span>
                        <span className="text-emerald-400 font-mono">Side £{g.sidePot}</span>
                        <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-zinc-300">
                          {g.finalTwoDeal ? '🤝 Deal' : '⚔️ Played Out'}
                        </span>
                        {(g.photoCount || 0) > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-gold/15 text-[10px] text-gold font-mono">
                            📷 {g.photoCount}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Winner: <strong className="text-white">{winner?.name || 'TBD'}</strong> ·{' '}
                        {g.players.filter(p => p.played).length} players
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyMessengerRecap(g)}
                        className="px-3 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-blue-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedRecapId === g.id ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedRecapId === g.id ? 'Copied!' : 'Messenger'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEditGame(g)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGame(g)}
                        className="px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
