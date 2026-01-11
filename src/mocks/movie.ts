import { http, HttpResponse } from 'msw';

const mockMovies = {
  page: 1,
  results: [
    {
      id: 1,
      title: 'Mock Movie 1',
      poster_path: '/mock_poster1.jpg',
      release_date: '2023-01-01',
      vote_average: 8.5,
      genre_ids: [28, 12],
    },
    {
      id: 2,
      title: 'Mock Movie 2',
      poster_path: '/mock_poster2.jpg',
      release_date: '2023-02-01',
      vote_average: 7.9,
      genre_ids: [35, 18],
    },
  ],
  total_pages: 1,
  total_results: 2,
};

const mockMovieDetail = {
  id: 1,
  title: 'Mock Movie 1',
  poster_path: '/mock_poster1.jpg',
  release_date: '2023-01-01',
  vote_average: 8.5,
  genre_ids: [28, 12],
  overview: 'This is a mock overview for the first mock movie.',
  runtime: 120,
  tagline: 'A mock tagline.',
  genres: [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
  ],
};

export const handlers = [
  http.get('https://api.themoviedb.org/3/search/movie', () => {
    return HttpResponse.json(mockMovies);
  }),
  http.get('https://api.themoviedb.org/3/movie/:id', () => {
    return HttpResponse.json(mockMovieDetail);
  }),
];
