import Link from 'next/link';

export type TrendingItem = {
  slug: string;
  title: string;
  rating: number;
  views: number;
};

export function TrendingList({ items }: { items: TrendingItem[] }) {
  return (
    <aside className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold tracking-wide text-slate-200">Trending ? Year</h3>
        <span className="badge">Top 10</span>
      </div>
      <ol className="space-y-2 text-sm">
        {items.map((it, idx) => (
          <li key={it.slug} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 text-right text-slate-400">{idx + 1}.</span>
              <Link href={`/anime/${it.slug}`} className="truncate hover:text-brand">{it.title}</Link>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>? {it.rating.toFixed(1)}</span>
              <span className="hidden sm:inline">?</span>
              <span className="hidden sm:inline">{Intl.NumberFormat().format(it.views)} views</span>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
