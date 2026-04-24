import { useState, type ReactNode } from 'react';
import { Popover } from '@components/ui/Popups/Popover';
import MenuOptionsContent, { type MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';

interface MenuButtonProps {
    children?: ReactNode;
    icon?: React.ComponentType<{ className?: string }>;
    menuContent?: ReactNode;
    menuOptions?: MenuOption[];
    onOptionClick?: (option: MenuOption) => void;
    placement?: 'bottom-end' | 'bottom-start' | 'bottom' | 'top-end' | 'top-start' | 'top';
    variant?: 'default' | 'icon';
    sizeOptionIcon?: 'sm' | 'lg';
}

function MenuButton({ 
    children, 
    icon: Icon, 
    menuContent,
    menuOptions,
    onOptionClick,
    placement = 'bottom-end',
    variant = 'default',
    sizeOptionIcon = 'lg'
}: MenuButtonProps) {
    const [isOpen, setIsOpen] = useState(false);

    const buttonContent = variant === 'icon' ? (
        <button className='iconBtn'>
            {Icon && <Icon className="icon" />}
        </button>
    ) : (
        <SmallActionButton icon={Icon}>
            {children}
        </SmallActionButton>
    );

    const content = menuOptions && menuOptions.length > 0 
        ? <MenuOptionsContent options={menuOptions} onOptionClick={onOptionClick} sizeOptionIcon={sizeOptionIcon} />
        : menuContent;

    return (
        <Popover
            trigger={buttonContent}
            content={content}
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement={placement}
        />
    );
}

export default MenuButton;
