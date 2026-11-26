import { useCallback } from 'react';
import { useQueries, type UseQueryResult } from '@tanstack/react-query';
import { getQuote } from '../utils/api';
import type { QuoteData } from '../types/finnhub';
import { queryKeys } from '../utils/queryKeys';
import { useUniqueSymbols } from './useUniqueSymbols';

type QuoteQuery = UseQueryResult<QuoteData, Error> & { symbol: string };

export const useSearchQuote = (symbols: string[]): QuoteQuery[] => {
    const uniqueSymbols = useUniqueSymbols(symbols);
    // combine 결과는 쿼리 상태가 바뀔 때만 새로 만들어지므로 참조가 안정적입니다.
    const combine = useCallback(
        (results: UseQueryResult<QuoteData, Error>[]) =>
            results.map((query, index) => ({
                ...query,
                symbol: uniqueSymbols[index],
            })),
        [uniqueSymbols],
    );

    return useQueries({
        queries: uniqueSymbols.map((symbol) => ({
            queryKey: queryKeys.quote(symbol),
            queryFn: async () => {
                const response = await getQuote(symbol);
                return response.data;
            },
            staleTime: 1000 * 15,
        })),
        combine,
    });
};
