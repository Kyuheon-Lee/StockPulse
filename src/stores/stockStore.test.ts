import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useStockStore } from './stockStore';

// persist 미들웨어가 쓰는 localStorage를 메모리 구현으로 대체합니다.
// (Node 환경에는 브라우저 localStorage가 없으므로 store import 전에 주입)
vi.hoisted(() => {
    const store = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: {
            getItem: (key: string) => store.get(key) ?? null,
            setItem: (key: string, value: string) => store.set(key, value),
            removeItem: (key: string) => store.delete(key),
            clear: () => store.clear(),
        },
    });
});

const initialState = useStockStore.getState();

describe('stockStore', () => {
    beforeEach(() => {
        useStockStore.setState(initialState, true);
    });

    it('toggleWatchlist는 대문자로 정규화해 추가/제거한다', () => {
        const { toggleWatchlist } = useStockStore.getState();

        toggleWatchlist(' aapl ');
        expect(useStockStore.getState().watchlist).toEqual(['AAPL']);

        toggleWatchlist('AAPL');
        expect(useStockStore.getState().watchlist).toEqual([]);
    });

    it('매수하면 포지션과 거래 내역이 생긴다', () => {
        expect(useStockStore.getState().buyStock('aapl', 100, 10)).toBe(true);

        const state = useStockStore.getState();
        expect(state.positions.AAPL.quantity).toBe(10);
        expect(state.trades).toHaveLength(1);
        expect(state.trades[0]).toMatchObject({
            symbol: 'AAPL',
            side: 'buy',
        });
    });

    it('잘못된 주문(소수 수량, 보유량 초과 매도)은 거부한다', () => {
        const { buyStock, sellStock } = useStockStore.getState();

        expect(buyStock('AAPL', 100, 1.5)).toBe(false);
        expect(sellStock('AAPL', 100, 1)).toBe(false);

        buyStock('AAPL', 100, 2);
        expect(sellStock('AAPL', 100, 3)).toBe(false);
        expect(useStockStore.getState().trades).toHaveLength(1);
    });

    it('전량 매도 시 포지션은 제거되고 실현손익은 보존된다', () => {
        const { buyStock, sellStock } = useStockStore.getState();

        buyStock('AAPL', 100, 10);
        sellStock('AAPL', 120, 4); // +80
        sellStock('AAPL', 90, 6); // -60

        const state = useStockStore.getState();
        expect(state.positions.AAPL).toBeUndefined();
        expect(state.closedRealizedPnL).toBe(20);
        expect(state.trades).toHaveLength(3);
    });
});
