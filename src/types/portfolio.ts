export type TradeSide = 'buy' | 'sell';

export type Trade = {
    id: string;
    symbol: string;
    side: TradeSide;
    price: number;
    quantity: number;
    timestamp: number;
};

export type Position = {
    symbol: string;
    quantity: number;
    averagePrice: number;
    realizedPnL: number;
};
