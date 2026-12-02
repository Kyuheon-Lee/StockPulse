import { create } from 'zustand';

type ApiKeyStatusState = {
    /** Finnhub가 401/403을 돌려줘 .env의 키가 잘못된 것으로 판단된 상태 */
    isInvalid: boolean;
    markInvalid: () => void;
};

export const useApiKeyStatusStore = create<ApiKeyStatusState>()((set) => ({
    isInvalid: false,
    markInvalid: () => set({ isInvalid: true }),
}));
