import { useCallback } from 'react';
import { useQueries, type UseQueryResult } from '@tanstack/react-query';
import { getCompanyProfile } from '../utils/api';
import type { CompanyProfileData } from '../types/finnhub';
import { queryKeys } from '../utils/queryKeys';
import { useUniqueSymbols } from './useUniqueSymbols';

type CompanyProfileQuery = UseQueryResult<CompanyProfileData, Error> & {
    symbol: string;
};

export const useCompanyProfile = (symbols: string[]): CompanyProfileQuery[] => {
    const uniqueSymbols = useUniqueSymbols(symbols);
    const combine = useCallback(
        (results: UseQueryResult<CompanyProfileData, Error>[]) =>
            results.map((query, index) => ({
                ...query,
                symbol: uniqueSymbols[index],
            })),
        [uniqueSymbols],
    );

    return useQueries({
        queries: uniqueSymbols.map((symbol) => ({
            queryKey: queryKeys.profile(symbol),
            queryFn: async () => {
                const response = await getCompanyProfile(symbol);
                return response.data;
            },
            // 기업 프로필은 거의 바뀌지 않으므로 하루 동안 재조회하지 않습니다.
            staleTime: Infinity,
            gcTime: 24 * 60 * 60 * 1000,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            refetchOnMount: false,
        })),
        combine,
    });
};
