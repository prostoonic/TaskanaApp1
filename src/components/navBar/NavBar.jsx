import styles from './navBar.module.css';
import { NavBarItem } from '@/components';

export const NavBar = () => {
    return (
        <nav className={styles.navBar}>
            <ul className={styles.navBarList}>
                <NavBarItem />
            </ul>
        </nav>
    );
};
