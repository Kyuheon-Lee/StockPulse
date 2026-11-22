import { Outlet, useMatch } from 'react-router-dom';
import ApiKeyNotice from './components/apiKeyNotice/apiKeyNotice';
import Header from './components/header/header';
import styles from './App.module.scss';
import { useFinnhubToken } from './stores/settingsStore';

function App() {
    const token = useFinnhubToken();
    const isSettings = useMatch('/settings') !== null;

    return (
        <div className={styles.app}>
            <Header />

            <main className={styles.mainContent}>
                {token || isSettings ? (
                    <Outlet />
                ) : (
                    <ApiKeyNotice variant="standalone" />
                )}
            </main>
        </div>
    );
}

export default App;
