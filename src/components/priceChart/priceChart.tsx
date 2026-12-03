import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { PricePoint } from '../../types/chart';
import { formatCurrency, formatSignedPercent } from '../../utils/formatters';
import styles from './priceChart.module.scss';

type PriceChartProps = {
    points: PricePoint[];
    /** 기준선과 상승/하락 색을 정하는 전일 종가 */
    previousClose?: number;
    /** 차트 위에 표시할 설명 (예: 오늘 장중 흐름, 5분 간격) */
    caption: string;
    /** 그릴 점이 2개 미만일 때 보여줄 문구 */
    emptyText: string;
};

// SVG 좌표계. 화면 폭에 맞춰 늘어나므로(preserveAspectRatio="none")
// 선 두께는 vector-effect로 고정하고, 글자·점은 HTML로 겹쳐 그립니다.
const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 260;
const DOMAIN_PADDING = 0.08;

const toPercent = (value: number) => `${value}%`;

function PriceChart({
    points,
    previousClose,
    caption,
    emptyText,
}: PriceChartProps) {
    const descriptionId = useId();
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    if (points.length < 2) {
        return (
            <section className={styles.chart}>
                <p className={styles.caption}>{caption}</p>
                <div className={styles.empty}>{emptyText}</div>
            </section>
        );
    }

    const prices = points.map((point) => point.price);
    const baseline = previousClose ?? prices[0];
    const rawMin = Math.min(...prices, baseline);
    const rawMax = Math.max(...prices, baseline);
    const padding = (rawMax - rawMin || rawMax * 0.01) * DOMAIN_PADDING;
    const min = rawMin - padding;
    const max = rawMax + padding;

    const lastIndex = points.length - 1;
    const xPercent = (index: number) => (index / lastIndex) * 100;
    const yPercent = (price: number) => ((max - price) / (max - min)) * 100;

    const linePath = points
        .map((point, index) => {
            const x = (xPercent(index) / 100) * VIEW_WIDTH;
            const y = (yPercent(point.price) / 100) * VIEW_HEIGHT;
            return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(' ');
    const areaPath = `${linePath} L${VIEW_WIDTH},${VIEW_HEIGHT} L0,${VIEW_HEIGHT} Z`;

    const last = points[lastIndex];
    const isUp = last.price >= baseline;
    const active = activeIndex === null ? null : points[activeIndex];

    const moveTo = (index: number) =>
        setActiveIndex(Math.min(lastIndex, Math.max(0, index)));

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const ratio = (event.clientX - rect.left) / rect.width;
        moveTo(Math.round(ratio * lastIndex));
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const current = activeIndex ?? lastIndex;
        const keySteps: Record<string, number> = {
            ArrowLeft: -1,
            ArrowRight: 1,
            PageDown: -10,
            PageUp: 10,
        };
        if (event.key in keySteps) {
            event.preventDefault();
            moveTo(current + keySteps[event.key]);
        } else if (event.key === 'Home') {
            event.preventDefault();
            moveTo(0);
        } else if (event.key === 'End') {
            event.preventDefault();
            moveTo(lastIndex);
        } else if (event.key === 'Escape') {
            setActiveIndex(null);
        }
    };

    const activeChange =
        active && previousClose
            ? ((active.price - previousClose) / previousClose) * 100
            : undefined;

    return (
        <section
            className={`${styles.chart} ${isUp ? styles.up : styles.down}`}
        >
            <p className={styles.caption}>{caption}</p>
            <p id={descriptionId} className={styles.srOnly}>
                {`${points[0].label} ${formatCurrency(points[0].price)}에서 ${last.label} ${formatCurrency(last.price)}까지. 최고 ${formatCurrency(Math.max(...prices))}, 최저 ${formatCurrency(Math.min(...prices))}. 좌우 방향키로 시점별 가격을 확인할 수 있습니다.`}
            </p>

            <div
                className={styles.plot}
                role="group"
                aria-label="가격 차트"
                aria-describedby={descriptionId}
                tabIndex={0}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex((prev) => prev ?? lastIndex)}
                onBlur={() => setActiveIndex(null)}
                onKeyDown={handleKeyDown}
            >
                <svg
                    className={styles.svg}
                    viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path className={styles.area} d={areaPath} />
                    <path
                        className={styles.line}
                        d={linePath}
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                {previousClose !== undefined && (
                    <div
                        className={styles.baseline}
                        style={{ top: toPercent(yPercent(previousClose)) }}
                    >
                        <span>전일 종가 {formatCurrency(previousClose)}</span>
                    </div>
                )}

                <span
                    className={styles.endDot}
                    style={{
                        left: '100%',
                        top: toPercent(yPercent(last.price)),
                    }}
                    aria-hidden="true"
                />

                {active && activeIndex !== null && (
                    <>
                        <div
                            className={styles.crosshair}
                            style={{ left: toPercent(xPercent(activeIndex)) }}
                            aria-hidden="true"
                        />
                        <span
                            className={styles.activeDot}
                            style={{
                                left: toPercent(xPercent(activeIndex)),
                                top: toPercent(yPercent(active.price)),
                            }}
                            aria-hidden="true"
                        />
                        <div
                            className={`${styles.tooltip} ${
                                xPercent(activeIndex) > 70 ? styles.flip : ''
                            }`}
                            style={{ left: toPercent(xPercent(activeIndex)) }}
                            aria-live="polite"
                        >
                            <strong>{formatCurrency(active.price)}</strong>
                            {activeChange !== undefined && (
                                <span>
                                    {activeChange >= 0 ? '▲' : '▼'}{' '}
                                    {formatSignedPercent(activeChange)}
                                </span>
                            )}
                            <em>{active.label}</em>
                        </div>
                    </>
                )}
            </div>

            <div className={styles.axis} aria-hidden="true">
                <span>{points[0].label}</span>
                <span>{last.label}</span>
            </div>
        </section>
    );
}

export default PriceChart;
