import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Position, Trade, TradeSide } from '../types/portfolio';
import { applyBuy, applySell, isValidOrder } from '../utils/positionMath';

interface StockState {
    watchlist: string[]; // 티커 배열
    positions: Record<string, Position>;
    trades: Trade[];
    /** 전량 매도로 정리된 포지션들의 누적 실현손익 */
    closedRealizedPnL: number;
    toggleWatchlist: (ticker: string) => void;
    buyStock: (ticker: string, price: number, quantity: number) => boolean;
    sellStock: (ticker: string, price: number, quantity: number) => boolean;
}

type PersistedStockState = Pick<
    StockState,
    'watchlist' | 'positions' | 'trades' | 'closedRealizedPnL'
>;

const MAX_TRADES = 200;
const STORE_VERSION = 1;

const normalizeSymbol = (ticker: string) => ticker.trim().toUpperCase();

const createTrade = (
    side: TradeSide,
    symbol: string,
    price: number,
    quantity: number,
): Trade => ({
    id: crypto.randomUUID(),
    symbol,
    side,
    price,
    quantity,
    timestamp: Date.now(),
});

const prependTrade = (trades: Trade[], trade: Trade) =>
    [trade, ...trades].slice(0, MAX_TRADES);

export const useStockStore = create<StockState>()(
    persist(
        (set, get) => ({
            watchlist: [],
            positions: {},
            trades: [],
            closedRealizedPnL: 0,
            toggleWatchlist: (ticker) => {
                const symbol = normalizeSymbol(ticker);
                set((state) => ({
                    watchlist: state.watchlist.includes(symbol)
                        ? state.watchlist.filter((item) => item !== symbol)
                        : [...state.watchlist, symbol],
                }));
            },
            buyStock: (ticker, price, quantity) => {
                const symbol = normalizeSymbol(ticker);
                if (!symbol || !isValidOrder(price, quantity)) {
                    return false;
                }

                set((state) => ({
                    positions: {
                        ...state.positions,
                        [symbol]: applyBuy(
                            state.positions[symbol],
                            symbol,
                            price,
                            quantity,
                        ),
                    },
                    trades: prependTrade(
                        state.trades,
                        createTrade('buy', symbol, price, quantity),
                    ),
                }));
                return true;
            },
            sellStock: (ticker, price, quantity) => {
                const symbol = normalizeSymbol(ticker);
                const current = get().positions[symbol];
                if (
                    !symbol ||
                    !isValidOrder(price, quantity) ||
                    !current ||
                    current.quantity < quantity
                ) {
                    return false;
                }

                set((state) => {
                    const updated = applySell(
                        state.positions[symbol],
                        price,
                        quantity,
                    );
                    const otherPositions = { ...state.positions };
                    delete otherPositions[symbol];
                    const isClosed = updated.quantity === 0;

                    return {
                        // 전량 매도 시 포지션은 제거하되 실현손익은 누적해 보존합니다.
                        positions: isClosed
                            ? otherPositions
                            : { ...otherPositions, [symbol]: updated },
                        closedRealizedPnL: isClosed
                            ? state.closedRealizedPnL + updated.realizedPnL
                            : state.closedRealizedPnL,
                        trades: prependTrade(
                            state.trades,
                            createTrade('sell', symbol, price, quantity),
                        ),
                    };
                });
                return true;
            },
        }),
        {
            // 초기에 관심 목록만 저장하던 시절의 키 이름이지만, 기존 사용자 데이터를 위해 유지합니다.
            name: 'stock-pulse-watchlist',
            version: STORE_VERSION,
            migrate: (persisted, version) => {
                const state = persisted as Partial<PersistedStockState>;
                if (version < 1) {
                    // v0 → v1: 청산 포지션의 실현손익 필드 추가 (이미 있으면 유지)
                    return {
                        ...state,
                        closedRealizedPnL: state.closedRealizedPnL ?? 0,
                    };
                }
                return state;
            },
        },
    ),
);
