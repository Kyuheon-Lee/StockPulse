import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getMarketStatus } from '../utils/api';
import type { MarketStatusData } from '../types/finnhub';
import { useFinnhubToken } from '../stores/settingsStore';
import { queryKeys } from '../utils/queryKeys';

type MarketStatusQuery = UseQueryResult<MarketStatusData, Error>;

export const useMarketStatus = (): MarketStatusQuery => {
    const token = useFinnhubToken();

    return useQuery({
        queryKey: queryKeys.marketStatus(),
        queryFn: async () => {
            const response = await getMarketStatus();
            return response.data;
        },
        enabled: Boolean(token),
        staleTime: 60000, // 1분
        refetchInterval: 60000, // 1분
        gcTime: 600000, // 10분
    });
};
