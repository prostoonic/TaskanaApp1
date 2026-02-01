import { useState } from 'react';
import { generateId } from '@/utils/generateId';
import { TaskContext } from './TaskContext';

export function TaskProvider({ children }) {
    const [taskList, setTaskList] = useState([]);
    const [editorState, setEditorState] = useState({
        isEditorOpen: false,
        type: 'create',
        task: {
            id: '',
            title: '',
            priority: 1,
            createdAt: '',
            updatedAt: '',
        },
    });

    function addTask(task) {
        setTaskList(prev => [...prev, task]);
    }

    function updateTask(updatedTask) {
        setTaskList(prevTasks =>
            prevTasks.map(task => (task.id === updatedTask.id ? { ...task, ...updatedTask } : task))
        );
        toggleTaskEditor(null, null, false);
    }

    function deleteTask(id) {
        setTaskList(prevTasks => prevTasks.filter(task => task.id !== id));
        toggleTaskEditor(null, null, false);
    }

    function sortTaskList(type) {
        const sortHandlers = {
            'priority-desc': (a, b) => b.priority - a.priority,
            'priority-asc': (a, b) => a.priority - b.priority,
            'alphabet-asc': (a, b) => a.title.localeCompare(b.title, 'ru'),
            'alphabet-desc': (a, b) => b.title.localeCompare(a.title, 'ru'),
            'created-asc': (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
            'created-desc': (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
            'updated-asc': (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
            'updated-desc': (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
        };
        setTaskList([...taskList].sort(sortHandlers[type]));
    }

    function toggleTaskEditor(type, id, isEditorOpen) {
        setEditorState(prev => {
            const task = id ? taskList.find(t => t.id === id) : null;

            return {
                isEditorOpen: typeof isEditorOpen === 'boolean' ? isEditorOpen : prev.isEditorOpen,

                type,

                task: task
                    ? {
                          id: task.id,
                          title: task.title,
                          priority: task.priority,
                          createdAt: task.createdAt,
                          updatedAt: task.updatedAt,
                      }
                    : {
                          id: '',
                          title: '',
                          priority: 1,
                          createdAt: '',
                          updatedAt: '',
                      },
            };
        });
    }

    function submitForm(task) {
        if (!task.title.trim()) return;

        const now = new Date().toISOString();

        const baseTask = {
            ...task,
            title: task.title.trim(),
            updatedAt: now,
        };

        if (editorState.type === 'create') {
            addTask({
                ...baseTask,
                id: generateId(),
                createdAt: now,
            });
        }

        if (editorState.type === 'edit') {
            updateTask(baseTask);
        }
        toggleTaskEditor(null, null, false);
    }
    return (
        <TaskContext
            value={{
                taskList,
                addTask,
                editorState,
                toggleTaskEditor,
                submitForm,
                deleteTask,
                sortTaskList,
            }}
        >
            {children}
        </TaskContext>
    );
}
