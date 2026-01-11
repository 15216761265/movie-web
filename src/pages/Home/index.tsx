import { useSearchHistoryModel } from '@/hooks/useSearchHistoryModel';
import HotSearches from '@/molecules/HotSearches';
import SearchHistory from '@/molecules/SearchHistory';
import SearchInput from '@/molecules/SearchInput';
import MovieGrid from '@/organisms/MovieGrid';
import { getPopularMovies, searchMovies } from '@/services/movie';
import { Movie } from '@/services/types';
import { Spin } from 'antd';
import { debounce } from 'lodash-es';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

const HomePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const { addSearchTerm } = useSearchHistoryModel();
  const isInitialMount = useRef(true);

  const fetchMovies = async (
    searchQuery: string,
    newSearch: boolean = false,
  ) => {
    setLoading(true);
    const currentPage = newSearch ? 1 : page;

    try {
      const response = searchQuery
        ? await searchMovies(searchQuery, currentPage)
        : await getPopularMovies(currentPage);

      const newMovies = response.results;
      setMovies((prevMovies) =>
        newSearch ? newMovies : [...prevMovies, ...newMovies],
      );
      setPage(currentPage + 1);
      setHasMore(response.page < response.total_pages && currentPage < 10);
    } catch (error) {
      console.error('Failed to fetch movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (currentQuery: string) => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
    if (currentQuery) {
      addSearchTerm(currentQuery);
      fetchMovies(currentQuery, true);
    } else {
      fetchMovies('', true);
    }
  };

  const debouncedSearch = useCallback(debounce(handleSearch, 300), [
    addSearchTerm,
  ]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      handleSearch(''); // Fetch popular movies on initial load
      return;
    }
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  const handleHistorySelect = (term: string) => {
    setQuery(term);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">电影搜索</h1>
      <div className="max-w-md mx-auto mb-6">
        <div className="mb-6">
          <SearchInput value={query} onSearch={setQuery} />
        </div>
        <SearchHistory onSelect={handleHistorySelect} />
        <HotSearches onSelect={handleHistorySelect} />
      </div>

      {loading && movies.length === 0 ? (
        <div className="text-center py-10">
          <Spin size="large" />
        </div>
      ) : (
        <InfiniteScroll
          dataLength={movies.length}
          next={() => fetchMovies(query)}
          hasMore={hasMore}
          loader={
            <div className="text-center py-10">
              <Spin size="large" />
            </div>
          }
          endMessage={<p className="text-center py-5">没有更多电影了</p>}
        >
          <MovieGrid movies={movies} />
        </InfiniteScroll>
      )}
    </div>
  );
};

export default HomePage;
