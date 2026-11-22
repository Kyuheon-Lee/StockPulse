import styles from './likeButton.module.scss';

type LikeButtonSize = 'icon' | 'sm' | 'md';

const sizeClassNames: Record<LikeButtonSize, string> = {
    icon: styles.sizeIcon,
    sm: styles.sizeSm,
    md: styles.sizeMd,
};

type LikeButtonProps = {
    isLiked: boolean;
    onToggle: () => void;
    /** '관심' / '관심 중' 텍스트를 아이콘 옆에 표시합니다. */
    showText?: boolean;
    size?: LikeButtonSize;
    className?: string;
};

function LikeButton({
    isLiked,
    onToggle,
    showText = false,
    size = 'sm',
    className,
}: LikeButtonProps) {
    const classNames = [
        styles.likeButton,
        sizeClassNames[size],
        isLiked ? styles.active : '',
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type="button"
            className={classNames}
            onClick={(event) => {
                // 카드/목록 아이템 클릭으로 전파되지 않도록 막습니다.
                event.stopPropagation();
                onToggle();
            }}
            aria-pressed={isLiked}
            aria-label={isLiked ? '관심에서 제거' : '관심에 추가'}
        >
            {showText && (
                <span className={styles.text}>
                    {isLiked ? '관심 중' : '관심'}
                </span>
            )}
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20.25c-.3 0-.6-.11-.83-.34l-6.3-6.14a4.75 4.75 0 0 1 6.72-6.72L12 7.43l.41-.38a4.75 4.75 0 0 1 6.72 6.72l-6.3 6.14c-.23.23-.53.34-.83.34z" />
            </svg>
        </button>
    );
}

export default LikeButton;
