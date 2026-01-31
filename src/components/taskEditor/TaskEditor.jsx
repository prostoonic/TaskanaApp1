import styles from './taskEditor.module.css';
import { Button, Icon} from '@/components';
import { use, useRef, useEffect, useState } from 'react';
import { TaskContext } from '@/context/TaskContext';
import { clsx } from '@/utils/clsx';
import { useClickOutside } from '@/hooks/useClickOutside';

export const TaskEditor = () => {
    const [task, setTask] = useState({
        id: '',
        title: '',
        priority: 1,
        createdAt: '',
        updatedAt: '',
    });

    const { editorState, toggleTaskEditor, submitForm, deleteTask } = use(TaskContext);

    const inputRef = useRef(null);
    const formRef = useRef(null);


    useEffect(() => {
        if (editorState.isEditorOpen) {
            setTimeout(() => {
                inputRef.current.focus();
            }, 400);
        }
    }, [editorState.isEditorOpen]);

    useClickOutside({
        ref: formRef,
        isOpen: editorState.isEditorOpen,
        onClose: closeEditor,
    });

    function handleSubmit(e) {
        e.preventDefault();
        console.log('task', task);
        submitForm(task);
        setTask({
            id: '',
            title: '',
            priority: 1,
            createdAt: '',
            updatedAt: '',
        });
        inputRef.current.blur();
    }

    function closeEditor() {
        setTask({
            id: '',
            title: '',
            priority: 1,
            createdAt: '',
            updatedAt: '',
        });

        toggleTaskEditor('create', null, !editorState.isEditorOpen);
    }

    function changeInput(e) {
        const value = e.target.value;
        setTask({ ...task, title: value });
    }

    function changePriority(e) {
        const pr = +e.currentTarget.dataset.priority;

        setTask(prev => ({
            ...prev,
            priority: pr,
        }));
    }

    function resetInput() {
        inputRef.current.focus();
        setTask({ ...task, title: '' });
    }

    useEffect(() => {
        if (!editorState.isEditorOpen) return;
        if (editorState.type !== 'edit'){
            resetInput()
            return;
        }
        
        setTask({ ...editorState.task });
    }, [editorState.isEditorOpen, editorState.type]);

    const isAbilitySave = editorState.type === 'edit' ? (editorState.task.title == task.title && editorState.task.priority == task.priority) : !task.title.trim();

    return (
        <form
            className={clsx(styles.taskEditorFrom, editorState.isEditorOpen ? styles.open : '')}
            onSubmit={handleSubmit}
            ref={formRef}
        >
            <div className={styles.taskEditorFromInner}>
                <div className={styles.wrapper}>
                    <h2 className={styles.header}>
                        {editorState.type === 'create' ? 'Создание задачи' : 'Редактирование'}
                    </h2>
                    <div className={styles.inputWrapper}>
                        <label htmlFor="createInput" className={styles.label}>
                            Название
                        </label>
                        <div className={styles.inputInner}>
                            <input
                                type="text"
                                id="createInput"
                                className={styles.input}
                                placeholder="Название задачи"
                                value={task.title}
                                onChange={changeInput}
                                ref={inputRef}
                                autoComplete="off"
                                required
                            />
                            <button
                                type="reset"
                                className={clsx(styles.cross, task.title ? '' : styles.crossHidden)}
                                onClick={resetInput}
                            >
                                <Icon icon="CrossIcon" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className={styles.priorityScrollWrapper}>
                    <div className={styles.priorityWrapper}>
                        <p className={styles.priorityHeader}>Приоритет</p>
                        <div className={styles.priorityButtons}>
                            <button
                                type="button"
                                className={clsx(styles.priorityButton, task.priority === 1 && styles.active)}
                                data-priority="1"
                                onClick={changePriority}
                            >
                                <Icon icon="LowPriorityIcon" />
                            </button>

                            <button
                                type="button"
                                className={clsx(styles.priorityButton, task.priority === 2 && styles.active)}
                                data-priority="2"
                                onClick={changePriority}
                            >
                                <Icon icon="MediumPriorityIcon" />
                            </button>

                            <button
                                type="button"
                                className={clsx(styles.priorityButton, task.priority === 3 && styles.active)}
                                data-priority="3"
                                onClick={changePriority}
                            >
                                <Icon icon="HighPriorityIcon" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <footer className={styles.footer}>
                <div className={styles.basicButtons}>
                    <Button className={'primary'} state={isAbilitySave ? 'Disabled' : ''} onClick={handleSubmit}>
                        {editorState.type === 'create' ? 'Создать' : 'Сохранить'}
                    </Button>
                    <Button className={'secondary'} onClick={closeEditor}>
                        Отмена
                    </Button>
                </div>
                {editorState.type === 'edit' && (
                    <Button
                        className={'negative'}
                        icon={'DeleteIcon'}
                        onClick={() => {
                            closeEditor();
                            deleteTask(editorState.task.id);
                        }}
                    />
                )}
            </footer>
        </form>
    );
};
