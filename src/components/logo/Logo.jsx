import styles from './logo.module.css';

export const Logo = () => {
    return (
        <a href="#" className={styles.logo}>
            <img src="/logo.svg" alt="Taskana App" width={126} height={40} />
        </a>
    );
};
