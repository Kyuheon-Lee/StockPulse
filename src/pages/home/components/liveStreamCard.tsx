import styles from './liveStreamCard.module.scss';

const FUTURES_NOW_CHANNEL_ID = 'UC_JJ_NhRqPKcIOj5Ko3W_3w';
const FUTURES_NOW_CHANNEL_URL = 'https://www.youtube.com/@futuresnow';
const LIVE_EMBED_URL = `https://www.youtube.com/embed/live_stream?channel=${FUTURES_NOW_CHANNEL_ID}&autoplay=1&mute=1&playsinline=1`;

function LiveStreamCard() {
    return (
        <section className={styles.liveStream}>
            <div className={styles.liveStreamHeader}>
                <div>
                    <h3>오선의 미국 증시 라이브</h3>
                    <p>채널이 라이브가 되면 자동 재생됩니다.</p>
                </div>
            </div>
            <div className={styles.liveStreamPlayer}>
                <iframe
                    title="오선 라이브 스트림"
                    src={LIVE_EMBED_URL}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                />
            </div>
            <div className={styles.liveStreamActions}>
                <a
                    className={styles.liveStreamButton}
                    href={FUTURES_NOW_CHANNEL_URL}
                    target="_blank"
                    rel="noreferrer"
                >
                    채널 열기
                </a>
            </div>
        </section>
    );
}

export default LiveStreamCard;
