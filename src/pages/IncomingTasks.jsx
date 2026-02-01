import { MainContainer, Footer} from '@/components';
import styles from './incomingTasks.module.css';

export const IncomingTasks = () => {
    return (
        <section className={styles.incomingtasks}>
            <MainContainer />
            <Footer />
        </section>
    );
};
