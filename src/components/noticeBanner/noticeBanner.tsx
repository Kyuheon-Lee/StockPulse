import type { ReactNode } from 'react';
import styles from './noticeBanner.module.scss';

type NoticeBannerProps = {
    label: string;
    tone?: 'info' | 'error';
    children: ReactNode;
};

/** 페이지 상단에 앱 상태(데모 모드, 키 오류 등)를 알리는 띠 */
function NoticeBanner({ label, tone = 'info', children }: NoticeBannerProps) {
    return (
        <div
            className={`${styles.banner} ${tone === 'error' ? styles.error : ''}`}
            role={tone === 'error' ? 'alert' : 'status'}
        >
            <span className={styles.label}>{label}</span>
            <p>{children}</p>
        </div>
    );
}

export default NoticeBanner;
