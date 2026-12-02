/**
 * Finnhub API 키는 .env.local의 VITE_FINNHUB_API_KEY로만 설정합니다.
 * Vite가 빌드(개발 서버 시작) 시점에 값을 넣으므로, 키를 바꾸면 개발 서버를 다시 시작해야 합니다.
 */
export const FINNHUB_API_KEY = (
    import.meta.env.VITE_FINNHUB_API_KEY ?? ''
).trim();

/** 키가 없으면 샘플 데이터로 동작하는 데모 모드입니다. */
export const IS_DEMO_MODE = FINNHUB_API_KEY === '';
