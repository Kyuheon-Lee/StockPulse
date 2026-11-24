import AsyncState from '../../components/asyncState/asyncState';
import Badge from '../../components/badge/badge';
import NewsSection from '../../components/newsSection/newsSection';
import { useCompanyNews } from '../../hooks/useCompanyNews';
import { useMarketNews } from '../../hooks/useMarketNews';
import { useStockStore } from '../../stores/stockStore';
import LiveStreamCard from './components/liveStreamCard';
import styles from './home.module.scss';

function HomePage() {
    const generalNews = useMarketNews('general');
    const mergerNews = useMarketNews('merger');
    const watchlist = useStockStore((state) => state.watchlist);
    const companyNews = useCompanyNews(watchlist);

    return (
        <section className={styles.home}>
            <LiveStreamCard />
            <div className={styles.hero}>
                <h2>시장 뉴스</h2>
                <p>핀허브에서 가져온 주요 뉴스와 인수합병 업데이트입니다.</p>
            </div>

            <div className={styles.newsLayout}>
                <div className={styles.newsGrid}>
                    <NewsSection
                        title="종합"
                        description="시장 전반의 헤드라인과 매크로 업데이트."
                        items={generalNews.data}
                        isLoading={generalNews.isLoading}
                        isError={generalNews.isError}
                        isFetching={generalNews.isFetching}
                    />
                    <NewsSection
                        title="인수합병 동향"
                        description="인수합병 헤드라인과 거래 소식."
                        items={mergerNews.data}
                        isLoading={mergerNews.isLoading}
                        isError={mergerNews.isError}
                        isFetching={mergerNews.isFetching}
                    />
                </div>
                <aside className={styles.companyNews}>
                    <div className={styles.companyNewsHeader}>
                        <div>
                            <h3>관심 기업 뉴스</h3>
                            <p>관심 목록의 최신 헤드라인을 모았습니다.</p>
                        </div>
                        {companyNews.isLoading && <Badge>업데이트 중</Badge>}
                    </div>
                    <AsyncState
                        isLoading={false}
                        isError={companyNews.isError}
                        isEmpty={companyNews.items.length === 0}
                        loadingText=""
                        errorText="기업 뉴스를 불러오지 못했습니다."
                        emptyText={
                            watchlist.length === 0
                                ? '관심 종목을 추가하면 최신 헤드라인을 볼 수 있어요.'
                                : '관심 목록의 최근 뉴스가 없습니다.'
                        }
                    >
                        <div className={styles.companyNewsList}>
                            {companyNews.items.map((item) => (
                                <a
                                    key={`${item.symbol}-${item.id}`}
                                    className={styles.companyNewsItem}
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <div className={styles.companyNewsMeta}>
                                        <span
                                            className={styles.companyNewsSymbol}
                                        >
                                            {item.symbol}
                                        </span>
                                        <span>{item.source}</span>
                                    </div>
                                    <p className={styles.companyNewsHeadline}>
                                        {item.headline}
                                    </p>
                                </a>
                            ))}
                        </div>
                    </AsyncState>
                </aside>
            </div>
        </section>
    );
}

export default HomePage;
