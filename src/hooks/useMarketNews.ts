import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getMarketNews, type MarketNewsCategory } from '../utils/api';
import { queryKeys } from '../utils/queryKeys';
import type { NewsItem } from '../types/finnhub';

type MarketNewsQuery = UseQueryResult<NewsItem[], Error>;

export const useMarketNews = (category: MarketNewsCategory): MarketNewsQuery =>
    useQuery({
        queryKey: queryKeys.marketNews(category),
        queryFn: async () => {
            const response = await getMarketNews(category);
            return response.data;
        },
        staleTime: 1000 * 60 * 60, // 1시간
    });
