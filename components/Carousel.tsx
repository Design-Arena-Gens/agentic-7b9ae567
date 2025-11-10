"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type Slide = {
  slug: string;
  title: string;
  posterUrl: string;
  rating: number;
};

export function Carousel({ slides }: { slides: Slide[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const child = viewport.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [index]);

  return (
    <div className="relative">
      <div ref={viewportRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {slides.map((s) => (
          <Link key={s.slug} href={`/anime/${s.slug}`} className="group relative w-[320px] shrink-0 snap-center">
            <div className="card overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image src={s.posterUrl} alt={s.title} fill className="object-cover" sizes="320px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="mb-1 inline-flex items-center gap-2 text-xs"><span className="badge">Ongoing</span><span>? {s.rating.toFixed(1)}</span></div>
                  <h3 className="line-clamp-2 text-lg font-extrabold leading-snug">{s.title}</h3>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-gradient-to-r from-[var(--bg)] via-transparent to-[var(--bg)] opacity-60" />
    </div>
  );
}
