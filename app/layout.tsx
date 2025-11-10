import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AstraAnime ? Reviews, Ratings & Trends',
  description: 'Short & long summaries, community pros/cons, seasonal charts, and trends.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
          <nav className="container flex h-16 items-center justify-between">
            <Link href="/" className="font-extrabold text-xl tracking-tight">
              <span className="text-white">Astra</span>
              <span className="text-brand">Anime</span>
            </Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/" className="hover:text-brand transition-colors">Home</Link>
              <Link href="/genres" className="hover:text-brand transition-colors">Genres</Link>
            </div>
          </nav>
        </header>
        <main className="container py-8">
          {children}
        </main>
        <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm text-slate-400">
          Built with ?? for anime fans
        </footer>
      </body>
    </html>
  );
}
