import { Link } from 'react-router-dom';
import styles from './demoBanner.module.scss';

function DemoBanner() {
    return (
        <div className={styles.banner} role="status">
            <span className={styles.label}>데모 모드</span>
            <p>
                샘플 데이터로 동작 중입니다. 실제 시세를 보려면{' '}
                <Link to="/settings">설정</Link>에서 Finnhub API 키를
                입력하세요.
            </p>
        </div>
    );
}

export default DemoBanner;
