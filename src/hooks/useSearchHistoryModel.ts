import { useModel } from '@umijs/max';
import { SearchHistoryModel } from '@/models/searchHistory';

export const useSearchHistoryModel = () => {
  return useModel('searchHistory') as unknown as SearchHistoryModel;
};
