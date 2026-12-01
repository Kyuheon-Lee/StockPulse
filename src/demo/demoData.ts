import type { CompanyProfileData, QuoteData } from '../types/finnhub';

/**
 * 데모 모드에서 사용하는 샘플 데이터입니다.
 *
 * - 종목 구성: Nasdaq-100 (2026-10-22 기준, 101개 증권 / 100개 기업)
 *   출처: https://en.wikipedia.org/wiki/List_of_NASDAQ-100_companies
 * - 업종: 위 표의 ICB Subsector
 * - 가격·발행주식수·등락률은 화면 구성을 보여주기 위한 예시 값이며 실제 시세가 아닙니다.
 *   값을 지정하지 않은 종목은 티커로부터 항상 같은 샘플 값을 생성합니다.
 * - IPO 일자·웹사이트는 확인된 일부 종목에만 넣었습니다. (나머지는 화면에 '--'로 표시)
 */
export type DemoCompany = {
    symbol: string;
    name: string;
    industry: string;
    country?: string;
    ipo?: string;
    weburl?: string;
    /** 발행주식수 (백만 주) */
    sharesInMillions?: number;
    previousClose?: number;
    changePercent?: number;
};

type ResolvedDemoCompany = Required<
    Pick<DemoCompany, 'sharesInMillions' | 'previousClose' | 'changePercent'>
> &
    DemoCompany;

export const DEMO_COMPANIES: DemoCompany[] = [
    { symbol: 'ADBE', name: 'Adobe Inc.', industry: 'Software' },
    {
        symbol: 'AMD',
        name: 'Advanced Micro Devices',
        industry: 'Semiconductors',
    },
    {
        symbol: 'ABNB',
        name: 'Airbnb',
        industry: 'Diversified Commercial Services',
    },
    {
        symbol: 'ALNY',
        name: 'Alnylam Pharmaceuticals',
        industry: 'Biotechnology',
    },
    {
        symbol: 'GOOGL',
        name: 'Alphabet Inc. (Class A)',
        industry: 'Software',
        country: 'US',
        ipo: '2004-08-19',
        weburl: 'https://abc.xyz/',
        sharesInMillions: 12200,
        previousClose: 176.5,
        changePercent: 0.91,
    },
    { symbol: 'GOOG', name: 'Alphabet Inc. (Class C)', industry: 'Software' },
    {
        symbol: 'AMZN',
        name: 'Amazon',
        industry: 'Catalog/Specialty Distribution',
        country: 'US',
        ipo: '1997-05-15',
        weburl: 'https://www.amazon.com/',
        sharesInMillions: 10500,
        previousClose: 197.3,
        changePercent: 0.48,
    },
    {
        symbol: 'AEP',
        name: 'American Electric Power',
        industry: 'Electric Utilities',
    },
    { symbol: 'AMGN', name: 'Amgen', industry: 'Biotechnology' },
    { symbol: 'ADI', name: 'Analog Devices', industry: 'Semiconductors' },
    {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        industry: 'Computer Hardware',
        country: 'US',
        ipo: '1980-12-12',
        weburl: 'https://www.apple.com/',
        sharesInMillions: 15000,
        previousClose: 228.4,
        changePercent: 1.12,
    },
    { symbol: 'AMAT', name: 'Applied Materials', industry: 'Semiconductors' },
    { symbol: 'APP', name: 'AppLovin', industry: 'Software' },
    { symbol: 'ARM', name: 'Arm Holdings', industry: 'Semiconductors' },
    { symbol: 'ASML', name: 'ASML Holding', industry: 'Industrial Machinery' },
    { symbol: 'ALAB', name: 'Astera Labs', industry: 'Semiconductors' },
    { symbol: 'ADSK', name: 'Autodesk', industry: 'Software' },
    {
        symbol: 'ADP',
        name: 'Automatic Data Processing',
        industry: 'Diversified Commercial Services',
    },
    {
        symbol: 'AXON',
        name: 'Axon Enterprise',
        industry: 'Ordnance & Accessories',
    },
    {
        symbol: 'BKR',
        name: 'Baker Hughes',
        industry: 'Oil Equipment & Services',
    },
    {
        symbol: 'BKNG',
        name: 'Booking Holdings',
        industry: 'Transportation Services',
    },
    { symbol: 'AVGO', name: 'Broadcom', industry: 'Semiconductors' },
    { symbol: 'CDNS', name: 'Cadence Design Systems', industry: 'Software' },
    { symbol: 'CTAS', name: 'Cintas', industry: 'Garments & Clothing' },
    {
        symbol: 'CSCO',
        name: 'Cisco',
        industry: 'Computer Communications Equipment',
    },
    {
        symbol: 'CCEP',
        name: 'Coca-Cola Europacific Partners',
        industry: 'Soft Drinks',
    },
    {
        symbol: 'CMCSA',
        name: 'Comcast',
        industry: 'Cable & Other Pay Television Services',
    },
    {
        symbol: 'CEG',
        name: 'Constellation Energy',
        industry: 'Electric Utilities',
    },
    { symbol: 'CPRT', name: 'Copart', industry: 'Retail' },
    { symbol: 'CRWV', name: 'CoreWeave', industry: 'Computer Services' },
    {
        symbol: 'COST',
        name: 'Costco',
        industry: 'Department/Specialty Retail Stores',
    },
    { symbol: 'CRWD', name: 'CrowdStrike', industry: 'Software' },
    { symbol: 'CSX', name: 'CSX Corporation', industry: 'Railroads' },
    { symbol: 'DDOG', name: 'Datadog', industry: 'Software' },
    { symbol: 'DXCM', name: 'DexCom', industry: 'Medical/Dental Instruments' },
    {
        symbol: 'FANG',
        name: 'Diamondback Energy',
        industry: 'Oil & Gas Production',
    },
    { symbol: 'DASH', name: 'DoorDash', industry: 'Software' },
    { symbol: 'EXC', name: 'Exelon', industry: 'Power Generation' },
    { symbol: 'FAST', name: 'Fastenal', industry: 'Construction & Materials' },
    {
        symbol: 'FER',
        name: 'Ferrovial',
        industry: 'Military, Government, Technical',
    },
    {
        symbol: 'FTNT',
        name: 'Fortinet',
        industry: 'Computer Peripheral Equipment',
    },
    { symbol: 'GEHC', name: 'GE HealthCare', industry: 'Medical Electronics' },
    { symbol: 'GILD', name: 'Gilead Sciences', industry: 'Biotechnology' },
    { symbol: 'HONA', name: 'Honeywell Aerospace', industry: 'Aerospace' },
    {
        symbol: 'HON',
        name: 'Honeywell Technologies',
        industry: 'Diversified Industrials',
    },
    { symbol: 'IDXX', name: 'Idexx Laboratories', industry: 'Biotechnology' },
    { symbol: 'INTC', name: 'Intel', industry: 'Semiconductors' },
    { symbol: 'INTU', name: 'Intuit', industry: 'Computer Software' },
    {
        symbol: 'ISRG',
        name: 'Intuitive Surgical',
        industry: 'Industrial Specialties',
    },
    { symbol: 'KDP', name: 'Keurig Dr Pepper', industry: 'Soft Drinks' },
    {
        symbol: 'KLAC',
        name: 'KLA Corporation',
        industry: 'Electronic Components',
    },
    { symbol: 'LRCX', name: 'Lam Research', industry: 'Industrial Machinery' },
    { symbol: 'LIN', name: 'Linde plc', industry: 'Major Chemicals' },
    { symbol: 'LITE', name: 'Lumentum', industry: 'Communication Equipment' },
    {
        symbol: 'MAR',
        name: 'Marriott International',
        industry: 'Hotels/Resorts',
    },
    { symbol: 'MRVL', name: 'Marvell Technology', industry: 'Semiconductors' },
    {
        symbol: 'MELI',
        name: 'Mercado Libre',
        industry: 'Catalog/Specialty Distribution',
    },
    {
        symbol: 'META',
        name: 'Meta Platforms',
        industry: 'Software',
        country: 'US',
        ipo: '2012-05-18',
        weburl: 'https://about.meta.com/',
        sharesInMillions: 2530,
        previousClose: 582.1,
        changePercent: -0.33,
    },
    {
        symbol: 'MCHP',
        name: 'Microchip Technology',
        industry: 'Semiconductors',
    },
    { symbol: 'MU', name: 'Micron Technology', industry: 'Semiconductors' },
    {
        symbol: 'MSFT',
        name: 'Microsoft',
        industry: 'Software',
        country: 'US',
        ipo: '1986-03-13',
        weburl: 'https://www.microsoft.com/',
        sharesInMillions: 7430,
        previousClose: 431.2,
        changePercent: -0.64,
    },
    { symbol: 'MSTR', name: 'MicroStrategy', industry: 'Software' },
    { symbol: 'MRNA', name: 'Moderna', industry: 'Biotechnology' },
    {
        symbol: 'MDLZ',
        name: 'Mondelez International',
        industry: 'Packaged Foods',
    },
    {
        symbol: 'MPWR',
        name: 'Monolithic Power Systems',
        industry: 'Semiconductors',
    },
    { symbol: 'MNST', name: 'Monster Beverage', industry: 'Soft Drinks' },
    { symbol: 'NBIS', name: 'Nebius Group', industry: 'Computer Services' },
    {
        symbol: 'NFLX',
        name: 'Netflix, Inc.',
        industry: 'Consumer Electronics',
        country: 'US',
        ipo: '2002-05-23',
        weburl: 'https://www.netflix.com/',
        sharesInMillions: 430,
        previousClose: 742.6,
        changePercent: 1.54,
    },
    {
        symbol: 'NVDA',
        name: 'Nvidia',
        industry: 'Semiconductors',
        country: 'US',
        ipo: '1999-01-22',
        weburl: 'https://www.nvidia.com/',
        sharesInMillions: 24400,
        previousClose: 138.9,
        changePercent: 2.35,
    },
    { symbol: 'NXPI', name: 'NXP Semiconductors', industry: 'Semiconductors' },
    {
        symbol: 'ORLY',
        name: "O'Reilly Automotive",
        industry: 'Specialty Retailers',
    },
    { symbol: 'ODFL', name: 'Old Dominion Freight Line', industry: 'Trucking' },
    { symbol: 'PCAR', name: 'Paccar', industry: 'Motor Vehicles' },
    { symbol: 'PLTR', name: 'Palantir Technologies', industry: 'Software' },
    {
        symbol: 'PANW',
        name: 'Palo Alto Networks',
        industry: 'Computer Peripheral Equipment',
    },
    {
        symbol: 'PAYX',
        name: 'Paychex',
        industry: 'Diversified Commercial Services',
    },
    {
        symbol: 'PYPL',
        name: 'PayPal',
        industry: 'Diversified Commercial Services',
    },
    { symbol: 'PDD', name: 'PDD Holdings', industry: 'EDP Services' },
    { symbol: 'PEP', name: 'PepsiCo', industry: 'Soft Drinks' },
    { symbol: 'QCOM', name: 'Qualcomm', industry: 'Semiconductors' },
    {
        symbol: 'REGN',
        name: 'Regeneron Pharmaceuticals',
        industry: 'Biotechnology',
    },
    { symbol: 'RKLB', name: 'Rocket Lab', industry: 'Aerospace' },
    { symbol: 'ROP', name: 'Roper Technologies', industry: 'Software' },
    {
        symbol: 'ROST',
        name: 'Ross Stores',
        industry: 'Clothing/Shoe/Accessory Stores',
    },
    { symbol: 'SNDK', name: 'Sandisk', industry: 'Electronic Components' },
    {
        symbol: 'STX',
        name: 'Seagate Technology',
        industry: 'Electronic Components',
    },
    { symbol: 'SHOP', name: 'Shopify', industry: 'Software' },
    { symbol: 'SPCX', name: 'SpaceX', industry: 'Telecommunications Services' },
    { symbol: 'SBUX', name: 'Starbucks', industry: 'Restaurants' },
    { symbol: 'SNPS', name: 'Synopsys', industry: 'Software' },
    {
        symbol: 'TMUS',
        name: 'T-Mobile US',
        industry: 'Telecommunications Services',
    },
    {
        symbol: 'TTWO',
        name: 'Take-Two Interactive',
        industry: 'Miscellaneous Amusement & Recreation Services',
    },
    { symbol: 'TER', name: 'Teradyne', industry: 'Semiconductors' },
    {
        symbol: 'TSLA',
        name: 'Tesla, Inc.',
        industry: 'Automobiles & Parts',
        country: 'US',
        ipo: '2010-06-29',
        weburl: 'https://www.tesla.com/',
        sharesInMillions: 3210,
        previousClose: 251.7,
        changePercent: -1.87,
    },
    { symbol: 'TXN', name: 'Texas Instruments', industry: 'Semiconductors' },
    { symbol: 'TRI', name: 'Thomson Reuters', industry: 'Software' },
    {
        symbol: 'VRTX',
        name: 'Vertex Pharmaceuticals',
        industry: 'Biotechnology',
    },
    {
        symbol: 'WMT',
        name: 'Walmart',
        industry: 'Department/Specialty Retail Stores',
    },
    {
        symbol: 'WDC',
        name: 'Western Digital',
        industry: 'Electronic Components',
    },
    { symbol: 'WDAY', name: 'Workday, Inc.', industry: 'Software' },
    {
        symbol: 'XEL',
        name: 'Xcel Energy',
        industry: 'Conventional Electricity',
    },
];

const round2 = (value: number) => Math.round(value * 100) / 100;

export const hashSymbol = (symbol: string) =>
    [...symbol].reduce(
        (acc, char) => (acc * 31 + char.charCodeAt(0)) % 9973,
        7,
    );

/** 가격/주식수/등락률이 없는 종목은 티커 해시로 고정된 샘플 값을 채웁니다. */
export const resolveCompany = (company: DemoCompany): ResolvedDemoCompany => {
    const hash = hashSymbol(company.symbol);
    return {
        ...company,
        sharesInMillions: company.sharesInMillions ?? 200 + (hash % 4800),
        previousClose: company.previousClose ?? 20 + (hash % 580),
        changePercent: company.changePercent ?? ((hash % 600) - 300) / 100,
    };
};

export const findDemoCompany = (symbol: string): ResolvedDemoCompany => {
    const upper = symbol.toUpperCase();
    const company = DEMO_COMPANIES.find((item) => item.symbol === upper);
    // 목록에 없는 종목(예: 실제 모드에서 추가한 관심 종목)도 화면이 깨지지 않도록 샘플을 만듭니다.
    return resolveCompany(
        company ?? { symbol: upper, name: `${upper} (데모)`, industry: '-' },
    );
};

export const buildQuote = (company: ResolvedDemoCompany): QuoteData => {
    const { previousClose, changePercent } = company;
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

export const buildProfile = (
    company: ResolvedDemoCompany,
): CompanyProfileData => ({
    country: company.country ?? '--',
    currency: 'USD',
    exchange: 'NASDAQ (데모)',
    ipo: company.ipo ?? '--',
    marketCapitalization: round2(
        company.sharesInMillions * company.previousClose,
    ),
    name: company.name,
    phone: '--',
    shareOutstanding: company.sharesInMillions,
    ticker: company.symbol,
    weburl: company.weburl ?? '',
    logo: '',
    finnhubIndustry: company.industry,
});
