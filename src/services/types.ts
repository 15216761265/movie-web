// Type for the raw movie object from the TMDB API
export interface RawMovie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  overview: string;
}

// Type for the normalized movie object used within the application
export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseYear: string;
  rating: number;
  genres: number[];
  overview: string;
}

// Type for the TMDB API search response
export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

// Type for a single genre object from TMDB
export interface Genre {
  id: number;
  name: string;
}

// Type for a video object from TMDB
export interface Video {
  id: string;
  key: string;
  name: string;
  site: 'YouTube' | 'Vimeo';
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette';
}

// Type for an image object from TMDB
export interface Image {
  aspect_ratio: number;
  file_path: string;
  height: number;
  width: number;
}

// Type for a cast member object from TMDB
export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

// Type for a crew member object from TMDB
export interface Crew {
  id: number;
  name: string;
  job: string;
  department: string;
}

// Type for the credits object from TMDB
export interface Credits {
  cast: Cast[];
  crew: Crew[];
}

// Type for a review object from TMDB
export interface Review {
  id: string;
  author: string;
  content: string;
  url: string;
  author_details: {
    avatar_path: string | null;
    rating: number | null;
  };
  created_at: string;
}

// Type for the raw detailed movie object from the TMDB API
export interface RawMovieDetail extends RawMovie {
  overview: string;
  runtime: number | null;
  tagline: string | null;
  genres: Genre[];
  videos: { results: Video[] };
  images: { backdrops: Image[]; posters: Image[] };
  credits: Credits;
  reviews: PaginatedResponse<Review>;
}

// Type for the normalized detailed movie object used in the application
export interface MovieDetail extends Omit<Movie, 'genres'> {
  overview: string;
  runtime: number;
  tagline: string;
  genres: Genre[];
  videos: Video[];
  images: {
    backdrops: Image[];
    posters: Image[];
  };
  credits: Credits;
  reviews: Review[];
  director: Crew | null;
}
