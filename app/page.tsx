import { Carousel } from '@/components/Carousel';
import { AnimeCard } from '@/components/AnimeCard';
import { TrendingList } from '@/components/TrendingList';
import { getTopOngoingSeason, getTopRated, getTrendingByViews } from '@/lib/data';

export default function HomePage() {
  const season = 'Fall 2025';
  const ongoing = getTopOngoingSeason(season, 10);
  const topRated = getTopRated(8);
  const trending = getTrendingByViews(10);

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-lg font-bold tracking-wide text-slate-200">Top 10 ? {season}</h2>
        <Carousel slides={ongoing.map(o => ({ slug: o.slug, title: o.title, posterUrl: o.posterUrl, rating: o.rating }))} />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-wide text-slate-200">Top Charts</h2>
            <span className="badge">Highest Rated</span>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {topRated.map(a => (
              <AnimeCard key={a.id} anime={{ id: a.id, slug: a.slug, title: a.title, posterUrl: a.posterUrl, rating: a.rating }} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <TrendingList items={trending.map(t => ({ slug: t.slug, title: t.title, rating: t.rating, views: t.views }))} />
        </div>
      </section>
    </div>
  );
}
