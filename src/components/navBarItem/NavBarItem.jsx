import styles from './navBarItem.module.css';
import { Icon }from '@/components';

export const NavBarItem = () => {
    return (
        <li className={styles.navBarItem}>
            <a className={styles.navBarItemLink} href="#">
                <Icon icon={'NavIcon'} className={styles.navBarItemIcon} />
                <span className={styles.navBarItemText}>Входящие</span>
            </a>
        </li>
    );
};
