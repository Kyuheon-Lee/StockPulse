import { useEffect, useState } from 'react';
import { subscribeDemoTrades } from '../demo/demoTrades';

export type TradeTick = {
    symbol: string;
    price: number;
    time: number;
};

type RealtimeState = {
    symbol: string;
    ticks: TradeTick[];
};

export type RealtimeTrade = {
    /** 가장 최근 체결 (아직 없으면 null) */
    trade: TradeTick | null;
    /** 구독을 시작한 뒤 받은 체결 (차트용, 최대 MAX_TICKS개) */
    history: TradeTick[];
};

const MAX_TICKS = 300;
const EMPTY_HISTORY: TradeTick[] = [];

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
): RealtimeTrade => {
    const [state, setState] = useState<RealtimeState | null>(null);

    useEffect(() => {
        if (!symbol) {
            return;
        }

        // 종목이 바뀌면 이전 종목의 체결은 버리고 새로 쌓습니다.
        const pushTick = (price: number, time: number) =>
            setState((prev) => {
                const tick = { symbol, price, time };
                const ticks =
                    prev?.symbol === symbol
                        ? [...prev.ticks, tick].slice(-MAX_TICKS)
                        : [tick];
                return { symbol, ticks };
            });

        if (!token) {
            if (demoBasePrice === undefined) {
                return;
            }
            return subscribeDemoTrades(demoBasePrice, pushTick);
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
                pushTick(latest.p, latest.t);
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

    const history = state?.symbol === symbol ? state.ticks : EMPTY_HISTORY;
    return { trade: history.at(-1) ?? null, history };
};
