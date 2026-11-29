import { useCallback, useEffect, useState } from 'react';

/**
 * value가 delay(ms) 동안 바뀌지 않으면 그 값을 반환합니다.
 * flush()를 호출하면 기다리지 않고 즉시 반영합니다.
 */
export const useDebouncedValue = <T>(value: T, delay: number) => {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => setDebounced(value), delay);
        return () => window.clearTimeout(timeoutId);
    }, [value, delay]);

    const flush = useCallback(() => setDebounced(value), [value]);

    return [debounced, flush] as const;
};
