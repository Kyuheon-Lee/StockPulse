const TICK_INTERVAL_MS = 2000;
/** 틱마다 최대 ±0.15% 움직입니다. */
const MAX_TICK_RATIO = 0.0015;

/**
 * 데모 모드용 가짜 체결가 스트림입니다.
 * 기준가에서 시작해 작은 폭으로 랜덤하게 움직이는 가격을 주기적으로 전달합니다.
 * 반환값은 구독 해제 함수입니다.
 */
export const subscribeDemoTrades = (
    basePrice: number,
    onTrade: (price: number, time: number) => void,
): (() => void) => {
    let price = basePrice;

    const intervalId = window.setInterval(() => {
        const ratio = (Math.random() * 2 - 1) * MAX_TICK_RATIO;
        price = Math.round(price * (1 + ratio) * 100) / 100;
        onTrade(price, Date.now());
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
};
