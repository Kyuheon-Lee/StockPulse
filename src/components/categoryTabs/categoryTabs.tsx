import { NavLink } from 'react-router-dom';
import { TABS } from '../../constants/tabs';
import styles from './categoryTabs.module.scss';

function CategoryTabs() {
    return (
        <nav className={styles.tabs}>
            {TABS.map((tab) => (
                <NavLink
                    key={tab.key}
                    to={tab.path}
                    end={tab.path === '/'}
                    className={({ isActive }) =>
                        `${styles.tab} ${isActive ? styles.active : ''}`
                    }
                >
                    {tab.label}
                </NavLink>
            ))}
        </nav>
    );
}

export default CategoryTabs;
