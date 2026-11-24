import type { Position } from '../../stores/stockStore';

export type HoldingRow = {
    symbol: string;
    quantity: number;
    averagePrice: number;
    realizedPnL: number;
    currentPrice?: number;
    cost: number;
    marketValue?: number;
    /** 실현 + 평가 손익 (현재가가 없으면 undefined) */
    totalPnL?: number;
    totalPnLPercent?: number;
};

export type PortfolioTotals = {
    cost: number;
    marketValue: number;
    totalPnL: number;
    totalPnLPercent?: number;
    /** 현재가를 하나라도 받아왔는지 여부 */
    hasMarketValue: boolean;
};

export const buildHoldingRows = (
    positions: Record<string, Position>,
    currentPrices: Record<string, number | undefined>,
): HoldingRow[] =>
    Object.values(positions).map((position) => {
        const currentPrice = currentPrices[position.symbol];
        const cost = position.averagePrice * position.quantity;
        const marketValue =
            currentPrice !== undefined
                ? currentPrice * position.quantity
                : undefined;
        const totalPnL =
            marketValue !== undefined
                ? marketValue - cost + position.realizedPnL
                : undefined;
        const totalPnLPercent =
            totalPnL !== undefined && cost > 0
                ? (totalPnL / cost) * 100
                : undefined;

        return {
            symbol: position.symbol,
            quantity: position.quantity,
            averagePrice: position.averagePrice,
            realizedPnL: position.realizedPnL,
            currentPrice,
            cost,
            marketValue,
            totalPnL,
            totalPnLPercent,
        };
    });

export const summarizeHoldings = (
    rows: HoldingRow[],
    closedRealizedPnL: number,
): PortfolioTotals => {
    let cost = 0;
    let marketValue = 0;
    let unrealized = 0;
    let realized = closedRealizedPnL;
    let hasMarketValue = false;

    for (const row of rows) {
        cost += row.cost;
        realized += row.realizedPnL;
        if (row.marketValue !== undefined) {
            marketValue += row.marketValue;
            unrealized += row.marketValue - row.cost;
            hasMarketValue = true;
        }
    }

    const totalPnL = realized + unrealized;

    return {
        cost,
        marketValue,
        totalPnL,
        totalPnLPercent: cost > 0 ? (totalPnL / cost) * 100 : undefined,
        hasMarketValue,
    };
};
