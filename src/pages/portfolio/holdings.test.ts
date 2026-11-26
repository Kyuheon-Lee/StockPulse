import { describe, expect, it } from 'vitest';
import { buildHoldingRows, summarizeHoldings } from './holdings';

const positions = {
    AAPL: { symbol: 'AAPL', quantity: 10, averagePrice: 180, realizedPnL: 5 },
    MSFT: { symbol: 'MSFT', quantity: 2, averagePrice: 420, realizedPnL: 0 },
};

describe('buildHoldingRows', () => {
    it('현재가로 평가금액과 실현+평가 손익을 계산한다', () => {
        const [aapl] = buildHoldingRows(positions, { AAPL: 190.5 });

        expect(aapl.cost).toBe(1800);
        expect(aapl.marketValue).toBe(1905);
        expect(aapl.totalPnL).toBe(110); // 평가 105 + 실현 5
        expect(aapl.totalPnLPercent).toBeCloseTo(6.11, 2);
    });

    it('현재가가 없으면 평가 관련 값은 undefined다', () => {
        const rows = buildHoldingRows(positions, {});
        const msft = rows.find((row) => row.symbol === 'MSFT');

        expect(msft?.marketValue).toBeUndefined();
        expect(msft?.totalPnL).toBeUndefined();
    });
});

describe('summarizeHoldings', () => {
    it('청산 포지션의 실현손익까지 총 손익에 포함한다', () => {
        const rows = buildHoldingRows(positions, { AAPL: 190.5, MSFT: 410 });
        const totals = summarizeHoldings(rows, 50);

        expect(totals.cost).toBe(2640);
        expect(totals.marketValue).toBe(2725);
        // 평가손익 (105 - 20) + 보유 실현 5 + 청산 실현 50
        expect(totals.totalPnL).toBe(140);
        expect(totals.hasMarketValue).toBe(true);
    });

    it('현재가가 하나도 없으면 hasMarketValue는 false다', () => {
        const totals = summarizeHoldings(buildHoldingRows(positions, {}), 0);
        expect(totals.hasMarketValue).toBe(false);
    });
});
