'use client';

import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';

export interface TrajectorySeries {
  name: string;
  color: string;
  pointsByYear: number[]; // cumulative points per year index
  profitByYear: number[]; // cumulative profit per year index
}

interface Props {
  years: number[];
  series: TrajectorySeries[];
}

export default function CareerTrajectoryChart({ years, series }: Props) {
  const [metric, setMetric] = useState<'profit' | 'points'>('profit');

  if (!years.length || !series.length) return null;

  const width = 680;
  const height = 270;
  const padL = 56;
  const padR = 24;
  const padT = 20;
  const padB = 34;

  const allVals = series.flatMap(s => (metric === 'profit' ? s.profitByYear : s.pointsByYear));
  const rawMin = Math.min(0, ...allVals);
  const rawMax = Math.max(10, ...allVals);
  const span = Math.max(1, rawMax - rawMin);
  const minVal = rawMin - span * 0.08;
  const maxVal = rawMax + span * 0.08;

  const xFor = (idx: number) =>
    years.length === 1
      ? padL + (width - padL - padR) / 2
      : padL + (idx / (years.length - 1)) * (width - padL - padR);

  const yFor = (val: number) =>
    padT + ((maxVal - val) / (maxVal - minVal)) * (height - padT - padB);

  const zeroY = yFor(0);

  return (
    <section className="rounded-3xl border border-gold/30 bg-gradient-to-br from-[#0e1612] via-charcoal-card to-black p-5 sm:p-7 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gold">
            <TrendingUp size={12} /> Multi-Season Trajectory ({years[0]}–{years[years.length - 1]})
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            {metric === 'profit' ? 'Cumulative Net Profit (£)' : 'Cumulative Career Points'}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 bg-black/50 p-1 rounded-xl border border-white/10 w-fit">
          <button
            type="button"
            onClick={() => setMetric('profit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              metric === 'profit' ? 'bg-gold text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Net Profit (£)
          </button>
          <button
            type="button"
            onClick={() => setMetric('points')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
              metric === 'points' ? 'bg-gold text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Career Points
          </button>
        </div>
      </div>

      {/* Responsive SVG Chart */}
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[520px] h-auto">
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const v = minVal + t * (maxVal - minVal);
            const y = yFor(v);
            return (
              <g key={i}>
                <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#8b9d93" fontFamily="monospace">
                  {metric === 'profit' ? `${Math.round(v) >= 0 ? '£' : '-£'}${Math.abs(Math.round(v))}` : Math.round(v)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline for Profit */}
          {metric === 'profit' && (
            <line x1={padL} y1={zeroY} x2={width - padR} y2={zeroY} stroke="rgba(212,175,55,0.45)" strokeWidth="1.2" />
          )}

          {/* X-axis Year Labels */}
          {years.map((yr, idx) => (
            <text
              key={yr}
              x={xFor(idx)}
              y={height - 10}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#e8c766"
              fontFamily="monospace"
            >
              {yr}
            </text>
          ))}

          {/* Player Lines */}
          {series.map(s => {
            const vals = metric === 'profit' ? s.profitByYear : s.pointsByYear;
            const pathD = vals.map((v, idx) => `${idx === 0 ? 'M' : 'L'} ${xFor(idx)} ${yFor(v)}`).join(' ');
            return (
              <g key={s.name}>
                <path d={pathD} fill="none" stroke={s.color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                {vals.map((v, idx) => (
                  <circle key={idx} cx={xFor(idx)} cy={yFor(v)} r="3.6" fill={s.color} stroke="#07100c" strokeWidth="1.2">
                    <title>{`${s.name} (${years[idx]}): ${metric === 'profit' ? `£${v}` : `${v} pts`}`}</title>
                  </circle>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 pt-1">
        {series.map(s => {
          const vals = metric === 'profit' ? s.profitByYear : s.pointsByYear;
          const latest = vals[vals.length - 1];
          return (
            <div
              key={s.name}
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-black/45 border border-white/10 text-xs"
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
              <span className="font-bold text-white">{s.name.split(' ')[0]}</span>
              <span className="font-mono text-zinc-400">
                {metric === 'profit' ? (latest >= 0 ? `+£${latest}` : `-£${Math.abs(latest)}`) : `${latest}pt`}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
