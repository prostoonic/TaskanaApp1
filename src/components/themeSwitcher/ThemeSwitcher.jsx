import { ThemeContext } from '@/context/ThemeContext';
import { use } from 'react';
import { Icon }  from '@/components';
import styles from './themeSwitcher.module.css';
import { clsx } from '@/utils/clsx';

export const ThemeSwitcher = () => {
    const { toggleTheme } = use(ThemeContext);

    return (
        <button className={styles.themeSwitcher} onClick={toggleTheme} type="button" data-ignore-outside>
            <div className={clsx(styles.themeSwitcherIcon, styles.sunIcon)}>
                <Icon icon={'SunIcon'} />
            </div>
            <div className={clsx(styles.themeSwitcherIcon, styles.moonIcon)}>
                <Icon icon={'MoonIcon'} />
            </div>
            <span className={styles.themeSwitcherIndicator}></span>
        </button>
    );
};
