import { useMemo } from 'react';
import type { CompanyProfileData, QuoteData } from '../types/finnhub';
import { useCompanyProfile } from './useCompanyProfile';
import { useSearchQuote } from './useSearchQuote';
import { useUniqueSymbols } from './useUniqueSymbols';

/** 관심 카드 한 장에 필요한 시세 + 프로필 조합 */
export type StockCardQuery = {
    symbol: string;
    quote?: QuoteData;
    profile?: CompanyProfileData;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
};

export const useStockCards = (symbols: string[]): StockCardQuery[] => {
    const uniqueSymbols = useUniqueSymbols(symbols);
    const quoteQueries = useSearchQuote(uniqueSymbols);
    const profileQueries = useCompanyProfile(uniqueSymbols);

    return useMemo(() => {
        const quoteMap = new Map(
            quoteQueries.map((query) => [query.symbol, query]),
        );
        const profileMap = new Map(
            profileQueries.map((query) => [query.symbol, query]),
        );

        return uniqueSymbols.map((symbol) => {
            const quoteQuery = quoteMap.get(symbol);
            const profileQuery = profileMap.get(symbol);
            const error = quoteQuery?.error ?? profileQuery?.error ?? null;

            return {
                symbol,
                quote: quoteQuery?.data,
                profile: profileQuery?.data,
                isLoading:
                    (quoteQuery?.isLoading ?? false) ||
                    (profileQuery?.isLoading ?? false),
                isError:
                    (quoteQuery?.isError ?? false) ||
                    (profileQuery?.isError ?? false),
                error,
            };
        });
    }, [profileQueries, quoteQueries, uniqueSymbols]);
};
