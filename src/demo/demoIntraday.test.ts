import { describe, expect, it } from 'vitest';
import { buildDemoSession } from './demoIntraday';
import type { QuoteData } from '../types/finnhub';

const quote: QuoteData = {
    c: 105,
    d: 5,
    dp: 5,
    h: 107,
    l: 98,
    o: 100,
    pc: 100,
    t: 0,
};

// 2026-12-02(수) 기준. EST = UTC-5
const DURING_SESSION = new Date('2026-12-02T16:00:00Z'); // 11:00 ET
const AFTER_CLOSE = new Date('2026-12-02T23:00:00Z'); // 18:00 ET

describe('buildDemoSession', () => {
    it('시가에서 시작해 현재가로 끝난다', () => {
        const points = buildDemoSession('AAPL', quote, AFTER_CLOSE);
        expect(points[0].price).toBe(quote.o);
        expect(points.at(-1)?.price).toBe(quote.c);
    });

    it('모든 점이 고가·저가 범위 안에 있다', () => {
        for (const point of buildDemoSession('NVDA', quote, AFTER_CLOSE)) {
            expect(point.price).toBeGreaterThanOrEqual(quote.l);
            expect(point.price).toBeLessThanOrEqual(quote.h);
        }
    });

    it('지금 시각에서 6시간 30분 전까지를 5분 간격으로 그린다', () => {
        const points = buildDemoSession('AAPL', quote, DURING_SESSION);
        expect(points).toHaveLength(79);
        expect(points[0].label).toBe('04:30');
        expect(points.at(-1)?.label).toBe('11:00');
    });

    it('자정을 넘어가는 구간도 올바른 시각으로 표시한다', () => {
        // 02:07 ET → 5분 단위로 내린 02:05에서 끝나고, 전날 19:35에서 시작
        const points = buildDemoSession(
            'AAPL',
            quote,
            new Date('2026-12-02T07:07:00Z'),
        );
        expect(points[0].label).toBe('19:35');
        expect(points.at(-1)?.label).toBe('02:05');
    });

    it('같은 종목·같은 날에는 항상 같은 모양이다', () => {
        expect(buildDemoSession('TSLA', quote, AFTER_CLOSE)).toEqual(
            buildDemoSession('TSLA', quote, AFTER_CLOSE),
        );
        expect(buildDemoSession('TSLA', quote, AFTER_CLOSE)).not.toEqual(
            buildDemoSession('MSFT', quote, AFTER_CLOSE),
        );
    });
});
