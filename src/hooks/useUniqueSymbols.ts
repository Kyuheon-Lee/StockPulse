import { useMemo } from 'react';

/**
 * 중복/빈 값을 제거한 심볼 배열을 반환합니다.
 * 호출부에서 매 렌더 새 배열을 넘겨도 내용이 같으면 같은 참조를 유지합니다.
 */
export const useUniqueSymbols = (symbols: string[]): string[] => {
    const key = symbols.join(',');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 내용(key) 기준으로만 갱신
    return useMemo(() => Array.from(new Set(symbols)).filter(Boolean), [key]);
};
