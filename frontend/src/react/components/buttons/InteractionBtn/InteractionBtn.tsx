import type React from 'react';
import styles from './InteractionBtn.module.scss';
import clsx from 'clsx';

type InteractionBtnProps = {
    text?: string;
    icon: React.ReactElement;
    textDir?: 'hor' | 'ver';
    background?: boolean;
    tooltip?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function InteractionBtn({ text, icon, background, textDir, ...rest }: InteractionBtnProps) {
    return (
        <button
            className={clsx(styles.interactionBtn, textDir && styles[textDir])}
            type="button"
            {...rest}
        >
            <div className={clsx(styles.iconContainer, background && styles.background)}>
                {icon}
            </div>

            {text && <p className={styles.interactionText}>{text}</p>}
        </button>
    );
}

export default InteractionBtn;
