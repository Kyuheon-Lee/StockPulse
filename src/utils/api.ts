import axios, {
    isAxiosError,
    type AxiosAdapter,
    type AxiosResponse,
} from 'axios';
import { getFinnhubToken } from '../stores/settingsStore';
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
    const token = getFinnhubToken();
    if (token) {
        config.params = { ...(config.params ?? {}), token };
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

export type KeyValidationResult = 'valid' | 'invalid' | 'unknown';

/**
 * 입력한 키로 시세를 한 번 조회해 유효성을 확인합니다.
 * 저장된 키를 주입하는 인터셉터를 피하려고 별도 요청을 사용합니다.
 * 401/403이면 잘못된 키, 그 외 실패(네트워크, 429 등)는 판단 불가로 봅니다.
 */
export const validateFinnhubKey = async (
    token: string,
): Promise<KeyValidationResult> => {
    try {
        await axios.get(`${BASE_URL}/quote`, {
            params: { symbol: 'AAPL', token },
        });
        return 'valid';
    } catch (error) {
        const status = isAxiosError(error) ? error.response?.status : undefined;
        return status === 401 || status === 403 ? 'invalid' : 'unknown';
    }
};
