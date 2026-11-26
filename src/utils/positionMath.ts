import type { Position } from '../types/portfolio';

/** 매수 후 포지션: 수량을 더하고 평균 단가를 가중 평균으로 갱신합니다. */
export const applyBuy = (
    current: Position | undefined,
    symbol: string,
    price: number,
    quantity: number,
): Position => {
    const currentQty = current?.quantity ?? 0;
    const newQty = currentQty + quantity;
    const averagePrice =
        current && currentQty > 0
            ? (current.averagePrice * currentQty + price * quantity) / newQty
            : price;

    return {
        symbol,
        quantity: newQty,
        averagePrice,
        realizedPnL: current?.realizedPnL ?? 0,
    };
};

/**
 * 매도 후 포지션: (매도가 - 평균 단가) × 수량만큼 실현손익을 더합니다.
 * 전량 매도하면 quantity 0, averagePrice 0인 포지션을 반환합니다.
 */
export const applySell = (
    current: Position,
    price: number,
    quantity: number,
): Position => {
    const remainingQty = current.quantity - quantity;

    return {
        symbol: current.symbol,
        quantity: remainingQty,
        averagePrice: remainingQty > 0 ? current.averagePrice : 0,
        realizedPnL:
            current.realizedPnL + (price - current.averagePrice) * quantity,
    };
};

export const isValidOrder = (price: number, quantity: number) =>
    Number.isFinite(price) &&
    price > 0 &&
    Number.isInteger(quantity) &&
    quantity > 0;
