import styles from './mainContainer.module.css';
import { TasksEmptyState, TasksList, Dropdown }from '@/components';
import { use } from 'react';
import { TaskContext } from '@/context/TaskContext';
export const MainContainer = () => {
    const { taskList } = use(TaskContext);

    return (
        <div className={styles.mainContainer}>
            <header className={styles.mainContainerHeader}>
                <div className={styles.headerWrapper}>
                    <h1>Входящие</h1>
                    <Dropdown />
                </div>
            </header>
            {taskList.length === 0 ? <TasksEmptyState /> : <TasksList />}
        </div>
    );
};
