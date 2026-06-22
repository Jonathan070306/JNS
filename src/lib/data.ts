import moviesData from "@/data/movies.json";

export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  director: string;
  genre: string[];
  cast: string[];
  runtime: number;
  language: string;
  country: string;
  summary: string;
  poster: string;
}

export const movies: Movie[] = moviesData as Movie[];

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return movies;
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
