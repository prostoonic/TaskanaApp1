import styles from './dropdown.module.css';
import { DropdownItem, Icon }  from '@/components';
import { use, useRef, useState } from 'react';
import { clsx } from '@/utils/clsx';
import { useClickOutside } from '@/hooks/useClickOutside';
import { TaskContext } from '@/context/TaskContext';

export const Dropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [sortType, setSortType] = useState('created-asc');
    const listRef = useRef(null);
    const { sortTaskList } = use(TaskContext);

    const sortOptions = [
        { id: 'priority-desc', icon: 'SortPriorityDescIcon', label: 'Приоритету' },
        { id: 'priority-asc', icon: 'SortPriorityAscIcon', label: 'Приоритету' },
        { id: 'alphabet-desc', icon: 'SortAlphabetAscIcon', label: 'Aлфавиту' },
        { id: 'alphabet-asc', icon: 'SortAlphabetDescIcon', label: 'Aлфавиту' },
        { id: 'created-asc', icon: 'SortDateAscIcon', label: 'Дате создания' },
        { id: 'created-desc', icon: 'SortDateDescIcon', label: 'Дате создания' },
        { id: 'updated-asc', icon: 'SortUpdatedAscIcon', label: 'Дате обновления' },
        { id: 'updated-desc', icon: 'SortUpdatedDescIcon', label: 'Дате обновления' },
    ];

    useClickOutside({
        ref: listRef,
        isOpen: isOpen,
        onClose: () => setIsOpen(false),
    });

    const sortListItems = sortOptions.map(({ id, icon, label }) => (
        <li className={styles.dropDownItem} key={id}>
            <button
                className={styles.selectButton}
                data-sort={id}
                onClick={() => {
                    setSortType(id);
                    sortTaskList(id);
                    setIsOpen(false);
                }}
            >
                <DropdownItem icon={icon} isActive={sortType === id}>
                    {label}
                </DropdownItem>
            </button>
        </li>
    ));

    const currentSort = sortOptions.find(option => option.id === sortType) ?? sortOptions[0];

    return (
        <div className={styles.dropdownWrapper} ref={listRef}>
            <button
                className={clsx(styles.dropdownButton, isOpen && styles.active)}
                onClick={() => setIsOpen(prev => !prev)}
            >
                <DropdownItem asButton icon={currentSort.icon}>
                    {'По ' + currentSort.label.toLowerCase()}
                </DropdownItem>
            </button>
            <ul className={clsx(styles.dropdownList, isOpen ? styles.open : styles.close)}>
                <li className={styles.dropdownTitle}>
                    <Icon icon={'DropIcon'} />
                    <span>Сортировка по:</span>
                </li>
                {sortListItems}
            </ul>
        </div>
    );
};
