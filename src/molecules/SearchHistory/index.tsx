import React from 'react';
import { useSearchHistoryModel } from '@/hooks/useSearchHistoryModel';
import { Tag } from 'antd';

interface SearchHistoryProps {
  onSelect: (term: string) => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ onSelect }) => {
  const { history } = useSearchHistoryModel();

  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <h3 className="text-sm text-gray-500 font-normal mb-3">搜索历史:</h3>
      <div className="flex flex-wrap gap-2">
        {history.map((term) => (
          <Tag key={term} onClick={() => onSelect(term)} className="cursor-pointer">
            {term}
          </Tag>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;
