import { findBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';

export default async function AnimeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const anime = findBySlug(slug);
  if (!anime) return notFound();

  return (
    <article className="space-y-6">
      <header className="flex flex-col gap-6 md:flex-row">
        <div className="md:w-1/3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={anime.posterUrl} alt={anime.title} className="w-full rounded-xl border border-white/10 shadow-2xl" />
        </div>
        <div className="md:w-2/3 space-y-3">
          <h1 className="text-3xl font-extrabold leading-tight">{anime.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <span className="badge">{anime.season}</span>
            <span>? {anime.rating.toFixed(1)}</span>
            <span>?</span>
            <span>{new Intl.NumberFormat().format(anime.views)} views</span>
            <span>?</span>
            <span>{anime.genres.join(', ')}</span>
          </div>
          <p className="text-slate-300">{anime.shortSummary}</p>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h2 className="mb-3 text-lg font-bold">Long Summary</h2>
          <p className="text-slate-300 leading-7 whitespace-pre-line">{anime.longSummary}</p>
        </div>
        <div className="space-y-6">
          <div className="card p-5">
            <h3 className="mb-2 font-bold">Community Pros</h3>
            <ul className="list-disc space-y-1 pl-5 text-slate-300">
              {anime.pros.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
          <div className="card p-5">
            <h3 className="mb-2 font-bold">Community Cons</h3>
            <ul className="list-disc space-y-1 pl-5 text-slate-300">
              {anime.cons.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
