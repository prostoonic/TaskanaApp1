import styles from './footer.module.css';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p className={styles.footerText}>Проект выполнен в рамках стажировки</p>
            <a href="https://preax.ru" rel="noopener noreferrer" target="_blank" className={styles.footerLink}>
                PREAX
            </a>
        </footer>
    );
};
