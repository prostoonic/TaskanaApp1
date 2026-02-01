import { Button, Logo, ThemeSwitcher } from '@/components';
import styles from './header.module.css';

import { use } from 'react';
import { TaskContext } from '../../context/TaskContext';

export const Header = () => {
    const { editorState, toggleTaskEditor } = use(TaskContext);
    return (
        <header className={styles.header}>
            <Logo />
            <div className={styles.buttonGroup}>
                <Button
                    className={'base'}
                    icon={'ButtonIcon'}
                    state={editorState.isEditorOpen && !editorState.task.id ? 'Disabled' : ''}
                    onClick={() => toggleTaskEditor('create', null, true)}
                >
                    Создать
                </Button>
                <ThemeSwitcher />
            </div>
        </header>
    );
};
