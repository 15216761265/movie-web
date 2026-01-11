import React from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

interface SearchInputProps {
  value: string;
  onSearch: (query: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onSearch }) => {
  return (
    <Input
      placeholder="搜索电影..."
      size="large"
      prefix={<SearchOutlined />}
      allowClear
      value={value}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default SearchInput;
