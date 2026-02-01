import styles from './tasksEmptyState.module.css';
import { Illustration } from '@/components';

export const TasksEmptyState = () => {
    return (
        <div className={styles.tasksEmptyStateWrapper}>
            <div className={styles.tasksEmptyStateInner}>
                <div className={styles.tasksEmptyStaterDescription}>
                    <h2>Все твои задачи организованы как надо</h2>
                    <p>Отличная работа! Ты большой молодец!</p>
                </div>
                <Illustration illustration={'TaskImg'} />
            </div>
        </div>
    );
};
