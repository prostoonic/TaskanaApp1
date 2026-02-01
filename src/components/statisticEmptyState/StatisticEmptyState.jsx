import styles from './statisticEmptyState.module.css';
import { Illustration } from '@/components';

export const StatisticEmptyState = () => {
    return (
        <div className={styles.statisticEmptyState}>
            <Illustration illustration={'SideImg'} />
            <p>
                Здесь мы поможем тебе управлять твоими задачами, отслеживать статистику <br />и самочувствие.
            </p>
        </div>
    );
}
