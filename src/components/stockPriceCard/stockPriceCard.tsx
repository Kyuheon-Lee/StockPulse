import type { ImgHTMLAttributes, KeyboardEvent } from 'react';
import type { ChangeTone } from '../../utils/formatters';
import LikeButton from '../likeButton/likeButton';
import styles from './stockPriceCard.module.scss';

type LiveStatus = {
    isLive: boolean;
    liveLabel: string;
    idleLabel: string;
};

type Variant = 'dashboard' | 'compact';

type StockPriceCardProps = {
    symbol: string;
    logoUrl?: string;
    logoProps?: ImgHTMLAttributes<HTMLImageElement>;
    companyName?: string;
    priceLabel: string;
    changeLabel: string;
    changeTone: ChangeTone;
    isLiked: boolean;
    showLikeText?: boolean;
    onToggleLike: () => void;
    onClick?: () => void;
    liveStatus?: LiveStatus;
    variant: Variant;
};

function StockPriceCard({
    symbol,
    logoUrl,
    companyName,
    priceLabel,
    changeLabel,
    changeTone,
    isLiked,
    showLikeText = false,
    onToggleLike,
    onClick,
    liveStatus,
    variant,
    logoProps,
}: StockPriceCardProps) {
    const variantClass =
        variant === 'dashboard' ? styles.dashboard : styles.compact;
    const cardClassName = `${styles.card} ${variantClass}${
        onClick ? ` ${styles.clickable}` : ''
    }`;
    const changeClassName = `${styles.change} ${
        changeTone === 'up'
            ? styles.up
            : changeTone === 'down'
              ? styles.down
              : ''
    }`;

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (!onClick) {
            return;
        }
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick();
        }
    };

    return (
        <div
            className={cardClassName}
            onClick={onClick}
            onKeyDown={handleKeyDown}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            <LikeButton
                isLiked={isLiked}
                onToggle={onToggleLike}
                showText={showLikeText}
                size={variant === 'dashboard' ? 'md' : 'icon'}
                className={styles.likeSlot}
            />
            {logoUrl && (
                <img
                    className={styles.logo}
                    src={logoUrl}
                    alt={`${symbol} 로고`}
                    loading="lazy"
                    {...(logoProps ?? {})}
                />
            )}
            <div className={styles.ticker}>{symbol}</div>
            {companyName ? (
                <div className={styles.companyName}>{companyName}</div>
            ) : null}
            <div className={styles.price}>{priceLabel}</div>
            <div className={changeClassName}>{changeLabel}</div>
            {liveStatus ? (
                <div className={styles.liveRow}>
                    <span
                        className={
                            liveStatus.isLive
                                ? styles.liveDotActive
                                : styles.liveDot
                        }
                    />
                    <span className={styles.liveLabel}>
                        {liveStatus.isLive
                            ? liveStatus.liveLabel
                            : liveStatus.idleLabel}
                    </span>
                </div>
            ) : null}
        </div>
    );
}

export default StockPriceCard;
