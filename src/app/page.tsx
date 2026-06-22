"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { movies, searchMovies, type Movie } from "@/lib/data";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 font-mono text-sm tracking-tight text-accent">
      <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.284-3.957z" />
      </svg>
      {rating}
    </span>
  );
}

function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group block p-5 rounded-lg border border-border bg-card hover:bg-card-hover hover:border-accent/30 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h2 className="font-display text-lg leading-snug text-foreground group-hover:text-accent transition-colors duration-300">
          {movie.title}
        </h2>
        <StarRating rating={movie.rating} />
      </div>
      <div className="flex items-center gap-2 text-sm text-muted font-mono">
        <span>{movie.year}</span>
        <span aria-hidden="true" className="text-border">·</span>
        <span className="truncate">{movie.director}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {movie.genre.map((g) => (
          <span
            key={g}
            className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-accent/10 text-accent-dim"
          >
            {g}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => searchMovies(query), [query]);
  const hasQuery = query.trim().length > 0;

  return (
    <div className="flex-1 w-full">
      <header className="relative border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <h1
            className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground"
            style={{ textShadow: "0 0 80px rgb(196 169 98 / 0.3)" }}
          >
            Classic{" "}
            <span
              className="text-accent"
              style={{ textShadow: "0 0 80px rgb(196 169 98 / 0.5)" }}
            >
              Cinema
            </span>
          </h1>
          <p className="mt-4 max-w-md text-base text-muted leading-relaxed">
            A curated collection of timeless films from around the world.
          </p>
          <div className="mt-8 relative max-w-lg">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, director, or genre..."
              className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted/60 text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {hasQuery && (
          <p className="mb-8 text-sm text-muted">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for{" "}
            <span className="text-foreground font-medium">&ldquo;{query}&rdquo;</span>
          </p>
        )}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-muted text-base">No films found.</p>
            <p className="mt-1 text-sm text-muted/60">Try a different search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
