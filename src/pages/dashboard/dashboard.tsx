import { useSearchParams } from 'react-router-dom';
import CompanyDetailsCard from './components/companyDetailsCard';
import TradePanel from './components/tradePanel';
import StockPriceCard from '../../components/stockPriceCard/stockPriceCard';
import { useCompanyProfile } from '../../hooks/useCompanyProfile';
import { useRealtimeTrade } from '../../hooks/useRealtimeTrade';
import { useSearchQuote } from '../../hooks/useSearchQuote';
import { useFinnhubToken } from '../../stores/settingsStore';
import { useStockStore } from '../../stores/stockStore';
import { formatCurrency, getChangeDisplay } from '../../utils/formatters';
import styles from './dashboard.module.scss';

function DashboardPage() {
    const [searchParams] = useSearchParams();
    const symbol = (searchParams.get('symbol') ?? '').toUpperCase();
    const finnhubToken = useFinnhubToken();
    const isDemoMode = finnhubToken === '';
    const quoteQuery = useSearchQuote(symbol ? [symbol] : []);
    const profileQuery = useCompanyProfile(symbol ? [symbol] : []);
    const quote = quoteQuery[0]?.data;
    // 데모 모드에서만 기준가를 넘깁니다. (실시간 모드에서 시세 갱신으로 재구독되지 않도록)
    const trade = useRealtimeTrade(
        symbol,
        finnhubToken,
        isDemoMode ? quote?.c : undefined,
    );
    const profile = profileQuery[0]?.data;
    const toggleWatchlist = useStockStore((state) => state.toggleWatchlist);
    const buyStock = useStockStore((state) => state.buyStock);
    const sellStock = useStockStore((state) => state.sellStock);
    const position = useStockStore((state) =>
        symbol ? state.positions[symbol] : undefined,
    );
    const isLiked = useStockStore((state) =>
        symbol ? state.watchlist.includes(symbol) : false,
    );

    const price = trade?.price ?? quote?.c;
    const previousClose = quote?.pc;
    const change =
        price !== undefined && previousClose !== undefined
            ? price - previousClose
            : quote?.d;
    const changePercent =
        change !== undefined &&
        previousClose !== undefined &&
        previousClose !== 0
            ? (change / previousClose) * 100
            : quote?.dp;
    const changeDisplay = getChangeDisplay(change, changePercent);

    if (!symbol) {
        return (
            <section className={styles.emptyState}>
                <h2>티커를 선택하세요</h2>
                <p>종목을 검색해 대시보드를 열어보세요.</p>
            </section>
        );
    }

    return (
        <section className={styles.dashboard}>
            <div className={styles.leftColumn}>
                <StockPriceCard
                    symbol={symbol}
                    logoUrl={profile?.logo}
                    companyName={profile?.name ?? '불러오는 중...'}
                    priceLabel={formatCurrency(price)}
                    changeTone={changeDisplay.tone}
                    changeLabel={changeDisplay.label}
                    isLiked={isLiked}
                    showLikeText
                    onToggleLike={() => toggleWatchlist(symbol)}
                    liveStatus={{
                        isLive: Boolean(trade),
                        liveLabel: isDemoMode ? '실시간 (데모)' : '실시간',
                        idleLabel: '실시간 시세 대기 중',
                    }}
                    variant="dashboard"
                />
                {/* 종목이 바뀌면 key로 입력값/에러 상태를 초기화합니다. */}
                <TradePanel
                    key={symbol}
                    symbol={symbol}
                    price={price}
                    position={position}
                    onBuy={buyStock}
                    onSell={sellStock}
                />
            </div>
            <CompanyDetailsCard profile={profile} />
        </section>
    );
}

export default DashboardPage;
