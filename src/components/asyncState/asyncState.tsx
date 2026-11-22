import type { ReactNode } from 'react';
import styles from './asyncState.module.scss';

type AsyncStateProps = {
    isLoading: boolean;
    isError: boolean;
    isEmpty: boolean;
    loadingText: string;
    errorText: string;
    emptyText: string;
    /** 기본 상태 박스 스타일 대신 사용할 클래스 */
    className?: string;
    children: ReactNode;
};

/** 에러 → 로딩 → 빈 상태 순으로 안내 문구를 보여주고, 데이터가 있으면 children을 렌더링합니다. */
function AsyncState({
    isLoading,
    isError,
    isEmpty,
    loadingText,
    errorText,
    emptyText,
    className,
    children,
}: AsyncStateProps) {
    const message = isError
        ? errorText
        : isLoading
          ? loadingText
          : isEmpty
            ? emptyText
            : null;

    if (message === null) {
        return <>{children}</>;
    }

    return <div className={className ?? styles.state}>{message}</div>;
}

export default AsyncState;
