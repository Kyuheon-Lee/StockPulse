import { useQueries, type UseQueryResult } from '@tanstack/react-query';
import { getCompanyNews } from '../utils/api';
import type { NewsItem } from '../types/finnhub';
import { queryKeys } from '../utils/queryKeys';
import { useUniqueSymbols } from './useUniqueSymbols';

export type CompanyNewsEntry = NewsItem & { symbol: string };

type CompanyNewsState = {
    items: CompanyNewsEntry[];
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
};

const LOOKBACK_DAYS = 7;
const MAX_ITEMS = 8;

/** 로컬 날짜 기준 YYYY-MM-DD (toISOString은 UTC라 한국 오전에 하루가 밀립니다) */
const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const getDateRange = () => {
    const toDate = new Date();
    const fromDate = new Date();
    fromDate.setDate(toDate.getDate() - LOOKBACK_DAYS);
    return { from: formatLocalDate(fromDate), to: formatLocalDate(toDate) };
};

// 컴포넌트 밖에 정의해 참조가 고정되므로 쿼리 상태가 바뀔 때만 다시 계산됩니다.
const combineCompanyNews = (
    results: UseQueryResult<CompanyNewsEntry[], Error>[],
): CompanyNewsState => ({
    items: results
        .flatMap((query) => query.data ?? [])
        .sort((a, b) => b.datetime - a.datetime)
        .slice(0, MAX_ITEMS),
    isLoading: results.some((query) => query.isLoading),
    isError: results.some((query) => query.isError),
    error: results.find((query) => query.error)?.error ?? null,
});

export const useCompanyNews = (symbols: string[]): CompanyNewsState => {
    // useUniqueSymbols가 내용 기준으로 메모하므로 매 렌더 새 배열을 넘겨도 됩니다.
    const uniqueSymbols = useUniqueSymbols(
        symbols.map((symbol) => symbol.toUpperCase()),
    );
    const { from, to } = getDateRange();

    return useQueries({
        queries: uniqueSymbols.map((symbol) => ({
            queryKey: queryKeys.companyNews(symbol, from, to),
            queryFn: async () => {
                const response = await getCompanyNews(symbol, from, to);
                return response.data.map(
                    (item): CompanyNewsEntry => ({ ...item, symbol }),
                );
            },
            staleTime: 1000 * 60 * 5, // 5분
        })),
        combine: combineCompanyNews,
    });
};
