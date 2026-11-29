import { useEffect, useId, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useSearchSymbol } from '../../hooks/useSearchSymbol';
import { useStockStore } from '../../stores/stockStore';
import { getDashboardPath } from '../../utils/routes';
import AsyncState from '../asyncState/asyncState';
import LikeButton from '../likeButton/likeButton';
import styles from './searchBar.module.scss';

const DEBOUNCE_MS = 300;
const MAX_RESULTS = 10;

interface SearchBarProps {
    placeholder?: string;
}

function SearchBar({ placeholder = '검색' }: SearchBarProps) {
    const navigate = useNavigate();
    const listboxId = useId();
    const [searchQuery, setSearchQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [debouncedQuery, flushQuery] = useDebouncedValue(
        searchQuery.trim(),
        DEBOUNCE_MS,
    );
    const symbolQuery = useSearchSymbol(debouncedQuery);
    const results = (symbolQuery.data?.result ?? []).slice(0, MAX_RESULTS);
    const toggleWatchlist = useStockStore((state) => state.toggleWatchlist);
    const watchlist = useStockStore((state) => state.watchlist);
    const showResults = isOpen && debouncedQuery !== '';

    const closeResults = () => {
        setIsOpen(false);
        setActiveIndex(-1);
    };

    const handleSelect = (symbol: string) => {
        closeResults();
        setSearchQuery('');
        navigate(getDashboardPath(symbol));
    };

    const searchNow = () => {
        if (!searchQuery.trim()) {
            return;
        }
        flushQuery();
        setIsOpen(true);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        switch (event.key) {
            case 'ArrowDown':
            case 'ArrowUp': {
                if (!showResults || results.length === 0) {
                    return;
                }
                event.preventDefault();
                const step = event.key === 'ArrowDown' ? 1 : -1;
                setActiveIndex(
                    (prev) => (prev + step + results.length) % results.length,
                );
                return;
            }
            case 'Enter': {
                event.preventDefault();
                const active = results[activeIndex];
                if (showResults && active) {
                    handleSelect(active.symbol);
                } else {
                    searchNow();
                }
                return;
            }
            case 'Escape':
                closeResults();
                return;
        }
    };

    const activeOptionId =
        showResults && activeIndex >= 0
            ? `${listboxId}-option-${activeIndex}`
            : undefined;

    // 키보드로 이동한 항목이 스크롤 영역 밖이면 보이도록 맞춥니다.
    useEffect(() => {
        if (activeOptionId) {
            document
                .getElementById(activeOptionId)
                ?.scrollIntoView({ block: 'nearest' });
        }
    }, [activeOptionId]);

    return (
        <div className={styles.searchBar}>
            <input
                className={styles.input}
                type="text"
                role="combobox"
                aria-expanded={showResults}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                placeholder={placeholder}
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.currentTarget.value);
                    setIsOpen(true);
                    setActiveIndex(-1);
                }}
                onKeyDown={handleKeyDown}
            />
            <button
                type="button"
                className={styles.searchButton}
                onClick={searchNow}
            >
                검색
            </button>
            {showResults && (
                <div className={styles.overlay} onClick={closeResults} />
            )}
            {showResults && (
                <div className={styles.results}>
                    <AsyncState
                        isLoading={symbolQuery.isLoading}
                        isError={symbolQuery.isError}
                        isEmpty={results.length === 0}
                        loadingText="불러오는 중..."
                        errorText="검색 중 오류가 발생했습니다."
                        emptyText="검색 결과가 없습니다."
                        className={styles.resultsState}
                    >
                        <ul
                            id={listboxId}
                            role="listbox"
                            className={styles.resultsList}
                        >
                            {results.map((item, index) => {
                                const symbol = item.symbol.toUpperCase();
                                const isLiked = watchlist.includes(symbol);
                                const isActive = index === activeIndex;

                                return (
                                    <li
                                        key={`${item.symbol}-${item.displaySymbol}`}
                                        id={`${listboxId}-option-${index}`}
                                        role="option"
                                        aria-selected={isActive}
                                        className={`${styles.resultItem} ${isActive ? styles.active : ''}`}
                                        onMouseEnter={() =>
                                            setActiveIndex(index)
                                        }
                                    >
                                        <button
                                            type="button"
                                            tabIndex={-1}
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
