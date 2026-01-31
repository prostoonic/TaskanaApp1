import styles from './button.module.css';
import { Icon }  from '@/components';
import { clsx } from '@/utils/clsx';

export const Button = ({ className, icon, state, onClick, children }) => {
    return (
        <button
            className={clsx(styles.button, styles[className])}
            type="button"
            disabled={state === 'Disabled'}
            onClick={onClick}
            data-ignore-outside
        >
            {icon && <Icon icon={icon} />}
            {state === 'Loading' && <Icon icon="LoadingIcon" />}
            <span>{state !== 'Loading' && children}</span>
        </button>
    );
};
