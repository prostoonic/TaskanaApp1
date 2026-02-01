import { clsx } from '@/utils/clsx';
import styles from './dropdownItem.module.css';
import { Icon } from '@/components';
export const DropdownItem = ({ isActive, asButton, icon, children }) => {
    return (
        <div className={styles.item}>
            <div className={clsx(styles.wrapper, !asButton && styles.listItem)}>
                <Icon icon={icon} />
                <span className={clsx(styles.title, asButton && styles.titleBold)}>
                    {children}
                </span>
            </div>
            <Icon icon={asButton ? 'ShevronIcon' : isActive ? 'CheckIcon' : ''} />
        </div>
    );
};
