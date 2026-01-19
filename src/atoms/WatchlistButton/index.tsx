import React from 'react';
import { Button } from 'antd';
import { PlusOutlined, CheckOutlined } from '@ant-design/icons';
import { Movie } from '@/services/types';
import { useWatchlistModel } from '@/hooks/useWatchlistModel';

interface WatchlistButtonProps {
  movie: Movie;
}

const WatchlistButton: React.FC<WatchlistButtonProps> = ({ movie }) => {
  const { isInWatchlist, addMovie, removeMovie } = useWatchlistModel();
  const inWatchlist = isInWatchlist(movie.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the button on a card
    e.stopPropagation();
    if (inWatchlist) {
      removeMovie(movie.id);
    } else {
      addMovie(movie);
    }
  };

  return (
    <Button
      type={inWatchlist ? 'primary' : 'default'}
      icon={inWatchlist ? <CheckOutlined /> : <PlusOutlined />}
      onClick={handleClick}
    >
      {inWatchlist ? '已在清单' : '加入清单'}
    </Button>
  );
};

export default WatchlistButton;
