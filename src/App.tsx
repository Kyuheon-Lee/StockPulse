import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import DemoBanner from './components/demoBanner/demoBanner';
import Header from './components/header/header';
import TickerTape from './components/tickerTape/tickerTape';
import styles from './App.module.scss';
import { useIsDemoMode } from './stores/settingsStore';

function App() {
    const isDemoMode = useIsDemoMode();

    return (
        <>
            <TickerTape />
            <div className={styles.app}>
                <Header />

                <main className={styles.mainContent}>
                    {isDemoMode && <DemoBanner />}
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
