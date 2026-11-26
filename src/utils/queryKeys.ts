import type { MarketNewsCategory } from './api';

/** React Query 키를 한 곳에서 관리합니다. */
export const queryKeys = {
    quote: (symbol: string) => ['quote', symbol] as const,
    profile: (symbol: string) => ['stock-profile', symbol] as const,
    marketStatus: () => ['market-status'] as const,
    symbolSearch: (query: string) => ['symbol', query] as const,
    marketNews: (category: MarketNewsCategory) =>
        ['market-news', category] as const,
    companyNews: (symbol: string, from: string, to: string) =>
        ['company-news', symbol, from, to] as const,
};
