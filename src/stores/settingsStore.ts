import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SettingsState = {
    finnhubApiKey: string;
    setFinnhubApiKey: (key: string) => void;
    clearFinnhubApiKey: () => void;
};

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            finnhubApiKey: '',
            setFinnhubApiKey: (key) => set({ finnhubApiKey: key.trim() }),
            clearFinnhubApiKey: () => set({ finnhubApiKey: '' }),
        }),
        { name: 'stock-pulse-settings' },
    ),
);

/** 저장된 키를 우선 사용하고, 없으면 빌드 환경변수 키로 대체합니다. */
export const resolveFinnhubToken = (storedKey?: string): string =>
    storedKey?.trim() || import.meta.env.VITE_FINNHUB_API_KEY || '';

export const getFinnhubToken = (): string =>
    resolveFinnhubToken(useSettingsStore.getState().finnhubApiKey);

export const useFinnhubToken = (): string =>
    resolveFinnhubToken(useSettingsStore((state) => state.finnhubApiKey));

/** API 키가 없으면 샘플 데이터로 동작하는 데모 모드입니다. */
export const useIsDemoMode = (): boolean => useFinnhubToken() === '';
