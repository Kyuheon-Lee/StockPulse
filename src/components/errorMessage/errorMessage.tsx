import { Link } from 'react-router-dom';
import styles from './errorMessage.module.scss';

type ErrorMessageProps = {
    title: string;
    description: string;
    /** 새로고침 버튼 표시 여부 */
    showReload?: boolean;
};

/** 404·라우트 에러 화면이 함께 쓰는 안내 박스 */
function ErrorMessage({
    title,
    description,
    showReload = false,
}: ErrorMessageProps) {
    return (
        <section className={styles.container}>
            <h2>{title}</h2>
            <p>{description}</p>
            <div className={styles.actions}>
                {showReload && (
                    <button
                        type="button"
                        className={styles.button}
                        onClick={() => window.location.reload()}
                    >
                        새로고침
                    </button>
                )}
                <Link to="/" className={styles.button}>
                    홈으로
                </Link>
            </div>
        </section>
    );
}

export default ErrorMessage;
