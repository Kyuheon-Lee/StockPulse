import { QueryCache, QueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useApiKeyStatusStore } from '../stores/apiKeyStatusStore';

const MAX_RETRIES = 2;

/**
 * 4xx 응답(잘못된 키 401/403, 요청 한도 초과 429 등)은 재시도해도 결과가 같고
 * Finnhub 무료 플랜의 분당 호출 한도만 소모하므로 재시도하지 않습니다.
 */
const isAuthError = (error: unknown) => {
    const status = isAxiosError(error) ? error.response?.status : undefined;
    return status === 401 || status === 403;
};

const shouldRetry = (failureCount: number, error: unknown) => {
    if (isAxiosError(error)) {
        const status = error.response?.status;
        if (status !== undefined && status >= 400 && status < 500) {
            return false;
        }
    }
    return failureCount < MAX_RETRIES;
};

export const createQueryClient = () =>
    new QueryClient({
        // 인증 실패는 화면 상단 배너로 알려 .env 키를 확인하도록 안내합니다.
        queryCache: new QueryCache({
            onError: (error) => {
                if (isAuthError(error)) {
                    useApiKeyStatusStore.getState().markInvalid();
                }
            },
        }),
        defaultOptions: {
            queries: {
                retry: shouldRetry,
                staleTime: 30 * 1000,
            },
        },
    });
