import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearchSymbol } from '../../hooks/useSearchSymbol';
import { useStockStore } from '../../stores/stockStore';
import { getDashboardPath } from '../../utils/routes';
import AsyncState from '../asyncState/asyncState';
import LikeButton from '../likeButton/likeButton';
import styles from './searchBar.module.scss';

interface SearchBarProps {
    placeholder?: string;
}

function SearchBar({ placeholder = '검색' }: SearchBarProps) {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const symbolQuery = useSearchSymbol(submittedQuery);
    const results = symbolQuery.data?.result ?? [];
    const toggleWatchlist = useStockStore((state) => state.toggleWatchlist);
    const watchlist = useStockStore((state) => state.watchlist);

    const closeResults = () => {
        setSearchQuery('');
        setSubmittedQuery('');
    };

    const handleSearch = () => {
        const trimmed = searchQuery.trim();

        if (!trimmed) {
            setSubmittedQuery('');
            return;
        }

        if (trimmed === submittedQuery) {
            symbolQuery.refetch();
            return;
        }

        setSubmittedQuery(trimmed);
    };

    const handleSelect = (symbol: string) => {
        closeResults();
        navigate(getDashboardPath(symbol));
    };

    return (
        <div className={styles.searchBar}>
            <input
                className={styles.input}
                type="text"
                placeholder={placeholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.currentTarget.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        handleSearch();
                    }
                }}
            />
            <button className={styles.searchButton} onClick={handleSearch}>
                검색
            </button>
            {submittedQuery && (
                <div className={styles.overlay} onClick={closeResults} />
            )}
            {submittedQuery && (
                <div className={styles.results}>
                    <AsyncState
                        isLoading={symbolQuery.isFetching}
                        isError={symbolQuery.isError}
                        isEmpty={results.length === 0}
                        loadingText="불러오는 중..."
                        errorText="검색 중 오류가 발생했습니다."
                        emptyText="검색 결과가 없습니다."
                        className={styles.resultsState}
                    >
                        <ul className={styles.resultsList}>
                            {results.map((item) => {
                                const symbol = item.symbol.toUpperCase();
                                const isLiked = watchlist.includes(symbol);

                                return (
                                    <li
                                        key={`${item.symbol}-${item.displaySymbol}`}
                                        className={styles.resultItem}
                                    >
                                        <button
                                            type="button"
                                            className={styles.resultInfo}
                                            onClick={() =>
                                                handleSelect(item.symbol)
                                            }
                                        >
                                            <span
                                                className={styles.resultSymbol}
                                            >
                                                {item.displaySymbol}
                                            </span>
                                            <span
                                                className={
                                                    styles.resultDescription
                                                }
                                            >
                                                {item.description}
                                            </span>
                                        </button>
                                        <LikeButton
                                            isLiked={isLiked}
                                            onToggle={() =>
                                                toggleWatchlist(item.symbol)
                                            }
                                            showText
                                        />
                                    </li>
                                );
                            })}
                        </ul>
                    </AsyncState>
                </div>
            )}
        </div>
    );
}

export default SearchBar;
