import type { PricePoint } from '../types/chart';
import type { QuoteData } from '../types/finnhub';
import {
    formatMinute,
    getEasternClock,
    SESSION_CLOSE_MINUTE,
    SESSION_OPEN_MINUTE,
} from '../utils/marketTime';
import { hashSymbol } from './demoData';

const STEP_MINUTES = 5;
const WINDOW_MINUTES = SESSION_CLOSE_MINUTE - SESSION_OPEN_MINUTE; // 390분
const MINUTES_PER_DAY = 24 * 60;

/** 시드가 같으면 항상 같은 난수열을 만드는 간단한 PRNG (mulberry32) */
const createRandom = (seed: number) => {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

const round2 = (value: number) => Math.round(value * 100) / 100;

/**
 * 데모용 가격 흐름(5분 간격)을 만듭니다.
 * - 정규장 길이(6시간 30분)만큼, 지금 시각에서 거꾸로 거슬러 올라간 구간을 그립니다.
 *   장 시간과 무관하게 항상 '지금'으로 끝나므로 데모 실시간 체결이 자연스럽게 이어집니다.
 * - 시가(o)에서 시작해 현재가(c)로 끝나는 랜덤 경로이며, 고가(h)·저가(l) 범위를 벗어나지 않습니다.
 * - 같은 종목·같은 날짜에는 항상 같은 모양이 나옵니다.
 */
export const buildDemoSession = (
    symbol: string,
    quote: QuoteData,
    now: Date,
): PricePoint[] => {
    const { minutes, dateKey } = getEasternClock(now);
    const endMinute = minutes - (minutes % STEP_MINUTES);
    const count = WINDOW_MINUTES / STEP_MINUTES + 1;
    const labelAt = (i: number) =>
        formatMinute(
            (endMinute - (count - 1 - i) * STEP_MINUTES + MINUTES_PER_DAY) %
                MINUTES_PER_DAY,
        );

    const random = createRandom(hashSymbol(`${symbol}:${dateKey}`));
    const walk = [0];
    for (let i = 1; i < count; i += 1) {
        // 두 균등난수의 합으로 0 주변에 몰린 변화량을 만듭니다.
        walk.push(walk[i - 1] + (random() + random() - 1));
    }

    const range = Math.max(quote.h - quote.l, quote.c * 0.004);
    const last = walk[count - 1];
    const drifts = walk.map(
        (_, i) => quote.o + (quote.c - quote.o) * (i / (count - 1)),
    );
    // 양 끝을 0으로 고정한 흔들림 (브라운 다리 형태)
    const noises = walk.map(
        (value, i) => ((value - last * (i / (count - 1))) * range) / 6,
    );

    // 고가·저가를 넘지 않도록 흔들림 크기를 줄입니다.
    // (값을 잘라내면 고가/저가에 붙은 평평한 구간이 생겨 부자연스럽습니다.)
    let fit = 1;
    noises.forEach((noise, i) => {
        if (noise > 0 && drifts[i] + noise > quote.h) {
            fit = Math.min(fit, Math.max(0, quote.h - drifts[i]) / noise);
        } else if (noise < 0 && drifts[i] + noise < quote.l) {
            fit = Math.min(fit, Math.max(0, drifts[i] - quote.l) / -noise);
        }
    });

    return walk.map((_, i) => ({
        label: labelAt(i),
        price: round2(drifts[i] + noises[i] * fit),
    }));
};
