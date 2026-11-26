import axios, { type AxiosResponse } from 'axios';
import { getFinnhubToken } from '../stores/settingsStore';
import type {
    CompanyProfileData,
    NewsItem,
    MarketStatusData,
    QuoteData,
    SymbolData,
} from '../types/finnhub';

const api = axios.create({
    baseURL: 'https://finnhub.io/api/v1',
    params: {},
});

api.interceptors.request.use((config) => {
    const token = getFinnhubToken();
    if (token) {
        config.params = { ...(config.params ?? {}), token };
    }
    return config;
});

export const getQuote = (symbol: string): Promise<AxiosResponse<QuoteData>> =>
    api.get('/quote', { params: { symbol } });

export const getCompanyProfile = (
    symbol: string,
): Promise<AxiosResponse<CompanyProfileData>> =>
    api.get('/stock/profile2', { params: { symbol } });

export const getMarketStatus = (): Promise<AxiosResponse<MarketStatusData>> =>
    api.get('/market/status', { params: { exchange: 'US' } });

export const searchSymbol = (
    query: string,
): Promise<AxiosResponse<SymbolData>> =>
    api.get('/search', { params: { q: query, exchange: 'US' } });

export type MarketNewsCategory = 'general' | 'merger';

export const getMarketNews = (
    category: MarketNewsCategory,
): Promise<AxiosResponse<NewsItem[]>> =>
    api.get('/news', { params: { category } });

export const getCompanyNews = (
    symbol: string,
    from: string,
    to: string,
): Promise<AxiosResponse<NewsItem[]>> =>
    api.get('/company-news', { params: { symbol, from, to } });
