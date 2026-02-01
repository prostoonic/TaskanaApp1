import styles from './tasksList.module.css';
import { TaskItem }  from '@/components';
import { use } from 'react';
import { TaskContext } from '@/context/TaskContext';
import { clsx } from '@/utils/clsx';

export const TasksList = () => {
    const { taskList, editorState } = use(TaskContext);
    const reverseList = taskList.slice().reverse();
    const taskListComponent = reverseList.map(task => (
        <li className={clsx(styles.taskItem, editorState.task.id === task.id && styles.active )} key={task.id} data-show-button>
            <TaskItem priority={task.priority} title={task.title} id={task.id} />
        </li>
    ));

    return <ul className={styles.tasksList}>{taskListComponent}</ul>;
};
