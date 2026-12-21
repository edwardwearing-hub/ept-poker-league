'use client';

import React, { useState, useEffect } from 'react';
import { Vote, Lock, CheckCircle2, Trophy, Users } from 'lucide-react';
import { PREDICTION_2027_CATEGORIES } from '@/lib/predictions2027';
import { CORE_2027_ROSTER } from '@/lib/season2027-shared';

const LOCAL_VOTER_KEY = 'ept_2027_voter_id_v1';
const LOCAL_LOCKED_KEY = 'ept_2027_locked_votes_v1';

export default function Season2027PredictionsPoll() {
  const [voterId, setVoterId] = useState<string>('');
  const [voterName, setVoterName] = useState<string>('Guest');
  const [tallies, setTallies] = useState<Record<string, Record<string, number>>>({});
  const [totals, setTotals] = useState<Record<string, number>>({});
  const [myVotes, setMyVotes] = useState<Record<string, string>>({});
  const [submittingCat, setSubmittingCat] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Identify voter: prefer logged-in EPT player name, else persistent device voter ID
    const savedPlayer = localStorage.getItem('ept_active_player_v2');
    let vid = localStorage.getItem(LOCAL_VOTER_KEY);
    if (!vid) {
      vid = `voter_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
      localStorage.setItem(LOCAL_VOTER_KEY, vid);
    }
    const effectiveVoterId = savedPlayer && savedPlayer !== 'Guest Trainee' ? `player_${savedPlayer}` : vid;
    const effectiveName = savedPlayer && savedPlayer !== 'Guest Trainee' ? savedPlayer : 'League Voter';

    setVoterId(effectiveVoterId);
    setVoterName(effectiveName);

    try {
      const localLocked = JSON.parse(localStorage.getItem(LOCAL_LOCKED_KEY) || '{}');
      if (localLocked && typeof localLocked === 'object') {
        setMyVotes(localLocked);
      }
    } catch {}

    fetch(`/api/season2027/predictions?voterId=${encodeURIComponent(effectiveVoterId)}`)
      .then(r => r.json())
      .then(data => {
        if (data.tallies) setTallies(data.tallies);
        if (data.totals) setTotals(data.totals);
        if (data.myVotes) {
          setMyVotes(prev => {
            const merged = { ...prev, ...data.myVotes };
            localStorage.setItem(LOCAL_LOCKED_KEY, JSON.stringify(merged));
            return merged;
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleVote = async (categoryId: string, pick: string) => {
    if (myVotes[categoryId] || submittingCat || !voterId) return;
    setSubmittingCat(categoryId);
    try {
      const res = await fetch('/api/season2027/predictions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voterId, voterName, categoryId, pick }),
      });
      const data = await res.json();
      if (res.ok && data.tallies) {
        setTallies(data.tallies);
        setTotals(data.totals || {});
        setMyVotes(prev => {
          const next = { ...prev, [categoryId]: pick };
          localStorage.setItem(LOCAL_LOCKED_KEY, JSON.stringify(next));
          return next;
        });
      } else if (res.status === 409 && data.lockedPick) {
        setMyVotes(prev => {
          const next = { ...prev, [categoryId]: data.lockedPick };
          localStorage.setItem(LOCAL_LOCKED_KEY, JSON.stringify(next));
          return next;
        });
      }
    } catch {
      // ignore network error
    } finally {
      setSubmittingCat(null);
    }
  };

  const lockedCount = Object.keys(myVotes).length;

  return (
    <section className="rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-[#0d1914] via-charcoal-card to-black p-5 sm:p-7 shadow-[0_12px_40px_rgba(212,175,55,0.16)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gold/20 pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-black uppercase tracking-widest">
            <Vote size={13} />
            <span>2027 Pre-Season Predictions · Official Ballot</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Cast Your 2027 Season Votes
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl">
            Pick one player per category — <strong className="text-gold">votes lock in permanently</strong> once selected, immediately revealing the leader. All results will be graded in the <strong className="text-white">2027 End-of-Season Final Report</strong>!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-black/50 border border-gold/30 text-xs font-mono text-zinc-300 flex items-center gap-2">
            <Lock size={13} className="text-gold" />
            <span>
              Locked: <strong className="text-gold">{lockedCount}</strong> / {PREDICTION_2027_CATEGORIES.length}
            </span>
          </div>
        </div>
      </div>

      {/* 10 Prediction Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {PREDICTION_2027_CATEGORIES.map((cat, idx) => {
          const lockedPick = myVotes[cat.id];
          const catTally = tallies[cat.id] || {};
          const totalVotes = totals[cat.id] || 0;
          const ranked = Object.entries(catTally).sort((a, b) => b[1] - a[1]);
          const topLeader = ranked[0];

          return (
            <div
              key={cat.id}
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition ${
                lockedPick
                  ? 'border-emerald-500/40 bg-emerald-950/15'
                  : 'border-white/10 bg-black/45 hover:border-gold/35'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-black uppercase tracking-widest text-gold">
                    Vote #{idx + 1} of {PREDICTION_2027_CATEGORIES.length}
                  </span>
                  {lockedPick ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase">
                      <CheckCircle2 size={11} /> Locked
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Pick 1 to Reveal</span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span>{cat.emoji}</span>
                  <span>{cat.title}</span>
                </h3>
                <p className="text-xs text-zinc-400">{cat.subtitle}</p>
              </div>

              {!lockedPick ? (
                <div className="grid grid-cols-2 gap-2">
                  {CORE_2027_ROSTER.map(player => (
                    <button
                      key={player}
                      type="button"
                      disabled={loading || submittingCat === cat.id}
                      onClick={() => handleVote(cat.id, player)}
                      className="px-3 py-2 rounded-xl bg-zinc-900/90 hover:bg-gold hover:text-black border border-white/10 hover:border-gold text-zinc-200 text-xs font-bold text-left transition cursor-pointer disabled:opacity-50"
                    >
                      {player}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs bg-black/50 border border-white/10 rounded-xl px-3 py-2">
                    <span className="text-zinc-400">
                      Your Pick: <strong className="text-emerald-300">{lockedPick}</strong>
                    </span>
                    <span className="font-mono text-zinc-400 inline-flex items-center gap-1">
                      <Users size={11} /> {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'}
                    </span>
                  </div>

                  {topLeader && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold/15 border border-gold/40 text-xs">
                      <Trophy size={13} className="text-gold shrink-0" />
                      <span className="text-zinc-200">
                        Leading: <strong className="text-gold">{topLeader[0]}</strong> ({topLeader[1]}{' '}
                        {topLeader[1] === 1 ? 'vote' : 'votes'} ·{' '}
                        {totalVotes > 0 ? Math.round((topLeader[1] / totalVotes) * 100) : 0}%)
                      </span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {ranked.slice(0, 4).map(([name, count], rIdx) => {
                      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                      return (
                        <div key={name} className="space-y-0.5">
                          <div className="flex justify-between text-[11px]">
                            <span className={name === lockedPick ? 'font-bold text-emerald-300' : 'text-zinc-300'}>
                              {name} {name === lockedPick ? '(You)' : ''}
                            </span>
                            <span className="font-mono text-zinc-400">
                              {count} ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                rIdx === 0 ? 'bg-gradient-to-r from-amber-500 to-gold' : 'bg-zinc-500'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
