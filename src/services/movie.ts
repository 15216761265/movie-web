import request from '@/utils/request';
import {
  Movie,
  MovieDetail,
  PaginatedResponse,
  RawMovie,
  RawMovieDetail,
} from './types';

const movieAdapter = (rawMovie: RawMovie): Movie => {
  const { id, title, poster_path, release_date, vote_average, genre_ids, overview } = rawMovie;
  const posterUrl = poster_path
    ? `${process.env.TMDB_IMAGE_BASE_URL}/w300${poster_path}`
    : 'https://via.placeholder.com/300x450.png?text=No+Image'; // Placeholder for missing posters

  return {
    id,
    title,
    posterUrl,
    releaseYear: release_date
      ? new Date(release_date).getFullYear().toString()
      : 'N/A',
    rating: vote_average,
    genres: genre_ids,
    overview,
  };
};

export const searchMovies = async (
  query: string,
  page: number = 1,
): Promise<PaginatedResponse<Movie>> => {
  const { data } = await request.get<PaginatedResponse<RawMovie>>(
    '/search/movie',
    {
      params: {
        query,
        page,
      },
    },
  );

  return {
    ...data,
    results: data.results.map(movieAdapter),
  };
};

const movieDetailAdapter = (rawMovie: RawMovieDetail): MovieDetail => {
  const baseMovie = movieAdapter(rawMovie);
  const director = rawMovie.credits.crew.find((member) => member.job === 'Director') || null;

  return {
    ...baseMovie,
    runtime: rawMovie.runtime || 0,
    tagline: rawMovie.tagline || '',
    genres: rawMovie.genres,
    videos: rawMovie.videos.results,
    images: rawMovie.images,
    credits: rawMovie.credits,
    reviews: rawMovie.reviews.results,
    director,
  };
};

export const getMovieDetail = async (id: number): Promise<MovieDetail> => {
  const { data } = await request.get<RawMovieDetail>(`/movie/${id}`, {
    params: {
      append_to_response: 'videos,images,credits,reviews',
    },
  });
  return movieDetailAdapter(data);
};

export const getPopularMovies = async (
  page: number = 1,
): Promise<PaginatedResponse<Movie>> => {
  const { data } = await request.get<PaginatedResponse<RawMovie>>(
    '/movie/popular',
    {
      params: { page, language: 'zh-CN' },
    },
  );
  return {
    ...data,
    results: data.results.map(movieAdapter),
  };
};
