import {
    formatCurrency,
    formatSignedCurrency,
    formatSignedPercent,
} from '../../../utils/formatters';
import type { PortfolioTotals } from '../holdings';
import styles from './portfolioSummary.module.scss';

function PortfolioSummary({ totals }: { totals: PortfolioTotals }) {
    const pnlClass = totals.totalPnL >= 0 ? styles.up : styles.down;

    return (
        <div className={styles.summaryGrid}>
            <div className={styles.summaryCard}>
                <span>총 매입금액</span>
                <strong>{formatCurrency(totals.cost)}</strong>
            </div>
            <div className={styles.summaryCard}>
                <span>현재 평가금액</span>
                <strong>
                    {totals.hasMarketValue
                        ? formatCurrency(totals.marketValue)
                        : '--'}
                </strong>
            </div>
            <div className={`${styles.summaryCard} ${pnlClass}`}>
                <span>총 손익</span>
                <strong>
                    {totals.hasMarketValue
                        ? formatSignedCurrency(totals.totalPnL)
                        : '--'}
                </strong>
                <em>
                    {totals.hasMarketValue
                        ? formatSignedPercent(totals.totalPnLPercent)
                        : '--'}
                </em>
            </div>
        </div>
    );
}

export default PortfolioSummary;
