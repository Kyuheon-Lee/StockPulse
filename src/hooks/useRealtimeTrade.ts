import { useEffect, useState } from 'react';
import { subscribeDemoTrades } from '../demo/demoTrades';

export type TradeTick = {
    symbol: string;
    price: number;
    time: number;
};

/**
 * 종목의 실시간 체결가를 구독합니다.
 * - 키가 있으면 Finnhub WebSocket을 사용합니다.
 * - 키가 없으면(데모 모드) demoBasePrice를 기준으로 가짜 체결가를 만듭니다.
 * 다른 종목의 체결가가 남아 보이지 않도록 현재 symbol의 체결만 반환합니다.
 */
export const useRealtimeTrade = (
    symbol: string,
    token: string,
    demoBasePrice?: number,
): TradeTick | null => {
    const [trade, setTrade] = useState<TradeTick | null>(null);

    useEffect(() => {
        if (!symbol) {
            return;
        }

        if (!token) {
            if (demoBasePrice === undefined) {
                return;
            }
            return subscribeDemoTrades(demoBasePrice, (price, time) =>
                setTrade({ symbol, price, time }),
            );
        }

        const ws = new WebSocket(
            `wss://ws.finnhub.io?token=${encodeURIComponent(token)}`,
        );

        const handleOpen = () => {
            ws.send(JSON.stringify({ type: 'subscribe', symbol }));
        };

        const handleMessage = (event: MessageEvent) => {
            try {
                const payload = JSON.parse(event.data);
                if (payload.type !== 'trade' || !payload.data?.length) {
                    return;
                }
                const latest = payload.data[payload.data.length - 1];
                setTrade({ symbol, price: latest.p, time: latest.t });
            } catch {
                // 잘못된 메시지는 무시합니다.
            }
        };

        ws.addEventListener('open', handleOpen);
        ws.addEventListener('message', handleMessage);

        return () => {
            ws.removeEventListener('open', handleOpen);
            ws.removeEventListener('message', handleMessage);
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ type: 'unsubscribe', symbol }));
            }
            ws.close();
        };
    }, [symbol, token, demoBasePrice]);

    return trade?.symbol === symbol ? trade : null;
};
