import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getMarketStatus } from '../utils/api';
import type { MarketStatusData } from '../types/interfaces';
import { useFinnhubToken } from '../stores/settingsStore';

type MarketStatusQuery = UseQueryResult<MarketStatusData, Error>;

export const useMarketStatus = (): MarketStatusQuery => {
    const token = useFinnhubToken();

    return useQuery({
        queryKey: ['market-status'],
        queryFn: async () => {
            const response = await getMarketStatus();
            return response.data;
        },
        enabled: Boolean(token),
        staleTime: 60000, // 1분
        refetchInterval: 60000, // 1분
        refetchOnWindowFocus: true,
        retry: 2,
        gcTime: 600000, // 10분
    });
};
