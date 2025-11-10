"use client";
import { ANIME, ALL_GENRES } from '@/lib/data';
import { useMemo, useState } from 'react';
import { AnimeCard } from '@/components/AnimeCard';

export default function GenresPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return ANIME.filter(a =>
      (selected.length === 0 || selected.every(g => a.genres.includes(g))) &&
      (q.length === 0 || a.title.toLowerCase().includes(q))
    );
  }, [query, selected]);

  function toggle(genre: string) {
    setSelected(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Browse by Genre</h1>
      <div className="card p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search anime..."
            className="w-full rounded-lg border border-white/10 bg-slate-900/60 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand md:max-w-sm"
          />
          <div className="flex flex-wrap gap-2">
            {ALL_GENRES.map(g => (
              <button
                key={g}
                onClick={() => toggle(g)}
                className={`rounded-full px-3 py-1 text-sm border transition ${selected.includes(g) ? 'bg-brand text-white border-transparent' : 'bg-transparent border-white/20 hover:border-white/40'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map(a => (
          <AnimeCard key={a.id} anime={{ id: a.id, slug: a.slug, title: a.title, posterUrl: a.posterUrl, rating: a.rating }} />
        ))}
      </div>
    </div>
  );
}
