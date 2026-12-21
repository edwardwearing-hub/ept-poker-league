'use client';

import React, { useState } from 'react';
import { Images, X } from 'lucide-react';
import type { Game2027Photo } from '@/lib/season2027-shared';

interface GamePhotoGroup {
  gameId: string;
  title: string;
  date: string;
  photos: Game2027Photo[];
}

export default function Game2027PhotoGallery({ groups }: { groups: GamePhotoGroup[] }) {
  const [lightbox, setLightbox] = useState<{ src: string; caption?: string; gameTitle: string } | null>(null);

  if (!groups || groups.length === 0) return null;

  return (
    <section className="rounded-3xl border border-gold/30 bg-gradient-to-br from-[#0e1913] via-charcoal-card to-black p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Images size={18} className="text-gold" />
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            2027 Game Night Photos
          </h2>
        </div>
        <span className="text-xs font-mono text-zinc-400">
          {groups.reduce((acc, g) => acc + g.photos.length, 0)} photos
        </span>
      </div>

      <div className="space-y-6">
        {groups.map(group => (
          <div key={group.gameId} className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-gold">{group.title}</span>
              <span className="text-xs font-mono text-zinc-500">· {group.date}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {group.photos.map((photo, idx) => (
                <button
                  key={photo.id || `${group.gameId}-${idx}`}
                  type="button"
                  onClick={() =>
                    setLightbox({ src: photo.dataUrl, caption: photo.caption, gameTitle: `${group.title} (${group.date})` })
                  }
                  className="group rounded-xl overflow-hidden border border-white/10 hover:border-gold/50 bg-black text-left transition cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.dataUrl}
                      alt={photo.caption || `${group.title} photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {photo.caption && (
                    <div className="px-2.5 py-1.5 text-[11px] text-zinc-300 truncate bg-zinc-950">
                      {photo.caption}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden border border-gold/40 bg-zinc-950 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/80 hover:bg-gold text-white hover:text-black flex items-center justify-center border border-white/20 transition cursor-pointer"
              aria-label="Close photo"
            >
              <X size={18} />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption || lightbox.gameTitle}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-4 border-t border-white/10">
              <div className="text-xs font-black uppercase tracking-widest text-gold">{lightbox.gameTitle}</div>
              {lightbox.caption && <p className="text-sm text-zinc-200 mt-1">{lightbox.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
