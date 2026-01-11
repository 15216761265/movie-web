import { useState, useCallback, useEffect } from 'react';

const SEARCH_HISTORY_KEY = 'search_history';
const MAX_HISTORY_LENGTH = 10;

const useSearchHistory = () => {
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const item = window.localStorage.getItem(SEARCH_HISTORY_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Failed to parse search history from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Failed to save search history to localStorage', error);
    }
  }, [history]);

  const addSearchTerm = useCallback((term: string) => {
    if (!term) return;
    setHistory((prev) => {
      const newHistory = [term, ...prev.filter(item => item !== term)];
      return newHistory.slice(0, MAX_HISTORY_LENGTH);
    });
  }, []);

  return { history, addSearchTerm };
};

export type SearchHistoryModel = ReturnType<typeof useSearchHistory>;

export default useSearchHistory;
