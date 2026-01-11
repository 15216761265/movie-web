import { Movie } from '@/services/types';
import { getGenreNames } from '@/utils/genres';
import { Link } from '@umijs/max';
import { Avatar, Card, Checkbox, Rate, Tag } from 'antd';
import React from 'react';
import WatchlistButton from '../WatchlistButton';

interface MovieCardProps {
  movie: Movie;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (movieId: number, isSelected: boolean) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  selectable = false,
  selected = false,
  onSelect,
}) => {
  const handleInteractiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };

  return (
    <div className="relative mb-4">
      {selectable && (
        <div
          onClick={handleInteractiveClick}
          className="absolute top-2 right-2 z-20"
        >
          <Checkbox
            checked={selected}
            onChange={(e) => onSelect?.(movie.id, e.target.checked)}
          />
        </div>
      )}
      <Link to={`/movie/${movie.id}`}>
        <Card hoverable className="overflow-hidden">
          <Card.Meta
            avatar={<Avatar src={movie.posterUrl} />}
            title={
              <div className="truncate">
                {movie.title} ({movie.releaseYear})
              </div>
            }
            description={
              <div className="mt-2">
                <p className="text-sm text-gray-600 leading-normal line-clamp-3 mb-2 h-[63px]">
                  {movie.overview}
                </p>
                <div className="mb-2">
                  <Rate
                    allowHalf
                    disabled
                    defaultValue={movie.rating / 2}
                    count={5}
                  />
                </div>
                <div className="mb-4 truncate">
                  {getGenreNames(movie.genres)
                    .slice(0, 3)
                    .map((genre) => (
                      <Tag key={genre}>{genre}</Tag>
                    ))}
                </div>
                <div onClick={handleInteractiveClick}>
                  <WatchlistButton movie={movie} />
                </div>
              </div>
            }
          />
        </Card>
      </Link>
    </div>
  );
};

export default MovieCard;
