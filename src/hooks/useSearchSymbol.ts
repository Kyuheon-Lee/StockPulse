import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { searchSymbol } from '../utils/api';
import type { SymbolData } from '../types/finnhub';
import { useFinnhubToken } from '../stores/settingsStore';
import { queryKeys } from '../utils/queryKeys';

type SymbolQuery = UseQueryResult<SymbolData, Error>;

export const useSearchSymbol = (query: string): SymbolQuery => {
    const token = useFinnhubToken();
    const symbolQuery = useQuery({
        queryKey: queryKeys.symbolSearch(query),
        queryFn: async () => {
            const response = await searchSymbol(query);
            return response.data;
        },
        enabled: Boolean(query) && Boolean(token),
    });
    return symbolQuery;
};
