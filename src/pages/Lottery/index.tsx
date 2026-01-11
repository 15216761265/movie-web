import React, { useState, useEffect } from 'react';
import { useWatchlistModel } from '@/hooks/useWatchlistModel';
import { Button, Spin, Result } from 'antd';
import { Link, useNavigate } from '@umijs/max';
import MovieCard from '@/atoms/MovieCard';

const LotteryPage: React.FC = () => {
  const { watchlist, removeMovie } = useWatchlistModel();
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (watchlist.length < 1) {
      navigate('/watchlist');
    }
  }, [watchlist, navigate]);

  const handleDraw = () => {
    setIsSpinning(true);
    setResult(null);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * watchlist.length);
      setResult(watchlist[randomIndex]);
      setIsSpinning(false);
    }, 2000); // Simulate a 2-second spin
  };

  const handleRemoveAndDrawAgain = () => {
    if (result) {
      removeMovie(result.id);
      handleDraw();
    }
  };

  if (watchlist.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <Result
          status="warning"
          title="你的待看清单是空的"
          extra={
            <Button type="primary">
              <Link to="/">去添加一些电影吧</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 text-center">
      <h1 className="text-2xl font-bold mb-8">不知道看什么？让我来帮你选！</h1>
      
      <div className="my-8 min-h-[550px] flex items-center justify-center">
        {isSpinning ? (
          <Spin size="large" tip="正在为你挑选..." />
        ) : result ? (
          <div className="w-full max-w-sm">
            <MovieCard movie={result} />
          </div>
        ) : (
          <p>点击下面的按钮开始抽奖</p>
        )}
      </div>

      <div className="space-x-4">
        <Button type="primary" size="large" onClick={handleDraw} disabled={isSpinning}>
          {result ? '再抽一次' : '开始抽奖'}
        </Button>
        {result && (
          <Button size="large" onClick={handleRemoveAndDrawAgain} disabled={isSpinning}>
            从清单移除并重抽
          </Button>
        )}
      </div>
    </div>
  );
};

export default LotteryPage;
