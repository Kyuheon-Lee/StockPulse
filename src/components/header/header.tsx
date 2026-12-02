import { Link, useMatch } from 'react-router-dom';
import CategoryTabs from '../categoryTabs/categoryTabs';
import MarketStatus from '../marketStatus/marketStatus';
import SearchBar from '../searchBar/searchBar';
import styles from './header.module.scss';

function Header() {
    const isSettings = useMatch('/settings') !== null;

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.brand} aria-label="StockPulse 홈">
                <svg
                    className={styles.mark}
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                >
                    <rect width="32" height="32" rx="9" />
                    <polyline points="5,17 11,17 14,9 18,24 21,14 23,17 27,17" />
                </svg>
                <span className={styles.wordmark}>StockPulse</span>
            </Link>
            <CategoryTabs />
            <MarketStatus className={styles.status} />
            {!isSettings && (
                <div className={styles.search}>
                    <SearchBar placeholder="티커 또는 종목명 검색" />
                </div>
            )}
        </header>
    );
}

export default Header;
