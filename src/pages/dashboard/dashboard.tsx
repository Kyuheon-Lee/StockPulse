import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import CompanyDetailsCard from './components/companyDetailsCard';
import TradePanel from './components/tradePanel';
import PriceChart from '../../components/priceChart/priceChart';
import StockPriceCard from '../../components/stockPriceCard/stockPriceCard';
import { buildDemoSession } from '../../demo/demoIntraday';
import { useCompanyProfile } from '../../hooks/useCompanyProfile';
import { useRealtimeTrade } from '../../hooks/useRealtimeTrade';
import { useSearchQuote } from '../../hooks/useSearchQuote';
import { FINNHUB_API_KEY, IS_DEMO_MODE } from '../../utils/env';
import { useStockStore } from '../../stores/stockStore';
import { formatCurrency, getChangeDisplay } from '../../utils/formatters';
import { formatEasternTime } from '../../utils/marketTime';
import type { PricePoint } from '../../types/chart';
import styles from './dashboard.module.scss';

function DashboardPage() {
    const [searchParams] = useSearchParams();
    const symbol = (searchParams.get('symbol') ?? '').toUpperCase();
    const quoteQuery = useSearchQuote(symbol ? [symbol] : []);
    const profileQuery = useCompanyProfile(symbol ? [symbol] : []);
    const quote = quoteQuery[0]?.data;
    // 데모 모드에서만 기준가를 넘깁니다. (실시간 모드에서 시세 갱신으로 재구독되지 않도록)
    const { trade, history } = useRealtimeTrade(
        symbol,
        FINNHUB_API_KEY,
        IS_DEMO_MODE ? quote?.c : undefined,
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

    // 차트의 바탕 흐름: 데모는 생성한 장중 흐름, 실제 모드는 조회 시점의 시세 한 점
    // (Finnhub 무료 플랜은 과거 시세(캔들) API를 제공하지 않아 실시간 체결로 이어 그립니다.)
    const basePoints = useMemo<PricePoint[]>(() => {
        if (!quote) {
            return [];
        }
        if (IS_DEMO_MODE) {
            return buildDemoSession(symbol, quote, new Date(quote.t * 1000));
        }
        return [{ label: formatEasternTime(quote.t * 1000), price: quote.c }];
    }, [symbol, quote]);
    const chartPoints = [
        ...basePoints,
        ...history.map((tick) => ({
            label: formatEasternTime(tick.time),
            price: tick.price,
        })),
    ];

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
                        liveLabel: IS_DEMO_MODE ? '실시간 (데모)' : '실시간',
                        idleLabel: '실시간 시세 대기 중',
                    }}
                    variant="dashboard"
                />
                {/* 종목이 바뀌면 key로 입력값/에러 상태를 초기화합니다. */}
                <PriceChart
                    points={chartPoints}
                    previousClose={previousClose}
                    caption={
                        IS_DEMO_MODE
                            ? '최근 6시간 30분 흐름, 5분 간격 샘플 데이터 (미국 동부 시간)'
                            : '페이지를 연 뒤의 실시간 체결 (미국 동부 시간)'
                    }
                    emptyText={
                        IS_DEMO_MODE
                            ? '시세를 불러오는 중입니다.'
                            : '실시간 체결이 들어오면 차트를 그립니다. 장이 열려 있지 않으면 체결이 없을 수 있어요.'
                    }
                />
                {quote && (
                    <dl className={styles.quoteStats}>
                        <div>
                            <dt>시가</dt>
                            <dd>{formatCurrency(quote.o)}</dd>
                        </div>
                        <div>
                            <dt>고가</dt>
                            <dd>{formatCurrency(quote.h)}</dd>
                        </div>
                        <div>
                            <dt>저가</dt>
                            <dd>{formatCurrency(quote.l)}</dd>
                        </div>
                        <div>
                            <dt>전일 종가</dt>
                            <dd>{formatCurrency(quote.pc)}</dd>
                        </div>
                    </dl>
                )}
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
