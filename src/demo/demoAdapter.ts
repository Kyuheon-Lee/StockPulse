import {
    AxiosError,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from 'axios';
import type {
    CompanyProfileData,
    MarketStatusData,
    NewsItem,
    QuoteData,
    SymbolData,
} from '../types/finnhub';
import { buildProfile, buildQuote, DEMO_COMPANIES } from './demoData';

const RESPONSE_DELAY_MS = 150;
const NEWS_LINK = 'https://finnhub.io/';
const HOUR = 60 * 60;

const findCompany = (symbol: string) =>
    DEMO_COMPANIES.find((company) => company.symbol === symbol.toUpperCase());

/** 샘플에 없는 종목(관심 목록에 남아 있던 종목 등)도 화면이 깨지지 않도록 심볼로부터 고정된 값을 만듭니다. */
const hashSymbol = (symbol: string) =>
    [...symbol].reduce(
        (acc, char) => (acc * 31 + char.charCodeAt(0)) % 9973,
        7,
    );

const syntheticCompany = (symbol: string) => {
    const hash = hashSymbol(symbol);
    return {
        symbol,
        name: `${symbol} (데모)`,
        industry: '-',
        ipo: '-',
        weburl: '',
        sharesInMillions: 500 + (hash % 5000),
        previousClose: 20 + (hash % 500),
        changePercent: ((hash % 600) - 300) / 100,
    };
};

const getCompany = (symbol: string) =>
    findCompany(symbol) ?? syntheticCompany(symbol.toUpperCase());

export const getDemoQuote = (symbol: string): QuoteData => {
    const company = getCompany(symbol);
    return buildQuote(company.previousClose, company.changePercent);
};

export const getDemoProfile = (symbol: string): CompanyProfileData =>
    buildProfile(getCompany(symbol));

export const searchDemoSymbols = (query: string): SymbolData => {
    const keyword = query.trim().toLowerCase();
    const result = DEMO_COMPANIES.filter(
        (company) =>
            company.symbol.toLowerCase().includes(keyword) ||
            company.name.toLowerCase().includes(keyword),
    ).map((company) => ({
        description: company.name.toUpperCase(),
        displaySymbol: company.symbol,
        symbol: company.symbol,
        type: 'Common Stock',
    }));
    return { count: result.length, result };
};

/** 미국 동부 시간 기준으로 정규장/프리마켓/휴장 여부를 계산합니다. (공휴일은 고려하지 않음) */
export const getDemoMarketStatus = (now: Date): MarketStatusData => {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(now);
    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? '';
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));
    const isWeekday = !['Sat', 'Sun'].includes(get('weekday'));
    const isOpen = isWeekday && minutes >= 9 * 60 + 30 && minutes < 16 * 60;
    const isPreMarket = isWeekday && minutes >= 4 * 60 && minutes < 9 * 60 + 30;

    return {
        exchange: 'US',
        holiday: null,
        isOpen,
        session: isOpen ? 'regular' : isPreMarket ? 'pre-market' : 'closed',
        timezone: 'America/New_York',
        t: Math.floor(now.getTime() / 1000),
    };
};

const createNews = (
    count: number,
    headline: (index: number) => string,
    idOffset: number,
): NewsItem[] => {
    const now = Math.floor(Date.now() / 1000);
    return Array.from({ length: count }, (_, index) => ({
        category: 'demo',
        datetime: now - (index + 1) * 3 * HOUR,
        headline: headline(index + 1),
        id: idOffset + index,
        image: '',
        related: '',
        source: 'StockPulse 데모',
        summary:
            '데모 모드에서 표시되는 샘플 뉴스입니다. 설정에서 Finnhub API 키를 입력하면 실제 뉴스를 볼 수 있어요.',
        url: NEWS_LINK,
    }));
};

export const getDemoMarketNews = (category: string): NewsItem[] =>
    category === 'merger'
        ? createNews(4, (n) => `[데모] 인수합병 샘플 헤드라인 ${n}`, 2000)
        : createNews(6, (n) => `[데모] 시장 종합 샘플 헤드라인 ${n}`, 1000);

export const getDemoCompanyNews = (symbol: string): NewsItem[] => {
    const company = getCompany(symbol);
    return createNews(
        2,
        (n) => `[데모] ${company.name} 샘플 헤드라인 ${n}`,
        hashSymbol(company.symbol) * 10,
    );
};

const resolveDemoData = (path: string, params: Record<string, string>) => {
    switch (path) {
        case '/quote':
            return getDemoQuote(params.symbol ?? '');
        case '/stock/profile2':
            return getDemoProfile(params.symbol ?? '');
        case '/search':
            return searchDemoSymbols(params.q ?? '');
        case '/market/status':
            return getDemoMarketStatus(new Date());
        case '/news':
            return getDemoMarketNews(params.category ?? 'general');
        case '/company-news':
            return getDemoCompanyNews(params.symbol ?? '');
        default:
            return undefined;
    }
};

/**
 * API 키가 없을 때 axios 요청을 가로채 샘플 데이터를 돌려주는 adapter입니다.
 * 훅/컴포넌트는 실제 API와 같은 응답 형태를 받으므로 수정할 필요가 없습니다.
 */
export const handleDemoRequest = async (
    config: InternalAxiosRequestConfig,
): Promise<AxiosResponse> => {
    await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));

    const path = config.url ?? '';
    const data = resolveDemoData(path, config.params ?? {});

    if (data === undefined) {
        throw new AxiosError(
            `데모 모드에서 지원하지 않는 요청입니다: ${path}`,
            AxiosError.ERR_BAD_REQUEST,
            config,
        );
    }

    return {
        data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
    };
};
