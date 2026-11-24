import { useSearchQuote } from '../../hooks/useSearchQuote';
import { useStockStore } from '../../stores/stockStore';
import HoldingsTable from './components/holdingsTable';
import PortfolioSummary from './components/portfolioSummary';
import TradeHistory from './components/tradeHistory';
import { buildHoldingRows, summarizeHoldings } from './holdings';
import styles from './portfolio.module.scss';

function PortfolioPage() {
    const positions = useStockStore((state) => state.positions);
    const trades = useStockStore((state) => state.trades);
    const closedRealizedPnL = useStockStore((state) => state.closedRealizedPnL);
    const symbols = Object.keys(positions);
    const quoteQueries = useSearchQuote(symbols);

    const currentPrices = Object.fromEntries(
        quoteQueries.map((query) => [query.symbol, query.data?.c]),
    );
    const rows = buildHoldingRows(positions, currentPrices);
    const totals = summarizeHoldings(rows, closedRealizedPnL);

    return (
        <section className={styles.portfolio}>
            <div className={styles.hero}>
                <h2>나의 주식</h2>
                <p>시뮬레이션 포트폴리오 성과를 확인하세요.</p>
            </div>

            {rows.length === 0 ? (
                <div className={styles.emptyState}>
                    아직 모의 투자 내역이 없어요. 대시보드에서 매수/매도를
                    진행해 보세요.
                </div>
            ) : (
                <>
                    <PortfolioSummary totals={totals} />
                    <HoldingsTable rows={rows} />
                    <TradeHistory trades={trades} />
                </>
            )}
        </section>
    );
}

export default PortfolioPage;
