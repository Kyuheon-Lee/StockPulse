import axios, { type AxiosAdapter, type AxiosResponse } from 'axios';
import { FINNHUB_API_KEY } from './env';
import type {
    CompanyProfileData,
    NewsItem,
    MarketStatusData,
    QuoteData,
    SymbolData,
} from '../types/finnhub';

const BASE_URL = 'https://finnhub.io/api/v1';

const api = axios.create({
    baseURL: BASE_URL,
    params: {},
});

// 데모 adapter는 키가 없을 때만 필요하므로 별도 청크로 지연 로딩합니다.
const demoAdapter: AxiosAdapter = async (config) => {
    const { handleDemoRequest } = await import('../demo/demoAdapter');
    return handleDemoRequest(config);
};

api.interceptors.request.use((config) => {
    if (FINNHUB_API_KEY) {
        config.params = { ...(config.params ?? {}), token: FINNHUB_API_KEY };
    } else {
        // 키가 없으면 실제 요청 대신 샘플 데이터를 돌려줍니다. (데모 모드)
        config.adapter = demoAdapter;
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
