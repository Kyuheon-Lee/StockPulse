import { useNavigate } from 'react-router-dom';
import {
    formatCurrency,
    formatNumber,
    formatSignedCurrency,
    formatSignedPercent,
} from '../../../utils/formatters';
import { getDashboardPath } from '../../../utils/routes';
import type { HoldingRow } from '../holdings';
import styles from './holdingsTable.module.scss';

function HoldingsTable({ rows }: { rows: HoldingRow[] }) {
    const navigate = useNavigate();

    return (
        <div className={styles.table}>
            <div className={styles.tableHeader}>
                <span>종목</span>
                <span>보유 수량</span>
                <span>평균 단가</span>
                <span>현재가</span>
                <span>평가금액</span>
                <span>손익</span>
            </div>
            {rows.map((row) => {
                const openDashboard = () =>
                    navigate(getDashboardPath(row.symbol));
                const pnlClass =
                    row.totalPnL === undefined
                        ? styles.neutral
                        : row.totalPnL >= 0
                          ? styles.up
                          : styles.down;

                return (
                    <div
                        key={row.symbol}
                        className={styles.row}
                        role="button"
                        tabIndex={0}
                        onClick={openDashboard}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                openDashboard();
                            }
                        }}
                    >
                        <strong>{row.symbol}</strong>
                        <span>{formatNumber(row.quantity, 0)}</span>
                        <span>{formatCurrency(row.averagePrice)}</span>
                        <span>{formatCurrency(row.currentPrice)}</span>
                        <span>{formatCurrency(row.marketValue)}</span>
                        <span className={`${styles.pnlValue} ${pnlClass}`}>
                            {formatSignedCurrency(row.totalPnL)}
                            <em>{formatSignedPercent(row.totalPnLPercent)}</em>
                        </span>
                    </div>
                );
            })}
        </div>
    );
}

export default HoldingsTable;
