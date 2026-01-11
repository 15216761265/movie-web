import MovieCard from '@/atoms/MovieCard';
import { Movie } from '@/services/types';
import React from 'react';

export interface MovieGridProps {
  movies: Movie[];
  selectable?: boolean;
  selectedMovies?: number[];
  onSelectMovie?: (movieId: number, isSelected: boolean) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  selectable,
  selectedMovies,
  onSelectMovie,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          selectable={selectable}
          selected={selectedMovies?.includes(movie.id)}
          onSelect={onSelectMovie}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
