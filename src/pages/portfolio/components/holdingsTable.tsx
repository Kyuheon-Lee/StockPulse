import { Link, useNavigate } from 'react-router-dom';
import {
    formatCurrency,
    formatNumber,
    formatSignedCurrency,
    formatSignedPercent,
} from '../../../utils/formatters';
import { getDashboardPath } from '../../../utils/routes';
import type { HoldingRow } from '../holdings';
import styles from './holdingsTable.module.scss';

const COLUMNS = [
    '종목',
    '보유 수량',
    '평균 단가',
    '현재가',
    '평가금액',
    '손익',
];

/**
 * 반응형 그리드 레이아웃을 유지하려고 div + ARIA table 역할을 사용합니다.
 * 키보드 사용자는 종목 링크로, 마우스 사용자는 행 전체 클릭으로 대시보드에 이동합니다.
 */
function HoldingsTable({ rows }: { rows: HoldingRow[] }) {
    const navigate = useNavigate();

    return (
        <div className={styles.table} role="table" aria-label="보유 종목">
            <div className={styles.tableHeader} role="row">
                {COLUMNS.map((column) => (
                    <span key={column} role="columnheader">
                        {column}
                    </span>
                ))}
            </div>
            {rows.map((row) => {
                const dashboardPath = getDashboardPath(row.symbol);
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
                        role="row"
                        onClick={() => navigate(dashboardPath)}
                    >
                        <strong role="rowheader">
                            <Link
                                to={dashboardPath}
                                className={styles.symbolLink}
                                // 행 클릭 핸들러와 중복 이동하지 않도록 막습니다.
                                onClick={(event) => event.stopPropagation()}
                            >
                                {row.symbol}
                            </Link>
                        </strong>
                        <span role="cell" data-label="보유 수량">
                            {formatNumber(row.quantity, 0)}
                        </span>
                        <span role="cell" data-label="평균 단가">
                            {formatCurrency(row.averagePrice)}
                        </span>
                        <span role="cell" data-label="현재가">
                            {formatCurrency(row.currentPrice)}
                        </span>
                        <span role="cell" data-label="평가금액">
                            {formatCurrency(row.marketValue)}
                        </span>
                        <span
                            role="cell"
                            data-label="손익"
                            className={`${styles.pnlValue} ${pnlClass}`}
                        >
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
