import { describe, expect, it } from 'vitest';
import { applyBuy, applySell, isValidOrder } from './positionMath';

describe('applyBuy', () => {
    it('첫 매수는 매수가가 평균 단가가 된다', () => {
        expect(applyBuy(undefined, 'AAPL', 100, 10)).toEqual({
            symbol: 'AAPL',
            quantity: 10,
            averagePrice: 100,
            realizedPnL: 0,
        });
    });

    it('추가 매수는 가중 평균 단가를 계산하고 실현손익을 유지한다', () => {
        const current = {
            symbol: 'AAPL',
            quantity: 10,
            averagePrice: 100,
            realizedPnL: 5,
        };
        expect(applyBuy(current, 'AAPL', 130, 5)).toEqual({
            symbol: 'AAPL',
            quantity: 15,
            averagePrice: 110,
            realizedPnL: 5,
        });
    });
});

describe('applySell', () => {
    const current = {
        symbol: 'AAPL',
        quantity: 10,
        averagePrice: 100,
        realizedPnL: 0,
    };

    it('일부 매도는 평균 단가를 유지하고 실현손익을 더한다', () => {
        expect(applySell(current, 120, 4)).toEqual({
            symbol: 'AAPL',
            quantity: 6,
            averagePrice: 100,
            realizedPnL: 80,
        });
    });

    it('전량 매도는 수량과 평균 단가가 0이 된다', () => {
        expect(applySell(current, 90, 10)).toEqual({
            symbol: 'AAPL',
            quantity: 0,
            averagePrice: 0,
            realizedPnL: -100,
        });
    });
});

describe('isValidOrder', () => {
    it('양수 가격과 양의 정수 수량만 허용한다', () => {
        expect(isValidOrder(10, 1)).toBe(true);
        expect(isValidOrder(0, 1)).toBe(false);
        expect(isValidOrder(10, 0)).toBe(false);
        expect(isValidOrder(10, 1.5)).toBe(false);
        expect(isValidOrder(Number.NaN, 1)).toBe(false);
    });
});
