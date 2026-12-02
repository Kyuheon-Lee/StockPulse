import {
    formatCurrency,
    formatSignedCurrency,
    formatSignedPercent,
} from '../../../utils/formatters';
import type { PortfolioTotals } from '../holdings';
import styles from './portfolioSummary.module.scss';

function PortfolioSummary({ totals }: { totals: PortfolioTotals }) {
    const toneClass = !totals.hasMarketValue
        ? ''
        : totals.totalPnL >= 0
          ? styles.up
          : styles.down;

    return (
        <div className={styles.summary}>
            <div className={styles.primary}>
                <span>총 손익</span>
                <strong className={toneClass}>
                    {totals.hasMarketValue
                        ? formatSignedCurrency(totals.totalPnL)
                        : '--'}
                </strong>
                <em className={toneClass}>
                    {totals.hasMarketValue
                        ? formatSignedPercent(totals.totalPnLPercent)
                        : '--'}
                </em>
            </div>
            <dl className={styles.stats}>
                <div>
                    <dt>현재 평가금액</dt>
                    <dd>
                        {totals.hasMarketValue
                            ? formatCurrency(totals.marketValue)
                            : '--'}
                    </dd>
                </div>
                <div>
                    <dt>총 매입금액</dt>
                    <dd>{formatCurrency(totals.cost)}</dd>
                </div>
            </dl>
        </div>
    );
}

export default PortfolioSummary;
