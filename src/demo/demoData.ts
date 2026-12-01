import type { CompanyProfileData, QuoteData } from '../types/finnhub';

/**
 * 데모 모드에서 사용하는 샘플 데이터입니다.
 * 가격·시가총액은 화면 구성을 보여주기 위한 예시 값이며 실제 시세가 아닙니다.
 */
type DemoCompany = {
    symbol: string;
    name: string;
    industry: string;
    ipo: string;
    weburl: string;
    /** 발행주식수 (백만 주) */
    sharesInMillions: number;
    previousClose: number;
    changePercent: number;
};

export const DEMO_COMPANIES: DemoCompany[] = [
    {
        symbol: 'AAPL',
        name: 'Apple Inc',
        industry: 'Technology',
        ipo: '1980-12-12',
        weburl: 'https://www.apple.com/',
        sharesInMillions: 15000,
        previousClose: 228.4,
        changePercent: 1.12,
    },
    {
        symbol: 'MSFT',
        name: 'Microsoft Corp',
        industry: 'Technology',
        ipo: '1986-03-13',
        weburl: 'https://www.microsoft.com/',
        sharesInMillions: 7430,
        previousClose: 431.2,
        changePercent: -0.64,
    },
    {
        symbol: 'NVDA',
        name: 'NVIDIA Corp',
        industry: 'Semiconductors',
        ipo: '1999-01-22',
        weburl: 'https://www.nvidia.com/',
        sharesInMillions: 24400,
        previousClose: 138.9,
        changePercent: 2.35,
    },
    {
        symbol: 'TSLA',
        name: 'Tesla Inc',
        industry: 'Automobiles',
        ipo: '2010-06-29',
        weburl: 'https://www.tesla.com/',
        sharesInMillions: 3210,
        previousClose: 251.7,
        changePercent: -1.87,
    },
    {
        symbol: 'AMZN',
        name: 'Amazon.com Inc',
        industry: 'Retail',
        ipo: '1997-05-15',
        weburl: 'https://www.amazon.com/',
        sharesInMillions: 10500,
        previousClose: 197.3,
        changePercent: 0.48,
    },
    {
        symbol: 'GOOGL',
        name: 'Alphabet Inc',
        industry: 'Media',
        ipo: '2004-08-19',
        weburl: 'https://abc.xyz/',
        sharesInMillions: 12200,
        previousClose: 176.5,
        changePercent: 0.91,
    },
    {
        symbol: 'META',
        name: 'Meta Platforms Inc',
        industry: 'Media',
        ipo: '2012-05-18',
        weburl: 'https://about.meta.com/',
        sharesInMillions: 2530,
        previousClose: 582.1,
        changePercent: -0.33,
    },
    {
        symbol: 'NFLX',
        name: 'Netflix Inc',
        industry: 'Media',
        ipo: '2002-05-23',
        weburl: 'https://www.netflix.com/',
        sharesInMillions: 430,
        previousClose: 742.6,
        changePercent: 1.54,
    },
];

const round2 = (value: number) => Math.round(value * 100) / 100;

export const buildQuote = (
    previousClose: number,
    changePercent: number,
): QuoteData => {
    const current = round2(previousClose * (1 + changePercent / 100));
    return {
        c: current,
        d: round2(current - previousClose),
        dp: changePercent,
        h: round2(Math.max(current, previousClose) * 1.006),
        l: round2(Math.min(current, previousClose) * 0.994),
        o: round2(previousClose * 1.002),
        pc: previousClose,
        t: Math.floor(Date.now() / 1000),
    };
};

export const buildProfile = (company: DemoCompany): CompanyProfileData => ({
    country: 'US',
    currency: 'USD',
    exchange: 'NASDAQ (데모)',
    ipo: company.ipo,
    marketCapitalization: round2(
        company.sharesInMillions * company.previousClose,
    ),
    name: company.name,
    phone: '-',
    shareOutstanding: company.sharesInMillions,
    ticker: company.symbol,
    weburl: company.weburl,
    logo: '',
    finnhubIndustry: company.industry,
});
