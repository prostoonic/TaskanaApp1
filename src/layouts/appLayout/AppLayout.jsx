import { Content, Header } from '@/components';
import styles from './appLayout.module.css';

export const AppLayout = () => {
    return (
        <div className={styles.appLayout}>
            <Header />
            <Content />
        </div>
    );
};
