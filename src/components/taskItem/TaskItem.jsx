import { clsx } from '@/utils/clsx';
import styles from './taskItem.module.css';
import getPriorityCn from '@/utils/getPriorityCn';
import { Button } from '@/components';
import { TaskContext } from '@/context/TaskContext';
import { use } from 'react';

export const TaskItem = ({ priority, title, id }) => {
    const { editorState, toggleTaskEditor } = use(TaskContext);

    function editTask() {
        toggleTaskEditor('edit', id, true);
    }
    return (
        <>
            <div className={styles.taskItemInner} data-id={id}>
                <button
                    className={clsx(styles.taskItemCheckBox, styles[getPriorityCn(priority)])}
                    role="checkbox"
                    aria-checked="false"
                ></button>
                <p className={styles.taskItemText}>{title}</p>
            </div>
            <Button
                className={'iconSecond'}
                icon={'EditIcon'}
                state={editorState.task.id === id && 'Disabled'}
                onClick={editTask}
            />
        </>
    );
};
