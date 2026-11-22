import type { ReactNode } from 'react';
import styles from './badge.module.scss';

function Badge({ children }: { children: ReactNode }) {
    return <span className={styles.badge}>{children}</span>;
}

export default Badge;
