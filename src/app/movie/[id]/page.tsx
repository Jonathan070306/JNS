import { notFound } from "next/navigation";
import Link from "next/link";
import { movies, type Movie } from "@/lib/data";

export async function generateStaticParams() {
  return movies.map((m) => ({ id: String(m.id) }));
}

function getMovieById(id: number): Movie | undefined {
  return movies.find((m) => m.id === id);
}

export default function MoviePage({ params }: { params: { id: string } }) {
  const movie = getMovieById(Number(params.id));

  if (!movie) {
    notFound();
  }

  return (
    <div className="flex-1 w-full">
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to collection
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {movie.title}
          </h1>
          <span className="shrink-0 font-mono text-lg text-accent mt-1.5">
            {movie.rating}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-muted font-mono mb-8">
          <span>{movie.year}</span>
          <span aria-hidden="true" className="text-border">·</span>
          <span>{movie.director}</span>
          <span aria-hidden="true" className="text-border">·</span>
          <span>{movie.runtime} min</span>
          <span aria-hidden="true" className="text-border">·</span>
          <span>{movie.language}</span>
          <span aria-hidden="true" className="text-border">·</span>
          <span>{movie.country}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {movie.genre.map((g) => (
            <span key={g} className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent-dim">
              {g}
            </span>
          ))}
        </div>

        <section className="mb-10">
          <h2 className="font-display text-lg font-semibold text-foreground mb-3">
            Synopsis
          </h2>
          <p className="text-base leading-relaxed text-muted">{movie.summary}</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-foreground mb-3">
            Cast
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {movie.cast.map((actor) => (
              <li key={actor} className="text-sm text-muted py-1.5 px-3 rounded-md bg-card border border-border">
                {actor}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
