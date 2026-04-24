import styles from './MenuOptionsContent.module.scss';

export interface MenuOption {
    label: string;
    value: string;
    icon?: React.ComponentType<{ className?: string }>;
    onClick?: () => void;
    disabled?: boolean;
}

interface MenuContentProps {
    options: MenuOption[];
    onOptionClick?: (option: MenuOption) => void;
    sizeOptionIcon?: 'sm' | 'lg';
}

function MenuOptionsContent({ options, onOptionClick, sizeOptionIcon = 'sm' }: MenuContentProps) {
    const handleClick = (option: MenuOption) => {
        if (option.disabled) return;
        
        if (option.onClick) {
            option.onClick();
        }
        
        if (onOptionClick) {
            onOptionClick(option);
        }
    };

    const iconClass = sizeOptionIcon === 'sm' ? styles.iconSm : styles.iconLg;

    return (
        <div className={styles.menuContent}>
            {options.map((option) => {
                const Icon = option.icon;
                
                return (
                    <button
                        key={option.value}
                        className={`${styles.menuItem} ${option.disabled ? styles.disabled : ''}`}
                        onClick={() => handleClick(option)}
                        disabled={option.disabled}
                        type="button"
                    >
                        {Icon && <Icon className={iconClass} />}
                        <span>{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
}

export default MenuOptionsContent;
