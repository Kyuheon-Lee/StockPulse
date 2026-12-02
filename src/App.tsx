import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/header/header';
import NoticeBanner from './components/noticeBanner/noticeBanner';
import TickerTape from './components/tickerTape/tickerTape';
import styles from './App.module.scss';
import { useApiKeyStatusStore } from './stores/apiKeyStatusStore';
import { IS_DEMO_MODE } from './utils/env';

function App() {
    const isKeyInvalid = useApiKeyStatusStore((state) => state.isInvalid);

    return (
        <>
            <TickerTape />
            <div className={styles.app}>
                <Header />

                <main className={styles.mainContent}>
                    {IS_DEMO_MODE && (
                        <NoticeBanner label="데모 모드">
                            샘플 데이터로 동작 중입니다. 실제 시세를 보려면
                            프로젝트의 <code>.env.local</code>에{' '}
                            <code>VITE_FINNHUB_API_KEY</code>를 넣고 개발 서버를
                            다시 시작하세요.
                        </NoticeBanner>
                    )}
                    {isKeyInvalid && (
                        <NoticeBanner label="API 키 오류" tone="error">
                            Finnhub가 API 키를 거부했습니다.{' '}
                            <code>.env.local</code>의{' '}
                            <code>VITE_FINNHUB_API_KEY</code> 값을 확인한 뒤
                            개발 서버를 다시 시작하세요.
                        </NoticeBanner>
                    )}
                    <Suspense
                        fallback={
                            <div className={styles.pageLoading}>
                                페이지 불러오는 중...
                            </div>
                        }
                    >
                        <Outlet />
                    </Suspense>
                </main>
            </div>
        </>
    );
}

export default App;
