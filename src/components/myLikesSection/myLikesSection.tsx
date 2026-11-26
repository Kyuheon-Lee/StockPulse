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
            <h2 className={styles.sectionTitle}>관심 목록</h2>
            <div className={styles.likesGrid}>
                {stockCards.map((card) => (
                    <LikeCard key={card.symbol} card={card} />
                ))}
            </div>
        </section>
    );
}

export default MyLikesSection;
