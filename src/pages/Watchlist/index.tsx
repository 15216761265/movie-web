import React, { useState, useMemo } from 'react';
import { useWatchlistModel } from '@/hooks/useWatchlistModel';
import MovieGrid from '@/organisms/MovieGrid';
import { Select, Button, Checkbox, Modal, message } from 'antd';
import { Link } from '@umijs/max';
import { WatchlistItem } from '@/models/watchlist';

type SortOrder = 'addedAt_desc' | 'addedAt_asc' | 'rating_desc' | 'rating_asc' | 'releaseYear_desc' | 'releaseYear_asc' | 'title_asc' | 'title_desc';

const WatchlistPage: React.FC = () => {
  const { watchlist, removeMovies, clearWatchlist } = useWatchlistModel();
  const [sortOrder, setSortOrder] = useState<SortOrder>('addedAt_desc');
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedMovies, setSelectedMovies] = useState<number[]>([]);

  const sortedWatchlist = useMemo(() => {
    const sorted = [...watchlist].sort((a: WatchlistItem, b: WatchlistItem) => {
      switch (sortOrder) {
        case 'addedAt_desc':
          return b.addedAt - a.addedAt;
        case 'addedAt_asc':
          return a.addedAt - b.addedAt;
        case 'rating_desc':
          return b.rating - a.rating;
        case 'rating_asc':
          return a.rating - b.rating;
        case 'releaseYear_desc':
          return parseInt(b.releaseYear, 10) - parseInt(a.releaseYear, 10);
        case 'releaseYear_asc':
          return parseInt(a.releaseYear, 10) - parseInt(b.releaseYear, 10);
        case 'title_asc':
          return a.title.localeCompare(b.title);
        case 'title_desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
    return sorted;
  }, [watchlist, sortOrder]);

  const handleSelectMovie = (movieId: number, isSelected: boolean) => {
    setSelectedMovies(prev => 
      isSelected ? [...prev, movieId] : prev.filter(id => id !== movieId)
    );
  };

  const handleSelectAll = (e: any) => {
    if (e.target.checked) {
      setSelectedMovies(sortedWatchlist.map(m => m.id));
    } else {
      setSelectedMovies([]);
    }
  };

  const handleRemoveSelected = () => {
    removeMovies(selectedMovies);
    message.success(`成功移除 ${selectedMovies.length} 部电影`);
    setSelectedMovies([]);
    setSelectionMode(false);
  };

  const handleClearAll = () => {
    Modal.confirm({
      title: '确认清空待看清单吗？',
      content: '此操作不可撤销。',
      onOk: () => {
        clearWatchlist();
        message.success('已清空待看清单');
        setSelectionMode(false);
      },
    });
  };

  const isAllSelected = selectedMovies.length > 0 && selectedMovies.length === sortedWatchlist.length;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <h1 className="text-2xl font-bold">我的待看清单 ({watchlist.length})</h1>
        <div className="flex items-center gap-4">
          {watchlist.length >= 3 && (
            <Button type="primary">
              <Link to="/lottery">不知道看什么？</Link>
            </Button>
          )}
          <Button onClick={() => setSelectionMode(!selectionMode)}>{selectionMode ? '取消选择' : '批量操作'}</Button>
          <Select value={sortOrder} onChange={(value) => setSortOrder(value)} style={{ width: 200 }}>
            <Select.Option value="addedAt_desc">添加时间 (最新)</Select.Option>
            <Select.Option value="addedAt_asc">添加时间 (最早)</Select.Option>
            <Select.Option value="rating_desc">评分 (最高)</Select.Option>
            <Select.Option value="rating_asc">评分 (最低)</Select.Option>
            <Select.Option value="releaseYear_desc">上映年份 (最新)</Select.Option>
            <Select.Option value="releaseYear_asc">上映年份 (最早)</Select.Option>
            <Select.Option value="title_asc">标题 (A-Z)</Select.Option>
            <Select.Option value="title_desc">标题 (Z-A)</Select.Option>
          </Select>
        </div>
      </div>

      {selectionMode && (
        <div className="bg-gray-100 p-4 rounded-lg mb-4 flex justify-between items-center">
          <div>
            <Checkbox checked={isAllSelected} onChange={handleSelectAll}>全选</Checkbox>
            <span className="ml-4">已选择 {selectedMovies.length} 项</span>
          </div>
          <div>
            <Button type="primary" danger disabled={selectedMovies.length === 0} onClick={handleRemoveSelected} className="mr-2">删除所选</Button>
            <Button danger onClick={handleClearAll}>清空列表</Button>
          </div>
        </div>
      )}

      {sortedWatchlist.length > 0 ? (
        <MovieGrid 
          movies={sortedWatchlist} 
          selectable={selectionMode}
          selectedMovies={selectedMovies}
          onSelectMovie={handleSelectMovie}
        />
      ) : (
        <p>你的待看清单是空的。</p>
      )}
    </div>
  );
};

export default WatchlistPage;
