import { describe, expect, it } from 'vitest';
import type { InternalAxiosRequestConfig } from 'axios';
import {
    getDemoMarketStatus,
    getDemoProfile,
    getDemoQuote,
    handleDemoRequest,
    searchDemoSymbols,
} from './demoAdapter';
import { DEMO_COMPANIES } from './demoData';

const request = (url: string, params: Record<string, string>) =>
    handleDemoRequest({ url, params } as InternalAxiosRequestConfig);

describe('데모 종목 구성', () => {
    it('Nasdaq-100 101개 증권을 중복 없이 포함한다', () => {
        const symbols = DEMO_COMPANIES.map((company) => company.symbol);
        expect(symbols).toHaveLength(101);
        expect(new Set(symbols).size).toBe(101);
    });

    it('모든 종목이 유효한 시세를 가진다', () => {
        for (const { symbol } of DEMO_COMPANIES) {
            const quote = getDemoQuote(symbol);
            expect(quote.c).toBeGreaterThan(0);
            expect(quote.c).toBeCloseTo(quote.pc + quote.d, 2);
        }
    });
});

describe('데모 시세/프로필', () => {
    it('샘플 종목은 등락 값이 기준가와 일관된다', () => {
        const quote = getDemoQuote('aapl');
        expect(quote.c).toBeCloseTo(quote.pc + quote.d, 2);
    });

    it('샘플에 없는 종목도 심볼 기준으로 항상 같은 값을 만든다', () => {
        const first = getDemoQuote('ZZZZ');
        const second = getDemoQuote('ZZZZ');
        expect(second.c).toBe(first.c);
        expect(first.c).toBeGreaterThan(0);
        expect(getDemoProfile('ZZZZ').name).toBe('ZZZZ (데모)');
    });
});

describe('searchDemoSymbols', () => {
    it('티커와 회사명으로 검색한다 (대소문자 무시)', () => {
        expect(searchDemoSymbols('nvd').result.map((r) => r.symbol)).toEqual([
            'NVDA',
        ]);
        expect(
            searchDemoSymbols('platforms').result.map((r) => r.symbol),
        ).toEqual(['META']);
    });
});

describe('getDemoMarketStatus (미국 동부 시간 기준)', () => {
    it('평일 정규장 시간에는 개장', () => {
        // 2026-12-02(수) 10:00 EST = 15:00 UTC
        const status = getDemoMarketStatus(new Date('2026-12-02T15:00:00Z'));
        expect(status.isOpen).toBe(true);
    });

    it('평일 오전 4시~9시30분은 프리마켓', () => {
        const status = getDemoMarketStatus(new Date('2026-12-02T12:00:00Z'));
        expect(status).toMatchObject({ isOpen: false, session: 'pre-market' });
    });

    it('주말은 휴장', () => {
        const status = getDemoMarketStatus(new Date('2026-12-05T15:00:00Z'));
        expect(status).toMatchObject({ isOpen: false, session: 'closed' });
    });
});

describe('handleDemoRequest', () => {
    it('실제 API와 같은 경로/파라미터로 응답한다', async () => {
        const response = await request('/quote', { symbol: 'MSFT' });
        expect(response.status).toBe(200);
        expect(response.data).toEqual(getDemoQuote('MSFT'));
    });

    it('지원하지 않는 경로는 에러를 던진다', async () => {
        await expect(request('/unknown', {})).rejects.toThrow(
            '지원하지 않는 요청',
        );
    });
});
