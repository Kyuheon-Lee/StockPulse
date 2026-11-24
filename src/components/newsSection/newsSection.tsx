import type { MarketNewsItem } from '../../types/interfaces';
import AsyncState from '../asyncState/asyncState';
import Badge from '../badge/badge';
import styles from './newsSection.module.scss';

const MAX_ITEMS = 6;

type NewsSectionProps = {
    title: string;
    description: string;
    items?: MarketNewsItem[];
    isLoading: boolean;
    isError: boolean;
    isFetching: boolean;
};

function NewsSection({
    title,
    description,
    items: allItems,
    isLoading,
    isError,
    isFetching,
}: NewsSectionProps) {
    const items = allItems?.slice(0, MAX_ITEMS) ?? [];

    return (
        <section className={styles.newsSection}>
            <div className={styles.sectionHeader}>
                <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                </div>
                {isFetching && <Badge>새로고침 중</Badge>}
            </div>
            <AsyncState
                isLoading={isLoading}
                isError={isError}
                isEmpty={items.length === 0}
                loadingText="뉴스 불러오는 중..."
                errorText="뉴스를 불러오지 못했습니다."
                emptyText="표시할 뉴스가 없습니다."
            >
                <div className={styles.cards}>
                    {items.map((item) => (
                        <a
                            key={item.id}
                            href={item.url}
                            className={styles.card}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.headline}
                                    loading="lazy"
                                />
                            ) : (
                                <div className={styles.cardImagePlaceholder} />
                            )}
                            <div className={styles.cardBody}>
                                <div className={styles.cardMeta}>
                                    <span>{item.source}</span>
                                    <span>{formatNewsDate(item.datetime)}</span>
                                </div>
                                <h4>{item.headline}</h4>
                                <p>{item.summary}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </AsyncState>
        </section>
    );
}

function formatNewsDate(timestamp: number) {
    if (!timestamp) {
        return '--';
    }
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('ko-KR', {
        month: 'short',
        day: 'numeric',
    });
}

export default NewsSection;
