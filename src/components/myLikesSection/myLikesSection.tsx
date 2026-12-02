import { useNavigate } from 'react-router-dom';
import type { StockCardQuery } from '../../hooks/useStockCards';
import { useStockStore } from '../../stores/stockStore';
import { formatCurrency, getChangeDisplay } from '../../utils/formatters';
import { getDashboardPath } from '../../utils/routes';
import StockPriceCard from '../stockPriceCard/stockPriceCard';
import styles from './myLikesSection.module.scss';

interface MyLikesSectionProps {
    stockCards: StockCardQuery[];
}

function LikeCard({ card }: { card: StockCardQuery }) {
    const toggleWatchlist = useStockStore((state) => state.toggleWatchlist);
    const isLiked = useStockStore((state) =>
        state.watchlist.includes(card.symbol),
    );
    const navigate = useNavigate();
    const change = getChangeDisplay(card.quote?.d, card.quote?.dp);

    return (
        <StockPriceCard
            symbol={card.symbol}
            logoUrl={card.profile?.logo}
            logoProps={{
                decoding: 'async',
                fetchPriority: 'low',
                width: 44,
                height: 44,
            }}
            priceLabel={
                card.isLoading
                    ? '불러오는 중...'
                    : formatCurrency(card.quote?.c)
            }
            changeLabel={card.isLoading ? '불러오는 중...' : change.label}
            changeTone={change.tone}
            isLiked={isLiked}
            onToggleLike={() => toggleWatchlist(card.symbol)}
            onClick={() => navigate(getDashboardPath(card.symbol))}
            variant="compact"
        />
    );
}

function MyLikesSection({ stockCards }: MyLikesSectionProps) {
    return (
        <section>
            <div className={styles.titleRow}>
                <h2 className={styles.sectionTitle}>관심 목록</h2>
                {stockCards.length > 0 && (
                    <span className={styles.count}>{stockCards.length}</span>
                )}
            </div>
            {stockCards.length === 0 ? (
                <div className={styles.empty}>
                    <strong>아직 관심 종목이 없어요</strong>위 검색창에서 종목을
                    찾아 하트를 누르면 여기에 모여요.
                </div>
            ) : (
                <div className={styles.likesGrid}>
                    {stockCards.map((card) => (
                        <LikeCard key={card.symbol} card={card} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MyLikesSection;
