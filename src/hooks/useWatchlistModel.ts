import { useModel } from '@umijs/max';
import { Movie } from '@/services/types';
import { WatchlistItem } from '@/models/watchlist';

// A custom hook to provide proper typing for the watchlist model
export const useWatchlistModel = () => {
  const model = useModel('watchlist') as {
    watchlist: WatchlistItem[];
    addMovie: (movie: Movie) => void;
    removeMovie: (movieId: number) => void;
    removeMovies: (movieIds: number[]) => void;
    clearWatchlist: () => void;
    isInWatchlist: (movieId: number) => boolean;
  };
  return model;
};
