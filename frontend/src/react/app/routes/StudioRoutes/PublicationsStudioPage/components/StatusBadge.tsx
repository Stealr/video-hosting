import clsx from 'clsx';
import styles from './StatusBadge.module.scss';

export type StatusType = 'Выложен' | 'Модерируется' | 'Черновик';

interface StatusBadgeProps {
    status: StatusType;
    className?: string;
}

function StatusBadge({ status, className }: StatusBadgeProps) {
    const statusClass = {
        Выложен: styles.success,
        Модерируется: styles.warning,
        Черновик: styles.danger,
    }[status];

    return <span className={clsx(styles.badge, statusClass, className)}>{status}</span>;
}

export default StatusBadge;
