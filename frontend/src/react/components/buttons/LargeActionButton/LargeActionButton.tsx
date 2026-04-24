import styles from './LargeActionButton.module.scss';
import clsx from 'clsx';

type LargeActionButtonProps = {
    /**
     * Цветовая схема кнопки.
     */
    color: 'red' | 'greyLight' | 'greyDark';
    /**
     * Управляет шириной кнопки.
     * 'full-width' - на всю ширину родителя.
     * 'compact' - по содержимому.
     */
    size: 'full-width' | 'compact';
    icon?: React.ReactNode;
    /** Закругление углов кнопки
     * 'border16' - 1.6rem
     * 'border50' - 5rem
     */
    borderRadius?: 'border16' | 'border50';
    /** Содержимое кнопки */
    children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function LargeActionButton({
    color,
    size,
    icon,
    children,
    borderRadius = 'border16',
    ...props
}: LargeActionButtonProps) {
    const buttonClasses = clsx(
        styles.LargeActionButton,
        styles[size],
        styles[color],
        styles[borderRadius]
    );

    return (
        <button className={buttonClasses} {...props}>
            {icon}
            {children}
        </button>
    );
}

export default LargeActionButton;
