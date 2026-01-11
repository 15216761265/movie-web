import React from 'react';
import { Tag } from 'antd';
import { hotSearches } from '@/utils/hotSearches';

interface HotSearchesProps {
  onSelect: (term: string) => void;
}

const HotSearches: React.FC<HotSearchesProps> = ({ onSelect }) => {
  return (
    <div className="mt-4">
      <h3 className="text-sm text-gray-500 font-normal mb-3">热门搜索:</h3>
      <div className="flex flex-wrap gap-2">
        {hotSearches.map((term) => (
          <Tag key={term} onClick={() => onSelect(term)} className="cursor-pointer">
            {term}
          </Tag>
        ))}
      </div>
    </div>
  );
};

export default HotSearches;
