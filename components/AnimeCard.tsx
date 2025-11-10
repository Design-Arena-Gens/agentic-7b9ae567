import Image from 'next/image';
import Link from 'next/link';

export type AnimeSummary = {
  id: string;
  slug: string;
  title: string;
  posterUrl: string;
  rating: number;
};

export function AnimeCard({ anime }: { anime: AnimeSummary }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="group block">
      <div className="card overflow-hidden">
        <div className="relative aspect-[2/3]">
          <Image
            src={anime.posterUrl}
            alt={anime.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width:768px) 50vw, (max-width:1200px) 33vw, 300px"
          />
          <div className="absolute left-2 top-2 rounded bg-black/70 px-2 py-1 text-xs font-semibold">? {anime.rating.toFixed(1)}</div>
        </div>
        <div className="p-3">
          <h3 className="line-clamp-2 text-sm font-semibold text-white/90 group-hover:text-white">{anime.title}</h3>
        </div>
      </div>
    </Link>
  );
}
