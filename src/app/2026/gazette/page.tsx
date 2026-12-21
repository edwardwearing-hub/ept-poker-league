import type { Metadata } from 'next';
import Archive2026SubNav from '@/components/Archive2026SubNav';
import { ARCHIVE_2026_GAZETTE, ARCHIVE_2026_PHOTOS } from '@/lib/archive2026';

export const metadata: Metadata = {
    title: '2026 Gazette & Photo Gallery | E.P.T. Poker League Archive',
    description: 'Archived 2026 editions of The Flop Gazette, Christmas Special write-up, and real table photos.',
};

export default function Archive2026GazettePage() {
    return (
        <div className="space-y-10 animate-in fade-in duration-500 font-sans">
            <Archive2026SubNav />

            {/* Photo Gallery */}
            <section className="space-y-4">
                <div className="space-y-1">
                    <span className="text-xs font-black uppercase tracking-widest text-gold">
                        2026 Table Memories
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                        2026 Photo Gallery &amp; Gazette
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {ARCHIVE_2026_PHOTOS.map((photo) => (
                        <figure
                            key={photo.src}
                            className="rounded-2xl overflow-hidden border border-gold/30 bg-charcoal-card flex flex-col"
                        >
                            <div className="aspect-[4/3] overflow-hidden bg-black">
                                <img
                                    src={photo.src}
                                    alt={photo.title}
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <figcaption className="p-3 space-y-1">
                                <div className="text-xs font-black uppercase tracking-wider text-gold">{photo.title}</div>
                                <p className="text-xs text-zinc-400 leading-relaxed">{photo.caption}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            {/* Archived Gazette Editions */}
            <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-white border-l-4 border-gold pl-4 uppercase tracking-tight">
                    The Flop Gazette · 2026 Editions
                </h2>

                <div className="space-y-4">
                    {[...ARCHIVE_2026_GAZETTE].reverse().map((rep) => (
                        <article
                            key={rep.id}
                            className="rounded-2xl border border-white/10 bg-charcoal-card p-5 sm:p-6 space-y-3"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                                <div>
                                    <span className="text-[11px] font-black uppercase tracking-widest text-gold">
                                        {rep.episode} · {rep.date}
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-black text-white">{rep.title}</h3>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                                    Winner: {rep.winner}
                                </span>
                            </div>
                            <div className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                                {rep.content.replace(/\*\*/g, '')}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
