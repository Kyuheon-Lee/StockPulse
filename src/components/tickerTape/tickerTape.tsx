import { Link } from 'react-router-dom';
import { useSearchQuote } from '../../hooks/useSearchQuote';
import { useStockStore } from '../../stores/stockStore';
import { formatCurrency, formatSignedPercent } from '../../utils/formatters';
import { getDashboardPath } from '../../utils/routes';
import styles from './tickerTape.module.scss';

/** 관심 종목이 없을 때도 테이프가 비지 않도록 보여줄 대표 종목 */
const DEFAULT_SYMBOLS = [
    'AAPL',
    'MSFT',
    'NVDA',
    'AMZN',
    'GOOGL',
    'META',
    'TSLA',
    'AVGO',
    'NFLX',
    'AMD',
];
const MAX_SYMBOLS = 14;

function TickerTape() {
    const watchlist = useStockStore((state) => state.watchlist);
    // 관심 종목을 앞에 두고 대표 종목으로 채웁니다.
    const symbols = [...new Set([...watchlist, ...DEFAULT_SYMBOLS])].slice(
        0,
        MAX_SYMBOLS,
    );
    const quotes = useSearchQuote(symbols);
    const items = quotes.filter((query) => query.data && query.data.c > 0);

    if (items.length === 0) {
        return <div className={styles.tape} aria-hidden="true" />;
    }

    const renderItems = (isClone: boolean) =>
        items.map(({ symbol, data }) => {
            const change = data?.dp ?? 0;
            return (
                <Link
                    key={`${isClone ? 'clone-' : ''}${symbol}`}
                    to={getDashboardPath(symbol)}
                    className={styles.item}
                    tabIndex={isClone ? -1 : undefined}
                >
                    <span className={styles.symbol}>{symbol}</span>
                    <span className={styles.price}>
                        {formatCurrency(data?.c)}
                    </span>
                    <span className={change >= 0 ? styles.up : styles.down}>
                        {change >= 0 ? '▲' : '▼'} {formatSignedPercent(change)}
                    </span>
                </Link>
            );
        });

    return (
        <div className={styles.tape}>
            {/* 같은 목록을 두 번 이어 붙여 끊김 없이 흐르게 합니다. 복제본은 보조기기에서 숨깁니다. */}
            <div className={styles.track}>
                <nav className={styles.group} aria-label="주요 종목 시세">
                    {renderItems(false)}
                </nav>
                <div className={styles.group} aria-hidden="true">
                    {renderItems(true)}
                </div>
            </div>
        </div>
    );
}

export default TickerTape;
