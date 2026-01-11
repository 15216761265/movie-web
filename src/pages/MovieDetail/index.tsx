import React, { useEffect, useState } from 'react';
import { useParams, Link } from '@umijs/max';
import { getMovieDetail } from '@/services/movie';
import { Movie, MovieDetail } from '@/services/types';
import { Spin, Rate, Tag, Breadcrumb } from 'antd';
import WatchlistButton from '@/atoms/WatchlistButton';
import CastList from '@/organisms/CastList';
import Multimedia from '@/organisms/Multimedia';
import Reviews from '@/organisms/Reviews';

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const fetchDetail = async () => {
        try {
          setLoading(true);
          const movieData = await getMovieDetail(Number(id));
          setMovie(movieData);
        } catch (err) {
          setError('Failed to fetch movie details.');
        } finally {
          setLoading(false);
        }
      };
      fetchDetail();
    }
  }, [id]);

  if (loading) {
    return <div className="text-center py-20"><Spin size="large" /></div>;
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  if (!movie) {
    return <div className="text-center py-20">Movie not found.</div>;
  }

  // Adapt MovieDetail to Movie for the WatchlistButton
  const movieForWatchlist: Movie = {
    ...movie,
    genres: movie.genres.map(g => g.id),
  };

  return (
    <div className="container mx-auto p-4">
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item><Link to="/">首页</Link></Breadcrumb.Item>
        <Breadcrumb.Item>电影详情</Breadcrumb.Item>
      </Breadcrumb>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img src={movie.posterUrl} alt={movie.title} className="rounded-lg shadow-lg w-full" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold">{movie.title} <span className="font-normal text-2xl text-gray-500">({movie.releaseYear})</span></h1>
          {movie.tagline && <p className="text-xl text-gray-500 italic my-2">{movie.tagline}</p>}
          
          <div className="flex items-center my-4">
            <Rate allowHalf disabled defaultValue={movie.rating / 2} />
            <span className="ml-2 text-gray-700 text-lg">{movie.rating.toFixed(1)} / 10</span>
            <div className="ml-6">
              <WatchlistButton movie={movieForWatchlist} />
            </div>
          </div>

          <div className="my-4">
            {movie.genres.map(genre => <Tag key={genre.id} color="blue" className="text-base py-1 px-3">{genre.name}</Tag>)}
          </div>

          <div className="my-4">
            <p><strong>时长:</strong> {movie.runtime} 分钟</p>
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-2">剧情简介</h2>
          <p className="text-gray-700 leading-relaxed text-base">{movie.overview}</p>
        </div>
      </div>

      <div className="mt-8">
        <CastList credits={movie.credits} director={movie.director} />
      </div>

      <div className="mt-8">
        <Multimedia videos={movie.videos} images={movie.images} />
      </div>

      <div className="mt-8">
        <Reviews reviews={movie.reviews} />
      </div>
    </div>
  );
};

export default MovieDetailPage;
