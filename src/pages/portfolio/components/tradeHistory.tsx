import type { Trade } from '../../../types/portfolio';
import { formatCurrency, formatNumber } from '../../../utils/formatters';
import styles from './tradeHistory.module.scss';

const MAX_VISIBLE_TRADES = 6;

const formatTradeTime = (timestamp: number) =>
    new Date(timestamp).toLocaleString('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

function TradeHistory({ trades }: { trades: Trade[] }) {
    return (
        <div className={styles.history}>
            <h3>최근 거래</h3>
            {trades.length === 0 ? (
                <div className={styles.emptyState}>아직 거래가 없어요.</div>
            ) : (
                <div className={styles.historyList}>
                    {trades.slice(0, MAX_VISIBLE_TRADES).map((trade) => (
                        <div key={trade.id} className={styles.historyItem}>
                            <div>
                                <strong>{trade.symbol}</strong>
                                <span
                                    className={
                                        trade.side === 'buy'
                                            ? styles.sideBuy
                                            : styles.sideSell
                                    }
                                >
                                    {trade.side === 'buy' ? '매수' : '매도'}
                                </span>
                            </div>
                            <div>
                                <span>
                                    {formatCurrency(trade.price)} x{' '}
                                    {formatNumber(trade.quantity, 0)}
                                </span>
                                <em>{formatTradeTime(trade.timestamp)}</em>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TradeHistory;
