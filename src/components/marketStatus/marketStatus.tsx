import { useMarketStatus } from '../../hooks/useMarketStatus';
import styles from './marketStatus.module.scss';

function MarketStatus({ className }: { className?: string }) {
    const marketStatus = useMarketStatus();
    const badge = getMarketStatusBadge(marketStatus);

    return (
        <div
            className={`${styles.statusPill} ${badge.className} ${className ?? ''}`}
        >
            {badge.label}
        </div>
    );
}

function getMarketStatusBadge(
    marketStatus: ReturnType<typeof useMarketStatus>,
) {
    if (marketStatus.isLoading) {
        return { label: '확인 중', className: styles.statusClosed };
    }

    if (marketStatus.isError || !marketStatus.data) {
        return { label: '상태 알 수 없음', className: styles.statusClosed };
    }

    if (marketStatus.data.isOpen) {
        return { label: '개장', className: styles.statusOpen };
    }

    const session = marketStatus.data.session?.toLowerCase() ?? '';
    if (session.includes('pre')) {
        return { label: '개장 전', className: styles.statusPreMarket };
    }

    return { label: '휴장', className: styles.statusClosed };
}

export default MarketStatus;
