import { useMatch } from 'react-router-dom';
import logo from '../../assets/logo.jpg';
import CategoryTabs from '../categoryTabs/categoryTabs';
import SearchBar from '../searchBar/searchBar';
import styles from './header.module.scss';

function Header() {
    const isSettings = useMatch('/settings') !== null;

    return (
        <header className={styles.header}>
            <div className={styles.headerContent}>
                <div className={styles.brandRow}>
                    <img
                        className={styles.logo}
                        src={logo}
                        alt="StockPulse Logo"
                        loading="eager"
                    />
                    <h1>StockPulse</h1>
                </div>
                <CategoryTabs />
                {!isSettings && (
                    <div className={styles.searchBarWrapper}>
                        <SearchBar placeholder="티커 또는 종목명 검색" />
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header;
