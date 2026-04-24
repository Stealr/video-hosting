import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './SmallActionButton.module.scss';

interface SmallActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Иконка кнопки */
    icon?: React.ComponentType<{ className?: string }>;
    /** Содержимое кнопки */
    children?: ReactNode;
}

function SmallActionButton({ 
    icon: Icon, 
    children,
    className,
    ...props
}: SmallActionButtonProps) {
    return (
        <button className={clsx(styles.smallActionButton, className)} {...props}>
            {Icon && <Icon className={clsx(styles.icon, "icon")} />}
            {children && <span>{children}</span>}
        </button>
    );
}

export default SmallActionButton;
