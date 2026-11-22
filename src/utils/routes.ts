export const getDashboardPath = (symbol: string) =>
    `/dashboard?symbol=${encodeURIComponent(symbol)}`;
