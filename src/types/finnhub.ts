/** Finnhub REST API 응답 타입 */

export interface QuoteData {
    c: number;
    d: number;
    dp: number;
    h: number;
    l: number;
    o: number;
    pc: number;
    t: number;
}

export interface CompanyProfileData {
    country: string;
    currency: string;
    exchange: string;
    ipo: string;
    marketCapitalization: number;
    name: string;
    phone: string;
    shareOutstanding: number;
    ticker: string;
    weburl: string;
    logo: string;
    finnhubIndustry: string;
}

export interface MarketStatusData {
    exchange: string;
    holiday: string | null;
    isOpen: boolean;
    session: string;
    timezone: string;
    t: number;
}

export interface SymbolData {
    count: number;
    result: {
        description: string;
        displaySymbol: string;
        symbol: string;
        type: string;
    }[];
}

/** /news, /company-news 공통 응답 아이템 */
export interface NewsItem {
    category: string;
    datetime: number;
    headline: string;
    id: number;
    image: string;
    related: string;
    source: string;
    summary: string;
    url: string;
}
