import { ReactNode } from 'react';
import clsx from 'clsx';
import styles from './EditorMenuBar.module.scss';

interface EditorMenuButtonProps {
    onClick: () => void;
    disabled?: boolean;
    isActive?: boolean;
    icon: ReactNode;
    title?: string;
}

function EditorMenuButton({ onClick, disabled = false, isActive = false, icon, title }: EditorMenuButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={clsx(styles.textEditorBtn, { [styles['is-active']]: isActive })}
            title={title}
            type='button'
        >
            {icon}
        </button>
    );
}

export default EditorMenuButton;
