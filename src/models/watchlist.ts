import { useState, useCallback, useEffect } from 'react';
import { Movie } from '@/services/types';

const WATCHLIST_STORAGE_KEY = 'movie-watchlist';

export interface WatchlistItem extends Movie {
  addedAt: number; // Timestamp
}

const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    try {
      const storedWatchlist = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
      if (storedWatchlist) {
        setWatchlist(JSON.parse(storedWatchlist));
      }
    } catch (error) {
      console.error('Failed to load watchlist from localStorage', error);
    }
  }, []);

  const updateAndPersistWatchlist = (newWatchlist: WatchlistItem[]) => {
    setWatchlist(newWatchlist);
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(newWatchlist));
    } catch (error) {
      console.error('Failed to save watchlist to localStorage', error);
    }
  };

  const addMovie = useCallback((movie: Movie) => {
    setWatchlist((prev) => {
      if (prev.some((m) => m.id === movie.id)) {
        return prev;
      }
      const newWatchlist = [...prev, { ...movie, addedAt: Date.now() }];
      updateAndPersistWatchlist(newWatchlist);
      return newWatchlist;
    });
  }, []);

  const removeMovie = useCallback((movieId: number) => {
    const newWatchlist = watchlist.filter((m) => m.id !== movieId);
    updateAndPersistWatchlist(newWatchlist);
  }, [watchlist]);

  const removeMovies = useCallback((movieIds: number[]) => {
    const newWatchlist = watchlist.filter((m) => !movieIds.includes(m.id));
    updateAndPersistWatchlist(newWatchlist);
  }, [watchlist]);

  const clearWatchlist = useCallback(() => {
    updateAndPersistWatchlist([]);
  }, []);

  const isInWatchlist = useCallback((movieId: number) => {
    return watchlist.some((m) => m.id === movieId);
  }, [watchlist]);

  return {
    watchlist,
    addMovie,
    removeMovie,
    removeMovies,
    clearWatchlist,
    isInWatchlist,
  };
};

export type WatchlistModel = ReturnType<typeof useWatchlist>;

export default useWatchlist;
