import { NavLink } from 'react-router-dom';
import { TABS } from '../../constants/tabs';
import { useMarketStatus } from '../../hooks/useMarketStatus';
import styles from './categoryTabs.module.scss';

function CategoryTabs() {
    const marketStatus = useMarketStatus();
    const marketStatusBadge = getMarketStatusBadge(marketStatus);

    return (
        <nav className={styles.tabs}>
            {TABS.map((tab) => (
                <NavLink
                    key={tab.key}
                    to={tab.path}
                    end={tab.path === '/'}
                    className={({ isActive }) =>
                        `${styles.tab} ${isActive ? styles.active : ''}`
                    }
                >
                    {tab.label}
                </NavLink>
            ))}
            <div className={styles.marketStatus}>
                <div
                    className={`${styles.statusPill} ${marketStatusBadge.className}`}
                >
                    {marketStatusBadge.label}
                </div>
            </div>
        </nav>
    );
}

function getMarketStatusBadge(
    marketStatus: ReturnType<typeof useMarketStatus>,
) {
    if (marketStatus.isLoading) {
        return { label: '로딩 중', className: styles.statusClosed };
    }

    if (marketStatus.isError || !marketStatus.data) {
        return { label: '사용 불가', className: styles.statusClosed };
    }

    const session = marketStatus.data.session?.toLowerCase() ?? '';
    const isPreMarket = session.includes('pre');

    if (marketStatus.data.isOpen) {
        return { label: '개장', className: styles.statusOpen };
    }

    if (isPreMarket) {
        return { label: '개장 전', className: styles.statusPreMarket };
    }

    return { label: '휴장', className: styles.statusClosed };
}

export default CategoryTabs;
